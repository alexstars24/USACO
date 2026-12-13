import { $, t, fmt, esc, modal, preview, toast, save, draft, download, action, confirmBox, record, keepDraft, resetAttempt, reviewKey } from './common.js';
import {execute,stop} from './runner.js';
import {judge} from './judge.js';

const errors={
  CompileError:'先看编译器报告的第一个错误。main.cpp 后面的两个数分别是行号和列号。也检查上一行有没有漏分号。|Start with the first error. The numbers after main.cpp are the line and column. Check the previous line for a missing semicolon too.',
  RuntimeError:'程序已经编译成功，但运行时停止。先检查下标、除数和递归深度。|The program compiled but stopped during execution. Check indices, divisors and recursion depth.',
  EOFError:'程序又读了一行，但输入已经用完。检查输入框的行数和循环次数。|The program tried to read another line. Check the input box and loop count.',
  SyntaxError:'Python 在这里读不下去了。检查这一行和上一行的冒号、括号与引号。|Python could not parse this line. Look for missing colons, quotes or brackets here and one line above.',
  NameError:'这个名字还没定义。检查拼写，并确认给它赋值的那一步确实执行了。|Check spelling and whether the assignment actually ran.',
  ValueError:'值的格式不符合预期。先检查一行里有几个数，以及哪些文本被转成整数。|Check the number of values per line and what is being converted to an integer.',
  IndexError:'下标超出了范围。长度为 n 的列表从 0 编到 n−1。|Index out of bounds. A list of length n is numbered 0 through n−1.',
  KeyError:'字典里还没有这个键。检查第一次出现时是否处理过。|The dictionary has no such key yet. Check what happens on the first occurrence.',
  TypeError:'这次操作收到的类型不合适。注意 input() 读到的是字符串。|Check the types used here. Remember that input() returns text.',
  IndentationError:'同一个代码块内的行要对齐。建议每一层缩进 4 个空格。|Align statements in the same block. Try four spaces per level.',
  ZeroDivisionError:'除数是零。检查哪些输入会让分母变成零。|The divisor is zero. Which input caused it?',
  RecursionError:'函数连续调用自身太多次。检查停止条件和每次调用是否更接近它。|Too many nested calls. Check the stopping condition and whether each call gets closer.',
};
const failure={compileTimeout:'编译超过 35 秒，已停止。|Compilation stopped after 35 seconds.',timeout:'运行已停止（7 秒）。检查循环能否结束，或试着减少重复计算。本站限时与官方不同。|Stopped after 7 s. Check for a loop that never ends or repeated work. This is a local limit.',network:'运行环境加载失败。请检查连接，刷新后重试。草稿保存在当前浏览器。|Could not load the language runtime. Check your connection and reload. Your draft is stored in this browser.',stopped:'已停止。本次运行未计为提交。|Stopped. No submission was recorded.',busy:'已有程序在运行。|A program is already running.'};
const pair=(name,data)=>{
  const text=String(data);
  const excerpt=text.length>1400?text.slice(0,650)+'\n…\n'+text.slice(-120):text;
  return `<div class="sample"><small>${fmt(name)}</small><pre>${esc(excerpt)}</pre></div>`;
};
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
const errorPanel=(r,exam)=>`<div class="bad"><strong>${esc(r.error)}</strong>${r.line?`<button class="where textlink">${t(`查看第 ${r.line} 行|Go to line ${r.line}`)}</button>`:''}<pre>${esc(r.message)}</pre>${!exam&&errors[r.error]?`<p>${t(errors[r.error])}</p>`:''}</div>`;
// Every lesson, practice and mock has its own editor and custom input.
export function workbench({id,m,exam,afterMock,lang='py'}){
  const cpp=lang==='cpp', file=cpp?'main.cpp':'main.py', language=cpp?'C++17':'Python 3';
  const loading=()=>t(cpp?'正在加载 C++ 编译器…|Loading the C++ compiler…':'正在加载 Python…|Loading Python…');
  const d=exam?(exam.drafts[id]??={}):draft(afterMock?reviewKey(afterMock.start,id):id);
  const sample=m?m.cases[0][0]:'';
  if(afterMock&&!d.started){
    const old=afterMock.drafts[id]||{};d.code=old.checked??old.code??'';d.input=old.input??sample;
  }
  d.started=true;d.input??=sample;d.history??=[];d.code??='';
  let disposed=false,busy=false;
  const bench=$('#bench');
  bench.innerHTML=`<div class="editor-toolbar"><div class="toolbar-left"><button class="file-tab" id="more-code" title="${t('历史记录与下载|History and download')}">${file}</button><span class="engine-status" id="engine"><span class="status-dot"></span><span id="engine-text">${language}</span></span></div>
    <div class="toolbar-right"><button class="toolbar-btn" id="clear">${t('清空|Clear')}</button>${exam||cpp?'':`<button class="toolbar-btn" id="step">${t('逐行|Step')}</button>`}<button class="${m?'toolbar-btn':'primary-btn'}" id="run" title="${t('运行|Run')} (⌘ / Ctrl + Enter)">${t('运行|Run')}</button>${m?`<button class="primary-btn" id="check" title="Shift + Enter">${t(exam?'提交|Submit':'检查|Check')}</button>`:''}<button class="toolbar-btn danger" id="stop" hidden>${t('停止|Stop')}</button></div></div>
    <div id="editor" class="editor-container"><span id="placeholder">${t(cpp?'在这里写 C++ 代码…|Write your C++ code here…':'在这里写 Python 代码…|Write your Python code here…')}</span></div>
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
  const cm=window.CodeMirror($('#editor'),{value:d.code,mode:cpp?'text/x-c++src':{name:'python',version:3},indentUnit:4,tabSize:4,matchBrackets:true,autoCloseBrackets:true,indentWithTabs:false,lineNumbers:true,lineWrapping:false,ariaLabel:t(`${language} 编辑器|${language} editor`),extraKeys:{Tab:cm=>cm.somethingSelected()?cm.indentSelection('add'):cm.execCommand('insertSoftTab'),'Shift-Tab':'indentLess','Ctrl-Enter':()=>start(false),'Cmd-Enter':()=>start(false),'Shift-Enter':()=>start(!!m),Esc:()=>run.focus()}});
  const observer=new ResizeObserver(()=>cm.refresh());observer.observe($('#editor'));
  const resultTitle=()=>`<div class="check-title ${d.passed?'good':'bad'}">${d.lastScore} / ${m.cases.length} ${t('个本地测试通过|local tests passed')}</div>`;
  function previousCheck(){
    const tests=$('#tests');
    tests.innerHTML=resultTitle();
    if(d.passed){
      if(!exam)tests.innerHTML+=`<div class="resume-link">${$('#after').innerHTML}</div>`;
    }else if(!exam&&m.cases[d.failure]){
      const [input,expected]=m.cases[d.failure];
      tests.innerHTML+=`<div class="diff">${pair('失败输入|Failing input',input)}${pair(m.validator?'一种合法输出|One valid output':'预期输出|Expected',expected)}</div>`;
      reuse(tests,input);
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
  function clearTrace(){if(traceLine){cm.removeLineClass(traceLine,'background','trace-line');traceLine=null}}
  function resetOutput(){
    clearTrace();$('#placeholder').hidden=!!d.code;
    $('#result').innerHTML=`<div class="empty-output">${fmt(m?'**运行** 使用输入栏的数据，**检查** 会测试更多输入。|**Run** uses the Input tab. **Check** runs additional tests.':cpp?'点击 **运行** 编译并运行代码。|Click **Run** to compile and run your program.':'点击 **运行** 测试代码，或点 **逐行** 查看每一步。|Click **Run** to test your code or **Step** to follow it line by line.')}</div>`;
    if(exam)$('#result').innerHTML=`<div class="empty-output">${t('运行使用输入栏的数据。提交会记录本次结果。|Run uses the Input tab. Submit records the result.')}</div>`;
    if(m&&d.checked===d.code)previousCheck();
    else $('#tests').innerHTML=`<div class="empty-output">${t(exam?'点提交记录当前版本。|Submit to record this version.':'点检查验证当前代码。|Click Check to test this version.')}</div>`;
    if($('#after'))$('#after').hidden=!(d.passed&&d.checked===d.code);
    if($('#sample'))$('#sample').hidden=panel!=='input-pane'||stdin.value===sample;
  }
  resetOutput();showPanel(m&&d.checked===d.code?'tests':'result');save();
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
    if(m)resetAttempt(d,sample);else keepDraft(d);
    fill('',sample);cm.clearHistory();
  }
  $('#more-code').onclick=()=>{
    const versions=[...d.history];
    const starter=cpp&&!exam&&!d.code.trim()&&m?.division==='Silver'?`<button class="btn ghost" id="starter">${t('插入 C++ 框架|Insert C++ starter')}</button>`:'';
    if(afterMock){
      const old=afterMock.drafts[id];
      if(old?.code&&old.code!==old.checked)versions.unshift({time:afterMock.finished,code:old.code,mock:true});
      if(old?.checked)versions.unshift({time:old.lastTime,code:old.checked,count:old.lastScore});
    }
    const dlg=modal('编辑器|Editor',`<div class="actions"><button id="download" class="btn ghost">${t(`下载 ${file}|Download ${file}`)}</button>${starter}${exam?'':`<button id="again" class="btn ghost">${t(m?'从头重做|Start again':'清空编辑器|Clear editor')}</button>`}</div>
      ${versions.length?`<h3>${t('历史记录|History')}</h3>${versions.map((h,i)=>`<button class="listitem" data-history="${i}">${new Date(h.time).toLocaleString(document.documentElement.lang)}<span>${h.mock?t('模拟草稿|Mock draft'):h.saved||!m?t('旧草稿|Old draft'):h.count+'/'+m.cases.length}</span></button>`).reverse().join('')}`:''}`,'small');
    if(starter)$('#starter',dlg).onclick=()=>{
      dlg.close();cm.setValue(cppStarter);
      cm.setCursor({line:cppStarter.split('\n').length-3,ch:4});cm.focus();
    };
    $('#download',dlg).onclick=()=>download(file,cm.getValue(),cpp?'text/x-c++src':'text/x-python');
    if(!exam)$('#again',dlg).onclick=()=>confirmBox(m?'从头再做一次？|Start again?':'重置编辑器？|Reset editor?',m?'当前代码会存在历史记录里，新一轮从空白开始。|Your code will be kept in history. Start a fresh attempt with a blank editor.':'这会清空代码和输入。|This will clear your code and input.',m?'开始重做|Start again':'重置|Reset',newAttempt);
    action(dlg,'history',i=>{
      const h=versions[i];modal('之前的版本|Earlier version',preview(h.code)+`<button class="btn ghost" id="restore">${t('恢复这份代码|Restore code')}</button>`);
      $('#restore').onclick=()=>{if(!exam&&h.assisted&&!d.passed)d.assisted=true;keepDraft(d);cm.setValue(h.code);dlg.close()};
    });
  };
  function trace(r,out){
    let k=0;
    function view(){
      clearTrace();
      const [line,values,printed]=r.steps[k]||[null,[],r.out];
      if(line){traceLine=cm.addLineClass(line-1,'background','trace-line');cm.scrollIntoView({line:line-1,ch:0},40)}
      out.innerHTML=`<div class="row"><span>${line?t(`第 ${line} 行执行前|Before line ${line}`):t(r.steps.length===240?'已到 240 步上限，以下为最终输出。|240-step limit. Final output below.':'程序已结束|Finished')}</span><div class="actions"><button class="toolbar-btn" id="previous-step" ${k?'':'disabled'}>${t('上一步|Back')}</button><button class="toolbar-btn" id="next-step" ${line?'':'disabled'}>${t('下一步|Next')}</button></div></div><pre>${esc(values.join('\n'))}</pre>${printed?pair('输出|Output',printed):''}`;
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
      let firstError;
      if(!grading){
        const r=results[0];firstError=r;
        if(tracing&&r.steps?.length)trace(r,out);
        else out.innerHTML=r.error?errorPanel(r,exam):`<pre>${esc(r.out||t('（没有输出）|(No output)'))}</pre>`+(r.err?pair('错误输出|Standard error',r.err):'');
      }else{
        const rows=judge(m,results),count=rows.filter(r=>r.ok).length,failed=rows.find(r=>!r.ok);
        const h={time:Date.now(),code:src,count,assisted:!!d.assisted};record(d,h);
        d.failure=rows.findIndex(r=>!r.ok);
        d.checked=src;d.lastScore=count;d.lastTime=h.time;d.firstTime??=h.time;d.passed=!failed;
        if(!failed)d.best=true;if($('#after'))$('#after').hidden=!!failed;
        save();if(exam)window.dispatchEvent(new Event('score'));
        firstError=failed?.result;
        out.innerHTML=resultTitle();
        if(!failed){out.innerHTML+=`<p>${t(exam?'已记录。|Submission recorded.':'每个输入都能得到正确答案吗？试着解释原因。|Can you explain why your solution works for every valid input?')}</p>`+(exam?'':$('#after').innerHTML)}
        else if(firstError?.error)out.innerHTML+=errorPanel(firstError,exam);
        else if(!exam)out.innerHTML+=`<div class="diff">${pair('失败输入|Failing input',failed.input)}${pair(m.validator?'一种合法输出|One valid output':'预期输出|Expected',failed.expected)}${pair('实际输出|Your output',failed.result?.out||'∅')}</div>`;
        else out.innerHTML+=`<p>${t('考试结束后可以查看失败的测试。|Review failing tests after the mock.')}</p>`;
        if(failed&&!exam&&!firstError?.error?.includes('Compile'))reuse(out,failed.input);
      }
      if($('.where',out))$('.where',out).onclick=()=>{cm.focus();cm.setCursor(firstError.line-1,0)};
    }catch(e){if(!disposed)out.textContent=t(failure[e.message]||failure.network)}
    finally{if(!disposed){setBusy(false);out.scrollTop=0}}
  }
  run.onclick=()=>start(false);if(check)check.onclick=()=>start(true);halt.onclick=()=>stop();
  if($('#step'))$('#step').onclick=()=>start(false,true);
  let exampleCode='';
  return {draft:d,dispose(){disposed=true;observer.disconnect();if(busy)stop()},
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
