// Client du worker Pyodide. Timeout 20 s par test (le worker est recréé après un dépassement).
let w, seq = 0;
const pending = new Map();
const worker = () => (w ??= Object.assign(new Worker("js/worker.js"), {
  onmessage: (e) => { const f = pending.get(e.data.id); if (f) { pending.delete(e.data.id); f(e.data); } },
}));
export function run(code, input, ms = 20000) {
  return new Promise((res) => {
    const id = ++seq;
    const t = setTimeout(() => { pending.delete(id); w?.terminate(); w = null; res({ ok: false, output: "", timedOut: true }); }, ms);
    pending.set(id, (d) => { clearTimeout(t); res(d); });
    worker().postMessage({ id, code, input });
  });
}
/* Précharge Pyodide (premier chargement : 10-20 s) sans risquer un faux dépassement. */
export const warmup = () => run("pass", "", 120000);
