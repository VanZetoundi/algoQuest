// Pages de l'application. Chaque page = une fonction qui remplit #app.
import { B, moduleName } from "./bank.js";
import * as C from "./core.js";
import { S, db, setSession, addEntry, sha256, randomHex } from "./store.js";
import { run, warmup } from "./runner.js";
import { CONFIG } from "./config.js";
import * as cloud from "./cloud.js";

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = () => $("#app");
const pts = (n) => String(Math.round(n * 100) / 100);
const when = (t) => new Date(t).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
const refresh = () => window.dispatchEvent(new Event("aq:refresh"));
const VERDICTS = { AC: "Accepté", WA: "Réponse incorrecte", TLE: "Temps dépassé", RE: "Erreur d'exécution", CE: "Erreur de syntaxe" };
const TYPES = { mcq: "QCM", trace: "Traçage", debug: "Débogage", code_completion: "Code à compléter", coding: "Programme", algorithm_construction: "Construction" };
const DIFFS = { easy: "Facile", medium: "Intermédiaire", hard: "Difficile" };

export function stats() {
  const balance = C.sum(S.journal);
  const solved = B.seq.filter((e) => C.status(S.journal, e.id) === "solved").length;
  return { balance, solved, grade: C.gradeFor(balance, B.ref), next: C.nextGrade(balance, B.ref), cur: C.currentIndex(S.journal, B.seq) };
}
const needAuth = () => {
  if (S.user) return true;
  app().innerHTML = `<h1>Connexion requise</h1><p><a class="btn primary" href="#/auth">Connexion / Inscription</a></p>`;
  return false;
};

