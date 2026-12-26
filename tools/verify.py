"""Exercise the shipped course with Python, C++17 and the same JS validators as the site."""
from contextlib import redirect_stdout
from tempfile import TemporaryDirectory
from functools import cache
import os
from pathlib import Path
import io
import json
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]

def node(script, payload=None):
    return subprocess.run(['node', '--input-type=module', '-e', script], cwd=ROOT,
                          check=True, text=True, input=payload, stdout=subprocess.PIPE).stdout

course = json.loads(node('import * as c from "./docs/course/index.js";console.log(JSON.stringify(c))'))
lessons, tasks = course['lessons'], course['tasks']
by_id = {x['id']: x for x in tasks}
errors = []

def check(ok, name, info=''):
    if not ok:
        errors.append(f'{name}: {str(info)[:200]}')

build = TemporaryDirectory(prefix='usaco-check-')

@cache
def binary(src):
    exe = Path(build.name) / str(binary.cache_info().misses)
    subprocess.run([os.environ.get('CXX','c++'),'-std=c++17','-x','c++','-','-o',exe],
                   text=True,input=src,timeout=35,check=True)
    return exe

def run(src, data, lang='py'):
    if lang=='cpp':
        return subprocess.run([binary(src)],text=True,input=data+'\n',timeout=5,
                              capture_output=True,check=True).stdout.strip()
    output = io.StringIO()
    old = sys.stdin
    try:
        sys.stdin = io.StringIO(data + ('\n' if data and not data.endswith('\n') else ''))
        with redirect_stdout(output):
            exec(src, {'__name__': '__main__'})
    finally:
        sys.stdin = old
    return output.getvalue().strip()

def bilingual(label, s):
    if not isinstance(s,str): return
    parts = s.split('|')
    if re.search(r'[\u4e00-\u9fff]', s):
        check(len(parts)==2 and all(parts) and not re.search(r'[\u4e00-\u9fff]',parts[-1]), label, s)
    check(len(parts)<=2 and all(p.count('`')%2==0 and re.sub(r'`[^`]*`','',p).count('**')%2==0 for p in parts),label,s)

ids = {l['id'] for l in lessons}
check(len(ids)==len(lessons),'duplicate lesson')
check(len(tasks)==len(by_id),'duplicate task')
check(len(course['stages'])==4 and len(course['chapters'])==21,'course outline')
for text in course['stages']+[c['name'] for c in course['chapters']]: bilingual('outline',text)
check({l['ch'] for l in lessons}==set(range(21)),'chapters')
for i in range(21):
    numbers=[int(l['id'].split('.')[1]) for l in lessons if l['ch']==i]
    check(numbers==list(range(1,len(numbers)+1)),'chapter sequence',i)

check([tuple(map(int,l['id'].split('.'))) for l in lessons]==sorted(tuple(map(int,s.split('.'))) for s in ids),'sequence')
examples=0
for l in lessons:
    name = l['id']
    check(not l['task'] or l['task'] in by_id,name,l['task'])
    if l['task']:
        check(l['lang']==by_id[l['task']]['lang'],name,'editor mismatch')
    check(len(l['pages'])>=2,name,'short lesson')
    q=l['quiz']
    check(0<=q['correct']<len(q['options']) and len(q['options'])>=2,name,'quiz')
    for s in [l['title'], q['ask'], *q['options'], q['explain']]: bilingual(name,s)
    consec_prose=0
    for pi, page in enumerate(l['pages']):
        for key in ('title','body','after'): bilingual(name,page[key])
        zh_t, en_t = (page['title'].split('|') + [''])[:2]
        check('?' not in en_t and '？' not in zh_t, f'{name}:{pi}', 'question-mark page title')
        en_all = ((page['body'].split('|')[-1] if '|' in page['body'] else page['body']) + ' ' +
                  (page['after'].split('|')[-1] if '|' in page['after'] else page['after'])).strip()
        check(len(en_all.split()) <= 125, f'{name}:{pi}', f'page word count {len(en_all.split())}')
        for sent in re.split(r'(?<=[.!?])\s+', en_all):
            check(len(sent.split()) <= 38, f'{name}:{pi}', f'long sentence ({len(sent.split())}w): {sent[:70]}')
        if not page.get('figure') and not page.get('pattern'):
            consec_prose += 1
            check(consec_prose < 2, f'{name}:{pi}', 'consecutive prose-only pages')
        else:
            consec_prose = 0
        pat=page.get('pattern')
        if pat:
            check(isinstance(pat.get('code'),str) and pat['code'].strip(),name,'bad pattern')
            bilingual(name,pat.get('note',''))
        f=page['figure']
        if not f: continue
        if f['type']=='code':
            examples+=1
            out=run(f['code'], f['input'],l['lang'])
            check(out==str(f['output']),name,(out,f['output']))
        else:
            check(f['type'] in ('walk','table') and len(f['rows'])>=1,name,'bad figure')
            for row in [f['heading'],*f['rows']]:
                check(len(row)==len(f['heading']),name,row)
                for entry in row:
                    if isinstance(entry,dict):
                        check(entry.get('lesson') in ids and entry.get('label'),name,'broken lesson link')
                        entry=entry.get('label')
                    bilingual(name,entry)
