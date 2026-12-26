import {icon} from './icons.js';
export {icon};
export const $=(selector,root=document)=>root.querySelector(selector);
export const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
export const KEY='usaco.bronze.v1';
export const fresh=()=>({version:1,pageLayout:3,lang:'en',dark:false,width:48,deck:36,done:{},pages:{},walks:{},quiz:{},diagnostic:{},drafts:{},exams:[],last:'learn/0.1',course:'',active:null,scroll:{},archive:{}});
// Zero-based insertion points in the preceding release. Repeated points add
// multiple pages before the same old page. Quizzes follow the numbered pages.
const layouts={
  2:{'0.7':[3],'0.8':[3,3],'0.9':[4],'1.4':[2],'10.4':[1]},
  3:{
    '0.3':[3],'0.4':[1],'0.5':[2],'0.6':[1],'1.3':[1],'1.4':[1],
    '2.2':[2],'2.3':[1],'2.4':[1],'2.5':[3],'2.6':[1,3],'3.1':[3],'3.2':[2],'3.3':[2],
    '4.1':[4],'4.2':[2,2],'4.3':[1],'4.4':[1],'6.4':[2],'7.3':[1],
    '8.4':[3],'8.5':[1],'9.1':[1],'9.4':[1]
  }
};
export function alignPages(data){
  if(!data?.pages)return data;
  for(const [version,changes] of Object.entries(layouts)){
    if(data.pageLayout>=Number(version))continue;
    const shift=(id,i)=>i+(changes[id]?.filter(at=>i>=at).length||0);
    for(const id of Object.keys(changes)){
      if(Number.isInteger(data.pages[id]))data.pages[id]=shift(id,data.pages[id]);
    }
    if(data.walks)data.walks=Object.fromEntries(Object.entries(data.walks).map(([key,n])=>{
      const [id,i]=key.split(':');
      return [Object.hasOwn(changes,id)?id+':'+shift(id,Number(i)):key,n];
    }));
    data.pageLayout=Number(version);
  }
  return data;
}
export function load() {
  try {return Object.assign(fresh(),alignPages(JSON.parse(localStorage.getItem(KEY)||'null')));}
  catch{return fresh()}
}
export const state=load();
let stale=false;
export function freeze(){stale=true}
export function save(){
  if(stale)return;
  try {localStorage.setItem(KEY,JSON.stringify(state));return true;}
  catch {toast(t('本机存储空间不足或被关闭，请在进度页导出备份。|Storage unavailable. Export a backup from Progress.'))}
}
export const t=text=>{
  const [zh,en]=String(text??'').split('|');return state.lang==='en' ? en??zh : zh;
};
export const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const fmt=text=>esc(t(text)).replace(/`([^`]+)`|\*\*(.+?)\*\*/g,(_,code,bold)=>code?`<code>${code}</code>`:`<strong>${bold}</strong>`).replaceAll('\n','<br>');
export const prose=text=>t(text).split('\n\n').map(block=>{
  const lines=block.split('\n').filter(Boolean);
  if(!lines.some(line=>line.startsWith('- ')))return `<p>${fmt(block)}</p>`;
  let html='',items=[],para=[];
  const flushPara=()=>{if(para.length){html+=`<p>${fmt(para.join('\n'))}</p>`;para=[]}};
  const flushList=()=>{if(items.length){html+=`<ul class="spec-list">${items.map(item=>`<li>${fmt(item)}</li>`).join('')}</ul>`;items=[]}};
  for(const line of lines){
    if(line.startsWith('- ')){flushPara();items.push(line.slice(2))}
    else{flushList();para.push(line)}
  }
  flushPara();flushList();
  return html;
}).join('');
export const ext=(url,label)=>`<a class="textlink" href="${esc(url)}" rel="noopener noreferrer" target="_blank">${fmt(label)} ${icon('external',14)}</a>`;
export function draft(id){return state.drafts[id]??={}}
export const reviewKey=(time,id)=>`review-${time}-${id}`;
export const archiveResults=['未记录|Not recorded','独立完成|Independent','辅助完成|Assisted','部分通过|Partial'];
export function record(d,version){
  (d.history??=[]).push({...version,round:d.round||0});
  if(d.history.length>24)d.history.shift();
}
// Keep a recoverable copy when replacing text, even when it has never been checked.
export function keepDraft(d){
  if(d.code?.trim()&&d.history?.at(-1)?.code!==d.code){
    record(d,{time:Date.now(),code:d.code,saved:true,assisted:!!d.assisted});
  }
}
export function resetAttempt(d,input){
  keepDraft(d);
  Object.assign(d,{code:'',input,passed:false,retry:true,round:(d.round||0)+1,assisted:false,checked:undefined,hint:0,lastScore:undefined,firstTime:undefined,lastTime:undefined,failure:undefined,issue:undefined,started:true});
}
export function retry(m,exam=null){
  const id=m.id,key=exam?reviewKey(exam.start,id):id;
  confirmBox('从空白开始？|Retry from blank?',
    '这次会从空白编辑器开始。点击编辑器顶部的文件名可以找回旧代码。|Start with a blank editor. Click the filename above the editor to find earlier code.',
    '重做|Retry',()=>{
      resetAttempt(draft(key),m.cases[0][0]);save();
      const dest=`#task/${id}${exam?'/'+exam.start:''}`;
      if(location.hash===dest)window.dispatchEvent(new Event('refresh'));else location.hash=dest;
    });
}
export function passed(id){const d=draft(id);return !!(d.best)}
export function status(id){
  const d=state.drafts[id]||{};
  if(d.retry&&!d.passed)return '重做中|Retrying';
  if(d.passed){
    if(d.assisted)return '辅助完成|Assisted';
    if(d.retry)return '独立重做|Re-solved';
    return id.startsWith('review-')?'已订正|Reviewed':'独立完成|Independent';
  }
  return d.started?'练习中|In progress':'未开始|New';
}
export function duration(ms){const sec=Math.ceil(ms/1000);return [Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(n=>String(n).padStart(2,'0')).join(':')}
export function stamp(ms){return new Date(ms).toLocaleDateString(state.lang==='zh'?'zh-CN':'en-US',{month:'short',day:'numeric'})}
export function toast(text){const box=$('#toast');box.textContent=text;box.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>box.classList.remove('show'),3300)}
export function modal(title,content,cls='') {
  const d=$('#dialog');d.className=cls;d.innerHTML=`<div class="row modal-title"><h2>${fmt(title)}</h2><button aria-label="${t('关闭|Close')}" class="plain" data-close>${icon('close',21)}</button></div><div class="modal-body">${content}</div>`;
  d.setAttribute('aria-label',t(title));if(!d.open)d.showModal(); $('.modal-body',d).scrollTop=0;
  d.querySelector('[data-close]').onclick=()=>d.close();d.onclick=e=>{if(e.target.closest('a[href^="#"]')||e.target===d&&(e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom))d.close()};
  return d;
}
export function confirmBox(title,body,label,onOk){
  const d=modal(title,prose(body)+`<div class="actions"><button class="btn ghost" data-no>${t('取消|Cancel')}</button><button class="btn" data-ok>${fmt(label)}</button></div>`,'small');
  $('[data-no]',d).onclick=()=>d.close();$('[data-ok]',d).onclick=()=>{d.close();onOk()};$('[data-no]',d).focus();
}
export function download(name,text,type='text/plain'){
  const blob=new Blob([text],{type:`${type};charset=utf-8`}); const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
export function table(headers,rows){
  const cell=v=>v?.lesson?`<a href="#learn/${encodeURIComponent(v.lesson)}">${fmt(v.label)}</a>`:fmt(v);
  return `<div class="table-scroll"><table><thead><tr>${headers.map(h=>`<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(v=>`<td>${cell(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
export const route=(...args)=>location.hash=args.map(encodeURIComponent).join('/');
export function action(root,attr,fn){root.querySelectorAll(`[data-${attr}]`).forEach(el=>el.onclick=()=>fn(el.getAttribute(`data-${attr}`),el))}
export function preview(code){return `<pre class="source"><code>${esc(code)}</code></pre>`}
export const safety='正式比赛中请关闭本站，遵守当场规则。|Close this site during a live contest and follow the official rules.';
