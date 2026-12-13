import {t,fmt,esc} from './common.js';
import {excerpt} from './judge.js';

const errors={
  CompileError:'先看编译器报告的第一个错误。main.cpp 后面的两个数分别是行号和列号。也检查上一行有没有漏分号。|Start with the first error. The numbers after main.cpp are the line and column. Check the previous line for a missing semicolon too.',
  RuntimeError:'程序运行时停止了。先看错误信息，再核对出错前的变量。|Execution stopped. Read the message, then check the values just before the error.',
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
export const pair=(name,data)=>`<div class="sample"><small>${fmt(name)}</small><pre>${esc(excerpt(data))}</pre></div>`;
export function errorPanel(r,exam=false,jump=true){
  const line=r.line&&jump?`<button class="where textlink" data-line="${r.line}">${t(`查看第 ${r.line} 行|Go to line ${r.line}`)}</button>`:'';
  return `<div class="bad"><strong>${esc(r.error)}</strong>${line}<pre>${esc(r.message)}</pre>${!exam&&errors[r.error]?`<p>${t(errors[r.error])}</p>`:''}</div>`;
}
// A program that failed to compile has not read any input yet.
export function failingCase(m,d){
  if(['CompileError','SyntaxError','IndentationError','TabError'].includes(d.issue?.error))return;
  return m.cases[d.failure];
}
// Used by the editor and the post-mock review. Never reveal hidden inputs during a mock.
export function failureDetails(m,d,jump=false){
  const issue=d.issue, sample=failingCase(m,d);
  const input=sample?pair('失败输入|Failing input',sample[0]):'';
  if(issue?.error)return errorPanel(issue,false,jump)+(input?`<div class="diff">${input}</div>`:'');
  if(!sample)return '';
  const expected=sample[1], line=issue?.diff;
  const why=line?`<p>${t(`输出从第 ${line} 行开始不同。|First difference on output line ${line}.`)}</p>`:'';
  const label=m.validator?'一种合法输出|One valid output':'预期输出|Expected';
  const want=line?expected.trim().split('\n')[line-1]:expected;
  const empty=t(line?'（这行没有内容）|(No text on this line)':'（没有输出）|(No output)');
  const got=issue?pair('实际输出|Your output',issue.out?.trim()?issue.out:empty):'';
  return `${why}<div class="diff">${input}${pair(label,want??t('（不应有这一行）|(No line expected)'))}${got}</div>`;
}
