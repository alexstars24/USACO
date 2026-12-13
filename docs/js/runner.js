let worker, current,engine;
export function stop(reason = 'stopped') {
  if (!current) return;
  const job = current;
  current = null;
  clearTimeout(job.timer);
  worker?.terminate(); worker = null;
  job.reject(new Error(reason));
}
export const running = () => Boolean(current);
export function execute(source, inputs, onReady=()=>{}, trace=false,language='py',onCompile=()=>{}) {
  return new Promise((resolve, reject) => {
    if (current) return reject(new Error('busy'));
    if(engine!==language){worker?.terminate();worker=null;engine=language}
    if (!worker) worker = new Worker(new URL(language==='cpp'?'./cpp-worker.js':'./python-worker.js', import.meta.url));
    const job = {reject, timer: setTimeout(() => stop('network'), 90000)};
    current = job;
    worker.onerror = () => stop('network');
    worker.onmessage = ({data}) => {
      if (current !== job) return;
      clearTimeout(job.timer);
      if(data.type==='compiling'){
        job.timer=setTimeout(()=>stop('compileTimeout'),35000);onCompile();
      } else if (data.type === 'ready') {
        job.timer = setTimeout(() => stop('timeout'), 7000);
        onReady();
      } else if (data.type === 'result') {
        current = null; resolve(data.results);
      } else if (data.type === 'failure') {
        console.warn(data.error); stop('network');
      }
    };
    worker.postMessage({source, inputs, trace});
  });
}
