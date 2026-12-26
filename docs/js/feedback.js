import {t,fmt,esc} from './common.js';
import {excerpt} from './judge.js';

const errors={
  CompileError:'先看编译器报告的第一个错误。main.cpp 后面的两个数分别是行号和列号。也检查上一行有没有漏分号。|Start with the first error. The numbers after main.cpp are the line and column. Check the previous line for a missing semicolon too.',
  RuntimeError:'程序运行时停止了。常见原因是数组/vector 越界、除以 0 或栈溢出。先核对出错前的变量和下标范围。|Execution stopped at runtime. Common causes are an out-of-bounds vector index, division by zero, or stack overflow. Check your indices and values just before the crash.',
  EOFError:'程序又读了一行，但输入已经用完。检查输入框的行数和 `input()` 的调用次数是否一致。|The program tried to read another line after input ended. Check how many lines are in Input and how many times `input()` runs.',
  SyntaxError:'Python 在这里读不下去了。检查这一行和上一行的冒号 `:`、括号 `()` `[]` 与引号。|Python could not parse this line. Check for a missing colon `:`, quote, or bracket here and on the line above.',
  NameError:'这个名字还没定义。检查拼写、大小写，以及给它赋值的那一行是否先执行了。|This name is not defined yet. Check spelling, capitalization, and whether its assignment ran first.',
  ValueError:'值的格式不符合预期。检查这一行里有几个数，以及传给 `int()` 的文本是不是纯整数。|A value did not match the expected format. Check how many values are on the input line and whether the text passed to `int()` is an integer.',
  IndexError:'下标超出了范围。长度为 n 的列表或字符串，合法下标是 0 到 n−1。|Index out of bounds. For a list or string of length n, valid indices are 0 through n−1.',
  KeyError:'字典里还没有这个键。读取可能不存在的键时，改用 `d.get(key, 0)`。|That key is not in the dictionary yet. Use `d.get(key, 0)` when reading a key that may be missing.',
  TypeError:'这次操作收到的类型不合适。注意 `input()` 读到的是字符串，做算术前要先用 `int()` 转换。|The operation received an incompatible type. Remember that `input()` returns text; convert it with `int()` before doing arithmetic.',
  IndentationError:'同一个代码块内的行要对齐。每一层缩进固定用 4 个空格。|Statements in the same block must line up. Use 4 spaces for each indentation level.',
  ZeroDivisionError:'除数是零。检查哪组输入会让分母或取模右边的数变成 0。|Division or modulo by zero. Check which input makes the divisor 0.',
  RecursionError:'函数连续调用自身太多次。检查终止条件（base case）以及每次调用是否确实向它靠近。|Too many nested recursive calls. Check your base case and make sure every call moves closer to it.',
  UnboundLocalError:'函数里修改了同名变量，Python 把它当成了尚未赋值的局部变量。把需要的数据作为参数传入、通过 `return` 返回，或者不要在函数内重新给外层变量赋值。|Python treated this variable as an unassigned local because the function assigns to it. Pass values as parameters and return the result instead of reassigning an outer variable.',
  AttributeError:'这个对象没有你调用的方法或属性。检查变量类型和方法名拼写（Python 列表末尾追加是 `.append()`，长度用 `len(a)`）。|This object does not have that method or attribute. Check the variable’s type and method name (in Python, append with `.append()` and get length with `len(a)`).',
  OverflowError:'数值超出了可表示范围。检查是否有过大的指数或浮点运算。|A numeric result grew too large to represent. Check for huge exponents or floating-point overflow.',
  MemoryError:'程序申请的内存超过浏览器限制。检查是否创建了过大的列表（例如长度达到 10⁸ 以上）。|The program ran out of memory. Check whether you allocated an oversized list (such as length 10⁸ or more).',
};

