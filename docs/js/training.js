import {$,$$,t,fmt,prose,esc,icon,action,retry,modal,ext,state,save,status,download,confirmBox,stamp,reviewKey,archiveResults as results} from './common.js';
import {chapters,lessons,tasks,extraProblems,byLesson,byTask,sourceURL,stages,papers} from '../course/index.js';
import {divisionPicker} from './contest.js';
import {restoreBackup} from './backup.js';
import {diagnosticStats} from './diagnostic.js';
const item=(link,label,side='',cls='')=>`<a class="listitem ${cls}" href="#${link}">${label}${side?`<span>${side}</span>`:''}</a>`;
function lessonItem(id){
  const l=byLesson(id);if(!l)return '';
  return item('learn/'+id,`<div><span class="number">${id}</span>${fmt(l.title)}</div>`,state.done[id]?icon('check',15):'',state.course==='learn/'+id?'current':'');
}
function taskItem(m){
  const d=state.drafts[m.id],old=m.official&&state.archive[m.official];
  const recorded=old?.result&&!d?.retry;
  const label=recorded?results[old.result]:d?.started?status(m.id):old?.used||old?.note?'练习中|In progress':'';
  return item('task/'+m.id,fmt(m.title),fmt(label));
}
function curriculum(){
  const chapterLinks=chapters.map(({id,name})=>{
    const list=lessons.filter(l=>l.ch===id);
    const rows=list.map(l=>{
      const m=byTask(l.task);
      if(!m)return lessonItem(l.id);
      const label=m.official||m.subtask?t('USACO 真题|USACO problem'):t('本课练习|Exercise');
      return lessonItem(l.id)+item('task/'+m.id,`<div>${fmt(m.title)}</div>`,state.drafts[m.id]?.best?icon('check',15):label,state.course==='task/'+m.id?'nested current':'nested');
    }).join('');
    if(!rows)return '';
    if(!id)return rows;
    return `<details><summary>${id}. ${fmt(name)}</summary>${rows}</details>`;
  });
  const {answered,correct,total}=diagnosticStats();
  const diagSide=answered===total&&correct===total?icon('check',15):answered?`${correct}/${total}`:t('可选|Optional');
  const diagRow=item('diagnostic',t('前置基础自检|Diagnostic test'),diagSide,'diag-entry');
  return diagRow+stages.map((label,i)=>{
    const list=chapters.filter(c=>c.stage===i).map(c=>chapterLinks[c.id]).join('');
    return `<details class="stage"><summary>${fmt(label)}</summary>${list}</details>`;
  }).join('');
}
const paperTitle=e=>{const p=papers.find(p=>p.id===e.paper);return p.division+' · '+t(p.name)};
function practice(){
  divisionPicker('课外真题|Extra problems',division=>{
    const pool=extraProblems(division);
    const pending=pool.filter(m=>{
      const d=state.drafts[m.id],a=state.archive[m.official];
      return !d?.passed&&(d?.retry||![1,2].includes(a?.result));
    });
    const started=m=>{
      const d=state.drafts[m.id],a=state.archive[m.official];
      return d?.started||a?.used||a?.result||a?.note;
    };
    const next=pending.find(m=>state.last==='task/'+m.id)||pending.find(started)||pending[0];
    // Keep a single entry per problem, with unfinished work in reach on open.
    const rows=pool.filter(m=>m!==next).map(taskItem).join('');
    const prompt=next?item('task/'+next.id,fmt(next.title),
      started(next)?t('继续 →|Resume →'):t('从这里开始 →|Start here →'),'suggested'):'';
    return `<div class="mixed-list">${prompt}${rows}</div>`;
  });
}
function progress(){
  const list=tasks.filter(m=>!m.exam&&state.drafts[m.id]?.started);
  const solved=list.filter(m=>state.drafts[m.id].best).length;
  const count=lessons.filter(l=>state.done[l.id]).length;
  const onSite=tasks.filter(m=>m.official&&!m.exam).map(m=>[m.official,m.title]);
  const official=onSite.filter(([id])=>state.archive[id]?.result);
  return `<p>${t(`答对了 ${count} / ${lessons.length} 课的自测，${solved} 道练习通过了本地检查。|${count} of ${lessons.length} lesson checks correct. ${solved} problems passed local tests.`)}</p>
    ${state.exams.length?`<h3>${t('模拟复盘|Mock reviews')}</h3>${state.exams.map(e=>item('review/'+e.start,fmt(paperTitle(e)),stamp(e.start))).join('')}`:''}
    ${list.length||state.exams.length?item('retry',t('选一道题从头重做|Retry a problem from blank'),'→'):''}
    ${official.length?`<details><summary>${t('官方练习记录|USACO practice log')}</summary>${official.map(([id,title])=>`<div class="listitem">${ext(sourceURL(id),title)}<span>${fmt(results[state.archive[id].result])}</span></div>`).join('')}</details>`:''}
    ${list.length?`<h3>${t('练习记录|Attempts')}</h3>${list.sort((a,b)=>(state.drafts[b.id].lastTime||0)-(state.drafts[a.id].lastTime||0)).map(taskItem).join('')}`:''}
    <h3>${t('备份|Backup')}</h3><p>${t('进度、代码和笔记只保存在这个浏览器。换设备或清除网站数据前，请先导出。|Progress, code and notes live in this browser. Export before switching devices or clearing site data.')}</p>
    <div class="actions"><button class="btn ghost" id="export">${t('导出|Export')}</button><button class="btn ghost" id="import">${t('导入|Import')}</button><input type="file" id="file" accept=".json" hidden></div>
    <details class="entry"><summary>${t('课程来源|Course sources')}</summary>${[['https://usaco.guide/bronze','USACO Guide · Bronze'],['https://usaco.guide/silver','USACO Guide · Silver'],['https://usaco.guide/general/practicing','How to Practice'],['https://usaco.guide/general/contest-strategy','Contest Strategy'],['https://usaco.org/index.php?page=training','USACO · Archive'],['https://usaco.org/','USACO · Schedule'],['https://usaco.org/index.php?page=instructions','USACO · Rules']].map(([url,s])=>`<p>${ext(url,s)}</p>`).join('')}</details>`;
}
function retries(){
  const pool=[];
  for(const e of state.exams)for(const id of e.ids){
    const m=byTask(id),d=e.drafts[id],key=reviewKey(e.start,id),later=state.drafts[key];
    const result=later?.passed?t(status(key)):d?.checked?d.lastScore+'/'+m.cases.length:t('未提交|No submission');
    const rank=later?.passed?(later.assisted?1:2):d?.passed?2:0;
    pool.push({m,e,rank,label:`${m.division} · ${stamp(e.start)} · ${result}`});
  }
  for(const m of tasks){
    const d=state.drafts[m.id];
    if(!m.exam&&d?.started)pool.push({m,rank:d.passed?d.assisted?1:2:0,label:t(status(m.id))});
  }
  pool.sort((a,b)=>a.rank-b.rank);
  const body=pool.map(({m,label},i)=>`<button class="listitem" data-reset="${i}">${fmt(m.title)}<span>${esc(label)}</span></button>`).join('');
  const dlg=modal('从头重做|Retry from blank',body||prose('做过的题会出现在这里。|Your attempted problems will appear here.')+item('practice',t('选择一道题|Choose a problem'),'→'),'drawer');
  action(dlg,'reset',i=>retry(pool[i].m,pool[i].e));
}
function backups(){
  $('#export').onclick=()=>download('usaco-progress.json',JSON.stringify({app:'usaco-workbook',data:state}),'application/json');
  $('#import').onclick=()=>$('#file').click();
  $('#file').onchange=async e=>{
    const file=e.target.files[0];if(!file)return;
    e.target.value='';
    try{
      const s=restoreBackup(await file.text());
      confirmBox('载入备份？|Load backup?', '备份会替换本机进度。希望保留当前内容的话请先导出。|This replaces local progress. Export first if you want to keep it.', '导入|Import',()=>{
        const previous={...state};Object.assign(state,s);
        if(!save()){Object.assign(state,previous);return}
        history.replaceState(null,'','#'+s.last);location.reload();
      });
    }catch{alert(t('无法读取这份备份。请使用本站导出的 JSON 文件。|Invalid backup. Choose the JSON file exported by this site.'))}
  };
}
export function menu(key){
  if(key==='menu'){
    const dlg=modal('课程目录|Course outline',curriculum(),'drawer');
    const current=$('.current',dlg);
    if(current){
      current.setAttribute('aria-current','page');
      for(const group of $$('details',dlg))if(group.contains(current))group.open=true;
      current.scrollIntoView({block:'center',behavior:'instant'});
    }
    return;
  }
  if(key==='retry'){retries();return}
  if(key==='practice'){practice();return}
  modal('进度与复盘|Progress and review',progress(),'drawer');
  backups();
}

// Home is a table of contents. The root URL always reopens the working page.
export function home(){
  const [,kind,id]=state.last.match(/(learn|task)\/([\w.-]+)/)||[];
  const current=kind==='task'?byTask(id):byLesson(id)||lessons[0];
  const section=(label,href)=>`<a href="#${href}" class="home-link">${fmt(label)}${icon('arrow',16)}</a>`;
  const start=!state.course&&state.last==='learn/0.1'&&!state.drafts['lesson-0.1']?.started;
  $('#app').innerHTML=`<div class="home-body">
    <a class="continue-row" href="#${esc(state.last)}"><h1>${kind==='learn'?esc(id)+' &nbsp; ':''}${fmt(current?.title||lessons[0].title)}</h1>
      <span class="primary-btn">${t(start?'开始 →|Start →':'继续 →|Continue →')}</span></a>
    <div class="home-cols"><section><h2>${t('课程|Course')}</h2>${curriculum()}</section><section><h2>${t('自主练习|Practice')}</h2>
      ${section('课外真题|Extra problems','practice')}
      ${section('整卷限时模拟|Timed mock contests','mock')}
      ${section('进度与复盘|Progress and review','progress')}
    </section></div>
  </div>`;
  $('#app').scrollTop=0;
}
