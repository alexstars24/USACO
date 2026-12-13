import {$,$$,t,fmt,prose,esc,icon,action,retry,modal,ext,state,save,status,download,confirmBox,stamp,reviewKey,archiveResults as results} from './common.js';
import {chapters,lessons,tasks,byLesson,byTask,sourceURL,stages,library,papers} from '../course/index.js';
import {mockList} from './contest.js';
import {restoreBackup} from './backup.js';
const tabs={menu:'课程|Lessons',practice:'练习|Practice',progress:'进度|Progress'};
const item=(link,label,side='',cls='')=>`<a class="listitem ${cls}" href="#${link}">${label}${side?`<span>${side}</span>`:''}</a>`;
function lessonItem(id){
  const l=byLesson(id);if(!l)return '';
  return item('learn/'+id,`<div><span class="number">${id}</span>${fmt(l.title)}</div>`,state.done[id]?icon('check',15):'',state.course==='learn/'+id?'current':'');
}
function taskItem(m){
  const d=state.drafts[m.id],old=m.official&&state.archive[m.official];
  const label=d?.started?status(m.id):old?.result?results[old.result]:old?.used||old?.note?'练习中|In progress':'';
  return item('task/'+m.id,fmt(m.title),fmt(label));
}
function curriculum(index=false){
  const stage=c=>`<h3>${c}</h3>`;
  const chapterLinks=chapters.map(({id,name})=>{
    const list=lessons.filter(l=>l.ch===id),current=list.some(l=>state.course==='learn/'+l.id||l.task&&state.course==='task/'+l.task);
    const rows=list.map(l=>lessonItem(l.id)+(l.task&&byTask(l.task)?item('task/'+l.task,`<div>${fmt(byTask(l.task).title)}</div>`,state.drafts[l.task]?.best?icon('check',15):t('本课练习|Exercise'),state.course==='task/'+l.task?'nested current':'nested'):'')).join('');
    if(!rows)return '';
    const head=id?`${id}. ${fmt(name)}`:t('读题、写程序与测试|Reading, coding and testing');
    if(index&&!id)return rows;
    return `<details ${current?'open':''}><summary>${head}</summary>${rows}</details>`;
  });
  return stages.map((label,i)=>{
    const list=chapters.filter(c=>c.stage===i).map(c=>chapterLinks[c.id]).join('');
    return index?`<details class="stage"><summary>${fmt(label)}</summary>${list}</details>`:stage(fmt(label))+list;
  }).join('');
}
const paperTitle=e=>{const p=papers.find(p=>p.id===e.paper);return p.division+' · '+t(p.name)};
function externalEntry([id,title,hint,review]){
  const a=state.archive[id]||{};
  return `<details class="entry" data-entry="${id}"><summary>${esc(title)} <span>${a.result?fmt(results[a.result]):''}</span></summary>
    ${ext(sourceURL(id),'官方题目与评测|USACO problem and judge')}
    <details data-hint="${id}"><summary>${t('提示|Hint')}</summary>${prose(hint)}</details>
    <details><summary>${t('复盘|Review')}</summary>${prose(review)}
    <textarea rows="3" data-external-note="${id}" aria-label="${t('笔记|Notes')}">${esc(a.note)}</textarea></details>
    <select data-official="${id}" aria-label="${esc(title)}">${results.map((s,i)=>`<option value="${i}" ${a.result===i?'selected':''}>${t(s)}</option>`).join('')}</select>
    <p class="assisted" ${a.used?'':'hidden'}>${t('本次已看提示。|Hint used on this attempt.')} <button data-fresh="${id}" class="textlink">${t('重新尝试|Try again')}</button></p>
    </details>`;
}
function practice(){
  const current=lessons.find(l=>state.last.endsWith('learn/'+l.id)||l.task&&state.last.endsWith('task/'+l.task));
  const advanced=current?.ch>=13||byTask(state.last.split('/')[1])?.division==='Silver';
  const group=(division,open)=>{
    const problems=tasks.filter(m=>m.division===division&&!m.exam&&m.official&&!m.mixed);
    const mixed=tasks.filter(m=>m.division===division&&m.mixed);
    const more=library.filter(row=>(row[4]||'Bronze')===division);
    const linked=problems.map(taskItem).join('');
    return `<details class="problems" ${open?'open':''}><summary>${division}</summary>
      ${mixed.length?`<div class="mixed-list"><h3>${t('独立练习|Mixed practice')}</h3>${mixed.map(taskItem).join('')}</div>
        <details><summary>${t('课程中的真题|From the lessons')} <span>${problems.length}</span></summary>${linked}</details>`:linked}
      <details class="external"><summary>${t('更多官方练习|More problems on USACO')} <span>${more.length}</span></summary>
        <p>${t('到官方题库读题并提交，回来记录结果。较早的原题可能要求文件输入和输出。|Read and submit on USACO. Record your result here. Older statements may require file input and output.')}</p>
        ${more.map(externalEntry).join('')}</details></details>`;
  };
  return `<button class="listitem" id="mock">${t('限时模拟|Timed mock')} <span>${t('三题 · 4 小时|3 problems · 4 hours')}</span></button>
    ${group('Bronze',!advanced)}${group('Silver',advanced)}
    <details><summary>${t('课内练习|Lesson exercises')}</summary>${stages.map((label,i)=>{
      const exercises=chapters.filter(c=>c.stage===i).flatMap(c=>lessons.filter(l=>l.ch===c.id).map(l=>byTask(l.task))).filter(m=>m&&!m.official);
      return `<details><summary>${fmt(label)}</summary>${exercises.map(m=>taskItem(m)).join('')}</details>`;
    }).join('')}</details>
    <p>${t('站内题面经过改写，测试由本站编写。完整评测请到官方题库提交。|This site uses restated problems and its own tests. Submit on USACO for the full evaluation.')}</p>`;
}
function wirePractice(dlg){
  $('#mock').onclick=mockList;
  for(const row of $$('[data-entry]',dlg)){
    const id=row.dataset.entry,select=$('select',row),a=state.archive[id]||{};
    const persist=()=>{state.archive[id]=a;save()};
    const update=()=>{
      if(a.used&&a.result===1)a.result=2;
      select.value=String(a.result||0);
      $('summary span',row).textContent=a.result?t(results[a.result]):'';
      $('.assisted',row).hidden=!a.used;persist();
    };
    select.onchange=()=>{a.result=Number(select.value);update()};
    $('[data-hint]',row).ontoggle=e=>{if(e.target.open&&!a.used&&a.result!==1){a.used=true;update()}};
    $('[data-fresh]',row).onclick=()=>{
      for(const detail of $$('details',row))detail.open=false;
      a.used=false;a.result=0;update();
    };
    $('textarea',row).oninput=e=>{a.note=e.target.value;persist()};
  }
}
function progress(){
  const list=tasks.filter(m=>!m.exam&&state.drafts[m.id]?.started);
  const solved=list.filter(m=>state.drafts[m.id].best).length;
  const count=lessons.filter(l=>state.done[l.id]).length;
  const onSite=tasks.filter(m=>m.official&&!m.exam).map(m=>[m.official,m.title]);
  const official=[...onSite,...library].filter(([id])=>state.archive[id]?.result);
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
  if(key==='retry'){retries();return}
  const dlg=modal('USACO',`<nav class="tabs">${Object.entries(tabs).map(([id,text])=>`<button data-tab="${id}" aria-selected="${key===id}">${t(text)}</button>`).join('')}</nav><div class="directory">${({menu:curriculum,practice,progress})[key]()}</div>`,'drawer');
  action(dlg,'tab',menu);
  if(key==='progress')backups();
  if(key==='practice')wirePractice(dlg);
  if(key==='menu'){
    const here=$('.current',dlg);if(here&&here.offsetTop>dlg.clientHeight*.72)$('.modal-body',dlg).scrollTop=here.offsetTop-dlg.clientHeight*.4;
  }
}

