// Optional integration checks. Point SITE at the site root (including the trailing slash).
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const site=process.env.SITE||'http://127.0.0.1:8246/';
async function runtimes(page){
  const result=await page.evaluate(async()=>{
    const {execute}=await import('./js/runner.js');
    const {tasks,lessons}=await import('./course/index.js');
    const {judge}=await import('./js/judge.js');
    const stats={examples:0,tasks:0,cases:0,errors:[]};
    const done=new Set();
    for(const lang of ['py','cpp']){
      async function checkExample(name,code,input,expected){
        const key=JSON.stringify([code,input,expected]);
        if(done.has(key))return;
        done.add(key);
        try{
          const [r]=await execute(code,[input],undefined,false,lang);
          if(r.error||r.out.trim()!==String(expected))stats.errors.push([name,r.error,r.message?.slice(0,320),r.out?.slice(0,110),expected]);
          stats.examples++;
        }catch(e){stats.errors.push([name,e.message])}
      }
      for(const task of tasks.filter(m=>m.lang===lang)){
        try{
          const results=await execute(task.solution,task.cases.map(c=>c[0]),undefined,false,lang);
          const fail=judge(task,results).find(row=>!row.ok);
          if(fail)stats.errors.push([task.id,fail.expected.slice(0,90),fail.result?.error,fail.result?.message?.slice(0,360),fail.result?.out?.slice(0,100)]);
          stats.cases+=results.length;stats.tasks++;
        }catch(e){stats.errors.push([task.id,e.message])}
      }
      for(const l of lessons.filter(l=>l.lang===lang))for(const {figure:f} of l.pages){
        if(f?.type==='code')await checkExample(l.id,f.code,f.input,f.output);
      }
      for(const t of tasks.filter(t=>t.lang===lang))await checkExample(t.id,t.syntax,t.syntaxInput||'',t.syntaxOutput);
    }
    return stats;
  });
  console.log('Browser runtimes:',JSON.stringify(result));
  assert.equal(result.errors.length,0);
}
async function smoke(p){
  const go=async hash=>{await p.evaluate(key=>location.hash=key,hash);await p.waitForFunction(key=>location.hash==='#'+key,hash)};
  assert.equal((await p.innerText('#lang')).trim(),'Language');
  assert(!/[\u4e00-\u9fff]/.test(await p.innerText('body')));
  await p.click('[data-example]');
  await p.waitForFunction(()=>document.querySelector('#inline-output')?.innerText.trim()==='True');
  await go('learn/11.1');await p.waitForSelector('#more-code:text-is("main.cpp")');
  await p.click('[data-example]');
  await p.waitForFunction(()=>document.querySelector('#inline-output')?.innerText.trim()==='7');
  for(const id of ['convention','cpp-gate','herdle']){
    await go('task/'+id);
    await p.waitForFunction(async id=>document.title.startsWith((await import('./course/index.js')).byTask(id).title.split('|').pop()+' ·'),id);
    await p.evaluate(async id=>document.querySelector('.CodeMirror').CodeMirror.setValue((await import('./course/index.js')).byTask(id).solution),id);
    await p.click('#check');await p.waitForSelector('.check-title.good');
    await p.waitForSelector('#tests .result-links a.primary');
    assert.equal(await p.locator('#after').count(),0);
  }
  await p.reload();await p.waitForSelector('.check-title.good');
  await p.click('#lang');await p.click('[data-lang=zh]');assert.equal((await p.innerText('#lang')).trim(),'语言');
  await p.click('#lang');await p.click('[data-lang=en]');
  await p.click('a.text-btn[href="#home"]');await p.waitForSelector('.home-cols');
  assert.equal(await p.locator('.stage').count(),4);
  await p.click('a.home-link[href="#mock"]');await p.waitForSelector('[data-paper]');
  assert.equal(await p.locator('a[href="#reference"],#reference').count(),1);
  assert.equal(await p.locator('#app [href="#practice"]').count(),1);
  assert.equal(await p.locator('#mast [href="#home"],#menu,#practice').count(),0);
  assert.deepEqual(await p.locator('[data-paper]').evaluateAll(rows=>rows.map(r=>r.dataset.paper)),['jan25','second26']);
  const labels=()=>p.locator('[data-paper]').evaluateAll(rows=>rows.map(r=>r.firstChild.textContent));
  assert.deepEqual(await labels(),['2024–25 season · Contest 2','2025–26 season · Contest 2']);
  await p.click('[data-division=Silver]');
  assert.deepEqual(await p.locator('[data-paper]').evaluateAll(rows=>rows.map(r=>r.dataset.paper)),['dec24-silver','first26-silver']);
  assert.deepEqual(await labels(),['2024–25 season · Contest 1','2025–26 season · Contest 1']);
  await p.click('[data-paper=first26-silver]');await p.click('[data-no]');
  await p.waitForSelector('[data-paper=first26-silver]');
  assert.equal(await p.locator('#time').count(),0);
  await p.click('[data-close]');
  console.log('Desktop, language switch, Run, Check, reload, Home and mock selection passed.');
}
(async()=>{
  const b=await chromium.launch({channel:process.env.CHANNEL||'chrome',headless:true});
  try{
    const p=await b.newPage({viewport:{width:1380,height:840}});p.setDefaultTimeout(100000);
    p.on('pageerror',e=>{console.error(e);process.exitCode=1});
    p.on('console',m=>{if(m.type()==='warning'||m.type()==='error')console.error(m.text().slice(0,320))});
    await p.goto(site);await p.waitForSelector('#lang');
    if(process.argv.includes('--all'))await runtimes(p);
    await smoke(p);
    if(process.argv.includes('--flows')){
      const {flows,pages}=require('./flows.cjs');
      await flows(p);await pages(p);
    }
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
