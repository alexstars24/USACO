import {$,$$,action,confirmBox,download,duration,esc,ext,fmt,modal,preview,prose,retry,save,stamp,state,t} from './common.js';
import {byLesson,byTask,papers,sourceURL} from '../course/index.js';

const length=4*60*60*1000;
const paperOf=session=>papers.find(p=>p.id===session.paper);
const completed=session=>session.ids.filter(id=>session.drafts[id]?.checked!==undefined).length;
const localNotice='本地测试由本站编写。通过的个数不能换算成官方分数。|These are local tests. A pass count does not translate into an official score.';

export function mockList(){
  if(state.active)return;
  const [kind,id]=state.last.split('/');
  const silver=kind==='learn'?byLesson(id)?.ch>=13:byTask(id)?.division==='Silver';
  const preference=silver?'Silver':'Bronze';
  const available=[...papers].sort((a,b)=>Number(b.division===preference)-Number(a.division===preference));
  const d=modal('限时模拟|Mock contests',
    prose('选一套你还没见过的试卷。三道题共用四小时。计时期间可以切题，提示和参考资料会收起。|Choose a paper you have not seen. Three problems share four hours. Switch freely between them. Hints and reference material stay hidden.')+
    available.map(p=>{
      const past=state.exams.find(e=>e.paper===p.id);
      return `<button class="listitem" data-paper="${p.id}">${p.division} · ${fmt(p.name)}<span>${past?t('已做过|Attempted'):t('未做过|Unseen')}</span></button>`;
    }).join('')+`<p class="fine">${t(localNotice)}</p>`);
  action(d,'paper',id=>{
    const p=papers.find(p=>p.id===id);
    confirmBox(p.division+' · '+t(p.name),
      '四小时连续计时，关掉网页也会继续。再次打开会回到试卷。每题保留最后一次提交的结果，未提交的草稿不计入。可以提前交卷。|The four-hour clock continues even if you close this page. Reopen the site to return to your paper. Only the last submission on each problem counts. Drafts are saved separately. You may finish early.',
      '开始模拟|Start mock',()=>{
        if(state.active)return;
        const start=Date.now();
        state.active={paper:p.id,start,end:start+length,ids:[...p.ids],focus:p.ids[0],drafts:{},fromHome:!!$('.home-view')};
        save();location.hash='exam/'+p.ids[0];
      });
  });
}
export function examHead(exam){
  return `<nav class="question-nav" aria-label="${t('试题|Problems')}">${exam.ids.map((id,i)=>{
    const on=exam.focus===id;
    return `<a href="#exam/${id}" ${on?'aria-current="page" class="current"':''}>${t('第 '+(i+1)+' 题|Problem '+(i+1))}<span data-submitted="${id}"></span></a>`;
  }).join('')}</nav>`;
}
export function examTimer(exam){
  const clock=$('#time');
  function refresh(){
    // A hidden tab may be unloading. On return, check the wall clock before allowing a submission.
    if(state.active!==exam||document.hidden)return;
    const left=exam.end-Date.now();
    if(left<=0){finish();return}
    clock.textContent=duration(left);
    clock.classList.toggle('bad',left<=300000);
  }
  function scores(){
    for(const el of $$('[data-submitted]')){
      const id=el.dataset.submitted,score=exam.drafts[id]?.lastScore;
      if(score!=null)el.textContent=` ${score}/${byTask(id).cases.length}`;
    }
  }
  $('#finish').onclick=()=>{
    const count=completed(exam);
    confirmBox('现在交卷？|Finish this mock?',
      `已提交 ${count} / 3 题。交卷后不能继续计时。你可以回看草稿和最后一次提交，再单独重做。|You submitted ${count} of 3 problems. This ends the timer. You can review drafts and final submissions and retry each problem separately.`,
      '交卷|Finish mock',finish);
  };
  const interval=setInterval(refresh,500);
  window.addEventListener('score',scores);
  document.addEventListener('visibilitychange',refresh);
  scores();refresh();
  return ()=>{
    clearInterval(interval);window.removeEventListener('score',scores);
    document.removeEventListener('visibilitychange',refresh);
  };
}
export function finish(){
  const e=state.active;
  if(!e)return;
  e.finished=Math.min(Date.now(),e.end);
  e.review={};state.exams.unshift(e);state.active=null;
  save();
  // Return to a normal workspace before opening the review. The timed editor is retired.
  history.replaceState(null,'','#'+(e.fromHome?'home':state.last));
  window.dispatchEvent(new Event('refresh'));
  review(e.start);
}
function resultRow(e,id,i){
  const d=e.drafts[id]||{},m=byTask(id),submission=d.checked!==undefined;
  const notes=e.review[id]||{};
  const diff=m.cases[d.failure];
  const label=submission?`${d.lastScore} / ${m.cases.length} ${t('通过|passed')}`:t('未提交|Not submitted');
  return `<details class="recap" ${i===0?'open':''}><summary>${i+1}. ${fmt(m.title)} <span>${label}</span></summary>
    ${submission?`<p class="fine">${t('首次提交用时|Time to first submission')}: ${duration(d.firstTime-e.start)}</p>`:''}
    ${submission?`<details><summary>${t('最后一次提交|Final submission')}</summary>${preview(d.checked)}<button data-download="${id}" class="textlink">${t('下载|Download')} ${m.lang==='cpp'?'main.cpp':'main.py'}</button></details>`:''}
    ${d.code&&d.code!==d.checked?`<details><summary>${t('未提交的草稿|Unsubmitted draft')}</summary>${preview(d.code)}</details>`:''}
    ${diff?`<details><summary>${t('第一个失败的测试|First failing test')}</summary><div class="samples"><div class="sample"><span>${t('输入|Input')}</span><pre>${esc(diff[0])}</pre></div><div class="sample"><span>${t('预期输出|Expected')}</span><pre>${esc(diff[1])}</pre></div></div></details>`:''}
    <div class="row">${ext(sourceURL(m.official),'官方练习评测|USACO practice judge')}<input data-mark="${id}" aria-label="${t('官方结果|Official result')}" value="${esc(notes.mark)}" maxlength="60" placeholder="${t('官方结果（选填）|Official result (optional)')}"></div>
    <textarea data-note="${id}" rows="3" aria-label="${t('复盘|Review notes')}" placeholder="${t('最先卡在哪一步？用哪个小例子可以检验？|Where did you first get stuck? What small case would test that step?')}">${esc(notes.note)}</textarea>
    <div class="row"><a class="textlink" href="#task/${id}/${e.start}">${t('回看与订正|Review and edit')} →</a><button class="btn ghost" data-retry="${id}">${t('从头重做|Retry from blank')}</button></div>
  </details>`;
}
export function review(time){
  if(state.active)return;
  const e=state.exams.find(x=>x.start===time)||state.exams[0];
  if(!e){mockList();return}
  const lesson=paperOf(e).division==='Silver'?'20.3':'0.7';
  const d=modal('模拟复盘|Mock review',
    `<div class="row"><strong>${paperOf(e).division} · ${fmt(paperOf(e).name)}</strong><span>${stamp(e.start)} · ${duration(e.finished-e.start)}</span></div>
     <p class="fine">${t(localNotice)} ${t('先在官方题库提交原版本，再看题解。|Check the original submission on USACO before reading a solution.')}</p>
     ${e.ids.map((id,i)=>resultRow(e,id,i)).join('')}
     <div class="row review-links"><a href="#progress">${t('所有记录|All attempts')}</a><a href="#learn/${lesson}">${fmt(byLesson(lesson).title)} →</a></div>`,'review');
  action(d,'download',id=>download(byTask(id).lang==='cpp'?'main.cpp':'main.py',e.drafts[id].checked));
  action(d,'retry',id=>retry(byTask(id),e));
  for(const el of $$('[data-note],[data-mark]',d))el.oninput=()=>{
    const id=el.dataset.note||el.dataset.mark;
    const entry=e.review[id]??={};entry[el.dataset.note?'note':'mark']=el.value;save();
  };
}
