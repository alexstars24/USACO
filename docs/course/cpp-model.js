import {C,P,lessonOf} from './model.js';
import {cppSyntax} from './cpp-syntax.js';
export {L,S,Q,T,W,K} from './model.js';

// Every displayed example is a whole, portable program, including its headers.
export function program(body,helpers='',fast=false){
  const text=helpers+'\n'+body;
  const headers=['iostream'];
  for(const [file,words] of Object.entries({
    string:/\b(string|getline|to_string)\b/,vector:/\bvector\b/,algorithm:/\b(sort|stable_sort|min|max|lower_bound|upper_bound|reverse|unique|swap|count|find|fill|min_element|max_element|binary_search)\b/,
    utility:/\b(pair|make_pair)\b/,tuple:/\b(tie|tuple)\b/,set:/\b(multiset|set)\b/,map:/\bmap\b/,queue:/\b(queue|priority_queue)\b/,
    stack:/\bstack\b/,numeric:/\b(iota|accumulate|gcd)\b/,cmath:/\b(sqrt|ceil|floor)\b/,cstdlib:/\b(abs|llabs)\b/,climits:/\b(INT_MAX|LLONG_MAX|LLONG_MIN)\b/,functional:/\b(greater|function)\b/,
    deque:/\bdeque\b/,array:/\barray\b/,iterator:/\b(prev|next)\b/
  }))if(words.test(text))headers.push(file);
  const setup=fast?'ios::sync_with_stdio(false);\ncin.tie(nullptr);\n\n':'';
  const content=(setup+body.trim()).split('\n').map(x=>x?'    '+x:'').join('\n');
  return headers.map(name=>`#include <${name}>`).join('\n')+'\nusing namespace std;\n\n'+(helpers?helpers.trim()+'\n\n':'')+`int main() {\n${content}\n    return 0;\n}`;
}
export const X=(body,output,input='',helpers='')=>C(program(body,helpers),input,String(output));
export const raw=(code,output,input='')=>C(code,input,String(output));
export function D(id,title,statement,io,cases,hints,explain,body,extra={}){
  const {helpers='',syntax,...rest}=extra;
  const lesson=lessonOf(id);
  const [syntaxNote,...snippet]=cppSyntax[id];
  const example=syntax||(snippet.length?X(...snippet):null);
  const bridge=lesson?.ch<=12;
  if(!example)throw Error('Missing separate example: '+id);
  P(id,title,statement,io,cases,hints,explain,program(body,helpers,!bridge),{
    lang:'cpp',division:bridge?'Bridge':'Silver',syntax:example.code,syntaxInput:example.input,syntaxOutput:String(example.output),
    syntaxNote,...rest
  });
}
