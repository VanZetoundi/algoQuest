
// Adaptateur Supabase REST.
// Authentification locale conservée dans IndexedDB.

import { CONFIG } from "./config.js";
import { db } from "./store.js";

export const enabled = () =>
  !!(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY);

const head = (extra = {}) => ({
  apikey: CONFIG.SUPABASE_ANON_KEY,
  Authorization: "Bearer " + CONFIG.SUPABASE_ANON_KEY,
  "Content-Type": "application/json",
  ...extra,
});

async function call(path, opt = {}) {
  const url =
    CONFIG.SUPABASE_URL.replace(/\/+$/, "") +
    "/rest/v1" +
    path;

  const r = await fetch(url, {
    headers: head(),
    ...opt,
  });

  if (!r.ok) {
    throw new Error(`HTTP ${r.status} — ${await r.text()}`);
  }

  return r.status === 204 ? null : r.json().catch(() => null);
}

const upsert = (table, conflict, rows) =>
  call(`/${table}?on_conflict=${conflict}`, {
    method: "POST",
    headers: head({
      Prefer: "resolution=merge-duplicates,return=minimal",
    }),
    body: JSON.stringify(rows),
  });

// Récupération des données distantes
async function download() {
  const profiles = await call(
    "/profiles?select=matricule,pseudo,nom,prenom,points,validated,grade&order=points.desc&limit=1000"
  );

  const attempts = await call(
    "/attempts?select=id,matricule,ex_id,attempt_no,verdict,points,ts&order=ts.desc&limit=1000"
  );

  // Mise en cache dans IndexedDB
  await db.put("kv", profiles || [], "cloud_profiles");
  await db.put("kv", attempts || [], "cloud_attempts");

  return {
    profiles: profiles || [],
    attempts: attempts || [],
  };
}

// Synchronisation complète
export async function sync(u, journal, st) {

  // 1. Envoyer le profil et les statistiques
  await upsert("profiles", "matricule", {
    matricule: u.matricule,
    pseudo: u.pseudo,
    nom: u.nom,
    prenom: u.prenom,
    points: st.balance,
    validated: st.solved,
    grade: st.grade,
  });

  // 2. Envoyer les tentatives de l'étudiant
  const rows = journal
    .filter((e) => e.type === "attempt")
    .map((e) => ({
      id: `${u.matricule}:${e.exId}:${e.attemptNo}`,
      matricule: u.matricule,
      ex_id: e.exId,
      attempt_no: e.attemptNo,
      verdict: e.verdict,
      points: e.points,
      ts: new Date(e.ts).toISOString(),
    }));

  if (rows.length) {
    await upsert("attempts", "id", rows);
  }

  // 3. Télécharger les données de tous les étudiants
  const data = await download();

  return data;
}

// Classement : données locales synchronisées
export async function leaderboard() {
  return (
    await db.get("kv", "cloud_profiles")
  ) || [];
}

// Tentatives : données locales synchronisées
export async function attempts() {
  return (
    await db.get("kv", "cloud_attempts")
  ) || [];
}

// Tester la connexion
export const ping = () =>
  call("/profiles?select=matricule&limit=1");
