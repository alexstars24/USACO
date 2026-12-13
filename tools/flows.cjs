const assert=require('node:assert/strict');

// Browser-only interaction tests. These use an isolated, disposable browser profile.
async function flows(p){
  const go=async key=>{await p.evaluate(key=>{location.hash=key},key);await p.waitForFunction(key=>location.hash==='#'+key,key)};
  const edit=src=>p.evaluate(code=>document.querySelector('.CodeMirror').CodeMirror.setValue(code),src);
  const solution=id=>p.evaluate(async id=>(await import('./course/index.js')).byTask(id).solution,id);
  const code=()=>p.evaluate(()=>document.querySelector('.CodeMirror').CodeMirror.getValue());
  const store=()=>p.evaluate(async()=>JSON.parse(localStorage.getItem((await import('./js/common.js')).KEY)));
  const close=async()=>{await p.click('dialog[open] [data-close]');await p.waitForSelector('dialog[open]',{state:'hidden'})};
  const paper=async id=>{await p.click(`[data-paper="${id}"]`);await p.click('[data-ok]');await p.waitForSelector('#time')};
  const grade=async()=>{await p.click('#check');await p.waitForSelector('.check-title');await p.waitForSelector('#check:enabled')};
  const task=async id=>{await go('task/'+id);await p.waitForFunction(async id=>document.title.startsWith((await import('./course/index.js')).byTask(id).title.split('|').pop()+' ·'),id)};
  p.setDefaultTimeout(20000);
  await p.goto(new URL('#learn/0.1',p.url()).href);
  await p.click('[data-try]');await p.click('#step');await p.waitForSelector('#next-step');
  await p.click('#next-step');await p.click('#previous-step');
  await edit('while True:\n    pass');await p.click('#run');await p.click('#stop');await p.waitForSelector('#result:text-matches("Stopped")');
  await edit('if x\n    print(2)');await p.click('#run');await p.click('#result .where');
  await edit('print(87)');await p.click('#clear');await p.reload();await p.waitForSelector('#more-code');
  assert.equal(await code(),'');await p.click('#more-code');await p.locator('[data-history]').first().click();await p.click('#restore');assert.equal(await code(),'print(87)');
  await p.click('.page-nav-btn.primary');await p.click('[data-step]');
  const revealed=await p.locator('tbody tr:visible').count();assert(revealed>1);
  await p.reload();await p.waitForSelector('tbody tr');assert.equal(await p.locator('tbody tr:visible').count(),revealed);
  await p.click('.page-step-pill:text-is("Quiz")');
  const answer=await p.evaluate(async()=>(await import('./course/index.js')).byLesson('0.1').quiz.correct);
  await p.click(`[data-answer="${answer?0:1}"]`);await p.click('.quiz-why summary');
  await p.click(`[data-answer="${answer}"]`);assert.equal((await store()).done['0.1'],true);
  await task('rain');await p.click('.fold:last-of-type summary');await p.click('[data-help=syntax]');await close();
  assert(!(await store()).drafts.rain.assisted);
  await p.click('[data-help=hint]');await p.click('#more');await close();assert((await store()).drafts.rain.assisted);
  await edit('print(-4)');await grade();await p.waitForSelector('#reuse');await p.reload();await p.click('#reuse');
  assert.equal(await p.inputValue('#stdin'),await p.evaluate(async()=>(await import('./course/index.js')).byTask('rain').cases[0][0]));
  await edit(await solution('rain'));await grade();assert((await store()).drafts.rain.passed);
  await p.click('#more-code');await p.click('#again');await p.click('[data-ok]');assert.equal(await code(),'');
  await p.click('#more-code');await p.locator('[data-history]').first().click();await p.click('#restore');
  assert.equal(await code(),await solution('rain'));assert((await store()).drafts.rain.assisted);
  await task('ledger');await p.click('#more-code');await p.click('#starter');assert((await code()).includes('int main()'));
  await edit('#include <iostream>\nint main(){ std::cout << 3 }');await p.click('#run');await p.waitForSelector('#result .where');
  await p.click('#reference');assert((await p.innerText('.entry:first-child summary')).includes('main'));
  await p.fill('#term','C++ lower_bound');assert(await p.locator('#entries .entry').count()>0);await close();
  await p.click('#practice');await p.locator('.problems[open] .external>summary').click();
  const more=p.locator('[data-entry="572"]');await more.locator('>summary').click();await more.locator('[data-hint]>summary').click();
  await p.waitForSelector('[data-entry="572"] .assisted:visible');await more.locator('select').selectOption('1');
  assert.equal((await store()).archive['572'].result,2);
  await p.click('#mock');assert.equal(await p.locator('[data-paper]').first().getAttribute('data-paper'),'dec24-silver');
  await paper('dec24-silver');assert.equal((await store()).active.focus,'cake');
  assert.equal(await p.locator('#step,[data-help],#menu,#practice,#reference,[href="#home"],#read a[href^="https:"]').count(),0);
  await p.click('.scoring summary');assert.equal(await p.locator('.scoring tbody tr:visible').count(),4);
  await edit(await solution('cake'));await grade();assert((await store()).active.drafts.cake.passed);
  await p.click('[href="#exam/forest"]');await p.waitForSelector('.question-nav [href="#exam/forest"].current');
  await edit('#include <iostream>\nint main(){std::cout << 0;}');await grade();assert.equal(await p.locator('#reuse,.diff').count(),0);
  await edit('// draft');await p.reload();await p.waitForSelector('#time');assert.equal(await code(),'// draft');
  await p.evaluate(()=>{location.hash='reference'});await p.waitForFunction(()=>location.hash==='#exam/forest');assert.equal(await p.locator('dialog[open]').count(),0);
  await p.click('#finish');await p.click('[data-ok]');await p.waitForSelector('.recap');
  const e=(await store()).exams[0];assert.notEqual(e.drafts.forest.checked,e.drafts.forest.code);
  assert.equal(await p.locator('.recap a[href*="cpid=1446"]').count(),1);
  await p.fill('[data-note=cake]','trace 6');await p.fill('[data-mark=cake]','practice');
  await p.click('[data-retry=cake]');await p.click('[data-ok]');await p.waitForFunction(()=>document.title.startsWith('Cake Game')&&location.hash.startsWith('#task/cake/'));assert.equal(await code(),'');
  await p.click('.foot .back');await p.waitForSelector('.recap');await p.click('[href="#progress"]');await p.waitForSelector('#export');
  const download=p.waitForEvent('download');await p.click('#export');
  const backup=await require('node:fs/promises').readFile(await (await download).path());
  const data=JSON.parse(backup.toString()).data;assert.equal(data.exams[0].review.cake.note,'trace 6');
  assert(await p.evaluate(async()=>{
    const {restoreBackup}=await import('./js/backup.js');
    try{restoreBackup('{"app":"other","data":null}');return false}catch{return true}
  }));
  await p.locator('#file').setInputFiles({name:'usaco.json',mimeType:'application/json',buffer:backup});
  await Promise.all([p.waitForEvent('load'),p.click('[data-ok]')]);await p.waitForSelector('#menu');
  assert.deepEqual((await store()).exams,data.exams);
  await p.click('#practice');await p.click('#mock');await paper('jan25');
  await p.evaluate(async()=>{const {state,save}=await import('./js/common.js');state.active.end=Date.now()-1;save()});
  await p.reload();await p.waitForSelector('.recap');assert.equal((await store()).active,null);assert.equal((await store()).exams.length,2);
  console.log('Trace, stop, errors, walkthrough, quiz, hints, retry, history, archive, mock, export/import and expiry passed.');
}

