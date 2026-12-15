import {$,$$,action,confirmBox,download,duration,esc,ext,fmt,modal,preview,prose,retry,save,stamp,state,t} from './common.js';
import {byLesson,byTask,papers,sourceURL} from '../course/index.js';
import {failureDetails} from './feedback.js';

const length=4*60*60*1000;
const paperOf=session=>papers.find(p=>p.id===session.paper);
const completed=session=>session.ids.filter(id=>session.drafts[id]?.checked!==undefined).length;
const localNotice='本地测试由本站编写。通过的个数不能换算成官方分数。|These are local tests. A pass count does not translate into an official score.';

// Both pickers open at the learner's current division without mixing the two pools.
export function divisionPicker(title,content,bind,initial){
  const [kind,id]=state.last.split('/');
  const silver=kind==='learn'?byLesson(id)?.ch>=13:byTask(id)?.division==='Silver';
  const d=modal(title,`<nav class="divisions" aria-label="${t('组别|Division')}">
    ${['Bronze','Silver'].map(name=>`<button data-division="${name}">${name}</button>`).join('')}
    </nav><section class="choices"></section>`,'picker');
  function show(division){
    for(const b of $$('[data-division]',d))b.setAttribute('aria-pressed',b.dataset.division===division);
    $('.choices',d).innerHTML=content(division);
    $('.modal-body',d).scrollTop=0;
    bind?.(d,division);
  }
  action(d,'division',show);
  show(initial||(silver?'Silver':'Bronze'));
}
export function mockList(initial){
  if(state.active)return;
  divisionPicker('整卷限时模拟|Timed mock contests',division=>{
    const available=papers.filter(p=>p.division===division);
    const attempted=p=>state.exams.some(e=>e.paper===p.id);
    const next=available.find(p=>!attempted(p));
    return prose('每套都保留了同一场比赛的三道题，共用四小时。先做一套，订正后再用另一套检验自己。|Each mock uses all three problems from one past contest. You have four hours. Try one paper, review your mistakes, then take the other.')+
    available.map(p=>{
      const label=attempted(p)?'重新模拟 →|Retake →':p===next?'先做这套 →|Try this one →':'选择 →|Select →';
      return `<button class="listitem ${p===next?'suggested':''}" data-paper="${p.id}">${fmt(p.name)}<span>${t(label)}</span></button>`;
    }).join('');
  },(d,division)=>action(d,'paper',id=>{
    const p=papers.find(p=>p.id===id);
    confirmBox(p.division+' · '+t(p.name),
      '开始后连续计时四小时，关闭网页也不会暂停。每题只计最后一次提交，草稿另存。本站测试不计入官方成绩。|The four-hour timer keeps running if you close this page. Only the last submission per problem counts. Drafts are saved separately. Results are local, not official scores.',
      '开始模拟|Start mock',()=>{
        if(state.active)return;
        const start=Date.now();
        state.active={paper:p.id,start,end:start+length,ids:[...p.ids],focus:p.ids[0],drafts:{},fromHome:!!$('.home-view')};
        save();location.hash='exam/'+p.ids[0];
      });
    $('[data-no]',d).onclick=()=>{
      mockList(division);
      $(`[data-paper="${id}"]`,d).focus();
    };
  }),initial);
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
    ${diff?`<details class="first-failure"><summary>${t('第一个失败的测试|First failing test')}</summary>${failureDetails(m,d)}</details>`:''}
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
