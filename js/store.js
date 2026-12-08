// Persistance locale (IndexedDB), session et journal du joueur.
import * as C from "./core.js";
let dbp;
const open = () => (dbp ??= new Promise((res, rej) => {
  const r = indexedDB.open("algoquest", 1);
  r.onupgradeneeded = () => {
    const d = r.result;
    d.createObjectStore("accounts", { keyPath: "matricule" });
    d.createObjectStore("entries", { keyPath: "id", autoIncrement: true }).createIndex("pseudo", "pseudo");
    d.createObjectStore("kv");
  };
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
}));
const tx = async (store, mode, fn) => {
  const d = await open();
  return new Promise((res, rej) => {
    const t = d.transaction(store, mode), rq = fn(t.objectStore(store));
    t.oncomplete = () => res(rq?.result);
    t.onerror = () => rej(t.error);
  });
};
export const db = {
  get: (s, k) => tx(s, "readonly", (o) => o.get(k)),
  put: (s, v, k) => tx(s, "readwrite", (o) => (k === undefined ? o.put(v) : o.put(v, k))),
  del: (s, k) => tx(s, "readwrite", (o) => o.delete(k)),
  all: (s) => tx(s, "readonly", (o) => o.getAll()),
  byPseudo: (p) => tx("entries", "readonly", (o) => o.index("pseudo").getAll(p)),
};

export const S = { user: null, journal: [] };
export async function setSession(a) {
  S.user = a;
  S.journal = (await db.byPseudo(a.pseudo)).sort((x, y) => x.ts - y.ts);
  await db.put("kv", a.matricule, "session");
}
export async function loadSession() {
  const m = await db.get("kv", "session");
  const a = m && (await db.get("accounts", m));
  if (a) await setSession(a);
}
export async function clearSession() { S.user = null; S.journal = []; await db.del("kv", "session"); }

export function addEntry(d) {
  const e = { pseudo: S.user.pseudo, ts: Date.now(), ...d };
  S.journal.push(e);                       // synchrone : évite les doubles pénalités
  return db.put("entries", e).then((id) => { e.id = id; return e; });
}
export function applyPenalty() {
  const p = S.user && C.penaltyDue(S.journal, Date.now());
  if (p) addEntry({ type: "penalty", points: -p.loss, periodKey: p.key, base: p.base, note: `${p.days} jours d'inactivité` });
}

export async function sha256(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
export const randomHex = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((x) => x.toString(16).padStart(2, "0")).join("");
