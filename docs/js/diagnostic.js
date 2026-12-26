import {$,$$,t,fmt,prose,esc,state,save,preview} from './common.js';
import {diagnosticSections} from '../course/index.js';

export function diagnosticStats(){
  const answers=state.diagnostic||{};
  let answered=0,correct=0,total=0;
  const weak=[];
  for(const sec of diagnosticSections){
    let secAnswered=0,secCorrect=0;
    for(const q of sec.questions){
      total++;
      if(Number.isInteger(answers[q.id])){
        answered++;secAnswered++;
        if(answers[q.id]===q.correct){correct++;secCorrect++}
      }
    }
    if(secAnswered>0&&secCorrect<sec.questions.length)weak.push(sec);
  }
  return {answered,correct,total,weak};
}

function summaryHtml(){
  const {answered,correct,total,weak}=diagnosticStats();
  const hasProgress=state.last!=='learn/0.1'||Object.keys(state.done).length>0;
  const goHref=hasProgress?state.last:'learn/0.1';
  const goLabel=hasProgress?'继续学习 →|Continue learning →':'开始第 0.1 课 →|Start Lesson 0.1 →';
  let verdict='';
  if(answered===0){
    verdict=prose('做完上面任意几题，这里会实时帮你整理哪些部分已经稳了、哪些地方值得顺手补一下。|Answer any questions above and this summary will show what is already solid and what is worth a quick review.');
  }else if(answered<total){
    verdict=prose(`已完成 **${answered} / ${total}** 题，目前答对 **${correct}** 题。可以继续把剩下的做完，也可以直接进入课程。|Completed **${answered} of ${total}** questions (**${correct}** correct so far). Finish the rest or jump into the course whenever you are ready.`);
  }else if(correct===total){
    verdict=prose(`全部 **${total} / ${total}** 题都答对了。你的 Python 基础已经完全够用——接下来我们直接从 0.1 课开始，一步步练读题、写完整程序和竞赛思路。|All **${total} of ${total}** correct. Your Python basics are ready—let’s start at Lesson 0.1 and build contest problem-solving step by step.`);
  }else if(correct>=total-2){
    verdict=prose(`答对了 **${correct} / ${total}** 题，基础已经基本过关。把刚才做错的那一两道解析看明白，就能放心从 0.1 课开始了。|**${correct} of ${total}** correct—your foundation is in good shape. Read through the one or two explanations you missed, then start Lesson 0.1.`);
  }else{
    verdict=prose(`答对了 **${correct} / ${total}** 题。不用着急，先把下面标出的这几块基础顺手补一补，或者点右上角 **自由练习** 自己改改代码试一试，再进 0.1 课会轻松很多。|**${correct} of ${total}** correct. No rush—brush up the highlighted areas below (or experiment in **Playground**), and Lesson 0.1 will feel much smoother.`);
  }
  const tips=weak.length?`<ul class="spec-list diag-tips">${weak.map(s=>`<li><strong>${fmt(s.title)}</strong>${t('：|: ')}${fmt(s.reviewTip)}</li>`).join('')}</ul>`:'';
  const reset=answered?`<button id="diag-reset" class="btn ghost">${t('重新自测|Reset check')}</button>`:'';
  return `<h2>${t('自检小结|Summary')}</h2>${verdict}${tips}
    <div class="actions diag-actions">
      <a class="btn" href="#${esc(goHref)}">${t(goLabel)}</a>
      <a class="btn ghost" href="#playground">${t('在自由练习里试试|Try in Playground')}</a>
      ${reset}
    </div>`;
}

export function diagnostic(){
  const answers=state.diagnostic??={};
  const body=diagnosticSections.map(sec=>`<section class="diag-section" data-section="${sec.id}">
    <h2>${fmt(sec.title)}</h2>
    ${prose(sec.note)}
    ${sec.questions.map((q,idx)=>`<div class="diag-q" data-qid="${q.id}">
      <p class="diag-q-prompt"><strong>${sec.id}${idx+1}.</strong> ${fmt(q.prompt)}</p>
      ${q.code?preview(q.code):''}
      <div class="diag-options">${q.options.map((opt,j)=>`<button type="button" data-q="${q.id}" data-opt="${j}">${fmt(opt)}</button>`).join('')}</div>
      <div class="diag-feedback" data-fb="${q.id}" role="status"></div>
    </div>`).join('')}
  </section>`).join('');

  $('#app').innerHTML=`<div class="home-body diag-body">
    <div class="diag-head">
      <h1>${t('前置基础自检|Diagnostic test')}</h1>
      ${prose('开始 0.1 课之前，先花几分钟做完下面 4 组小题，一起确认一下你的 Python 基础。这不是考试——每题点完立刻会显示解析。全对说明基础已经很稳，直接进入课程就行；有做错的地方也没关系，顺着解析补一下再开始，后面学起来会顺很多。|Before starting Lesson 0.1, take a few minutes to work through these four short checks with me. This isn’t an exam—each question shows its explanation right away. If everything feels comfortable, jump straight into Lesson 0.1; if a section trips you up, brush up that small topic first so the contest lessons feel smooth from the start.')}
    </div>
    ${body}
    <section id="diag-summary" class="diag-summary"></section>
  </div>`;

  const byId=Object.fromEntries(diagnosticSections.flatMap(s=>s.questions).map(q=>[q.id,q]));

  function paintQuestion(qid){
    const q=byId[qid], chosen=answers[qid];
    const buttons=$$(`[data-q="${qid}"]`);
    const fb=$(`[data-fb="${qid}"]`);
    if(!Number.isInteger(chosen)){
      for(const b of buttons){b.className='';b.setAttribute('aria-pressed','false')}
      fb.innerHTML='';
      return;
    }
    const ok=chosen===q.correct;
    for(const b of buttons){
      const picked=Number(b.dataset.opt)===chosen;
      b.className=picked?(ok?'correct':'incorrect'):'';
      b.setAttribute('aria-pressed',String(picked));
    }
    fb.innerHTML=`<p class="${ok?'good':'bad'}">${t(ok?'答对了。|Correct. ':'不太对，再看看原因：|Not quite—here is why: ')}${fmt(q.explain)}</p>`;
  }

  function paintSummary(){
    const box=$('#diag-summary');
    box.innerHTML=summaryHtml();
    const reset=$('#diag-reset',box);
    if(reset)reset.onclick=()=>{
      state.diagnostic={};
      for(const k of Object.keys(answers))delete answers[k];
      for(const qid of Object.keys(byId))paintQuestion(qid);
      paintSummary();
      save();
      $('#app').scrollTo({top:0,behavior:'smooth'});
    };
  }

  for(const b of $$('[data-q]')){
    b.onclick=()=>{
      const qid=b.dataset.q, opt=Number(b.dataset.opt);
      answers[qid]=opt;
      state.diagnostic=answers;
      paintQuestion(qid);
      paintSummary();
      save();
    };
  }
  for(const qid of Object.keys(byId))paintQuestion(qid);
  paintSummary();
  $('#app').scrollTop=0;
}
