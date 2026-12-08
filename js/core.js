// Logique pure : correction, points, progression, pénalité, grades. Aucune dépendance DOM.
export const norm = (s) => String(s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
export const sameOutput = (a, b) => {
  const c = (s) => String(s ?? "").replace(/\r\n/g, "\n").split("\n").map((l) => l.trimEnd()).join("\n").replace(/\n+$/, "");
  return c(a) === c(b);
};

export function checkAnswer(ex, ans) {
  const ev = ex.evaluation, d = [];
  if (ev.method === "exact") {
    const g = [].concat(ans).map(norm).sort(), w = ev.correct_answer.map(norm).sort();
    d.push({ id: "mcq", ok: g.length === w.length && g.every((x, i) => x === w[i]) });
  } else if (ev.method === "sub_answers_exact" || ev.method === "blank_fill") {
    for (const s of ev.sub_answers) d.push({ id: s.id, ok: ans?.[s.id] != null && s.accepted.map(norm).includes(norm(ans[s.id])) });
  } else if (ev.method === "order_match") {
    const intrus = ans.intrus || [];
    const order = (ans.order || []).filter((id) => !intrus.includes(id)); // les intrus sont écartés de l'ordre
    // Comparaison par texte d'étape : deux étapes identiques (même instruction écrite deux fois) sont interchangeables.
    const T = (id) => ex.content?.steps?.find((s) => s.id === id)?.text ?? id;
    d.push({ id: "order", ok: JSON.stringify(order.map(T)) === JSON.stringify(ev.correct_answer.map(T)) });
    const si = ev.sub_answers.find((s) => s.id === "intrus");
    if (si) {
      const w = si.accepted[0].split(",").map(norm).filter(Boolean).sort().join(",");
      d.push({ id: "intrus", ok: intrus.map(norm).sort().join(",") === w });
    }
  }
  return { ok: d.every((x) => x.ok), details: d };
}

/* Points : 100 % / 70 % / 40 % selon la tentative réussie. 3 tentatives maximum. */
export const MAX_ATTEMPTS = 3;
export const FACTORS = [1, 0.7, 0.4];
export const pointsFor = (n, base) => Math.round(base * (FACTORS[n - 1] ?? 0) * 100) / 100;

/* Journal & parcours séquentiel */
export const sum = (j) => j.reduce((a, e) => a + (e.points || 0), 0);
export const attempts = (j, id) => j.filter((e) => e.type === "attempt" && e.exId === id);
export function status(j, id) {
  const a = attempts(j, id);
  if (a.some((e) => e.verdict === "AC")) return "solved";
  return a.length >= MAX_ATTEMPTS ? "failed" : a.length ? "progress" : "new";
}
export const isClosed = (j, id) => ["solved", "failed"].includes(status(j, id));
/* Premier exercice non clos de la séquence = exercice courant (longueur si tout est fini). */
export function currentIndex(j, seq) {
  const i = seq.findIndex((e) => !isClosed(j, e.id));
  return i < 0 ? seq.length : i;
}

/* Pénalité d'inactivité : 0 jusqu'à 4 jours, puis 2 %/jour du solde, plafonné à 20 % par période. */
const DAY = 864e5, FREE = 4;
export function penaltyDue(j, now) {
  const att = j.filter((e) => e.type === "attempt");
  if (!att.length) return null;
  const last = Math.max(...att.map((e) => e.ts)), days = Math.floor((now - last) / DAY);
  if (days <= FREE) return null;
  const key = new Date(last).toISOString().slice(0, 10);
  const pens = j.filter((e) => e.type === "penalty" && e.periodKey === key);
  const base = pens.length ? pens[0].base : sum(j);
  const accrued = pens.reduce((a, e) => a - e.points, 0);
  const loss = Math.round((Math.min(0.2 * base, 0.02 * base * (days - FREE)) - accrued) * 100) / 100;
  return loss > 0 ? { loss, days, key, base } : null;
}

/* Grades (en % du score de référence) */
export const GRADES = [["Explorer", 0.2], ["Bronze", 0.4], ["Silver", 0.6], ["Gold", 0.7], ["Thanos", 0.8]];
export const gradeFor = (s, ref) => GRADES.filter(([, p]) => s >= p * ref).pop()?.[0] ?? "Recrue";
export const nextGrade = (s, ref) => { const g = GRADES.find(([, p]) => s < p * ref); return g ? { label: g[0], at: Math.round(g[1] * ref) } : null; };
