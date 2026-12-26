import {$,t,esc,fmt,state,save,KEY,freeze,icon,modal} from './common.js';
import {byLesson,byTask,lessonOf} from '../course/index.js';
import {lesson,problem,reference} from './learn.js';
import {workbench} from './studio.js';
import {menu,home} from './training.js';
import {diagnostic} from './diagnostic.js';
import {mockList,review,examHead,examTimer,finish} from './contest.js';

let dispose=()=>{}, locked=false, initialLoad=true;
const defaultPage='learn/0.1';
function theme(){document.documentElement.dataset.theme=state.dark?'dark':'light'}
function languagePicker(){
  const options=[['en','English'],['zh','简体中文']];
  return `<div class="lang-menu-wrap">
    <button id="lang" class="text-btn lang-btn" aria-haspopup="menu" aria-controls="lang-menu" aria-expanded="false" title="${t('选择语言|Choose language')}">
      ${icon('globe',14)} ${t('语言|Language')}
      <svg class="lang-caret" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <div id="lang-menu" class="lang-menu" role="menu" aria-labelledby="lang" hidden>
      ${options.map(([code,name])=>`<button data-lang="${code}" lang="${code==='zh'?'zh-CN':code}" class="lang-option ${state.lang===code?'active':''}" role="menuitemradio" aria-checked="${state.lang===code}">${name}<span aria-hidden="true" class="lang-check">✓</span></button>`).join('')}
    </div>
  </div>`;
}
function bindLanguage(){
  const button=$('#lang'),list=$('#lang-menu'),wrap=button.parentElement;
  function open(yes){
    list.hidden=!yes;button.setAttribute('aria-expanded',String(yes));
    if(yes)$('.active',list).focus();
  }
  button.onclick=()=>open(list.hidden);
  for(const option of list.children)option.onclick=()=>{
    open(false);
    if(state.lang!==option.dataset.lang){state.lang=option.dataset.lang;render()}
    $('#lang').focus();
  };
  wrap.onfocusout=e=>{if(!wrap.contains(e.relatedTarget))open(false)};
  wrap.onkeydown=e=>{
    if(e.key==='Escape'){e.preventDefault();open(false);button.focus()}
    if(['ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault();
      if(list.hidden)open(true);
      else (document.activeElement===list.firstElementChild?list.lastElementChild:list.firstElementChild).focus();
    }
  };
}
function divider(el,vertical){
  const host=vertical?$('#app'):$('#bench'), key=vertical?'width':'deck';
  const adjust=p=>{
    const value=state[key]=Math.max(vertical?28:18,Math.min(68,p));
    if(vertical)$('#reader').style.width=value+'%';else $('.output-deck').style.height=value+'%';el.setAttribute('aria-valuenow',Math.round(value));
  };
  adjust(state[key]??(vertical?48:36));
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);document.body.classList.add('resizing')};
  el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId)){
    const rect=host.getBoundingClientRect();
    adjust(vertical?(e.clientX-rect.left)*100/rect.width:(rect.bottom-e.clientY)*100/rect.height);
  }};
  el.onlostpointercapture=()=>{document.body.classList.remove('resizing');save()};
  el.ondblclick=()=>{adjust(vertical?48:36);save()};
  el.onkeydown=e=>{if(['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].includes(e.key)){e.preventDefault();adjust(state[key]+(['ArrowLeft','ArrowUp'].includes(e.key)?-2:2)*(vertical?1:-1));save()}};
}
function render(){
  if(locked)return;
  const isInit=initialLoad;initialLoad=false;
  const dlg=$('#dialog');if(dlg.open)dlg.close();
  document.documentElement.lang=state.lang==='en'?'en':'zh-CN';theme();
  const rawHash=location.hash.slice(1);
  let rescued=false;
  let path=rawHash||state.last||defaultPage;
  if(isInit&&!state.active&&rawHash===defaultPage&&state.last&&state.last!==defaultPage&&(state.done['0.1']||(state.pages['0.1']||0)>0)){
    path=state.last;rescued=true;
  }
  if(!state.active&&/^(menu|practice|progress|reference|mock|retry|review)(\/\d+)?$/.test(path)){
    const wasHome=!!$('.home-view');
    const wasDiag=!!$('.diag-body');
    const wasPlayground=!!$('#back-to-work');
    const cleanUrl=wasDiag?'#diagnostic':wasHome?'#home':wasPlayground?'#playground':(state.last===defaultPage?(location.pathname+location.search):'#'+state.last);
    history.replaceState(null,'',cleanUrl);
    if(!$('#read')&&!wasHome&&!wasPlayground)render();
    if(path==='mock')mockList();else if(path==='reference')reference();else if(path.startsWith('review'))review(Number(path.split('/')[1]));else menu(path);return;
  }
  dispose();dispose=()=>{};
  const exam=state.active;
  if(exam&&Date.now()>=exam.end){finish();return}
  if(exam){
    const choice=path.split('/');
    if(choice[0]==='exam'&&exam.ids.includes(choice[1]))exam.focus=choice[1];
    path='exam/'+exam.focus;
  }
  // The scratch editor borrows the language of the last page, never its draft.
  const playground=path==='playground';
  const diag=path==='diagnostic';
  const [type,id,time]=(playground||diag?state.last:path).split('/');
  const l=type==='learn'&&byLesson(id),m=['task','exam'].includes(type)&&byTask(id);
  const past=!exam&&m?.exam?state.exams.find(p=>p.start===Number(time)&&p.ids.includes(id)):null;
  const overview=path==='home';
  if(!exam&&type==='exam'&&state.exams[0]?.ids.includes(id)){
    history.replaceState(null,'',`#review/${state.exams[0].start}`);return render();
  }
  if((!overview&&!diag&&!l&&!m)||(!exam&&(type==='exam'||(m?.exam&&!past)))){
    history.replaceState(null,'',location.pathname+location.search);return render();
  }
  if(!exam&&!overview&&!playground&&!diag)state.last=path;
  if(!exam&&(!rawHash||rescued)){
    if(location.hash)history.replaceState(null,'',location.pathname+location.search);
  }else if(location.hash!=='#'+path){
    history.replaceState(null,'','#'+path);
  }
  const parent=m&&lessonOf(m.id);
  if(!playground&&!diag&&(l||parent))state.course=type+'/'+id;
  const scratchTitle=t('自由练习|Playground');
  const diagTitle=t('前置基础自检|Diagnostic test');
  const title=overview?t('主页|Home'):diag?diagTitle:playground?scratchTitle:l?`${l.id} ${fmt(l.title)}`:parent?`${parent.id} · ${t('本课练习|Exercise')}`:m.mixed?t('课外真题|Extra problems'):t('模拟复盘|Mock review');
  document.title=overview?'USACO Workbook':(diag?diagTitle:playground?scratchTitle:t((l||m).title))+' · USACO';
  const wordmark='<span class="brand-mark">US</span><span class="brand-name">ACO</span>';
  const outline=t('课程目录|Course outline');
  const drawer=exam||overview?'':`<button id="menu" class="icon-btn" aria-label="${outline}" title="${outline}">${icon('menu')}</button>`;
  const switchEditor=overview||exam?'':playground
    ?`<a class="text-btn" id="back-to-work" href="#${esc(state.last)}">${t(l?'返回课程|Back to lesson':'返回题目|Back to problem')}</a>`
    :`<a class="text-btn" href="#playground">${scratchTitle}</a>`;
  $('#mast').innerHTML=`<div class="topbar-left">${drawer}<span class="brand">${wordmark}</span><span class="topbar-sep">/</span>${exam?examHead(exam):`<div class="topbar-crumb"><strong>${title}</strong></div>`}</div>
    <div class="topbar-right">${switchEditor}${exam?`<time id="time"></time><button id="finish" class="toolbar-btn">${t('结束模拟|Finish mock')}</button>`:`<button class="text-btn" id="reference">${t('速查|Reference')}</button>${overview?'':`<a class="text-btn" href="#home">${t('主页|Home')}</a>`}`}
      <button id="theme" class="icon-btn" aria-label="${t('切换明暗|Switch theme')}">${icon(state.dark?'sun':'moon')}</button>${languagePicker()}</div>`;
  if(!exam)$('#reference').onclick=reference;
  if(drawer)$('#menu').onclick=()=>menu('menu');
  $('#theme').onclick=()=>{state.dark=!state.dark;theme();$('#theme').innerHTML=icon(state.dark?'sun':'moon');save()};
  bindLanguage();
  $('#app').className=overview||diag?'home-view':'workspace';
  if(overview){home();save();return}
  if(diag){diagnostic();save();return}
  const lang=(l||m).lang;
  const bench=`<section id="bench" class="workbench-pane" aria-label="${lang==='cpp'?'C++':'Python'}"></section>`;
  if(playground){
    $('#app').innerHTML=bench;
    dispose=workbench({lang,playground:true}).dispose;
    divider($('.horizontal'),false);
    return;
  }
  $('#app').innerHTML=`<div id="reader" class="lesson-pane"><article id="read" class="lesson-content"></article></div><div class="split-handle-v vertical" role="separator" tabindex="0" aria-label="${t('调整阅读宽度|Resize reading pane')}" aria-orientation="vertical"></div>${bench}`;
  const disposePage=l?lesson(l):problem(m,exam,past);
  divider($('.vertical'),true);divider($('.horizontal'),false);
  const reader=$('#reader');reader.scrollTo({top:state.scroll[path]||0,behavior:'instant'});
  const remember=()=>{state.scroll[path]=reader.scrollTop};reader.onscroll=remember;
  const cancel=exam?examTimer(exam):null;
  dispose=()=>{remember();disposePage();cancel?.()};save();
}
window.addEventListener('hashchange',render);
window.addEventListener('refresh',render);
window.addEventListener('pagehide',save);
window.addEventListener('pageshow',e=>{if(e.persisted&&state.active)render()});
window.addEventListener('storage',e=>{
  if(e.key!==KEY||!e.newValue||locked)return;
  // An inactive tab must never save a stale editor over more recent work.
  locked=true;freeze();dispose();
  const dlg=modal('另一标签页更新了进度|Progress changed in another tab',`<button class="btn" id="reload">${t('载入最新进度|Load latest progress')}</button>`,'small');
  dlg.oncancel=e=>e.preventDefault();dlg.onclick=null;$('[data-close]',dlg).hidden=true;$('#reload').onclick=()=>location.reload();
});
render();
