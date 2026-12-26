import { $, t, fmt, esc, modal, preview, toast, save, draft, download, action, confirmBox, record, keepDraft, resetAttempt, reviewKey } from './common.js';
import {execute,stop} from './runner.js';
import {judge,issueFor} from './judge.js';
import {pair,errorPanel,failingCase,failureDetails} from './feedback.js';

const failure={compileTimeout:'编译超过 35 秒，已停止。|Compilation stopped after 35 seconds.',timeout:'运行已停止（7 秒）。检查循环能否结束，或试着减少重复计算。本站限时与官方不同。|Stopped after 7 s. Check for a loop that never ends or repeated work. This is a local limit.',network:'运行环境加载失败。请检查连接，刷新后重试。草稿保存在当前浏览器。|Could not load the language runtime. Check your connection and reload. Your draft is stored in this browser.',stopped:'已停止。本次运行未计为提交。|Stopped. No submission was recorded.',busy:'已有程序在运行。|A program is already running.'};
const cppStarter=`#include <iostream>
#include <algorithm>
#include <string>
#include <vector>
#include <utility>
#include <map>
#include <set>
#include <queue>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

${'    '}
    return 0;
}`;
// Keep one return position and undo stack in memory during a Playground visit.
let suspended;
export function workbench({id,m,exam,afterMock,lang='py',nextSteps='',playground=false}){
  const cpp=lang==='cpp', file=cpp?'main.cpp':'main.py', language=cpp?'C++17':'Python 3';
  const loading=()=>t(cpp?'正在加载 C++ 编译器…|Loading the C++ compiler…':'正在加载 Python…|Loading Python…');
  const key=playground?'playground-'+lang:afterMock?reviewKey(afterMock.start,id):id;
  const d=exam?(exam.drafts[id]??={}):draft(key);
  const sample=m?m.cases[0][0]:'', submitted=afterMock?.drafts[id];
  if(afterMock&&!d.started){
    d.code=submitted?.checked??submitted?.code??'';d.input=submitted?.input??sample;
  }
  d.started=true;d.input??=sample;d.history??=[];d.code??='';
  let disposed=false,busy=false;
  const bench=$('#bench');
  bench.innerHTML=`<div class="editor-toolbar"><div class="toolbar-left"><button class="file-tab" id="more-code" title="${t('历史记录与下载|History and download')}">${file}</button><span class="engine-status" id="engine"><span class="status-dot"></span><span id="engine-text">${language}</span></span></div>
    <div class="toolbar-right"><button class="toolbar-btn" id="clear">${t('清空|Clear')}</button>${exam||cpp?'':`<button class="toolbar-btn" id="step">${t('逐行|Step')}</button>`}<button class="${m?'toolbar-btn':'primary-btn'}" id="run" title="${t('运行|Run')} (⌘ / Ctrl + Enter)">${t('运行|Run')}</button>${m?`<button class="primary-btn" id="check" title="Shift + Enter">${t(exam?'提交|Submit':'检查|Check')}</button>`:''}<button class="toolbar-btn danger" id="stop" hidden>${t('停止|Stop')}</button></div></div>
    <div id="editor" class="editor-container"></div>
    <div class="split-handle-h horizontal" role="separator" aria-label="${t('调整输出区高度|Resize console')}" tabindex="0" aria-orientation="horizontal"></div>
    <div class="output-deck"><div class="output-header"><div class="output-tabs" role="tablist">
      <button class="output-tab" role="tab" data-panel="result">${t('输出|Output')}</button>
      <button class="output-tab" role="tab" data-panel="input-pane">${t('输入|Input')}</button>
      ${m?`<button class="output-tab" role="tab" data-panel="tests">${t('测试|Tests')}</button>`:''}</div>${sample?`<button class="textlink" id="sample" hidden>${t('还原样例|Use sample')}</button>`:''}</div>
    <div class="output-body"><div class="output-panel" id="result" role="status"></div><div class="output-panel" id="input-pane"><textarea id="stdin" spellcheck="false" autocapitalize="off" aria-label="${t('输入|Input')}" placeholder="${t('在这里粘贴输入，保留原有换行。|Paste input here, one line at a time.')}">${esc(d.input)}</textarea></div><div class="output-panel" id="tests" role="status"></div></div></div>`;
  let panel='result',focusLine,traceLine;
  const run=$('#run'),check=$('#check'),halt=$('#stop'),stdin=$('#stdin');
  function showPanel(name){
    panel=name;
    for(const el of bench.querySelectorAll('.output-tab')){const on=el.dataset.panel===name;el.classList.toggle('active',on);el.setAttribute('aria-selected',on)}
    for(const el of bench.querySelectorAll('.output-panel'))el.classList.toggle('active',el.id===name);
    if($('#sample'))$('#sample').hidden=name!=='input-pane'||stdin.value===sample;
    $('.output-body').scrollTop=0;
  }
  action(bench,'panel',name=>{showPanel(name);if(name==='input-pane')stdin.focus()});
  const toggleComment=editor=>{
    const prefix=cpp?'//':'#', from=editor.getCursor('start').line, to=editor.getCursor('end').line;
    const lines=[];for(let i=from;i<=to;i++)lines.push(editor.getLine(i));
    const nonEmpty=lines.filter(s=>s.trim());
    const re=cpp?/^\s*\/\//:/^\s*#/;
    const uncomment=nonEmpty.length>0&&nonEmpty.every(s=>re.test(s));
    editor.operation(()=>{
      for(let i=from;i<=to;i++){
        const line=editor.getLine(i);
        if(!line.trim())continue;
        const next=uncomment
          ?line.replace(cpp?/^(\s*)\/\/ ?/: /^(\s*)# ?/,'$1')
          :line.replace(/^(\s*)/,'$1'+prefix+' ');
        editor.replaceRange(next,{line:i,ch:0},{line:i,ch:line.length});
      }
    });
  };
  const cm=window.CodeMirror($('#editor'),{value:d.code,mode:cpp?'text/x-c++src':{name:'python',version:3},indentUnit:4,tabSize:4,matchBrackets:true,autoCloseBrackets:true,indentWithTabs:false,lineNumbers:true,lineWrapping:false,ariaLabel:t(`${language} 编辑器|${language} editor`),extraKeys:{Tab:cm=>cm.somethingSelected()?cm.indentSelection('add'):cm.execCommand('insertSoftTab'),'Shift-Tab':'indentLess','Ctrl-/':toggleComment,'Cmd-/':toggleComment,'Ctrl-Enter':()=>start(false),'Cmd-Enter':()=>start(false),'Shift-Enter':()=>start(!!m),Esc:()=>run.focus()}});
  const observer=new ResizeObserver(()=>cm.refresh());observer.observe($('#editor'));
  bench.addEventListener('click',e=>{
    const where=e.target.closest('button.where');
    if(where){cm.focus();cm.setCursor(Number(where.dataset.line)-1,0)}
  });
  // Keep the counterexample visible while editing. Only the checked version can
  // earn a green result. Reviewing the original mock never counts as a retry.
  const checked=()=>d.checked!==undefined?d:d.retry?null:submitted;
  let displayed;
  function showTests(force=false){
    if(!m)return;
    const tests=$('#tests'), version=checked();
    const mode=version?.checked===undefined?'none':version.checked===d.code?'same':'edited';
    if(!force&&displayed===mode)return;
    displayed=mode;
    if(mode==='none'){
      tests.replaceChildren();
      return;
    }
    const stale=mode==='edited';
    const label=version!==d?t('模拟时提交的版本 · |Mock submission · '):stale?t(exam?'上次提交 · |Last submission · ':'上次检查 · |Previous check · '):'';
    const style=stale?'previous':version.passed?'good':'bad';
    tests.innerHTML=`<div class="check-title ${style}">${label}${version.lastScore} / ${m.cases.length} ${t('个本地测试通过|local tests passed')}</div>`;
    if(stale)tests.innerHTML+=`<p class="previous">${t(exam?'当前修改尚未提交。|Your edits have not been submitted.':'当前修改尚未检查。|Your edits have not been checked.')}</p>`;
    if(version.passed){
      if(stale)return;
      if(exam){tests.innerHTML+=`<p>${t('已记录。|Submission recorded.')}</p>`;return}
      const {question,answer}=m.reflection;
      tests.innerHTML+=`<details class="reflection"><summary>${fmt(question)}</summary><p>${fmt(answer)}</p></details>${nextSteps?`<nav class="result-links">${nextSteps}</nav>`:''}`;
    }else if(exam){
      // An exception message can contain the secret test data itself.
      tests.innerHTML+=version.issue?.error==='CompileError'?errorPanel(version.issue,true,!stale):`<p>${t('交卷后可以查看失败的测试。|Review failing tests after the mock.')}</p>`;
    }else{
      tests.innerHTML+=failureDetails(m,version,!stale);
      const sample=failingCase(m,version);
      if(sample)reuse($('.check-title',tests),sample[0]);
    }
  }
  function reuse(panel,input){
    const button=document.createElement('button');button.className='textlink';button.id='reuse';
    button.textContent=t('用这个输入再试|Use failing input');
    button.onclick=()=>{stdin.value=input;stdin.oninput();showPanel('input-pane');stdin.focus()};
    panel.append(button);
  }
  function highlight(){
    if(focusLine!=null)cm.removeLineClass(focusLine,'background','current-line');
    focusLine=cm.addLineClass(cm.getCursor().line,'background','current-line');
  }
  cm.on('cursorActivity',highlight);highlight();
  if(playground)cm.focus();
  else{
    if(suspended?.draft===d&&suspended.code===d.code&&suspended.round===d.round){
      cm.setHistory(suspended.history);
      cm.setSelections(suspended.selections);
      cm.scrollTo(suspended.scroll.left,suspended.scroll.top);
    }
    suspended=null;
  }
  function clearTrace(){if(traceLine){cm.removeLineClass(traceLine,'background','trace-line');traceLine=null}}
  function resetOutput(){
    clearTrace();
    $('#result').replaceChildren();
    showTests();
    if($('#sample'))$('#sample').hidden=panel!=='input-pane'||stdin.value===sample;
  }
  resetOutput();showPanel(m?(checked()?.checked!==undefined?'tests':'input-pane'):'result');save();
  $('#clear').onclick=()=>{if(!d.code){cm.focus();return}keepDraft(d);cm.setValue('');cm.focus()};
  cm.on('change',()=>{d.code=cm.getValue();resetOutput();save()});
  stdin.oninput=()=>{d.input=stdin.value;resetOutput();save()};
  if($('#sample'))$('#sample').onclick=()=>{stdin.value=sample;stdin.oninput()};
  function setBusy(v){
    $('#engine').className='engine-status '+(v?'running':'ready');
    $('#engine-text').textContent=v?t('运行中…|Running…'):language;
    $('#clear').disabled=v;if($('#step'))$('#step').disabled=v;
    busy=v;run.hidden=v;if(check)check.hidden=v;halt.hidden=!v;cm.setOption('readOnly',v);stdin.disabled=v;if($('#sample'))$('#sample').disabled=v;$('#more-code').disabled=v}
  function fill(code,input){cm.setValue(code);stdin.value=input;stdin.oninput();cm.focus()}
  function newAttempt(){
    if(m){
      resetAttempt(d,sample);
      for(const fold of document.querySelectorAll('#read details.fold'))fold.open=false;
      $('#reader').scrollTop=0;
    }else keepDraft(d);
    fill('',sample);cm.clearHistory();showPanel(m?'input-pane':'result');
  }
  $('#more-code').onclick=()=>{
    const versions=[...d.history];
    const starter=cpp&&!exam&&!d.code.trim()&&(playground||m?.division==='Silver')?`<button class="btn ghost" id="starter">${t('插入 C++ 框架|Insert C++ starter')}</button>`:'';
    if(submitted){
      if(submitted.code&&submitted.code!==submitted.checked)versions.unshift({time:afterMock.finished,code:submitted.code,mock:true});
      if(submitted.checked)versions.unshift({time:submitted.lastTime,code:submitted.checked,count:submitted.lastScore});
    }
    const earlier=h=>!exam&&!d.passed&&d.retry&&(h.round||0)!==(d.round||1);
    const note=!d.assisted&&versions.some(earlier)?`<p class="fine">${t('查看上次尝试的代码会把本次重做记为使用过帮助。|Opening code from a previous attempt marks this retry as assisted.')}</p>`:'';
    const dlg=modal('编辑器|Editor',`<div class="actions"><button id="download" class="btn ghost">${t(`下载 ${file}|Download ${file}`)}</button>${starter}${exam?'':`<button id="again" class="btn ghost">${t(m?'从头重做|Start again':'清空编辑器|Clear editor')}</button>`}</div>
      ${versions.length?`<h3>${t('历史记录|History')}</h3>${note}${versions.map((h,i)=>`<button class="listitem" data-history="${i}">${new Date(h.time).toLocaleString(document.documentElement.lang)}<span>${earlier(h)?t('上次尝试|Prior attempt'):h.mock?t('模拟草稿|Mock draft'):h.saved||!m?t('旧草稿|Old draft'):h.count+'/'+m.cases.length}</span></button>`).reverse().join('')}`:''}`,'small');
    if(starter)$('#starter',dlg).onclick=()=>{
      dlg.close();cm.setValue(cppStarter);
      cm.setCursor({line:cppStarter.split('\n').length-3,ch:4});cm.focus();
    };
    $('#download',dlg).onclick=()=>download(file,cm.getValue(),cpp?'text/x-c++src':'text/x-python');
    if(!exam)$('#again',dlg).onclick=()=>confirmBox(m?'从头再做一次？|Start again?':'重置编辑器？|Reset editor?',m?'当前代码会存在历史记录里，新一轮从空白开始。|Your code will be kept in history. Start a fresh attempt with a blank editor.':'这会清空代码和输入。|This will clear your code and input.',m?'开始重做|Start again':'重置|Reset',newAttempt);
    action(dlg,'history',i=>{
      const h=versions[i];
      if(earlier(h)||!exam&&h.assisted&&!d.passed){d.assisted=true;save()}
      modal('之前的版本|Earlier version',preview(h.code)+`<button class="btn ghost" id="restore">${t('恢复这份代码|Restore code')}</button>`);
      $('#restore').onclick=()=>{keepDraft(d);cm.setValue(h.code);dlg.close()};
    });
  };
  function trace(r,out){
    let k=0;
    function view(){
      clearTrace();
      const [line,values,printed]=r.steps[k]||[null,[],r.out];
      const focus=line||r.line;
      if(focus){traceLine=cm.addLineClass(focus-1,'background','trace-line');cm.scrollIntoView({line:focus-1,ch:0},40)}
      const label=line?t(`第 ${line} 行执行前|Before line ${line}`):r.error?t('程序出错|Execution stopped'):t(r.steps.length===240?'已到 240 步上限，以下为最终输出。|240-step limit. Final output below.':'程序已结束|Finished');
      out.innerHTML=`<div class="row"><span>${label}</span><div class="actions"><button class="toolbar-btn" id="previous-step" ${k?'':'disabled'}>${t('上一步|Back')}</button><button class="toolbar-btn" id="next-step" ${line?'':'disabled'}>${t('下一步|Next')}</button></div></div><pre>${esc(values.join('\n'))}</pre>${!line&&r.error?errorPanel(r,exam):''}${printed?pair('输出|Output',printed):''}`;
      $('.output-body').scrollTop=0;
      $('#previous-step').onclick=()=>{k--;view()};$('#next-step').onclick=()=>{k++;view()};
    }view();
  }
  async function start(grading,tracing=false){
    if(busy||disposed||(exam&&Date.now()>=exam.end))return;
    const src=cm.getValue();if(!src.trim()){toast(t('先在编辑器里写代码。|Write some code in the editor first.'));cm.focus();return}
    clearTrace();showPanel(grading?'tests':'result');const out=$('#'+panel);setBusy(true);out.textContent=loading();
    try{
      const results=await execute(src,grading?m.cases.map(r=>r[0]):[stdin.value],()=>out.textContent=t('运行中…|Running…'),tracing,lang,()=>out.textContent=t('编译中…|Compiling…'));
      if(disposed||(exam&&Date.now()>=exam.end))return;
      if(!grading){
        const r=results[0];
        if(tracing&&r.steps?.length)trace(r,out);
        else out.innerHTML=r.error?errorPanel(r,exam):`<pre>${esc(r.out||t('（没有输出）|(No output)'))}</pre>`+(r.err?pair('错误输出|Standard error',r.err):'');
      }else{
        const rows=judge(m,results),count=rows.filter(r=>r.ok).length,failed=rows.find(r=>!r.ok);
        const h={time:Date.now(),code:src,count,assisted:!!d.assisted};record(d,h);
        d.failure=rows.findIndex(r=>!r.ok);
        d.issue=issueFor(m,failed);
        d.checked=src;d.lastScore=count;d.lastTime=h.time;d.firstTime??=h.time;d.passed=!failed;
        if(!failed)d.best=true;
        save();if(exam)window.dispatchEvent(new Event('score'));
        showTests(true);
      }
    }catch(e){if(!disposed){displayed=null;out.textContent=t(failure[e.message]||failure.network)}}
    finally{if(!disposed){setBusy(false);out.scrollTop=0}}
  }
  run.onclick=()=>start(false);if(check)check.onclick=()=>start(true);halt.onclick=()=>stop();
  if($('#step'))$('#step').onclick=()=>start(false,true);
  let exampleCode='';
  return {draft:d,dispose(){
      if(!playground&&!exam&&location.hash==='#playground'){
        suspended={draft:d,code:d.code,round:d.round,history:cm.getHistory(),selections:cm.listSelections(),scroll:cm.getScrollInfo()};
      }
      disposed=true;observer.disconnect();if(busy)stop();
    },
    async example(f,target){
      if(busy)return;
      setBusy(true);target.hidden=false;target.className='code-block-out pending';target.textContent=loading();
      try{
        const [r]=await execute(f.code,[f.input],()=>target.textContent=t('运行中…|Running…'),false,lang,()=>target.textContent=t('编译中…|Compiling…'));
        target.className='code-block-out'+(r.error?' error':'');target.textContent=r.error?r.error+': '+r.message:r.out;
      }catch(e){target.textContent=t(failure[e.message]||failure.network)}
      finally{if(!disposed)setBusy(false)}
    },
    tryCode(f){
      if(busy)return;
      const load=()=>{if(d.code!==exampleCode&&d.code!==f.code)keepDraft(d);exampleCode=f.code;fill(f.code,f.input);showPanel(f.input?'input-pane':'result')};
      if(cm.getValue()&&cm.getValue()!==exampleCode&&cm.getValue()!==f.code)confirmBox('替换当前代码？|Replace your edits?','示例会替换代码和输入。点编辑器上方的文件名能找回旧代码。|The example will replace your code and input. Click the filename above the editor to recover your old code.', '替换|Replace',load);else load();
    }
  };
}
