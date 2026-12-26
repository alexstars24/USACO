import {byLesson,byTask,lessonOf,papers} from '../course/index.js';
import {alignPages,fresh} from './common.js';

const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const entries=(obj,valid)=>record(obj)&&Object.values(obj).every(valid);
const text=x=>typeof x==='string';
const integer=Number.isSafeInteger;
const optional=(x,keys,fn)=>keys.every(k=>x[k]===undefined||fn(x[k]));
function draftData(d){
  return record(d)&&optional(d,['code','checked','input','notes'],text)&&
    optional(d,['issue'],x=>record(x)&&optional(x,['out','error','message'],text)&&optional(x,['line','diff'],integer))&&
    optional(d,['round'],integer)&&
    optional(d,['hint'],v=>integer(v)&&v>=0&&v<=2)&&optional(d,['lastScore','failure','firstTime','lastTime'],integer)&&
    optional(d,['started','retry','assisted','best','passed'],b=>typeof b==='boolean')&&
    (d.history===undefined||Array.isArray(d.history)&&d.history.every(h=>
      record(h)&&integer(h.time)&&text(h.code)&&optional(h,['round'],integer)&&(h.saved===true||integer(h.count))));
}
function sessionData(e){
  const paper=papers.find(p=>p.id===e?.paper);
  return record(e)&&paper&&JSON.stringify(e.ids)===JSON.stringify(paper.ids)&&
    [e.start,e.end,e.finished].every(integer)&&e.start<=e.finished&&e.finished<=e.end&&
    entries(e.drafts,d=>draftData(d)&&(d.checked===undefined||integer(d.firstTime)&&integer(d.lastScore)))&&
    entries(e.review,r=>record(r)&&optional(r,['mark','note'],text));
}
// Only the site's own versioned progress format is accepted, never an in-progress timed session.
export function restoreBackup(json){
  const {app,data:s}=JSON.parse(json);
  if(!['usaco-workbook','usaco-bronze'].includes(app)||!record(s)||s.version!==1||s.active||!['zh','en'].includes(s.lang)||
    typeof s.dark!=='boolean'||!optional(s,['width','deck'],Number.isFinite)||
    s.walks!==undefined&&!entries(s.walks,x=>integer(x)&&x>=1)||!entries(s.quiz,integer)||!entries(s.pages,integer)||!entries(s.done,b=>typeof b==='boolean')||
    !optional(s,['diagnostic'],x=>entries(x,integer))||
    !entries(s.scroll,Number.isFinite)||!entries(s.drafts,draftData)||
    !entries(s.archive,a=>record(a)&&optional(a,['used'],x=>typeof x==='boolean')&&optional(a,['note'],text)&&optional(a,['result'],x=>[0,1,2,3].includes(x)))||
    !Array.isArray(s.exams)||!s.exams.every(sessionData)||!text(s.last))throw Error('Invalid backup');
  const route=s.last.match(/^(learn|task)\/([\w.-]+)(?:\/(\d+))?$/);
  const m=byTask(route?.[2]);
  if(!route||!(route[1]==='learn'?byLesson(route[2]):m)||m?.exam&&!s.exams.some(e=>e.start===Number(route[3])&&e.ids.includes(m.id)))throw Error('Unknown route');
  if(s.course!==undefined&&s.course!==''){
    const c=text(s.course)&&s.course.match(/^(learn|task)\/([\w.-]+)$/);
    if(!c||!(c[1]==='learn'?byLesson(c[2]):lessonOf(c[2])))throw Error('Unknown lesson');
  }
  alignPages(s);
  const next=fresh();
  for(const key of Object.keys(next))if(Object.hasOwn(s,key))next[key]=s[key];
  return next;
}
