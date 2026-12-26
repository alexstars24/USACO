const assert=require('node:assert/strict');

// Browser-only interaction tests. These use an isolated, disposable browser profile.
async function flows(p){
  const go=async key=>{await p.evaluate(key=>{location.hash=key},key);await p.waitForFunction(key=>location.hash==='#'+key,key)};
  const edit=src=>p.evaluate(code=>document.querySelector('.CodeMirror').CodeMirror.setValue(code),src);
  const solution=id=>p.evaluate(async id=>(await import('./course/index.js')).byTask(id).solution,id);
  const code=()=>p.evaluate(()=>document.querySelector('.CodeMirror').CodeMirror.getValue());
  const store=()=>p.evaluate(async()=>JSON.parse(localStorage.getItem((await import('./js/common.js')).KEY)));
  const home=async key=>{
    if(!await p.locator('.home-view').count())await p.click('a[href="#home"]');
    await p.click(`.home-link[href="#${key}"]`);await p.waitForSelector('dialog[open]');
  };
  const close=async()=>{await p.click('dialog[open] [data-close]');await p.waitForSelector('dialog[open]',{state:'hidden'})};
  const paper=async id=>{await p.click(`[data-paper="${id}"]`);await p.click('[data-ok]');await p.waitForSelector('#time')};
  const grade=async()=>{await p.click('#check');await p.waitForSelector('.check-title');await p.waitForSelector('#check:enabled')};
  const task=async id=>{await go('task/'+id);await p.waitForFunction(async id=>document.title.startsWith((await import('./course/index.js')).byTask(id).title.split('|').pop()+' ·'),id)};
  const solve=async id=>{await edit(await solution(id));await grade();await p.waitForSelector('.check-title.good')};
  const again=async()=>{await p.click('#more-code');await p.click('#again');await p.click('[data-ok]');assert.equal(await code(),'')};
  const toggle=async lang=>{await p.click('#lang');await p.click('[data-lang='+lang+']')};
  p.setDefaultTimeout(20000);
  await p.goto(new URL('#learn/0.1',p.url()).href);
  await p.click('[data-try]');await p.click('#step');await p.waitForSelector('#next-step');
  await p.click('#next-step');await p.click('#previous-step');
  await edit('x = 0\nprint(7)\nprint(1/x)');await p.click('#step');await p.waitForSelector('#next-step');
  for(let i=0;i<3;i++)await p.click('#next-step');
  assert.match(await p.innerText('#result'),/ZeroDivisionError/);assert.equal((await p.innerText('#result .sample pre')).trim(),'7');
  await p.click('#previous-step');assert.match(await p.innerText('#result'),/x = 0/);
  await edit('while True:\n    pass');await p.click('#run');await p.click('#stop');await p.waitForSelector('#result:text-matches("Stopped")');
  await edit('if x\n    print(2)');await p.click('#run');await p.click('#result .where');
  await edit('print(87)');
  await p.evaluate(()=>document.querySelector('.CodeMirror').CodeMirror.execCommand('selectAll'));
  await p.keyboard.press('Control+/');assert.equal(await code(),'# print(87)');
  await p.keyboard.press('Control+/');assert.equal(await code(),'print(87)');
  await p.click('#clear');await p.reload();await p.waitForSelector('#more-code');
  assert.equal(await code(),'');await p.click('#more-code');await p.locator('[data-history]').first().click();await p.click('#restore');assert.equal(await code(),'print(87)');
  await p.click('.page-nav-btn.primary');await p.click('[data-step]');
  const revealed=await p.locator('tbody tr:visible').count();assert(revealed>1);
  await p.reload();await p.waitForSelector('tbody tr');assert.equal(await p.locator('tbody tr:visible').count(),revealed);
  await p.click('.page-step-pill:text-is("Quiz")');
  const answer=await p.evaluate(async()=>(await import('./course/index.js')).byLesson('0.1').quiz.correct);
  await p.click(`[data-answer="${answer?0:1}"]`);await p.click('.quiz-why summary');
  await p.click(`[data-answer="${answer}"]`);assert.equal((await store()).done['0.1'],true);
  await p.click('#menu');
  assert.equal(await p.getAttribute('dialog .current:visible','href'),'#learn/0.1');
  await p.click('dialog a[href="#diagnostic"]');await p.waitForSelector('.diag-body');
  assert.equal((await store()).last,'learn/0.1');
  assert(!/[\u4e00-\u9fff]/.test(await p.innerText('.diag-body')));
  await p.click('[data-q="A1"][data-opt="1"]');await p.waitForSelector('[data-fb="A1"] .bad');
  await p.click('[data-q="A1"][data-opt="0"]');await p.waitForSelector('[data-fb="A1"] .good');
  assert.equal((await store()).diagnostic.A1,0);
  await p.reload();await p.waitForSelector('[data-fb="A1"] .good');
  await toggle('zh');assert.match(await p.innerText('.diag-head h1'),/前置基础自检/);
  await toggle('en');
  await p.click('#diag-reset');assert.deepEqual((await store()).diagnostic,{});
  await p.click('#menu');
  await p.click('dialog a[href="#learn/0.2"]');await p.waitForSelector('.topbar-crumb:has-text("0.2")');
  await p.click('[href="#playground"]');await p.click('#back-to-work');
  await p.waitForSelector('.topbar-crumb:has-text("0.2")');
  await task('rain');await p.click('.fold:last-of-type summary');await p.click('[data-help=syntax]');await close();
  assert(!(await store()).drafts.rain.assisted);
  await p.click('[data-help=hint]');await p.click('#more');await close();assert((await store()).drafts.rain.assisted);
  await edit('print(-4)');await grade();await p.waitForSelector('#reuse');
  await edit('print(2)');assert.match(await p.innerText('#tests'),/Previous check/);
  await p.click('[data-panel=input-pane]');await p.fill('#stdin','42');
  await p.evaluate(()=>document.querySelector('.CodeMirror').CodeMirror.setCursor(0,6));
  const original=(await store()).drafts.rain, scratch='print(int(input())+5)';
  await p.click('[href="#playground"]');await p.waitForSelector('#back-to-work');
  assert.equal(await p.locator('#reader,#check,[data-panel=tests]').count(),0);
  assert.equal(await code(),'');assert.equal(await p.inputValue('#stdin'),'');
  await edit(scratch);await p.click('[data-panel=input-pane]');await p.fill('#stdin','17');
  await p.click('#run');await p.waitForSelector('#result pre:text-is("22")');
  await p.click('#back-to-work');await p.waitForSelector('.check-title.previous');
  assert.deepEqual((await store()).drafts.rain,original);
  assert.equal(await p.inputValue('#stdin'),'42');assert.equal(await code(),'print(2)');
  assert.equal(await p.evaluate(()=>document.querySelector('.CodeMirror').CodeMirror.getCursor().ch),6);
  await p.evaluate(()=>document.querySelector('.CodeMirror').CodeMirror.undo());assert.equal(await code(),'print(-4)');
  await p.evaluate(()=>document.querySelector('.CodeMirror').CodeMirror.redo());assert.equal(await code(),'print(2)');
  await p.click('[href="#playground"]');await p.waitForSelector('#back-to-work');
  await p.reload();await p.waitForSelector('#back-to-work');
  assert.equal(await code(),scratch);assert.equal(await p.inputValue('#stdin'),'17');
  assert.equal((await store()).last,'task/rain');await p.click('#back-to-work');await p.waitForSelector('#check');
  await p.reload();await p.waitForSelector('.check-title.previous');assert.match(await p.innerText('#tests'),/-4/);await p.click('#reuse');
  assert.equal(await p.inputValue('#stdin'),await p.evaluate(async()=>(await import('./course/index.js')).byTask('rain').cases[0][0]));
  await solve('rain');assert((await store()).drafts.rain.passed);
  assert.equal(await p.locator('.reflection p:visible').count(),0);await p.click('.reflection summary');assert.match(await p.innerText('.reflection p'),/third/);
  await edit('# not checked');assert.equal(await p.locator('.reflection,.check-title.good,#after:visible').count(),0);
  await edit(await solution('rain'));await p.click('details:has(#notes)>summary');await p.fill('#notes','Keep my notes.');await again();
  assert.equal(await p.locator('#read .fold[open],#reuse,.reflection').count(),0);assert.equal(await p.inputValue('#notes'),'Keep my notes.');
  assert(!(await store()).drafts.rain.assisted);
  await p.click('#more-code');await p.locator('[data-history]').first().click();assert((await store()).drafts.rain.assisted);await p.click('#restore');
  assert.equal(await code(),await solution('rain'));assert((await store()).drafts.rain.assisted);

  // Transfer from the course, preserving old archive results and the return route.
  await go('learn/0.9');await p.click('.page-step-pill[data-page="4"]');
  assert.deepEqual(await p.locator('table a').allTextContents(),['1.1–1.4','2.1–2.2','3.1–3.2','4.1–4.2','10.4']);
  await p.click('table a[href="#learn/1.1"]');await p.waitForSelector('.topbar-crumb:has-text("1.1")');
  await task('marker');await solve('marker');assert.equal(await p.locator('#tests .result-links a[href="#task/uddered"]').count(),1);
  await p.click('#menu');assert.equal(await p.getAttribute('dialog .current:visible','href'),'#task/marker');
  await close();await p.click('#tests .result-links a[href="#task/uddered"]');
  await p.waitForSelector('.foot .back[href="#task/marker"]');
  await go('learn/1.4');await p.waitForSelector('.topbar-crumb:has-text("1.4")');
  await p.evaluate(async()=>{const {state,save}=await import('./js/common.js');state.archive[1228]={used:true,result:2,note:'Old note'};save()});
  await home('practice');
  assert.equal(await p.locator('.choices [href^="#task/"]').count(),30);
  assert.equal(await p.locator('.suggested').getAttribute('href'),'#task/uddered');
  assert.equal(await p.locator('.choices a[target],.choices details,.choices h3').count(),0);
  assert.equal(new Set(await p.locator('.choices a').evaluateAll(rows=>rows.map(a=>a.hash))).size,30);
  assert.equal(await p.locator('.external[open],.choices [data-paper]').count(),0);
  assert.equal(await p.locator('.mixed-list .listitem').count(),30);
  assert.equal(await p.locator('.mixed-list a[href="#task/marker"]').count(),0);
  assert.equal(await p.locator('.mixed-list a[href="#task/liars"] span').innerText(),'Assisted');
  assert(!/Simulation|Greedy|Astral Superposition|Lesson|Chapter/.test(await p.innerText('.mixed-list')));
  await p.click('.mixed-list a[href="#task/uddered"]');await p.waitForSelector('.problem');
  assert.equal(await p.locator('#input-pane.active').count(),1);
  await home('practice');assert.match(await p.locator('.suggested').innerText(),/Resume/);
  await p.click('.suggested');await p.waitForSelector('.problem');
  assert.deepEqual(Object.keys((await store()).archive),['1228']);assert.equal(await p.locator('#tests .reflection').count(),0);
  await solve('uddered');await p.click('details:has(#notes)>summary');await p.selectOption('#official-result','1');
  await p.click('.fold:last-of-type summary');await p.click('[data-help=hint]');await close();
  assert(!(await store()).drafts.uddered.assisted);assert.equal((await store()).archive[1083].result,1);
  await p.reload();await p.waitForSelector('#tests .reflection');await toggle('zh');await p.click('.reflection summary');
  assert.match(await p.innerText('.reflection p'),/两遍/);await toggle('en');
  assert.equal(await p.getAttribute('.foot .back','href'),'#learn/1.4');
  assert.equal(await p.locator('a[href="#learn/1.4"]').count(),1);
  await p.click('#tests [href="#task/abcs"]');await p.waitForSelector('h1:has-text("ABCs")');
  await solve('abcs');assert.equal(await p.getAttribute('#tests .result-links a.primary','href'),'#task/hungry');
  await p.click('.foot .back');await p.waitForSelector('.topbar-crumb:has-text("1.4")');
  await home('practice');
  assert.equal(await p.innerText('.mixed-list a[href="#task/uddered"] span'),'Independent');
  await p.click('.mixed-list a[href="#task/extra-1277"]');await p.waitForSelector('h1:has-text("Moo Operations")');
  await solve('extra-1277');await p.click('details:has(#notes)>summary');await p.fill('#notes','Only the ends.');
  await home('practice');assert.equal(await p.innerText('.mixed-list a[href="#task/extra-1277"] span'),'Independent');
  await close();
  await task('liars');assert.equal(await p.inputValue('#notes'),'Old note');assert((await store()).drafts.liars.assisted);
  await p.click('details:has(#notes)>summary');await p.selectOption('#official-result','1');assert.equal(await p.inputValue('#official-result'),'2');
  await again();assert(!(await store()).drafts.liars.assisted);
  await edit('print(5)');await grade();await p.click('#more-code');await p.locator('[data-history]').first().click();await close();
  assert(!(await store()).drafts.liars.assisted); // this round’s own submission
  await task('productive');await edit('print("YES\\nYES")');await grade();await edit('print("YES\\nNO")');await p.reload();
  await p.waitForSelector('.check-title.previous');assert.match(await p.innerText('#tests'),/First difference on output line 2/);
  assert.deepEqual((await p.locator('.diff pre').allTextContents()).slice(1),['NO','YES']);
  await grade();assert.match(await p.innerText('#tests'),/line 3/);
  await p.click('#reuse');assert.match(await p.inputValue('#stdin'),/^4 4\n10 11/);
  await home('progress');await p.click('summary:has-text("USACO practice log")');
  assert.equal(await p.locator('dialog a[href*="cpid=1083"]').count(),1);await close();

  await task('ledger');await p.click('#more-code');await p.click('#starter');assert((await code()).includes('int main()'));
  await p.click('[href="#playground"]');await p.waitForSelector('#back-to-work');
  assert.equal(await code(),'');assert.equal(await p.locator('#step').count(),0);
  await p.click('#more-code');await p.click('#starter');assert((await code()).includes('int main()'));
  const cpp='#include <iostream>\nint main(){std::cout << 35;}';
  await edit(cpp);await p.click('#run');await p.waitForSelector('#result pre:text-is("35")');
  await p.click('#back-to-work');await p.waitForSelector('#check');assert((await code()).includes('cin.tie'));
  await edit('#include <iostream>\nint main(){ std::cout << 3 }');await p.click('#run');await p.waitForSelector('#result .where');
  await p.click('#reference');assert((await p.innerText('.entry:first-child summary')).includes('main'));
  await p.fill('#term','C++ lower_bound');assert(await p.locator('#entries .entry').count()>0);await close();
  await home('practice');
  assert.equal(await p.locator('.mixed-list a[href^="#task/"]').count(),24);
  assert.equal(await p.locator('.choices a[target]').count(),0);
  await close();
  await p.evaluate(async()=>{
    const {state,save}=await import('./js/common.js');
    state.archive[572]={note:'Old Silver note',used:true,result:2};
    state.archive[666]={note:'Independent',result:1};
    save();
  });
  await home('practice');
  assert.equal(await p.innerText('.mixed-list a[href="#task/extra-572"] span'),'Assisted');
  assert.equal(await p.innerText('.mixed-list a[href="#task/extra-666"] span'),'Independent');
  await p.click('.mixed-list a[href="#task/extra-572"]');await p.waitForSelector('h1:has-text("Breed Counting")');
  assert.equal(await p.inputValue('#notes'),'Old Silver note');
  assert.equal(await p.inputValue('#official-result'),'2');
  assert.equal(await p.getAttribute('#read a[href*="cpid=572"]','target'),'_blank');
  await p.click('details:has(#notes)>summary');await p.selectOption('#official-result','1');
  assert.equal((await store()).archive['572'].result,2);
  await solve('extra-572');
  assert.equal(await p.getAttribute('#tests .result-links a.primary','href'),'#task/extra-835');
  await home('progress');assert.equal(await p.locator('dialog a[href*="cpid=572"]').count(),1);
  await close();await home('mock');assert.equal(await p.locator('[data-paper]').first().getAttribute('data-paper'),'dec24-silver');
  await paper('dec24-silver');assert.equal((await store()).active.focus,'cake');
  assert.equal(await p.locator('#step,[data-help],#menu,#practice,#reference,[href="#home"],[href="#playground"],#read a[href^="https:"]').count(),0);
  await p.evaluate(()=>{location.hash='playground'});await p.waitForFunction(()=>location.hash==='#exam/cake');
  await p.click('.scoring summary');assert.deepEqual(await p.locator('.scoring tbody tr:visible td:first-child').allTextContents(),['2','3','4–7','8–11']);
  await solve('cake');assert((await store()).active.drafts.cake.passed);assert.equal(await p.locator('#tests .reflection').count(),0);
  await p.click('[href="#exam/forest"]');await p.waitForSelector('.question-nav [href="#exam/forest"].current');
  await edit('#include <iostream>\nint main(){std::cout << 0;}');await grade();assert.equal(await p.locator('#reuse,.diff').count(),0);
  await edit('// draft');await p.reload();await p.waitForSelector('#time');assert.equal(await code(),'// draft');
  await p.evaluate(()=>{location.hash='reference'});await p.waitForFunction(()=>location.hash==='#exam/forest');assert.equal(await p.locator('dialog[open]').count(),0);
  await p.click('#finish');await p.click('[data-ok]');await p.waitForSelector('.recap');
  const e=(await store()).exams[0];assert.notEqual(e.drafts.forest.checked,e.drafts.forest.code);
  assert.equal(await p.locator('.recap a[href*="cpid=1446"]').count(),1);
  await p.fill('[data-note=cake]','trace 6');await p.fill('[data-mark=cake]','practice');
  const forest=p.locator('.recap').nth(1);await forest.locator('>summary').click();await forest.locator('.first-failure>summary').click();
  assert.deepEqual((await forest.locator('.diff pre').allTextContents()).slice(1),['3','0']);
  await forest.locator('a[href^="#task/forest/"]').click();await p.waitForSelector('#reuse');
  assert.match(await p.innerText('#tests'),/Mock submission/);assert.equal(await code(),e.drafts.forest.checked);
  await p.click('#reuse');assert.match(await p.inputValue('#stdin'),/7 1 6 4 8/);
  await edit('// keep separately');await p.click('.foot .back');await p.waitForSelector('.recap');
  assert.equal((await store()).exams[0].drafts.forest.code,'// draft');
  await p.click('a[href^="#task/cake/"]');await p.waitForSelector('.reflection');await p.click('.fold:last-of-type summary');
  await p.click('[data-help=hint]');await close();assert(!(await store()).drafts['review-'+e.start+'-cake'].assisted);
  await p.click('.foot .back');await p.waitForSelector('.recap');
  await p.click('[data-retry=cake]');await p.click('[data-ok]');await p.waitForFunction(()=>document.title.startsWith('Cake Game')&&location.hash.startsWith('#task/cake/'));assert.equal(await code(),'');
  assert.equal(await p.locator('#tests .reflection,#tests .check-title').count(),0);
  await p.click('.foot .back');await p.waitForSelector('.recap');await p.click('[href="#progress"]');await p.waitForSelector('#export');
  const download=p.waitForEvent('download');await p.click('#export');
  const backup=await require('node:fs/promises').readFile(await (await download).path());
  const data=JSON.parse(backup.toString()).data;assert.equal(data.exams[0].review.cake.note,'trace 6');
  assert.deepEqual(await p.evaluate(async()=>{
    const {fresh}=await import('./js/common.js'),{restoreBackup}=await import('./js/backup.js');
    const old=fresh();delete old.course;delete old.pageLayout;old.pages={'0.7':2,'0.8':3,'0.9':4,'1.4':2,'10.4':1};
    const read=data=>restoreBackup(JSON.stringify({app:'usaco-bronze',data}));
    return read(read(old)).pages;
  }),{'0.7':2,'0.8':5,'0.9':5,'1.4':4,'10.4':2});
  assert.deepEqual(await p.evaluate(async()=>{
    const {fresh}=await import('./js/common.js'),{restoreBackup}=await import('./js/backup.js');
    const old={...fresh(),pageLayout:2,pages:{'2.6':3,'4.2':2,'0.4':0,'4.1':3},walks:{'0.4:2':3,'0.6:1':2,'4.1:3':2}};
    const read=data=>restoreBackup(JSON.stringify({app:'usaco-workbook',data}));
    const {pageLayout,pages,walks}=read(read(old));return {pageLayout,pages,walks};
  }),{pageLayout:3,pages:{'2.6':5,'4.2':4,'0.4':0,'4.1':3},walks:{'0.4:3':3,'0.6:2':2,'4.1:3':2}});
  assert(await p.evaluate(async()=>{
    const {restoreBackup}=await import('./js/backup.js');
    try{restoreBackup('{"app":"other","data":null}');return false}catch{return true}
  }));
  await p.locator('#file').setInputFiles({name:'usaco.json',mimeType:'application/json',buffer:backup});
  await Promise.all([p.waitForEvent('load'),p.click('[data-ok]')]);await p.waitForSelector('#reference');
  assert.deepEqual((await store()).exams,data.exams);
  assert.equal((await store()).drafts['extra-1277'].notes,'Only the ends.');
  assert.equal((await store()).drafts['extra-572'].notes,'Old Silver note');
  assert.equal((await store()).drafts['playground-py'].code,scratch);
  assert.equal((await store()).drafts['playground-cpp'].code,cpp);
  await home('mock');await p.click('[data-division=Bronze]');await paper('jan25');
  await edit('raise ValueError("private text")');await grade();assert.doesNotMatch(await p.innerText('#tests'),/private text/);
  await p.evaluate(async()=>{const {state,save}=await import('./js/common.js');state.active.end=Date.now()-1;save()});
  await p.reload();await p.waitForSelector('.recap');assert.equal((await store()).active,null);assert.equal((await store()).exams.length,2);
  await p.click('.first-failure>summary');assert.match(await p.innerText('.first-failure'),/private text/);assert.match(await p.innerText('.first-failure'),/Failing input/);
  console.log('Trace, errors, retained failures, quiz, mixed practice, retry, history, archive, mocks, review, backups and expiry passed.');
}