for term,definition,example,link in course['glossary']:
    bilingual(term,term); bilingual(term,definition)
    check(not link or link in ids,term,link)
    if example:
        if int(link.split('.')[0])<11: run(example,'')
        else: check(any((p.get('figure') or {}).get('code')==example for l in lessons if l['id']==link for p in l['pages']),term,'example source')
diag_ids=set()
for sec in course['diagnosticSections']:
    bilingual('diag '+sec['id'],sec['title'])
    bilingual('diag '+sec['id'],sec['note'])
    bilingual('diag '+sec['id'],sec['reviewTip'])
    for q in sec['questions']:
        qid=q['id']
        check(qid not in diag_ids,'duplicate diagnostic',qid)
        diag_ids.add(qid)
        check(0<=q['correct']<len(q['options']) and len(q['options'])>=2,'diag options',qid)
        for s in [q['prompt'],*q['options'],q['explain']]: bilingual('diag '+qid,s)
        if q.get('code'):
            out=run(q['code'],'','py')
            check(out==str(q['output']),'diag code '+qid,(out,q['output']))
exam_ids=[ident for p in course['papers'] for ident in p['ids']]
check(len(set(exam_ids))==len(exam_ids),'mock overlap')
check(set(exam_ids)=={t['id'] for t in tasks if t.get('exam')},'orphan mock')
mixed_ids = {t['id'] for t in tasks if t.get('mixed')}
exercises = {l['task'] for l in lessons if l['task']}
check(not mixed_ids.intersection(exercises|set(exam_ids)), 'mixed practice overlap')
check({str(by_id[i]['official']) for i in exam_ids} <= set(course['scoring']), 'missing scoring conditions')
for problem, groups in course['scoring'].items():
    check(any(str(t.get('official'))==problem for t in tasks),'unknown scoring ID',problem)
    last=None
    for label, condition in groups:
        numbers = list(map(int, label.split('–')))
        check(len(numbers) in (1,2) and numbers[-1]>=numbers[0] and condition and
              (last is None or numbers[0]==last+1), 'invalid scoring row', (problem,label))
        last=numbers[-1]
        bilingual(problem,condition)
for division in ('Bronze','Silver'):
    check(sum(p['division']==division for p in course['papers'])>=2,division,'missing mock')
for paper in course['papers']:
    bilingual('paper',paper['name'])
    check(all(by_id[i]['division']==paper['division'] and by_id[i]['season']==paper['name'] and by_id[i].get('official') for i in paper['ids']),'mock division or season',paper)
    check(len(set(paper['ids']))==3 and all(by_id[i]['exam'] for i in paper['ids']),'mock',paper)
check(set(by_id)==exercises|mixed_ids|set(exam_ids) and not exercises.intersection(exam_ids),'unlinked exercises')
for ident,title,hint,recap,*division in course['library']:
    bilingual(title,hint);bilingual(title,recap)
cpids=[t['official'] for t in tasks if t.get('official')]
extra_numbers={t.get('official') for t in tasks if t.get('mixed')}
check({row[0] for row in course['library']}<=extra_numbers,'missing practice workspace')
for division, expected in (('Bronze',30),('Silver',24)):
    check(sum(t['division']==division and bool(t.get('mixed')) for t in tasks)==expected,division,'extra problem count')
