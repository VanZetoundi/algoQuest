// Chargement de la banque (data/*.json) et séquence ordonnée : modules dans l'ordre, puis défis.
export const B = { modules: [], courses: [], seq: [], byId: {}, ref: 0 };

// Accepte un tableau nu ou un objet enveloppe ({ exercises: [...] }, { challenges: [...] }, { items: [...] }).
const asList = (d, u) => {
  const a = Array.isArray(d) ? d : d?.exercises ?? d?.challenges ?? d?.items;
  if (!Array.isArray(a)) throw new Error(`data/${u} : format inattendu (tableau d'exercices attendu)`);
  return a;
};

export async function loadBank() {
  const j = (u) => fetch("data/" + u).then((r) => {
    if (!r.ok) throw new Error(`data/${u} introuvable (HTTP ${r.status}). Vérifiez le dossier data/ et courses.json.`);
    return r.json();
  });
  const c = await j("courses.json");
  B.modules = await Promise.all(c.modules.map(async (m) => ({ id: m.id, name: m.name, items: asList(await j(m.file), m.file) })));
  B.modules.push({ id: "challenges", name: "Défis transversaux", items: asList(await j(c.challenges.file), c.challenges.file) });
  B.courses = c.modules; // contenu des cours (résumé, sections…) lu par la page « Cours »
  B.seq = B.modules.flatMap((m) => m.items);
  B.seq.forEach((e) => {
    if (!e?.id || !e.evaluation?.method) throw new Error(`Exercice invalide dans la banque : ${JSON.stringify(e)?.slice(0, 80)}`);
    B.byId[e.id] = e;
  });
  B.ref = B.seq.reduce((a, e) => a + e.points, 0);
}
export const moduleName = (id) => B.modules.find((m) => m.id === id)?.name ?? "";