async function pages(p){
  await p.setViewportSize({width:1280,height:770});
  const stats=await p.evaluate(async()=>{
    const {state}=await import('./js/common.js');
    const {lessons,tasks,papers}=await import('./course/index.js');
    const errors=[],overflow=[];let count=0;
    const show=path=>{history.replaceState(null,'','#'+path);window.dispatchEvent(new Event('refresh'))};
    for(const [i,paper] of papers.entries())state.exams.push({paper:paper.id,ids:paper.ids,start:1000+i,end:2000+i,finished:1900+i,drafts:{},review:{}});
    function inspect(label){
      const el=document.querySelector('#read'),text=el.innerText;
      if(!el.querySelector('h1')||/undefined|\*\*[^* ]+\*\*/.test(text)||state.lang==='en'&&/[\u4e00-\u9fff]/.test(text))errors.push([label,text.slice(0,140)]);
      if(el.scrollWidth>el.clientWidth+1||document.documentElement.scrollWidth>window.innerWidth)overflow.push(label);
      count++;
    }
    for(const lang of ['en','zh']){
      state.lang=lang;
      for(const l of lessons){
        show('learn/'+l.id);
        for(let i=0;i<=l.pages.length;i++){
          document.querySelector(`.page-step-pill[data-page="${i}"]`).click();
          const walk=document.querySelector('[data-step]');while(walk&&!walk.hidden)walk.click();
          if(i===l.pages.length)document.querySelector(`[data-answer="${l.quiz.correct}"]`).click();
          inspect(lang+' '+l.id+':'+i);
        }
      }
      for(const m of tasks){
        const paper=papers.findIndex(p=>p.ids.includes(m.id));show('task/'+m.id+(m.exam?'/'+(1000+paper):''));
        for(const el of document.querySelectorAll('details.fold'))el.open=true;
        inspect(lang+' '+m.id);
        if(!document.querySelector('#check')||!document.querySelector('[data-help=syntax]'))errors.push([m.id,'missing controls']);
      }
    }
    return {count,errors,overflow};
  });
  console.log('Page checks:',JSON.stringify(stats).slice(0,1400));assert.equal(stats.errors.length+stats.overflow.length,0);
}
module.exports={flows,pages};