check(len(set(cpids))==len(cpids),'duplicate official links')
examples_in_lessons={p['figure']['code'] for l in lessons for p in l['pages'] if (p.get('figure') or {}).get('type')=='code'}
check(len({task['syntax'] for task in tasks})==len(tasks),'duplicated syntax example')
answers={}
for task in tasks:
    ident=task['id']
    check(len(task['cases'])>=4 and len(task['hints'])==2,ident,'test/hint count')
    if task.get('official') or task.get('subtask'):
        check(task.get('season') and task.get('official',task.get('subtask')) in cpids,ident,'credit')
    check(task['syntax']!=task['solution'] and task['syntax'] not in examples_in_lessons,ident,'separate syntax example')
    check(all(isinstance(x,str) for row in task['cases'] for x in row),ident,'input type')
    for field in ('question','answer'):
        s=task.get('reflection',{}).get(field,'')
        check('|' in s,ident,'missing follow-up translation')
        bilingual(ident,s)
    check('|' in task.get('sample',''),ident,'missing sample explanation')
    for part in task['io'].split('|'):
        check('- ' in part, ident, 'unbulleted io spec')
    for h in task['hints']:
        zh_h, en_h = (h.split('|') + [''])[:2]
        check('?' not in en_h and '？' not in zh_h, ident, 'question-mark hint')
    for part in task['explain'].split('|'):
        for para in part.split('\n\n'):
            check(not re.match(r'^\*\*[^*]+[?？]\*\*', para), ident, 'question-mark explain header')
    if task.get('mixed'):
        check(all(task.get(field) for field in ('official','sample')),ident,'missing mixed practice material')
        check(all(len(part.split('\n\n'))>=3 for part in task['explain'].split('|')),ident,'short explanation')
    for field in ['title','statement','io','sample','scope','explain','season','scoringNote']:
        bilingual(ident,task.get(field,''))
    for h in task['hints']: bilingual(ident,h)
    bilingual(ident,task['syntaxNote'])
    out=run(task['syntax'],task.get('syntaxInput',''),task['lang'])
    check(out==task['syntaxOutput'],ident+' syntax',(out,task['syntaxOutput']))
    answers[ident]=[run(task['solution'],inp,task['lang']) for inp,_ in task['cases']]
errors.extend(json.loads(node('''
import {tasks,byTask} from './docs/course/index.js';
import {accepts} from './docs/js/judge.js';
import {readFileSync} from 'node:fs';
const out=JSON.parse(readFileSync(0,'utf8')),errors=[];
for(const t of tasks) t.cases.forEach(([input,want],i)=>{
 const got=out[t.id][i];
 if(!accepts(t,input,want,got))errors.push(`${t.id} #${i+1} expected ${want.slice(0,100)} got ${got.slice(0,100)}`);
 if(!accepts(t,input,want,want)||accepts(t,input,want,'')||accepts(t,input,want,'garbage'))errors.push(`${t.id} #${i+1} validator`);
});
for (const [id,data,value,ok] of [
 ['arrange','4','3 1 4 2',true],['arrange','4','3 1 4 1',false],['arrange','4','1 2 3 4',false],
 ['colors','5 2','ABBAB',true],['colors','5 2','BAABB',false],
 ['splits','1 1\\n2\\nCOWOWC','2\\n1 2 2 2 2 1',true],['splits','1 1\\n2\\nCOWOWC','1\\n1 1 1 1 1 1',false],
 ['splits','1 0\\n2\\nCOWOWC','3\\n1 2 3 2 3 1',false],['splits','1 0\\n2\\nCOWOWC','2\\n1 2 2 2 2 1',true],
 ['splits','1 1\\n2\\nCOWCOW','3\\n1 2 3 1 2 3',false],['splits','1 1\\n1\\nOWC','-1',true]
]) if(accepts({validator:id},data,'',value)!==ok)errors.push('validator '+id+': '+value);
const moo=byTask('extra-1324');
const [bank,example]=moo.cases[0];
for(const [output,valid] of [
 ['4\\nhay eat cows, corn.',true],['4\\ncows eat hay, hay.',false],
 ['4\\ncows eat hay corn.',false],['3\\ncows eat hay.',false],
 ['4\\ncows eat hay, corn',false],['4\\ncows eat hay, corn. ',false],
]) if(accepts(moo,bank,example,output)!==valid)errors.push('Moo grammar: '+output);
console.log(JSON.stringify(errors));''',json.dumps(answers))))
print(f'{len(lessons)} lessons; {examples} runnable examples; {len(tasks)} tasks; {sum(map(len,answers.values()))} local cases; {len(cpids)} official problems; {len(course["papers"])} mocks')
build.cleanup()
if errors: print(*errors,sep='\n');sys.exit(1)