/* ---------------- Mini-rendu markdown (cours) : paragraphes, listes, tableaux, blocs de code, **gras**, `code` ---------------- */
const inline = (t) => String(t).split(/(`[^`]+`)/).map((x, i) => (i % 2 ? `<code>${esc(x.slice(1, -1))}</code>` : esc(x).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>"))).join("");
const cells = (l) => {                       // découpe une ligne de tableau sans couper les `a || b` entre backticks
  const out = []; let cur = "", code = false;
  for (const ch of l.trim().replace(/^\||\|$/g, "")) {
    if (ch === "`") code = !code;
    if (ch === "|" && !code) { out.push(cur.trim()); cur = ""; } else cur += ch;
  }
  return [...out, cur.trim()];
};
export function md(src) {
  const L = String(src ?? "").split("\n"), out = [];
  for (let i = 0; i < L.length;) {
    const l = L[i];
    if (l.startsWith("```")) {
      const lang = l.slice(3).trim(), buf = [];
      for (i++; i < L.length && !L[i].startsWith("```"); i++) buf.push(L[i]);
      i++; out.push(`<pre class="codeblock" data-lang="${esc(lang)}">${esc(buf.join("\n"))}</pre>`);
    } else if (l.startsWith("|")) {
      const rows = [];
      for (; i < L.length && L[i].startsWith("|"); i++) if (!/^\|[\s:|-]+\|?$/.test(L[i])) rows.push(cells(L[i]));
      const [h, ...b] = rows;
      out.push(`<div class="wrap"><table><tr>${h.map((c) => `<th>${inline(c)}</th>`).join("")}</tr>${b.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</table></div>`);
    } else if (/^- /.test(l)) {
      const it = [];
      for (; i < L.length && /^- /.test(L[i]); i++) it.push(L[i].slice(2));
      out.push(`<ul>${it.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`);
    } else if (!l.trim()) i++;
    else {
      const p = [];
      for (; i < L.length && L[i].trim() && !/^(```|\||- )/.test(L[i]); i++) p.push(L[i]);
      out.push(`<p>${inline(p.join(" "))}</p>`);
    }
  }
  return out.join("");
}

/* ---------------- Cours (lecture libre, sans connexion) ---------------- */
export function courses() {
  app().innerHTML = `<h1>Cours</h1><p class="muted small">Un cours par module, à lire avant (ou pendant) les exercices.</p>
    <div class="cards">${B.courses.map((c, i) => `<div class="card"><div class="muted small">MODULE ${i + 1}</div>
      <h2 style="border:0;margin:4px 0">${esc(c.name.replace(/^Module \d+ — /, ""))}</h2>
      <p class="small">${esc(c.summary || "")}</p><a class="btn" href="#/course/${esc(c.id)}">Lire le cours</a></div>`).join("")}</div>`;
}
export function course(id) {
  const i = B.courses.findIndex((c) => c.id === id), c = B.courses[i];
  if (!c) { app().innerHTML = `<h1>Cours introuvable</h1><p><a href="#/courses">← Tous les cours</a></p>`; return; }
  const list = (t, a, cls = "") => a?.length ? `<div class="flash ${cls}"><b>${t}</b><ul>${a.map((x) => `<li>${inline(x)}</li>`).join("")}</ul></div>` : "";
  const prev = B.courses[i - 1], next = B.courses[i + 1];
  app().innerHTML = `<div class="crumbs"><a href="#/courses">← Tous les cours</a></div>
    <h1>${esc(c.name)}</h1><p>${esc(c.summary || "")}</p>
    ${list("Objectifs", c.objectives)}
    <div class="lesson">${(c.sections || []).map((s) => `<h2>${esc(s.title)}</h2>${md(s.body)}`).join("")}</div>
    ${list("À retenir", c.key_points)}${list("Pièges fréquents", c.pitfalls, "bad")}
    <p style="margin-top:18px">${prev ? `<a class="btn" href="#/course/${esc(prev.id)}">← ${esc(prev.name.split(" — ")[0])}</a> ` : ""}
      <a class="btn primary" href="${S.user ? "#/practice" : "#/auth"}">${S.user ? "Aller aux exercices" : "Connexion pour s'exercer"}</a>
      ${next ? ` <a class="btn" href="#/course/${esc(next.id)}">${esc(next.name.split(" — ")[0])} →</a>` : ""}</p>`;
}

/* ---------------- Accueil ---------------- */
export function home() {
  if (!S.user) {
    app().innerHTML = `<h1>ALGO QUEST</h1>
      <p>Des exercices pour s'exercer à l'algorithmique et à la programmation, à votre rythme, un par un.</p>
      <p>Gagnez des points, progressez de grade en grade et mesurez-vous aux autres étudiants.</p>
      <p><a class="btn primary" href="#/auth">Commencer</a> <a class="btn" href="#/courses">Cours</a> <a class="btn" href="#/leaderboard">Classement</a></p>`;
    return;
  }
  const st = stats(), started = S.journal.some((e) => e.type === "attempt"), done = st.cur >= B.seq.length;
  const pct = Math.round((st.solved / B.seq.length) * 100);
  const pens = S.journal.filter((e) => e.type === "penalty");
  app().innerHTML = `<h1>Bonjour ${esc(S.user.prenom || S.user.pseudo)}</h1>
    <div class="cards">
      <div class="card"><div class="muted small">POINTS</div><div class="stat">${pts(st.balance)}</div></div>
      <div class="card"><div class="muted small">GRADE</div><div class="stat">${esc(st.grade)}</div>
        <div class="muted small">${st.next ? `prochain : ${esc(st.next.label)} à ${st.next.at} pts` : "grade maximal"}</div></div>
      <div class="card"><div class="muted small">VALIDÉS</div><div class="stat">${st.solved}</div></div>
    </div>
    <div class="bar" style="margin:14px 0"><div style="width:${pct}%"></div></div>
    <p>${done ? `<a class="btn" href="#/path">Voir mon parcours</a>`
      : `<a class="btn primary" href="#/practice">${started ? "Continuer" : "Commencer"}</a> <a class="btn" href="#/path">Mon parcours</a>`} <a class="btn" href="#/courses">Cours</a></p>
    ${pens.length ? `<div class="flash bad"><b>Pénalités d'inactivité :</b> ${pens.map((p) => `${when(p.ts)} −${pts(-p.points)} pts`).join(" · ")}
      <div class="small muted">Aucune pénalité avant 5 jours sans activité, puis −2 % du solde par jour (maximum 20 %). Vos exercices validés ne sont jamais retirés.</div></div>` : ""}`;
}

/* ---------------- Connexion / inscription ---------------- */
export function auth() {
  const field = (id, label, type = "text") => `<label class="l">${label}</label><input class="f" id="${id}" type="${type}">`;
  app().innerHTML = `<h1>Espace étudiant</h1>
    <p><button id="t-in" class="primary">Connexion</button> <button id="t-up">Inscription</button></p><div id="box"></div>`;
  const show = (up) => {
    $("#t-in").classList.toggle("primary", !up); $("#t-up").classList.toggle("primary", up);
    $("#box").innerHTML = `<fieldset>${up
      ? field("nom", "Nom") + field("prenom", "Prénom") + field("mat", "Matricule Borelien (unique)") + field("pseudo", "Pseudo (visible au classement)") + field("email", "E-mail", "email") + field("pw", "Mot de passe (6 caractères min.)", "password")
      : field("id", "Pseudo ou matricule") + field("pw", "Mot de passe", "password")}
      <p><button class="primary" id="go">${up ? "Créer mon compte" : "Se connecter"}</button></p><div id="msg"></div></fieldset>`;
    $("#go").onclick = up ? register : login;
  };
  const msg = (t) => ($("#msg").innerHTML = `<div class="flash bad">${esc(t)}</div>`);
  async function login() {
    const id = $("#id").value.trim(), a = (await db.all("accounts")).find((x) => x.pseudo === id || x.matricule === id);
    if (!a || (await sha256(a.salt + $("#pw").value)) !== a.passHash) return msg("Identifiants incorrects.");
    await setSession(a); location.hash = "#/home"; refresh();
  }
  async function register() {
    const v = Object.fromEntries(["nom", "prenom", "mat", "pseudo", "email", "pw"].map((k) => [k, $("#" + k).value.trim()]));
    if (Object.values(v).some((x) => !x)) return msg("Tous les champs sont obligatoires.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) return msg("E-mail invalide.");
    if (v.pw.length < 6) return msg("Mot de passe trop court.");
    const all = await db.all("accounts");
    if (all.some((x) => x.matricule === v.mat)) return msg("Ce matricule est déjà utilisé.");
    if (all.some((x) => x.pseudo === v.pseudo)) return msg("Ce pseudo est déjà utilisé.");
    const salt = randomHex(8);
    const a = { matricule: v.mat, pseudo: v.pseudo, nom: v.nom, prenom: v.prenom, email: v.email, salt, passHash: await sha256(salt + v.pw), createdAt: Date.now() };
    await db.put("accounts", a); await setSession(a); location.hash = "#/home"; refresh();
  }
  show(false);
  $("#t-in").onclick = () => show(false); $("#t-up").onclick = () => show(true);
}

/* ---------------- Parcours (lecture seule : on ne choisit pas) ---------------- */
export function path() {
  if (!needAuth()) return;
  const cur = C.currentIndex(S.journal, B.seq);
  let n = 0;
  app().innerHTML = `<h1>Mon parcours</h1><p class="muted small">Les exercices se font dans l'ordre. Les suivants se débloquent un par un.</p>` +
    B.modules.map((m) => {
      const done = m.items.filter((e) => C.isClosed(S.journal, e.id)).length;
      const hasCourse = B.courses.some((c) => c.id === m.id);
      return `<h2>${esc(m.name)} <span class="muted small">${done}/${m.items.length}</span>${hasCourse ? ` <a class="small" href="#/course/${esc(m.id)}">cours</a>` : ""}</h2>` + m.items.map((e) => {
        const i = n++, st = C.status(S.journal, e.id);
        if (i < cur) return `<div class="item"><span>${st === "solved" ? "✅" : "❌"}</span><a href="#/review/${esc(e.id)}">${esc(e.title)}</a></div>`;
        if (i === cur) return `<div class="item cur"><span>▶</span><a href="#/practice">${esc(e.title)}</a><span class="muted small">en cours</span></div>`;
        return `<div class="item lock"><span>🔒</span><span>Exercice ${i + 1}</span></div>`;
      }).join("");
    }).join("");
}

/* ---------------- S'exercer : toujours l'exercice courant ---------------- */
let last = null; // dernier résultat { id, verdict, points, n, closed, tests }

export function practice() {
  if (!needAuth()) return;
  if (last && last.user !== S.user.pseudo) last = null;   // résultat d'un autre compte : on l'oublie
  if (last?.closed) return result(last);
  const i = C.currentIndex(S.journal, B.seq);
  if (i >= B.seq.length) { app().innerHTML = `<h1>Parcours terminé 🎉</h1><p><a class="btn" href="#/path">Voir mon parcours</a></p>`; return; }
  exercise(B.seq[i], i);
}

const badges = (ex) => `<span class="badge">${esc(TYPES[ex.type])}</span><span class="badge">${esc(DIFFS[ex.difficulty])}</span>`;

function exercise(ex, i) {
  const n = C.attempts(S.journal, ex.id).length + 1;
  app().innerHTML = `<div class="muted small">${esc(moduleName(ex.module_id))} · exercice ${i + 1}${B.courses.some((c) => c.id === ex.module_id) ? ` · <a href="#/course/${esc(ex.module_id)}">revoir le cours</a>` : ""}</div>
    <h1>${esc(ex.title)}</h1>
    <p>${badges(ex)}<span class="badge">${pts(C.pointsFor(n, ex.points))} pts en jeu</span><span class="badge">tentative ${n}/${C.MAX_ATTEMPTS}</span></p>
    <h2>Énoncé</h2><p class="pre">${esc(ex.statement)}</p>
    <ul>${(ex.instructions || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    <h2>Votre réponse</h2><div id="answer">${form(ex)}</div>
    <p><button class="primary" id="go">Soumettre</button>${ex.evaluation.method === "unit_tests" ? ' <button id="vis">Tester sur les exemples</button>' : ""}</p>
    <div id="runbox"></div>${last?.id === ex.id ? failBanner(ex, last) : ""}`;
  mount(ex);
  if (last?.id === ex.id && last.tests) showTests($("#runbox"), last.tests.tests, last.tests.results);
  $("#go").onclick = () => submit(ex);
  if ($("#vis")) { warmup(); $("#vis").onclick = () => testVisible(ex); }
}

function failBanner(ex, l) {
  const m = ex.solution?.common_mistakes || [];
  return `<div class="verdict ko"><b>${VERDICTS[l.verdict]}</b> — tentative ${l.n} sur ${C.MAX_ATTEMPTS}, aucun point. Il vous reste ${C.MAX_ATTEMPTS - l.n} tentative(s).
    ${m.length ? `<div class="small"><b>Erreurs fréquentes :</b><ul>${m.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}</div>`;
}

function form(ex) {
  const c = ex.content || {}, ev = ex.evaluation;
  if (ex.type === "mcq") return `<div class="opts">${c.options.map((o) => `<label><input type="${c.multiple ? "checkbox" : "radio"}" name="mcq" value="${esc(o.id)}"> <b>${esc(o.id)}.</b> ${esc(o.text)}</label>`).join("")}</div>`;
  if (ev.method === "sub_answers_exact") return (c.code ? `<pre class="codeblock">${esc(c.code)}</pre>` : "") + c.questions.map((q) =>
    `<div class="q"><div>${esc(q.prompt)} <span class="muted small">(${q.points} pt)</span></div>${q.kind === "choice"
      ? `<select data-q="${q.id}"><option value="">— choisir —</option>${q.options.map((o) => `<option value="${esc(o.id)}">${esc(o.id)}. ${esc(o.text)}</option>`).join("")}</select>`
      : `<input type="text" data-q="${q.id}">`}</div>`).join("");
  if (ev.method === "blank_fill") return `<pre class="codeblock" id="blanks"></pre><p class="muted small">${c.blanks.map((b) => `${b.id} : ${esc(b.hint)}`).join(" · ")}</p>`;
  if (ev.method === "order_match") return `<div id="steps"></div>` + (ev.sub_answers.some((s) => s.id === "intrus")
    ? `<p class="muted small">Cochez les intrus à écarter :</p>` + c.steps.map((s) => `<label style="margin-right:12px"><input type="checkbox" class="intrus" value="${esc(s.id)}"> ${esc(s.id)}</label>`).join("") : "");
  if (ev.method === "unit_tests") return `<p class="muted small">Entrée : ${esc(c.input_format || "—")} · Sortie : ${esc(c.output_format || "—")} · pas de message dans input().</p>
    <textarea class="code" id="code" spellcheck="false" placeholder="# Écrivez votre programme Python ici"></textarea>`;
  return "";
}

let order = [];
function mount(ex) {
  if (ex.evaluation.method === "blank_fill") {
    const el = $("#blanks");
    ex.content.starter_code.split("____").forEach((p, i, a) => {
      el.append(p);
      if (i < a.length - 1) Object.assign(el.appendChild(document.createElement("input")), { type: "text" }).dataset.b = "b" + (i + 1);
    });
  }
  if (ex.evaluation.method === "order_match") { order = ex.content.steps.map((s) => s.id); drawSteps(ex); }
}
function drawSteps(ex) {
  $("#steps").innerHTML = order.map((id, i) => `<div class="step"><span>${i + 1}.</span><span class="t">${esc(ex.content.steps.find((s) => s.id === id).text)}</span>
    <button data-i="${i}" data-d="-1">↑</button><button data-i="${i}" data-d="1">↓</button></div>`).join("");
  $$("#steps button").forEach((b) => (b.onclick = () => {
    const i = +b.dataset.i, j = i + +b.dataset.d;
    if (j >= 0 && j < order.length) { [order[i], order[j]] = [order[j], order[i]]; drawSteps(ex); }
  }));
}
function collect(ex) {
  const ev = ex.evaluation;
  if (ex.type === "mcq") { const p = $$('input[name="mcq"]:checked').map((i) => i.value); return ex.content.multiple ? p : p[0] ?? ""; }
  if (ev.method === "sub_answers_exact") return Object.fromEntries($$("[data-q]").map((e) => [e.dataset.q, e.value]));
  if (ev.method === "blank_fill") return Object.fromEntries($$("[data-b]").map((e) => [e.dataset.b, e.value]));
  return { order: [...order], intrus: $$(".intrus:checked").map((i) => i.value) };
}

/* ---------------- Exécution Python ---------------- */
async function runTests(code, tests) {
  const results = [];
  for (const t of tests) {
    const r = await run(code, t.input);
    if (r.loadError) return { loadFailed: true, results };
    if (r.timedOut) { results.push({ tle: true }); return { results, timedOut: true }; }
    results.push({ got: r.output, error: r.error, re: !r.ok, ok: r.ok && C.sameOutput(r.output, t.expected_output) });
  }
  return { results };
}
function showTests(box, tests, results) {
  box.innerHTML = `<h2>Résultats des tests</h2><p><b>${results.filter((r) => r.ok).length} / ${tests.length}</b> réussis</p><div class="wrap"><table>
    <tr><th>Test</th><th>Entrée</th><th>Attendu</th><th>Obtenu</th><th></th></tr>${tests.map((t, i) => {
      const r = results[i]; if (!r) return "";
      if (r.tle) return `<tr><td colspan="5"><b>Temps dépassé (boucle infinie ?)</b></td></tr>`;
      if (t.hidden) return `<tr><td>Test caché ${i + 1}</td><td colspan="3" class="muted">—</td><td>${r.ok ? "✅" : "❌"}</td></tr>`;
      const err = r.re ? "\n" + String(r.error || "").trim().split("\n").slice(-2).join("\n") : "";
      return `<tr><td>${i + 1}</td><td><pre class="codeblock">${esc(t.input)}</pre></td><td><pre class="codeblock">${esc(t.expected_output)}</pre></td>
        <td><pre class="codeblock">${esc(r.got)}${esc(err)}</pre></td><td>${r.ok ? "✅" : "❌"}</td></tr>`;
    }).join("")}</table></div>`;
}
const pyDown = () => `<div class="verdict warn"><b>Moteur Python indisponible</b> (connexion au CDN impossible). Réessayez : cette tentative n'est pas comptée.</div>`;
async function testVisible(ex) {
  const box = $("#runbox"); box.innerHTML = `<p class="muted">Exécution… (le premier chargement de Pyodide prend 10-20 s)</p>`;
  const tests = ex.evaluation.test_cases;
  const r = await runTests($("#code").value, tests);
  r.loadFailed ? (box.innerHTML = pyDown()) : showTests(box, tests, r.results);
}

/* ---------------- Soumission ---------------- */
function isEmpty(ex) {
  const ev = ex.evaluation;
  if (ev.method === "unit_tests") return !$("#code").value.trim();
  if (ev.method === "order_match") return false;
  const a = collect(ex);
  return ex.type === "mcq" ? ![].concat(a).filter(Boolean).length : Object.values(a).every((v) => !String(v).trim());
}
async function submit(ex) {
  const btn = $("#go"); btn.disabled = true;
  try {
    if (isEmpty(ex)) { $("#runbox").innerHTML = `<div class="verdict warn">Aucune réponse : complétez l'exercice avant de soumettre (cette tentative n'est pas comptée).</div>`; return; }
    const n = C.attempts(S.journal, ex.id).length + 1;
    let verdict, tests;
    if (ex.evaluation.method === "unit_tests") {
      tests = [...ex.evaluation.test_cases, ...(ex.evaluation.hidden_test_cases || []).map((t) => ({ ...t, hidden: true }))];
      $("#runbox").innerHTML = `<p class="muted">Exécution des tests…</p>`;
      const r = await runTests($("#code").value, tests);
      if (r.loadFailed) { $("#runbox").innerHTML = pyDown(); return; } // pas de tentative consommée
      verdict = r.timedOut ? "TLE" : r.results.some((x) => x.re) ? (r.results.some((x) => /SyntaxError|IndentationError/.test(x.error || "")) ? "CE" : "RE") : r.results.every((x) => x.ok) ? "AC" : "WA";
      showTests($("#runbox"), tests, r.results);
      tests = { tests, results: r.results };
    } else verdict = C.checkAnswer(ex, collect(ex)).ok ? "AC" : "WA";
    const points = verdict === "AC" ? C.pointsFor(n, ex.points) : 0;
    await addEntry({ type: "attempt", exId: ex.id, attemptNo: n, verdict, points });
    last = { id: ex.id, user: S.user.pseudo, verdict, points, n, closed: verdict === "AC" || n >= C.MAX_ATTEMPTS, tests };
    if (cloud.enabled()) { const s = stats(); cloud.sync(S.user, S.journal, { balance: s.balance, solved: s.solved, grade: s.grade }).catch(console.warn); }
    refresh();
  } finally { btn.disabled = false; }
}

/* Écran de résultat quand l'exercice est clos : on passe au suivant */
function result(l) {
  const ex = B.byId[l.id], ok = l.verdict === "AC", more = C.currentIndex(S.journal, B.seq) < B.seq.length;
  app().innerHTML = `<h1>${esc(ex.title)}</h1>
    <div class="verdict ${ok ? "ok" : "ko"}"><b>${ok ? `Bravo ! +${pts(l.points)} point(s)` : "Exercice terminé sans point"}</b>
      <div class="small muted">${ok ? `Réussi à la tentative ${l.n}.` : `${C.MAX_ATTEMPTS} tentatives utilisées : étudiez le corrigé ci-dessous.`}</div></div>
    ${corrige(ex)}
    <p>${more ? `<button class="primary" id="next">Exercice suivant →</button>` : `<button class="primary" id="next">Terminer</button>`}</p>`;
  $("#next").onclick = () => { last = null; location.hash = "#/practice"; refresh(); };
}

const fmt = (v, ind = "") => v == null || v === "" ? "" : Array.isArray(v) ? v.map((x) => (x && typeof x === "object" ? fmt(x, ind) : `${ind}• ${x}`)).filter(Boolean).join("\n")
  : typeof v === "object" ? Object.entries(v).filter(([, x]) => x != null && x !== "").map(([k, x]) => (typeof x === "object" ? `${ind}${k} :\n${fmt(x, ind + "  ")}` : `${ind}${k} : ${x}`)).join("\n") : `${ind}${v}`;
const corrige = (ex) => {
  const s = ex.solution || {}, a = s.answer;
  return `<div class="flash"><b>Corrigé</b><p>${esc(s.explanation || "")}</p>
    ${a != null ? `<pre class="codeblock">${esc(fmt(a))}</pre>` : ""}
    ${ex.content?.expected_table ? `<pre class="codeblock">${esc(JSON.stringify(ex.content.expected_table, null, 1))}</pre>` : ""}
    ${s.code ? `<pre class="codeblock">${esc(s.code)}</pre>` : ""}</div>`;
};

/* Revoir un exercice clos (lecture seule, aucun point) */
export function review(id) {
  if (!needAuth()) return;
  const ex = B.byId[id];
  if (!ex || !C.isClosed(S.journal, id)) { location.hash = "#/practice"; return; }
  app().innerHTML = `<div class="crumbs"><a href="#/path">← Mon parcours</a></div><h1>${esc(ex.title)}</h1><p>${badges(ex)}</p>
    <p class="pre">${esc(ex.statement)}</p>${ex.content?.code ? `<pre class="codeblock">${esc(ex.content.code)}</pre>` : ""}
    <p class="muted small">Exercice terminé : consultation seule, sans points.</p>${corrige(ex)}`;
}

/* ---------------- Classement & enseignant ---------------- */
async function loadAll() {
  if (cloud.enabled()) {
    try { return { rows: (await cloud.leaderboard()).map((p) => ({ pseudo: p.pseudo, mat: p.matricule, pts: +p.points, solved: +p.validated, grade: p.grade })),
      attempts: (await cloud.attempts()).map((a) => ({ who: a.matricule, exId: a.ex_id, verdict: a.verdict, ts: new Date(a.ts).getTime() })), remote: true }; }
    catch (e) { console.warn(e); }
  }
  const rows = [], attempts = [];
  for (const a of await db.all("accounts")) {
    const j = await db.byPseudo(a.pseudo), pts = C.sum(j);
    rows.push({ pseudo: a.pseudo, mat: a.matricule, pts, solved: B.seq.filter((e) => C.status(j, e.id) === "solved").length, grade: C.gradeFor(pts, B.ref) });
    j.filter((e) => e.type === "attempt").forEach((e) => attempts.push({ who: a.pseudo, exId: e.exId, verdict: e.verdict, ts: e.ts }));
  }
  return { rows: rows.sort((a, b) => b.pts - a.pts), attempts: attempts.sort((a, b) => b.ts - a.ts), remote: false };
}
const rankTable = (rows, mat) => `<div class="wrap"><table><tr><th class="num">Rang</th><th>Pseudo</th>${mat ? "<th>Matricule</th>" : ""}<th>Grade</th><th class="num">Points</th><th class="num">Validés</th></tr>
  ${rows.map((r, i) => `<tr><td class="num">${i + 1}</td><td><b>${esc(r.pseudo)}</b></td>${mat ? `<td>${esc(r.mat)}</td>` : ""}<td>${esc(r.grade)}</td><td class="num">${pts(r.pts)}</td><td class="num">${r.solved}</td></tr>`).join("") || `<tr><td colspan="6" class="muted">Aucun compte.</td></tr>`}</table></div>`;

export async function leaderboard() {
  const d = await loadAll();
  app().innerHTML = `<h1>Classement</h1><p class="muted small">${d.remote ? "Tous les étudiants synchronisés." : "Comptes de cet appareil."}</p>${rankTable(d.rows)}`;
}
export async function teacher() {
  if (CONFIG.TEACHER_CODE && sessionStorage.aqT !== CONFIG.TEACHER_CODE) {
    if (prompt("Code enseignant") !== CONFIG.TEACHER_CODE) { location.hash = "#/home"; return; }
    sessionStorage.aqT = CONFIG.TEACHER_CODE;
  }
  const d = await loadAll(), fails = {};
  d.attempts.filter((a) => a.verdict !== "AC").forEach((a) => (fails[a.exId] = (fails[a.exId] || 0) + 1));
  const worst = Object.entries(fails).sort((a, b) => b[1] - a[1]).slice(0, 10);
  app().innerHTML = `<h1>Enseignant <span class="muted small">(lecture seule)</span></h1>
    <p class="muted small">${d.remote ? "Données Supabase." : "Données de cet appareil."} ${d.rows.length} étudiant(s).</p>
    <h2>Classement</h2>${rankTable(d.rows, true)}
    <h2>Activité récente</h2><div class="wrap"><table><tr><th>Quand</th><th>Étudiant</th><th>Exercice</th><th>Résultat</th></tr>
    ${d.attempts.slice(0, 15).map((a) => `<tr><td>${when(a.ts)}</td><td>${esc(a.who)}</td><td>${esc(B.byId[a.exId]?.title || a.exId)}</td><td>${VERDICTS[a.verdict] || a.verdict}</td></tr>`).join("")}</table></div>
    <h2>Exercices les plus échoués</h2><div class="wrap"><table>${worst.map(([id, n]) => `<tr><td>${esc(B.byId[id]?.title || id)}</td><td class="num">${n}</td></tr>`).join("") || `<tr><td class="muted">Aucun échec.</td></tr>`}</table></div>`;
}

/* ---------------- Réglages : sauvegarde / synchronisation ---------------- */
export function settings() {
  if (!needAuth()) return;
  app().innerHTML = `<h1>Réglages</h1><h2>Sauvegarde</h2>
    <p><button id="exp">Exporter ma progression</button> <label class="btn">Importer<input type="file" id="imp" accept=".json" hidden></label></p>
    <h2>Synchronisation en ligne</h2><p class="muted small">${cloud.enabled() ? "Supabase configuré." : "Non configurée (voir README)."}</p>
    ${cloud.enabled() ? `<p><button id="test">Tester la connexion</button> <button id="sync">Synchroniser maintenant</button></p>` : ""}<p id="m" class="small"></p>`;
  $("#exp").onclick = () => {
    const a = Object.assign(document.createElement("a"), { download: `algoquest-${S.user.pseudo}.json`, href: URL.createObjectURL(new Blob([JSON.stringify({ account: S.user, journal: S.journal })], { type: "application/json" })) });
    a.click();
  };
  $("#imp").onchange = async (e) => {
    try {
      const d = JSON.parse(await e.target.files[0].text());
      if (!d.account || !Array.isArray(d.journal)) throw new Error("fichier invalide");
      if (!(await db.get("accounts", d.account.matricule))) await db.put("accounts", d.account);
      const have = new Set((await db.byPseudo(d.account.pseudo)).map((x) => `${x.type}|${x.ts}`));
      for (const x of d.journal) if (!have.has(`${x.type}|${x.ts}`)) { delete x.id; await db.put("entries", x); }
      await setSession(d.account); refresh();
    } catch (err) { alert("Import impossible : " + err.message); }
  };
  const m = (t) => ($("#m").textContent = t);
  if ($("#test")) {
    $("#test").onclick = () => cloud.ping().then(() => m("Connexion Supabase OK."), (e) => m("Échec : " + e.message));
    $("#sync").onclick = async () => { try { m("Synchronisation en cours..."); const s = stats(); const data = await cloud.sync(S.user, S.journal, { balance: s.balance, solved: s.solved, grade: s.grade }); m(`Synchronisation réussie ! ${data.profiles.length} étudiants récupérés. ${data.attempts.length} tentatives récupérées.`); } catch (e) { m("Échec de synchronisation : " + e.message); } };
  }
}
