// Point d'entrée : routeur + en-tête.
import { loadBank } from "./bank.js";
import { S, loadSession, clearSession, applyPenalty } from "./store.js";
import * as V from "./views.js";

const ROUTES = [
  [/^#\/?$|^#\/home$/, () => V.home()],
  [/^#\/auth$/, () => V.auth()],
  [/^#\/courses$/, () => V.courses()],
  [/^#\/course\/([\w-]+)$/, (m) => V.course(m[1])],
  [/^#\/practice$/, () => V.practice()],
  [/^#\/path$/, () => V.path()],
  [/^#\/review\/([\w-]+)$/, (m) => V.review(m[1])],
  [/^#\/leaderboard$/, () => V.leaderboard()],
  [/^#\/teacher$/, () => V.teacher()],
  [/^#\/settings$/, () => V.settings()],
];
const NAV = [["#/home", "Accueil"], ["#/courses", "Cours"], ["#/practice", "S'exercer"], ["#/path", "Parcours"], ["#/leaderboard", "Classement"]];

function header() {
  const h = location.hash || "#/home", st = S.user && V.stats();
  document.getElementById("topnav").innerHTML = `<a class="brand" href="#/home">ALGO<span>QUEST</span></a>
    <nav>${NAV.map(([href, l]) => `<a href="${href}" class="${h === href || (href === "#/courses" && h.startsWith("#/course/")) ? "on" : ""}">${l}</a>`).join("")}</nav>
    <div class="user">${S.user ? `<b>${V.esc(S.user.pseudo)}</b> · ${Math.round(st.balance * 100) / 100} pts · ${V.esc(st.grade)} · <a href="#/settings">réglages</a> · <a href="#" id="out">déconnexion</a>`
      : `<a class="btn" href="#/auth">Connexion / Inscription</a>`}</div>`;
  document.getElementById("out")?.addEventListener("click", async (e) => { e.preventDefault(); await clearSession(); location.hash = "#/home"; render(); });
}

async function render() {
  applyPenalty();
  header();
  const h = location.hash || "#/home";
  for (const [re, fn] of ROUTES) {
    const m = h.match(re);
    if (m) { try { await fn(m); } catch (e) { document.getElementById("app").innerHTML = `<div class="verdict ko">Erreur : ${V.esc(e.message)}</div>`; } scrollTo(0, 0); return; }
  }
  document.getElementById("app").innerHTML = `<h1>Page introuvable</h1><a href="#/home">Accueil</a>`;
}
window.addEventListener("hashchange", render);
window.addEventListener("aq:refresh", render);

(async () => {
  try { await loadBank(); await loadSession(); await render(); }
  catch (e) { document.getElementById("app").innerHTML = `<div class="verdict ko"><b>Démarrage impossible.</b> ${V.esc(e.message)}<br>
    Servez le dossier via un serveur local (<code>python3 -m http.server 8080</code>) — l'ouverture directe du fichier ne fonctionne pas.</div>`; }
})();
