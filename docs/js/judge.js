const clean=s=>String(s).replace(/\r/g,'').trim().split('\n').map(line=>line.trim().replace(/[ \t]+/g,' ')).join('\n');
// Multiple correct answers are checked for their properties, not compared to a sample.
export function accepts(task,input,expected,out){
  if(task.validator==='sentences')return sentences(input,expected,out);
  const text=clean(out);
  if(task.validator==='arrange'){
    if(!/^\d+( \d+)*$/.test(text))return false;
    const n=Number(input),a=text.split(' ').map(Number);
    return a.length===n&&new Set(a).size===n&&a.every((v,i)=>v>=1&&v<=n&&(!i||Math.abs(v-a[i-1])!==1));
  }
  if(task.validator==='colors'){
    const [n,k]=input.split(' ').map(Number);
    return text.length===n&&/^[AB]+$/.test(text)&&!text.includes('AA')&&text.split('A').length===k+1;
  }
  if(task.validator==='splits'){
    // An even number of blocks needs one group if already square,
    // otherwise exactly two suffice: pair corresponding blocks in the halves.
    // Each pair of rotations has a common two-letter subsequence; the remaining
    // letters also match. Gather the two subsequences across all pairs in order.
    const [count,k,...data]=input.trim().split(/\s+/), lines=text.split('\n');
    if(!['0','1'].includes(k)||data.length!==Number(count)*2)return false;
    const square=s=>s.length>0&&s.length%2===0&&s.slice(0,s.length/2)===s.slice(s.length/2);
    let j=0;
    for(let i=0;i<data.length;i+=2){
      const s=data[i+1];
      if(Number(data[i])%2){if(lines[j++]!=='-1')return false;continue}
      const size=lines[j++];if(!/^[1-3]$/.test(size)||Number(size)>(square(s)?1:2)+Number(k))return false;
      const ids=lines[j++]?.split(' ');
      if(ids?.length!==s.length||ids.some(x=>!/^[1-3]$/.test(x)||Number(x)>Number(size)))return false;
      const groups=Array.from({length:Number(size)},()=>[]);
      ids.forEach((x,a)=>groups[Number(x)-1].push(s[a]));
      if(!groups.every(g=>square(g.join(''))))return false;
    }
    return j===lines.length;
  }
  return text===clean(expected);
}

// Moo Language: check each sentence, not the particular wording of the example.
function sentences(input,expected,out){
  const tokens=input.trim().split(/\s+/);
  const lines=out.replace(/\r/g,'').split('\n');
  const targets=expected.split('\n');
  let pos=1, row=0;
  for(let t=0;t<Number(tokens[0]);t++){
    const n=Number(tokens[pos++]);
    let commas=Number(tokens[pos++]),periods=Number(tokens[pos++]);
    const stock=new Map();
    for(let i=0;i<n;i++){
      const word=tokens[pos++],kind=tokens[pos++];
      stock.set(word,{kind,count:(stock.get(word)?.count||0)+1});
    }
    if(lines[row++]!==targets[2*t])return false;
    const count=Number(targets[2*t]);
    const sentence=lines[row++]??'';
    if(!count){if(sentence)return false;continue}
    if(!/^[a-z]+[,.]?( [a-z]+[,.]?)*$/.test(sentence))return false;
    const words=sentence.match(/[a-z]+|[.,]/g);
    let k=0,used=0;
    function take(kind){
      const entry=stock.get(words[k]);
      if(!entry?.count||entry.kind!==kind)return false;
      entry.count--;used++;k++;return true;
    }
    function clause(){
      if(!take('noun'))return false;
      if(take('intransitive-verb'))return true;
      if(!take('transitive-verb')||!take('noun'))return false;
      while(words[k]===','){
        k++;
        if(--commas<0||!take('noun'))return false;
      }
      return true;
    }
    while(k<words.length){
      if(!clause()||(take('conjunction')&&!clause()))return false;
      if(words[k++]!=='.'||--periods<0)return false;
    }
    if(used!==count)return false;
  }
  return lines.slice(row).every(line=>line==='');
}
export function judge(task,results){
  return task.cases.map(([input,expected],i)=>{
    const result=results[i];
    return {input,expected,result,ok:!!result&&!result.error&&accepts(task,input,expected,result.out)};
  });
}

// Keep a small diagnostic, never an unbounded copy of a student's output.
export function excerpt(value){
  const text=String(value);
  return text.length>1400?text.slice(0,650)+'\n…\n'+text.slice(-120):text;
}
export function issueFor(task,failed){
  if(!failed)return;
  const {expected,result={}}=failed;
  if(result.error){
    const issue={error:result.error,message:String(result.message||'').slice(0,3600)};
    if(Number.isSafeInteger(result.line)&&result.line>0)issue.line=result.line;
    return issue;
  }
  const out=result.out||'';
  // An alternative correct construction can differ from the example on every line.
  if(!task.validator){
    const want=clean(expected).split('\n'), got=clean(out).split('\n');
    if(want.length>1||got.length>1){
      let i=0;
      while(i<want.length&&want[i]===got[i])i++;
      return {diff:i+1,out:excerpt(got[i]??'')};
    }
  }
  return {out:excerpt(out)};
}
