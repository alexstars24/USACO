import {$,$$,t,fmt,prose,esc,icon,action,modal,preview,state,save,table,ext,confirmBox,archiveResults,toast} from './common.js';
import {chapters,lessons,extraProblems,byLesson,byTask,glossary,sourceURL,lessonOf,scoring} from '../course/index.js';
import {workbench} from './studio.js';

export function reference(){
  const dlg=modal('语法与竞赛术语|Code and contest terms',`<input type="search" id="term" aria-label="${t('搜索|Search')}" placeholder="${t('搜索术语、Python 或 C++|Search terms, Python or C++')}"><div id="entries"></div>`,'drawer right');
  const [kind,id]=state.last.split('/');
  const active=(kind==='learn'?byLesson(id):byTask(id))?.lang;
  const lang=row=>byLesson(row[3])?.lang;
  const ordered=[...glossary].sort((a,b)=>Number(lang(b)===active)-Number(lang(a)===active));
  const input=$('#term',dlg);input.oninput=()=>{
    const query=input.value.toLowerCase().trim().split(/\s+/);
    const words=ordered.filter(row=>{
      const text=[lang(row)==='cpp'?'C++ cpp':'Python',...row.slice(0,3)].join(' ').toLowerCase();
      return query.every(word=>text.includes(word));
    });
    $('#entries').innerHTML=words.map(([term,meaning,example,jump])=>`<details class="entry" ${words.length===1?'open':''}><summary>${fmt(term)}</summary>${prose(meaning)}${example?preview(example):''}${jump?`<a href="#learn/${jump}">${jump} ${fmt(byLesson(jump).title)} ${icon('arrow',14)}</a>`:''}</details>`).join('')||`<p>${t('试试更短的词。|Try a shorter search.')}</p>`;
  };input.oninput();input.focus();
}
function patternCard(pat){
  if(!pat)return '';
  return `<div class="syntax-card"><div class="syntax-card-label">${t('写法模板|Pattern')}</div><pre class="syntax-card-code">${esc(pat.code)}</pre>${pat.note?`<div class="syntax-card-note">${fmt(pat.note)}</div>`:''}</div>`;
}
function figure(f,i){
  if(!f)return '';
  if(f.type==='code')return `<div class="code-block"><pre class="code-block-pre">${esc(f.code)}</pre><div class="code-block-actions"><button class="code-try-btn" data-try="${i}">${t('试一试|Try')}</button><button class="code-run-btn" data-example="${i}">${t('运行|Run')}</button></div>${f.input?`<pre class="code-block-out pending">${t('输入|Input')}: ${esc(f.input)}</pre>`:''}<pre class="code-block-out" id="inline-output" hidden></pre></div>`;
  if(f.type==='walk')return `<div class="walk">${table(f.heading,f.rows)}<div class="walk-actions"><button data-step="${i}" class="textlink">${t('查看下一行|Show next row')}</button><button data-step-all="${i}" class="textlink muted-link">${t('全部展开|Show all')}</button></div></div>`;
  return table(f.heading,f.rows);
}
const forward=(path,label)=>`<a class="page-nav-btn primary" href="#${path}">${fmt(label)} →</a>`;
const back=(path,label)=>`<a class="back" href="#${path}">${icon('back',15)} ${fmt(label)}</a>`;
export function lesson(l){
  const q=l.quiz, n=lessons.indexOf(l), prev=lessons[n-1],next=lessons[n+1];
  const mock=['10.4','20.4'].includes(l.id);
  const target=mock?forward('mock','选择模拟卷|Choose mock'):l.task?forward(`task/${l.task}`,'本课练习|Exercise'):forward('learn/'+next.id,'下一课|Next lesson');
  const skip=next&&(l.task||mock)?`<a class="textlink" href="#learn/${next.id}">${t('下一课|Next lesson')} →</a>`:'';
  const article=$('#read');
  const bench=workbench({id:'lesson-'+l.id,lang:l.lang});
  const limit=l.pages.length;
  function show(i,move=true){
    const p=l.pages[i],quiz=!p;
    state.pages[l.id]=i;
    article.innerHTML=`<div class="lesson-top-row"><div class="lesson-chapter-tag">${l.ch?`${t('第|Chapter ')}${l.ch}${t(' 章|')}: `:''}${fmt(chapters[l.ch].name)}</div>
        <div class="page-steps">${[...l.pages,null].map((page,j)=>`<button class="page-step-pill ${j===i?'active':''}" aria-current="${j===i?'step':'false'}" data-page="${j}" title="${page?esc(t(page.title)):t('自测|Quiz')}">${page?j+1:t('自测|Quiz')}</button>`).join('')}${l.task&&!quiz?`<a class="page-step-pill" href="#task/${l.task}">${t('本课练习|Exercise')}</a>`:''}</div></div>
      <h1 class="lesson-title">${fmt(quiz?'检查理解|Check your understanding':p.title)}</h1>
      <div class="page-stage"><div class="prose">${quiz?`<section class="quiz"><p>${fmt(q.ask)}</p><div id="options">${q.options.map((o,j)=>`<button data-answer="${j}">${fmt(o)}</button>`).join('')}</div><div id="feedback" role="status"></div></section>`:prose(p.body)+patternCard(p.pattern)+figure(p.figure,i)+(p.after?prose(p.after):'')}</div></div>
      <nav class="page-nav-row">${i?`<button class="page-nav-btn" data-page="${i-1}">${t('← 上一步|← Back')}</button>`:prev?back('learn/'+prev.id,'上一课|Previous lesson'):'<span></span>'}${quiz?`<span class="actions">${skip}${target}</span>`:`<button class="page-nav-btn primary" data-page="${i+1}">${t('下一步 →|Next →')}</button>`}</nav>`;
    if(move){$('#reader').scrollTo({top:0,behavior:'instant'});state.scroll[state.last]=0}
    action(article,'page',j=>show(+j));
    action(article,'example',()=>bench.example(p.figure,$('#inline-output')));
    action(article,'try',()=>bench.tryCode(p.figure));
    for(const walk of $$('.walk',article)){
      const rows=$$('tbody tr',walk),key=l.id+':'+i;
      let r=Math.min(rows.length,Math.max(1,state.walks[key]||1));
      rows.slice(r).forEach(row=>row.hidden=true);
      const step=$('[data-step]',walk), all=$('[data-step-all]',walk), bar=$('.walk-actions',walk);
      const following=[];
      for(let p=walk.nextElementSibling;p;p=p.nextElementSibling)following.push(p);
      const update=()=>{
        const done=r>=rows.length;
        step.hidden=done;
        if(all)all.hidden=done;
        if(bar)bar.hidden=done;
        for(const p of following)p.hidden=!done;
      };
      update();
      step.onclick=()=>{rows[r++].hidden=false;state.walks[key]=r;update();save()};
      if(all)all.onclick=()=>{while(r<rows.length)rows[r++].hidden=false;state.walks[key]=r;update();save()};
    }
    if(quiz){
      action(article,'answer',j=>answer(+j,true));
      if(Number.isInteger(state.quiz[l.id]))answer(state.quiz[l.id],false);
    }
    save();
  }
  show(Math.min(limit,Math.max(0,Math.floor(state.pages[l.id])||0)),false);
  function answer(i,persist){
    const correct=i===q.correct;
    for(const el of $$('[data-answer]',article)){
      const selected=+el.dataset.answer===i;
      el.className=selected?(correct?'correct':'incorrect'):'';
      el.setAttribute('aria-pressed',String(selected));
    }
    $('#feedback').innerHTML=correct?`<p class="good">${t('答对了。|Correct. ')}${fmt(q.explain)}</p>`:`<p class="bad">${t('再试一次。用一个小例子检查这个选项。|Try again. Test this choice on a small example.')}</p><details class="quiz-why"><summary>${t('查看推理|See the reasoning')}</summary>${prose(q.explain)}</details>`;
    if(persist){state.quiz[l.id]=i;if(correct)state.done[l.id]=true;save()}
  }
  return bench.dispose;
}
const pair=(name,data)=>`<div class="sample"><span>${fmt(name)}</span><pre>${esc(data)}</pre></div>`;
function explanation(m){
  const parts=t(m.explain).split('\n\n');
  if(parts.length<3){modal('解题思路|Explanation',prose(m.explain));return}
  function show(i){
    const d=modal('解题思路|Explanation',`<div class="reading">${prose(parts[i])}</div>
      <div class="row explanation-nav">
        <button id="prev-part" class="textlink" ${i?'':'disabled'}>${t('← 上一步|← Back')}</button>
        <span>${i+1} / ${parts.length}</span>
        <button id="next-part" class="btn ghost">${i+1===parts.length?t('返回题目|Back to problem'):t('下一步 →|Next →')}</button>
      </div>`);
    $('#prev-part',d).onclick=()=>show(i-1);
    $('#next-part',d).onclick=()=>i+1===parts.length?d.close():show(i+1);
    $('#next-part',d).focus();
  }
  show(0);
}
export function problem(m,exam=null,afterMock=null){
  const linked=lessonOf(m.id), next=linked&&lessons[lessons.indexOf(linked)+1];
  const path=afterMock?`review/${afterMock.start}`:linked?`learn/${linked.id}`:state.course||'practice';
  const prevLabel=afterMock?'模拟复盘|Mock review':linked?'返回课程|Lesson':state.course?'返回课程|Back to course':'课外真题|Extra problems';
  // The four stopping points in 0.9 offer a single unlabeled transfer problem.
  const checkpoint=['1.4','2.2','3.2','4.2'].includes(linked?.id);
  const fresh=(m.mixed||checkpoint)&&extraProblems(m.division).find(other=>{
    const old=state.archive[other.official];
    return other.id!==m.id&&!state.drafts[other.id]?.started&&!old?.used&&!old?.result&&!old?.note;
  });
  const nextStep=afterMock?'':next?forward('learn/'+next.id,'下一课|Next lesson'):
    fresh?forward('task/'+fresh.id,'下一道新题|Next unseen problem'):path!=='practice'?forward('practice','更多真题|More problems'):'';
  const alternative=checkpoint&&fresh?`<a class="textlink" href="#task/${fresh.id}">${t('试一道新题|Try an unseen problem')}</a>`:'';
  const article=$('#read');
  article.classList.add('problem','prose');
  const source=m.official||m.subtask;
  const problemLink=source&&!exam?` &nbsp; ${ext(sourceURL(source),'官方原题|Official problem')}`:'';
  const log=m.official&&!m.exam;
  const entry=log&&state.archive[m.official];
  const result=log?`<label class="row judge-result">${t('官方评测结果|USACO practice result')}<select id="official-result">${archiveResults.map((label,i)=>`<option value="${i}" ${entry?.result===i?'selected':''}>${t(label)}</option>`).join('')}</select></label>`:'';
  const groups=scoring[source];
  article.innerHTML=`<h1 class="lesson-title">${fmt(m.title)}</h1>
    ${source?`<div class="credit">USACO · ${fmt(m.season)} · ${m.division}${problemLink}</div>`:''}
    ${m.scope?`<p class="notice">${fmt(m.scope)}</p>`:''}${prose(m.statement)}<h2>${t('输入与输出|Input and output')}</h2>${prose(m.io)}
    <div class="samples">${pair('样例输入|Sample input',m.cases[0][0])}${pair(m.validator?'一种合法输出|One valid output':'样例输出|Sample output',m.cases[0][1])}</div>${m.sample?prose(m.sample):''}
    ${groups?`<details class="fold scoring"><summary>${t('原题评分条件|Scoring')}</summary>
      ${table(['原题测试编号|Official inputs','额外条件|Extra condition'],groups)}
      ${m.scoringNote?prose(m.scoringNote):''}
      <p>${t('左栏是当年比赛的测试编号。本站使用另一组测试。|These numbers refer to the original contest. Local tests are different.')}</p></details>`:''}
    ${exam?'':`<details class="fold"><summary>${t('我的思路|My notes')}</summary><textarea id="notes" rows="5" aria-label="${t('我的思路|My notes')}" placeholder="${t('打算怎么做？为什么成立？哪个输入值得测？|How will it work? Why? What input might break it?')}"></textarea>${result}</details>
      <details class="fold"><summary>${t('提示与题解|Hints and solution')}</summary><div class="helps actions">${m.syntax?`<button data-help="syntax">${t('语法|Syntax')}</button>`:''}<button data-help="hint">${t('提示|Hint')}</button><button data-help="explain">${t('解题思路|Explanation')}</button><button data-help="solution">${t('查看代码|Show solution')}</button></div><p>${t('通过前查看提示、思路或参考代码，本次会记为辅助完成。|Before you pass, all but Syntax count as help.')}</p></details>
      <nav class="row foot">${back(path,prevLabel)}</nav>`}`;
  // Preserve notes and help use from problems previously listed as archive links.
  if(m.mixed&&entry&&!state.drafts[m.id]?.started){
    state.drafts[m.id]={notes:entry.note||'',assisted:!!entry.used||entry.result===2,retry:entry.result===3};
  }
  const bench=workbench({id:m.id,m,exam,afterMock,lang:m.lang,nextSteps:nextStep+alternative});
  if(exam)return bench.dispose;
  const d=bench.draft;
  $('#notes').value=d.notes||'';$('#notes').oninput=e=>{d.notes=e.target.value;save()};
  if(log)$('#official-result').onchange=e=>{
    const a=state.archive[m.official]??={};
    const selected=Number(e.target.value);
    a.result=d.assisted&&selected===1?2:selected;
    if(selected!==a.result)toast(t('本次用过帮助，已记录为辅助完成。|This attempt used help. Recorded as Assisted.'));
    e.target.value=String(a.result);save();
  };
  const solved=()=>d.passed??afterMock?.drafts[m.id]?.passed;
  const reveal=()=>{if(!solved()){d.assisted=true;save()}};
  function help(key){
    if(key==='syntax'){
      modal('语法示例|Syntax example',prose(m.syntaxNote)+`<div class="syntax-card"><div class="syntax-card-label">${t('可运行示例|Working example')}</div><pre class="syntax-card-code">${esc(m.syntax)}</pre></div><div class="samples">${m.syntaxInput?pair('输入|Input',m.syntaxInput):''}${pair('输出|Output',m.syntaxOutput)}</div>`);return;
    }
    if(key==='hint'){
      reveal();d.hint=Math.max(d.hint||0,1);save();
      const total=m.hints.length;
      const cards=m.hints.slice(0,d.hint).map((h,idx)=>`<div class="hint-card"><div class="hint-card-label">${t(`提示 ${idx+1} / ${total}|Hint ${idx+1} of ${total}`)}</div><p>${fmt(h)}</p></div>`).join('');
      const dlg=modal('提示|Hint',cards+(d.hint<total?`<button class="btn ghost" id="more">${t('下一条提示|Next hint')}</button>`:''));
      if($('#more',dlg))$('#more',dlg).onclick=()=>{d.hint++;help('hint')};
    }else if(key==='explain'){reveal();explanation(m)}
    else{
      const show=()=>{reveal();modal('参考代码|Solution',preview(m.solution))};
      if(solved()||d.assisted)show();else confirmBox('查看代码？|Show solution?', '本次练习会记为使用过帮助。编辑器里的代码会保留。|This attempt will be marked assisted. Your editor stays unchanged.', '查看代码|Show solution',show);
    }
  }
  action(article,'help',help);
  return bench.dispose;
}
