import {P} from './model.js';
import {program} from './cpp-model.js';
import {library} from './library.js';
import './silver-library.js';

// Keep the original problem number as the link to saved hints, notes and results.
const metadata=new Map(library.map(([id,...row])=>[id,row]));
export function extra(official,season,statement,io,cases,sample,nextHint,steps,answer,syntax,source){
  const [title,hint,question,division='Bronze']=metadata.get(official);
  const cpp=division==='Silver';
  const [snippet,syntaxOutput,syntaxNote]=syntax;
  const explain=[0,1].map(i=>steps.map(pair=>pair.split('|')[i]).join('\n\n')).join('|');
  const solution=cpp?program(source,'',true):source;
  P('extra-'+official,title,statement,io,cases,[hint,nextHint],explain,solution,{
    official,season,sample,division,mixed:true,lang:cpp?'cpp':'py',
    syntax:cpp?program(snippet):snippet,syntaxNote,syntaxOutput,
    reflection:{question,answer},
    ...(official===1324?{validator:'sentences',
      scoringNote:'测试编号除以 5，余数为 2 时无及物动词，3 时无不及物动词，4 时无连词。|Divide the input number by 5. Remainders 2, 3 and 4 exclude transitive verbs, intransitive verbs and conjunctions respectively.'
    }:{})
  });
}
