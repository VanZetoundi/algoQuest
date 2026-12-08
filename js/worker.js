// Worker Pyodide : exécute un programme Python avec une entrée standard simulée.
const BASE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
const SETUP = String.raw`
import sys, io, json, builtins, traceback
class _AQ: lines = []; idx = 0
def _aq_input(prompt=''):
    if _AQ.idx < len(_AQ.lines):
        v = _AQ.lines[_AQ.idx]; _AQ.idx += 1; return v
    raise EOFError('plus de donnees sur l entree standard')
builtins.input = _aq_input
def _aq_run(src, stdin):
    lines = stdin.split('\n')
    while lines and lines[-1] == '': lines.pop()
    _AQ.lines = lines; _AQ.idx = 0
    buf = io.StringIO(); old = sys.stdout; sys.stdout = buf
    ok = True; err = None
    try:
        exec(compile(src, 'solution', 'exec'), {'__name__': '__main__'})
    except SystemExit:
        pass
    except BaseException:
        ok = False; err = traceback.format_exc(limit=4)
    finally:
        sys.stdout = old
    return json.dumps({'ok': ok, 'output': buf.getvalue(), 'error': err})
`;
let py;
async function boot() {
  if (!py) { importScripts(BASE + "pyodide.js"); py = await loadPyodide({ indexURL: BASE }); py.runPython(SETUP); }
  return py;
}
self.onmessage = async ({ data: { id, code, input } }) => {
  try {
    const p = await boot();
    p.globals.set("_c", code); p.globals.set("_i", input);
    self.postMessage({ id, ...JSON.parse(p.runPython("_aq_run(_c, _i)")) });
  } catch (e) {
    self.postMessage({ id, ok: false, output: "", error: String(e), loadError: /importScripts|fetch|Network|loadPyodide/i.test(String(e)) });
  }
};