async function pages(p){
  await p.setViewportSize({width:1280,height:770});
  const stats=await p.evaluate(async()=>{
    const {state,reviewKey}=await import('./js/common.js');
    const {lessons,tasks,papers}=await import('./course/index.js');
    const errors=[],overflow=[];let count=0,reflections=0;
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
        const stamp=1000+papers.findIndex(p=>p.ids.includes(m.id));
        // Render the post-pass controls as well as the statement in this disposable profile.
        state.drafts[m.exam?reviewKey(stamp,m.id):m.id]={started:true,checked:m.solution,code:m.solution,passed:true,lastScore:m.cases.length};
        show('task/'+m.id+(m.exam?'/'+stamp:''));
        for(const el of document.querySelectorAll('details.fold'))el.open=true;
        inspect(lang+' '+m.id);
        const targets=Array.from(document.querySelectorAll('#app a[href^="#"]'),a=>a.hash);
        if(new Set(targets).size!==targets.length)errors.push([m.id,'duplicate link']);
        if(!document.querySelector('#check')||!document.querySelector('[data-help=syntax]'))errors.push([m.id,'missing controls']);
        const detail=document.querySelector('#tests .reflection');
        if(!detail||detail.open)errors.push([m.id,'missing or revealed answer']);
        else{
          detail.open=true;reflections++;
          const text=detail.innerText,zh=/[\u4e00-\u9fff]/.test(text);
          if(zh!==(lang==='zh')||/undefined|`/.test(text)||!detail.querySelector('p')?.innerText)errors.push([m.id,text]);
          if(detail.scrollWidth>detail.clientWidth+1)overflow.push(lang+' reflection '+m.id);
        }
      }
    }
    return {count,reflections,errors,overflow};
  });
  console.log('Page checks:',JSON.stringify(stats).slice(0,1400));assert.equal(stats.errors.length+stats.overflow.length,0);
}
module.exports={flows,pages};