// Home is a table of contents. The root URL always reopens the working page.
export function home(){
  const [,kind,id]=state.last.match(/(learn|task)\/([\w.-]+)/)||[];
  const current=kind==='task'?byTask(id):byLesson(id)||lessons[0];
  const section=(label,href,info)=>`<a href="#${href}" class="home-link">${fmt(label)}<span>${fmt(info)}</span></a>`;
  $('#app').innerHTML=`<div class="home-body">
    <h1 class="lesson-title">USACO</h1>
    <div class="continue-row"><div>${kind==='learn'?esc(id)+' &nbsp; ':''}${fmt(current?.title||lessons[0].title)}</div><a class="primary-btn" href="#${esc(state.last)}">${t('继续学习 →|Continue →')}</a></div>
    <div class="home-cols"><section><h2>${t('课程|Course')}</h2>${curriculum(true)}</section><section><h2>${t('训练|Training')}</h2>
      ${section('往届真题|Past problems','practice','')}
      ${section('限时模拟|Mock contests','mock','4 小时|4 hours')}
      ${section('进度与复盘|Progress and review','progress','')}
      ${section('语法与术语|Reference','reference','')}
      ${state.exams[0]?`<h3>${t('最近一次模拟|Latest mock')}</h3>${section(paperTitle(state.exams[0]),'review/'+state.exams[0].start,stamp(state.exams[0].start))}`:''}
    </section></div>
  </div>`;
  for(const d of $$('.home-body details'))d.open=false;
  $('#app').scrollTop=0;
}