function diagnose(r){
  const msg=String(r.message||'');
  if(r.error==='CompileError'){
    if(/expected ['"]?;['"]?|expected ';'/.test(msg))
      return '缺少分号 `;`。先检查报错行，再检查它上一行的末尾有没有漏写分号。|Missing semicolon `;`. Check this line and the end of the previous line.';
    const undecl=msg.match(/use of undeclared identifier '([^']+)'|'([^']+)' was not declared in this scope/);
    if(undecl){
      const name=undecl[1]||undecl[2];
      return `名字 \`${name}\` 尚未声明。检查拼写、是否声明了类型（如 \`int\` / \`long long\` / \`vector\`）、是否只在另一对 \`{}\` 里声明，或是否缺少对应的 \`#include\`。|The name \`${name}\` is not declared here. Check spelling, whether you declared its type (\`int\`, \`long long\`, \`vector\`), whether it was declared inside another \`{}\` block, or whether a \`#include\` is missing.`;
    }
    if(/invalid operands to binary expression|no match for 'operator(<<|>>)'/.test(msg))
      return '运算符和类型不匹配。检查箭头方向：读入用 `cin >> x`，输出用 `cout << x`。|Operator mismatch. Check the stream arrows: use `cin >> x` for input and `cout << x` for output.';
    if(/expected ['"]?\}/.test(msg))
      return '大括号 `{` 和 `}` 没有配对。检查 `main()`、`if` 或 `for` 后面是否少了一个 `}`。|Unmatched braces `{` and `}`. Check whether a `}` is missing after `main()`, `if`, or `for`.';
    if(/expected ['"]?\)/.test(msg))
      return '圆括号 `(` 和 `)` 没有配对。检查 `if (...)` 或 `for (...)` 里的括号是否闭合。|Unmatched parentheses `(` and `)`. Check whether `if (...)` or `for (...)` is missing a `)`.';
    if(/redefinition of|redeclaration of/.test(msg))
      return '同一个作用域里重复声明了同名变量或函数。给已有变量改值时，直接写 `x = ...`，不要再写类型名。|A variable or function with the same name was declared twice in the same scope. To update an existing variable, write `x = ...` without repeating its type.';
    if(/no matching function for call to ['"]?(max|min)['"]?/.test(msg))
      return '`max()` 和 `min()` 要求两个参数类型完全一致（例如不能把 `int` 和 `long long` 混在一起）。把两边统一成同一种类型，如 `max<long long>(a, b)` 或都声明为 `long long`。|`max()` and `min()` require both arguments to have the exact same type (you cannot mix `int` and `long long`). Match both types or write `max<long long>(a, b)`.';
    if(/no member named '([^']+)'/.test(msg)){
      const mem=msg.match(/no member named '([^']+)'/)[1];
      return `这个对象没有成员 \`${mem}\`。检查方法名拼写与容器类型（例如 \`vector\` 追加用 \`push_back\`，长度用 \`size()\`，\`queue\` 取队首用 \`front()\`，\`priority_queue\` 用 \`top()\`）。|This object has no member \`${mem}\`. Check spelling and container type (\`vector\` uses \`push_back\`/\`size()\`, \`queue\` uses \`front()\`, \`priority_queue\` uses \`top()\`).`;
    }
    if(/file not found/.test(msg))
      return '找不到 `#include` 指定的头文件。检查头文件名拼写，并只使用标准 C++ 头文件（如 `<iostream>`、`<vector>`、`<algorithm>`）。|The `#include` header was not found. Check spelling and stick to standard C++ headers such as `<iostream>`, `<vector>`, and `<algorithm>`.';
    if(/cannot convert|no viable conversion/.test(msg))
      return '类型无法自动转换。检查赋值、函数参数或容器元素类型是否匹配（例如 `char` 用单引号 `\'A\'`，`string` 用双引号 `"A"`）。|Types cannot convert automatically. Check assignments, arguments, and element types (single quotes `\'A\'` for `char`, double quotes `"A"` for `string`).';
  }
  if(r.error==='RuntimeError'){
    if(/out_of_range/.test(msg))
      return '访问了越界的下标。检查所有 `a[i]`、`s[i]` 访问前是否满足 `0 <= i < size()`。|Out-of-bounds index access. Verify `0 <= i < size()` before reading `a[i]` or `s[i]`.';
    if(/bad_alloc/.test(msg))
      return '内存分配失败。检查是否声明了过大的 `vector`（例如二维数组尺寸过大）。|Memory allocation failed. Check whether a `vector` size is far too large.';
    if(/unreachable|divide by zero|integer/i.test(msg))
      return '程序触发了运行时异常。常见原因：数组/vector 越界、整数除以 0、对空容器调用 `top()`/`back()`/`front()`，或有返回值的函数漏写 `return`。|Runtime trap triggered. Common causes: out-of-bounds indexing, integer division by zero, calling `top()`/`back()`/`front()` on an empty container, or a missing `return` in a non-void function.';
  }
  if(r.error==='AttributeError'){
    if(/'NoneType' object/.test(msg))
      return '对 `None` 调用了方法。常见原因是把原地修改的方法赋给了变量（例如 `a = a.sort()` 或 `a = a.append(x)` 会得到 `None`），或函数忘了写 `return`。|You called a method on `None`. Common causes: assigning an in-place method (`a = a.sort()` or `a = a.append(x)` returns `None`), or forgetting `return` in a function.';
    if(/has no attribute 'push_back'/.test(msg))
      return 'Python 列表在末尾添加元素用 `.append(x)`，而不是 C++ 的 `.push_back(x)`。|Python lists append with `.append(x)`, not C++’s `.push_back(x)`.';
  }
  if(r.error==='NameError'){
    const m=msg.match(/name '([^']+)' is not defined/);
    if(m)return `名字 \`${m[1]}\` 还没定义。检查拼写和大小写，并确认给 \`${m[1]}\` 赋值的那一行已经执行。|The name \`${m[1]}\` is not defined yet. Check spelling and case, and make sure \`${m[1]}\` is assigned before it is used.`;
  }
  if(r.error==='ValueError'){
    if(/not enough values to unpack|too many values to unpack/.test(msg))
      return '等号左边的变量个数和这一行输入的数字个数不一致。对照「输入与输出」核对每行有几个值。|The number of variables on the left does not match how many values are on this input line. Check how many values each line has.';
    if(/invalid literal for int/.test(msg))
      return '`int()` 收到了不能直接转成整数的文本（可能是字母、空行或带空格的整行）。读多个数时先用 `.split()` 拆分。|`int()` received text that is not a single integer (letters, an empty line, or a whole line with spaces). Call `.split()` before converting multiple numbers.';
  }
  if(r.error==='SyntaxError'){
    if(/expected ':'/.test(msg))
      return '这一行末尾缺少冒号 `:`。`if`、`elif`、`else`、`for`、`while` 和 `def` 后面都要写 `:`。|Missing colon `:` at the end of this header. `if`, `elif`, `else`, `for`, `while`, and `def` all end with `:`.';
    if(/unterminated string|EOL while scanning string/.test(msg))
      return '字符串引号没有闭合。检查这一行的单引号或双引号是否成对。|Unterminated string. Check that opening and closing quotes match on this line.';
    if(/was never closed|unexpected EOF/.test(msg))
      return '括号没有闭合。检查这一行和前几行的 `(`、`[`、`{` 是否都配上了右括号。|Unclosed bracket or parenthesis. Check this line and the lines above for a missing `)`, `]`, or `}`.';
  }
  if(r.error==='TypeError'){
    if(/can only concatenate str|unsupported operand type/.test(msg))
      return '把字符串和整数混在一起运算了。`input()` 返回字符串；做加减比较前先用 `int()` 转换，拼接文本时用 `str()`。|Text and numbers were mixed in one operation. `input()` returns text; convert with `int()` before math, or `str()` before joining text.';
    if(/not subscriptable/.test(msg))
      return '不能对整数或 `None` 使用 `[...]` 下标。检查变量是不是你以为的列表或字符串（注意 `a.sort()` 返回 `None`）。|You cannot index an integer or `None` with `[...]`. Check the variable type (note that `a.sort()` returns `None`).';
  }
  return errors[r.error]||'';
}
export const pair=(name,data)=>`<div class="sample"><small>${fmt(name)}</small><pre>${esc(excerpt(data))}</pre></div>`;
export function errorPanel(r,exam=false,jump=true){
  const line=r.line&&jump?`<button class="where textlink" data-line="${r.line}">${t(`查看第 ${r.line} 行|Go to line ${r.line}`)}</button>`:'';
  const tip=!exam?diagnose(r):'';
  return `<div class="bad"><strong>${esc(r.error)}</strong>${line}<pre>${esc(r.message)}</pre>${tip?`<p>${fmt(tip)}</p>`:''}</div>`;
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
