// Runs learner-authored Python locally. Each test has new globals and text streams.
const root = new URL('../vendor/python/', self.location.href).href;
const harness = String.raw`
import sys, io, json, traceback, builtins, contextlib, reprlib

def _failure(ex):
    frames = [f for f in traceback.extract_tb(ex.__traceback__) if f.filename == 'main.py']
    line = getattr(ex, 'lineno', None) or (frames[-1].lineno if frames else None)
    return {'error': type(ex).__name__, 'line': line, 'message': str(ex)[:800]}

def _run_task(source, cases, trace):
    class Output(io.StringIO):
        def write(self, value):
            if self.tell() + len(value) > 2097152:
                raise RuntimeError('Output limit: 2097152 characters')
            return super().write(value)

    def snapshot(frame, event, arg):
        if frame.f_code.co_filename != 'main.py':
            return None
        if event == 'line':
            if len(steps) >= 240:
                sys.settrace(None)
                return None
            values = []
            for k, value in frame.f_locals.items():
                if not k.startswith('__') and not callable(value):
                    values.append(f'{k} = {reprlib.repr(value)}')
                    if len(values) >= 12:
                        break
            steps.append([frame.f_lineno, values, out.getvalue()[-512:]])
        return snapshot

    try:
        program = compile(source, 'main.py', 'exec')
    except BaseException as ex:
        return json.dumps([_failure(ex)] * len(cases))
    results = []
    for data in cases:
        out, err = Output(), Output()
        steps = []
        old = sys.stdin
        try:
            sys.stdin = io.StringIO(data + ('\n' if data and not data.endswith('\n') else ''))
            with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
                try:
                    if trace:
                        sys.settrace(snapshot)
                    exec(program, {'__name__': '__main__', '__file__': 'main.py', '__builtins__': vars(builtins).copy()})
                except SystemExit as ex:
                    if ex.code not in (0, None):
                        raise
                finally:
                    sys.settrace(None)
            results.append({'out': out.getvalue(), 'err': err.getvalue(), 'steps': steps})
        except BaseException as ex:
            failure = _failure(ex)
            if trace:
                failure.update(steps=steps, out=out.getvalue()[-512:])
            results.append(failure)
        finally:
            sys.stdin = old
    return json.dumps(results, ensure_ascii=True)
`;
let py;
self.onmessage = async ({data}) => {
  try {
    if (!py) {
      importScripts(root + 'pyodide.js');
      py = await loadPyodide({ indexURL: root, fullStdLib: false });
      py.runPython(harness);
    }
    self.postMessage({type:'ready'});
    py.globals.set('_source', data.source);
    py.globals.set('_tests', JSON.stringify(data.inputs));
    py.globals.set('_trace', Boolean(data.trace));
    const result = py.runPython('_run_task(_source, json.loads(_tests), _trace)');
    self.postMessage({type:'result', results:JSON.parse(result)});
  } catch (error) {
    self.postMessage({type:'failure', error:String(error)});
  }
};
