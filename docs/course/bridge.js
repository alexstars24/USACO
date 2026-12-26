// The bridge keeps the underlying problem simple while one C++ idea changes at a time.
import {L,S,T,W,Q,X,D,K,raw} from './cpp-model.js';
const r=String.raw;

L('11.1','运行第一个 C++ 程序|Run your first C++ program',[
 S('第一个 C++ 程序与编译|Your first C++ program and compilation',
 '在 Python 中，`print(3 + 4)` 会直接打印 7。下面的完整 C++ 程序完成同一件事。\n\nC++ 程序运行前需要先翻译成计算机能执行的机器指令，这一步叫**编译**。先点示例旁的 **运行**；首次运行会加载编译器，后续示例会直接复用。|In Python, `print(3 + 4)` prints 7 directly. The complete C++ program below does the same thing.\n\nBefore running, C++ translates source code into machine instructions—a step called **compilation**. Click **Run** beside the example; the first run loads the compiler and later runs reuse it.',
 raw(`#include <iostream>

int main() {
    std::cout << 3 + 4;
}`,7)),
 S('程序入口与代码结构|Program entry point and structure',
 '每个 C++ 程序都从名为 `main` 的函数开始执行。大括号 `{` 和 `}` 决定代码块范围，缩进用于方便阅读；顶部的 `#include` 用来引入标准库工具。|Every C++ program starts executing in the function named `main`. Braces `{` and `}` define the block boundaries while indentation aids readability, and `#include` at the top loads standard library headers.',
 T(['写法|Part','作用|Purpose'],[['#include <iostream>','提供输入和输出工具|Make input and output available'],['int main()','程序起点；结束时返回整数状态|Program entry; returns an integer status'],['std::cout << 7;','把 7 送到输出|Send 7 to the output']]),
 '每条语句以分号 `;` 结尾。开头的 `#include` 是编译前处理的指令，不加分号。|Every statement ends with a semicolon `;`. The opening `#include` is processed before compilation and takes no semicolon.',
 K('#include <iostream>\n\nint main() {\n    std::cout << expr;\n    return 0;\n}','每个可执行 C++ 程序都需要一个 `main` 函数，并用 `{}` 包住其中的语句。|Every runnable C++ program needs one `main` function with its statements inside `{}`.')),
 S('输出空格与换行|Print spaces and newlines',
 '和 Python 的 `print` 不同，`std::cout` 不会自动插入空格或换行。连续使用 `<<` 可以按顺序输出多项内容，双引号内的 `\\n` 表示换行。|Unlike Python’s `print`, `std::cout` never adds spaces or line breaks automatically. Chain `<<` to print items in order, and write `\\n` inside double quotes for a newline.',
 raw(r`#include <iostream>

int main() {
    std::cout << 3 << " " << 4 << "\n";
    std::cout << 3 + 4 << "\n";
    return 0;
}`,'3 4\n7'),
 '`return 0;` 表示程序正常结束，不会打印 0；执行到 `main` 末尾也默认返回 0。点 **试一试**，删掉第一个 `" "` 中的空格后再运行，就能看到 `3` 和 `4` 连在一起输出。|`return 0;` signals normal exit without printing 0, and reaching the end of `main` returns 0 implicitly. Click **Try**, remove the space inside `" "`, and run again to see `3` and `4` print side by side.',
 K(r`std::cout << a << " " << b << "\n";`,'连续 `<<` 依次输出；空格写 `" "`，换行写 `"\\n"`。|Chain `<<` to output in order; use `" "` for a space and `"\\n"` for a newline.'))
],Q('`std::cout << 2 << 5;` 的输出是什么？|What does `std::cout << 2 << 5;` print?',['7','2 5','25'],2,'连续送出 2 和 5，之间没有空格，也没有做加法。|It sends 2 and 5 in order, with no separator or addition.'));

L('11.2','读入整数|Read integers',[
 S('声明整数变量：int|Declare integer variables with int',
 'Python 可以直接写 `apples = 6`。C++ 要求在第一次引入变量时声明它的**类型**，用来说明它能存放什么值。标准整数使用 `int`。|Python lets you write `apples = 6` directly. C++ requires declaring a variable’s **type** when you first introduce it. Use `int` for standard integers.',
 X('int apples = 6;\napples = apples + 2;\ncout << apples;',8),
 '示例顶部加上了 `using namespace std;`。标准库的工具都放在 `std` 命名空间里，加上这一行后就能直接写 `cout` 和 `cin`，不必每次写 `std::`。修改已有变量的值时不需要再写 `int`。|Notice `using namespace std;` at the top. Standard library names live in `std`, so this line lets short programs write `cout` and `cin` without `std::`. Do not repeat `int` when reassigning an existing variable.',
 K('using namespace std;\n\nint x = 6;\nx = x + 2;\ncout << x;','首次引入变量必须写明类型，之后重新赋值只写变量名。|Write the type on first declaration only; omit it on later assignments.')),
 S('用 cin 读入整数|Read integers with cin',
 '`cin >> a` 从输入流读取下一个整数并存入 `a`。同一类型可以在一行声明多个变量（如 `int a, b;`），必须先读入或赋初值后再拿它们计算。|`cin >> a` reads the next integer from input into `a`. You can declare multiple variables of the same type together (`int a, b;`); always give them values before computing with them.',
 X(r`int a, b;
cin >> a >> b;
cout << a + b << "\n";`,14,'9 5'),
 '读入整数时，`cin >>` 会自动跳过空格和换行，因此把 `9` 和 `5` 放在同一行或分两行输入，结果完全相同。点 **试一试** 把输入改成两行运行验证。|`cin >>` skips both spaces and line breaks when reading integers, so placing `9` and `5` on one line or two lines produces the exact same result. Click **Try** and put them on separate lines to confirm.',
 K('int a, b;\ncin >> a >> b;','`>>` 指向接收数据的变量；连续 `>>` 按顺序读入多项，空格和换行都自动跳过。|`>>` points into the destination variable; chained `>>` reads items in order, skipping spaces and newlines.'))
],Q('a 已经声明为 `int`。怎样把输入的下一个数放进去？|With a already declared as an `int`, how do you read a value into it?',['cin << a;','cin >> a;','cout << a;'],1,'`cin` 负责输入，`>>` 后面写要接收的变量。|`cin` handles input. The variable after `>>` receives the value.'),'cpp-time');
D('cpp-time','总时长|Total minutes','给定 h 小时和 m 分钟，计算总分钟数。|Given h hours and m additional minutes, find the total number of minutes.',
 '- 输入：两个整数 h 和 m\n- 范围：0 ≤ h ≤ 1000，0 ≤ m < 60\n- 输出：一个整数，表示总分钟数|- Input: two integers h and m\n- Constraints: 0 ≤ h ≤ 1000, 0 ≤ m < 60\n- Output: one integer, the total number of minutes',
 [['2 15',135],['0 0',0],['1 0',60],['0 59',59],['1000 59',60059]],
 ['1 小时等于 60 分钟，先把小时换算成分钟再相加，公式为 `h * 60 + m`。|One hour equals 60 minutes, so convert hours to minutes first: the total is `h * 60 + m`.','声明 `int h, m;`，用 `cin >> h >> m;` 读入后直接输出 `h * 60 + m` 并换行。|Declare `int h, m;`, read them with `cin >> h >> m;`, and print `h * 60 + m` followed by a newline.'],
 '一小时有 60 分钟，h 小时有 60h 分钟，再加上原有的 m 分钟即得答案。样例 2 小时 15 分钟对应 120 + 15 = 135。|Each hour contributes 60 minutes, giving 60h plus the remaining m minutes. The sample gives 120 + 15 = 135.',
 r`int h, m;
cin >> h >> m;
cout << h * 60 + m << "\n";`,{sample:'2 小时等于 120 分钟，加上 15 分钟共 135 分钟。|Two hours equal 120 minutes, plus 15 minutes gives 135.'});

L('11.3','选择能装下结果的类型|Choose a large enough integer',[
 S('整数上限与溢出：int 与 long long|Integer limits and overflow: int vs. long long',
 '一块长宽各为 100000 的棋盘，边长各自都能放进 `int`，但面积是一百亿（10¹⁰）。常用竞赛环境中的 32 位 `int` 上限约为 21 亿，装不下这个乘积，必须改用 64 位整数 `long long`。|A 100000 by 100000 board has each side fitting in `int`, yet its area is ten billion (10¹⁰). In standard contest environments, 32-bit `int` maxes out near 2.1 billion, so larger values need 64-bit `long long`.',
 T(['类型|Type','常用环境的上限约为|Approximate upper limit here'],[['int','2.1 × 10⁹'],['long long','9.2 × 10¹⁸']]),
 '计算结果超出类型范围叫做**溢出**。有符号整数溢出后没有可靠的结果。只要乘积或总和可能超过 2 × 10⁹，就提前改用 `long long`。|An arithmetic result outside a type’s range is an **overflow**. Signed integer overflow has no reliable result. Switch to `long long` whenever sums or products may exceed 2 × 10⁹.'),
 S('在乘法前扩大为 long long|Widen to long long before multiplying',
 'C++ 先计算等号右边的表达式，再把结果存进左边的变量。若右边的两个数都是 `int`，乘法会先在 `int` 里溢出，左边写成 `long long` 已经来不及。必须让参与乘法的数在运算前就是 `long long`。|C++ evaluates the right-hand side before storing the result on the left. Multiplying two `int` values overflows `int` before assignment, even if the destination is `long long`. Ensure at least one operand is `long long` before multiplying.',
 X('long long w = 100000;\nlong long h = 100000;\nlong long area = w * h;\ncout << area;',10000000000),
 '最稳妥的做法是在读入阶段就直接把会参与大数运算的变量声明为 `long long`；如果已有 `int` 变量 `a` 和 `b`，在乘法最前面乘上 `1LL` 即可按 64 位计算。|The cleanest habit is declaring variables `long long` when reading them; if `a` and `b` are already `int`, starting the product with `1LL` promotes the calculation to 64-bit.',
 K('long long w = 100000, h = 100000;\nlong long area = w * h;        // 64-bit multiply\nlong long safe = 1LL * a * b;  // when a, b are int','`1LL` 是值为 1 的 `long long` 常量，写在最前面可让整条乘法链按 64 位计算。|`1LL` is a `long long` constant 1; putting it first promotes the entire multiplication chain to 64-bit.')),
 S('整数除法与取模：/ 和 %|Integer division and remainder: / and %',
 '两个整数用 `/` 相除时，C++ 直接丢弃小数部分（向 0 取整）。对非负数这与 Python 的 `//` 一致；遇到负数时 `-7 / 3` 得到 `-2`，而不是 `-3`。`%` 给出相除后的余数。|Dividing two integers with `/` discards the fractional part (truncating toward zero). For nonnegative numbers this matches Python `//`, while `-7 / 3` yields `-2` instead of `-3`. `%` computes the remainder.',
 X('cout << 7 / 3 << " " << 7 % 3 << " " << -7 / 3;','2 1 -2'),
 '需要小数结果时，让至少一个操作数成为浮点数（例如 `7.0 / 3`）。表示个数或精确整除时尽量全程使用整数，避免浮点精度误差。|For a fractional result, make at least one operand floating-point (such as `7.0 / 3`). For counts and exact quotients, stay in integer arithmetic to avoid rounding error.',
 K('int q = a / b;       // integer quotient (toward zero)\nint r = a % b;       // remainder\ndouble d = 7.0 / 3;  // floating-point division','整数除以整数自动取整；至少一边为浮点数时才保留小数。|Integer divided by integer truncates; include a floating-point operand to keep decimals.'))
],Q('两个 `int` 值 x、y 都可能是 100000。哪一行能安全计算乘积？|Both `int` values x and y may reach 100000. Which expression is safe?', ['long long p = x * y;', 'long long p = 1LL * x * y;'],1,'在第一次乘法前扩大类型。|Widen the type before the first multiplication.'),'cpp-packs');
D('cpp-packs','装箱|Packing boxes','n 箱中每箱有 m 件物品。把所有物品重新装成每袋 k 件，只保留装满的袋子。求装满的袋数和剩余件数。|Each of n boxes holds m objects. Repack all objects into bags of k, keeping only full bags. Find the number of full bags and leftover objects.',
 '- 输入：三个整数 n、m、k\n- 范围：1 ≤ n, m, k ≤ 10⁹\n- 输出：两个整数，分别为满袋数和剩余件数，用空格分隔|- Input: three integers n, m, and k\n- Constraints: 1 ≤ n, m, k ≤ 10⁹\n- Output: two space-separated integers—full bags and remaining objects',
 [['3 5 4','3 3'],['1 1 10','0 1'],['4 6 3','8 0'],['100000 100000 3','3333333333 1'],['1000000000 1000000000 1','1000000000000000000 0']],
 ['物品总数 `total = n * m` 最大可达 10¹⁸，远超 `int` 上限，必须用 `long long` 计算和保存。|The total `total = n * m` can reach 10¹⁸, far beyond `int`, so compute and store it in `long long`.','直接用 `long long n, m, k;` 读入；满袋数是整除商 `total / k`，剩余件数是余数 `total % k`。|Read `long long n, m, k;`, then print the integer quotient `total / k` for full bags and `total % k` for leftovers.'],
 '物品总数为 n×m，最多 10¹⁸，所以用 `long long` 读入并相乘。每满 k 件装一袋，商是袋数，余数是剩余件数（一定小于 k）。例如 15 件按每袋 4 件可装 3 袋，剩 3 件。|The total n×m can reach 10¹⁸, so read the inputs as `long long`. Dividing by k gives the full bags as the quotient and the leftover items (strictly less than k) as the remainder. Fifteen items give three bags of four with three left over.',
 r`long long n, m, k;
cin >> n >> m >> k;
long long total = n * m;
cout << total / k << " " << total % k << "\n";`,{sample:'3 箱每箱 5 件共有 15 件；按每袋 4 件可装满 3 袋，还剩 3 件。|Three boxes of 5 hold 15 items; repacking in bags of 4 fills 3 bags with 3 left over.'});

L('11.4','判断一个条件|Test a condition',[
 S('条件分支：if / else if / else|Conditionals: if / else if / else',
 'Python 把条件写在 `if` 和冒号之间，用缩进划分分支；C++ 把条件放进圆括号 `(...)`，用大括号 `{...}` 包住分支里的语句，多分支关键字写作 `else if`。|Python places conditions before a colon and uses indentation for blocks; C++ wraps conditions in parentheses `(...)`, encloses branch statements in braces `{...}`, and spells `elif` as `else if`.',
 X(`int t;
cin >> t;
if (t < 0) {
    cout << "cold";
} else {
    cout << "other";
}`,'other','0'),
 '注意区分 `=`（赋值）和 `==`（判断是否相等），不相等写作 `!=`。给每个分支都加上大括号能避免多行语句时的逻辑错误。|Distinguish `=` (assignment) from `==` (equality test), with `!=` for not-equal. Always using braces avoids bugs when adding statements to a branch.',
 K('if (t < 0) {\n    cout << "cold";\n} else if (t == 0) {\n    cout << "zero";\n} else {\n    cout << "warm";\n}','条件必须加圆括号 `(...)`；`=` 是赋值，`==` 才是相等比较。|Conditions require parentheses `(...)`; `=` assigns while `==` tests equality.')),
 S('逻辑与 && 与布尔类型 bool|Logical AND (&&) and bool',
 '判断温度是否落在闭区间 `[2, 8]` 内时，要拆成“至少为 2”和“至多为 8”两个比较，再用 `&&`（逻辑与）连接。C++ 不支持 Python 的连写比较 `2 <= t <= 8`。|To test whether a temperature lies in `[2, 8]`, split it into two comparisons joined by `&&` (logical AND). Unlike Python, C++ does not support chained comparisons like `2 <= t <= 8`.',
 X('int t = 10;\nbool safe = (2 <= t && t <= 8);\ncout << safe;',0),
 '`bool` 类型只存 `true` 或 `false`，默认输出为 `1` 或 `0`。连写 `2 <= t <= 8` 在 C++ 中会先把 `2 <= t` 算成 `0` 或 `1`，再拿它与 `8` 比较，结果恒为真。|`bool` holds `true` or `false` and prints as `1` or `0` by default. Writing `2 <= t <= 8` in C++ evaluates `2 <= t` to `0` or `1` first and then compares that to `8`, which is always true.',
 K('bool safe = (2 <= t && t <= 8);','`&&` 要求两侧同时为真；区间判断必须拆成两个比较，不能连写 `2 <= t <= 8`。|`&&` requires both sides to hold; split range tests into two comparisons rather than chaining `2 <= t <= 8`.')),
 S('逻辑或与逻辑非|Logical OR and NOT',
 '当温度过低或过高任一情况成立时都要发出警报。C++ 用两个竖线表示“逻辑或”，用前置感叹号 `!` 表示“逻辑非”（把真假取反）。|Raise an alarm when the temperature is either too low or too high. C++ uses two vertical bars for logical OR and a leading `!` for logical NOT (flipping true and false).',
 X('int t = 10;\nbool warning = (t < 2 || t > 8);\ncout << warning << " " << !warning;','1 0'),
 '逻辑与和逻辑或都支持短路求值：只要左侧已经决定整体结果，右侧就不会再计算。|Both logical AND and logical OR short-circuit: once the left side determines the outcome, the right side is skipped.',
 K('bool warning = (t < 2 || t > 8);  // OR: either holds\nbool ok = !warning;               // NOT: flips true/false','两个竖线表示“或”，任一条件为真即真；`!` 对真假取反。|Two vertical bars mean OR (true if either side holds); `!` negates a boolean.'))
],Q('x 是 8。哪个条件为真？|For x = 8, which is true?', ['2 <= x && x < 8','2 <= x && x <= 8'],1,'第二个条件包括右端点 8。|The second condition includes the right endpoint.'));

L('11.5','写一个循环|Write a loop',[
 S('计数循环：for 循环|Counting loops with for',
 'Python 的 `range(3)` 依次生成 0、1、2。C++ 的 `for` 循环把起点、继续条件和每轮更新三部分放进圆括号里，用分号隔开。|Python’s `range(3)` yields 0, 1, and 2. A C++ `for` header places three semicolon-separated parts inside parentheses: initialization, continue condition, and per-pass update.',
 X(r`for (int i = 0; i < 3; i++) {
    cout << i << "\n";
}`,'0\n1\n2'),
 '`i++` 把 `i` 加 1，在每次循环体结束后执行。改步长可写 `i += 2`；倒着遍历可从 `n - 1` 开始，每轮用 `i--` 减 1。|`i++` increments `i` after each pass through the body. Use `i += 2` for larger steps, or start at `n - 1` with `i--` to count downward.',
 K('for (int i = 0; i < n; i++) {\n    // runs for i = 0, 1, ..., n - 1\n}','依次为起点、继续条件和每轮更新；条件不含 `n`，与 `range(n)` 一致。|Start, keep-going condition, and update; stopping before `n` matches `range(n)`.')),
 S('for 循环的执行顺序与终止条件|Execution trace and loop termination',
 '起点只初始化一次；每轮开始前先检查条件，为真才进入循环体，结束后执行更新。逐行展开下表可以看到循环在 `i = 3` 时因条件为假而停止，不会打印 3。|Initialization runs once; before every pass the condition is checked, the body runs only if true, and then the update executes. Stepping through the table shows the loop stops at `i = 3` without printing 3.',
 W(['i','i < 3','输出|Print'],[[0,'true',0],[1,'true',1],[2,'true',2],[3,'false','无|Nothing']]),
 '循环内的 `break`（立刻结束当前循环）和 `continue`（跳过本轮剩余语句并进入更新）与 Python 作用一致。|Inside a loop, `break` exits immediately and `continue` skips the rest of the body and jumps to the update, matching Python.'),
 S('循环读入与变量作用域|Looping over input and variable scope',
 '边读边累加 `n` 个整数时，`total` 必须声明在循环外面，以便跨轮保留总和；`x` 只在本轮使用，声明在循环内部即可。|When reading and summing `n` integers, declare `total` outside the loop so it persists across passes, and declare `x` inside the loop because each value is used only during its own pass.',
 X(`int n;
cin >> n;
long long total = 0;
for (int i = 0; i < n; i++) {
    int x;
    cin >> x;
    total += x;
}
cout << total;`,10,'4\n1 5 2 2'),
 '在大括号 `{...}` 内声明的局部变量只能在括号内访问，这个有效范围称为它的**作用域**。|A local variable declared inside braces `{...}` is visible only within that block—this region is its **scope**.',
 K('long long total = 0;\nfor (int i = 0; i < n; i++) {\n    int x;\n    cin >> x;\n    total += x;\n}','跨轮保留的累计量放循环外，单轮临时变量放循环内；大数求和用 `long long`。|Keep accumulators outside the loop and per-pass inputs inside; use `long long` for large sums.'))
],Q('`for (int i = 2; i < 8; i += 2)` 会执行几次？|How many passes does `for (int i = 2; i < 8; i += 2)` make?', ['2','3','4'],1,'依次是 2、4、6，8 不满足条件。|The values are 2, 4 and 6. Eight fails the test.'),'cpp-range');
D('cpp-range','合格记录|Readings in range','给出一批读数，统计落在闭区间 [a, b] 内的个数。闭区间包含两个端点。|Count readings in the closed interval [a, b]. A closed interval includes both endpoints.',
 '- 输入：第一行三个整数 n、a、b；第二行 n 个整数\n- 范围：1 ≤ n ≤ 100000，−10⁹ ≤ a ≤ b ≤ 10⁹，读数绝对值不超过 10⁹\n- 输出：一个整数，表示落在 [a, b] 内的读数个数|- Input: line 1 has n, a, b; line 2 has n integers\n- Constraints: 1 ≤ n ≤ 100000, −10⁹ ≤ a ≤ b ≤ 10⁹, readings have magnitude at most 10⁹\n- Output: one integer, the count of readings in [a, b]',
 [['5 2 6\n1 2 6 9 3',3],['1 0 0\n0',1],['3 -3 -1\n-4 -3 -1',2],['3 4 8\n1 2 3',0],['4 7 7\n7 7 5 7',3]],
 ['读数 `x` 落在闭区间 `[a, b]` 内等价于同时满足 `a <= x` 和 `x <= b`，必须用 `&&` 连接，不要连写 `a <= x <= b`。|A reading `x` lies in `[a, b]` when both `a <= x` and `x <= b` hold; connect them with `&&` instead of chaining `a <= x <= b`.','在 `for` 循环外初始化 `int answer = 0;`，每轮读入一个 `x`，满足 `if (a <= x && x <= b)` 时执行 `answer++`。|Initialize `int answer = 0;` before the `for` loop, read one `x` per pass, and run `answer++` when `a <= x && x <= b`.'],
 '每次读一个值，只要下界和上界两个比较同时成立就给计数器加 1。样例中 2、6、3 被计入。读完 n 个数后直接输出计数器即可。|Read each value once and increment the counter whenever both bounds hold. In the sample, 2, 6, and 3 qualify. After n reads, print the counter.',
 `int n, a, b;
cin >> n >> a >> b;
int answer = 0;
for (int i = 0; i < n; i++) {
    int x;
    cin >> x;
    if (a <= x && x <= b) answer++;
}
cout << answer;`,{sample:'在 `1 2 6 9 3` 中，落在闭区间 `[2, 6]` 内的读数是 2、6、3，共 3 个。|Among `1 2 6 9 3`, the readings in closed interval `[2, 6]` are 2, 6, and 3—three in total.'});

L('11.6','保存一列数|Store a sequence in a vector',[
 S('定长动态数组：vector<int> a(n)|Fixed-size vectors: vector<int> a(n)',
 '需要倒序输出或比较相邻元素时，必须先把整列数存下来。C++ 标准库的 `vector`（头文件 `<vector>`）承担 Python 列表的角色，可以按已知长度 `n` 一次性创建并读入。|When you must print in reverse or compare neighbors, store the full sequence first. C++’s `vector` (from `<vector>`) plays the role of a Python list and can be pre-sized to `n` elements.',
 X(`int n;
cin >> n;
vector<int> a(n);
for (int i = 0; i < n; i++) {
    cin >> a[i];
}
cout << a[n - 1];`,9,'3\n7 2 9'),
 '`<int>` 指定元素类型，`(n)` 创建 `n` 个默认值为 `0` 的位置，下标从 `0` 到 `n - 1`。C++ 不支持负下标，`a[-1]` 不是最后一项。|`<int>` sets the element type and `(n)` creates `n` zero-initialized slots indexed `0` through `n - 1`. Negative indexing like `a[-1]` is invalid in C++.',
 K('#include <vector>\n\nvector<int> a(n);  // n zeros, indices 0..n-1\nfor (int i = 0; i < n; i++) cin >> a[i];','已知长度时先建 `a(n)` 再按 `a[i]` 读入，效率高且不易出错。|When the length is known upfront, pre-size `a(n)` and read directly into `a[i]`.')),
 S('动态追加元素：push_back 与 size|Growing a vector: push_back and size',
 '声明 `vector<int> a;` 会得到一个空向量。用 `push_back(val)` 把新元素加到末尾，用 `size()` 获取当前长度，用 `back()` 访问非空向量的最后一项。|Declaring `vector<int> a;` creates an empty vector. Append items with `push_back(val)`, check the length with `size()`, and read the last element of a nonempty vector with `back()`.',
 X(`vector<int> a;
a.push_back(8);
a.push_back(6);
cout << a.size() << " " << a[0];`,'2 8'),
 '不要先写 `vector<int> a(n);` 又对它 `push_back` `n` 次，那样会得到 `2n` 项（前 `n` 项全是 0）。长度未知或需要筛选元素时再用空向量配合 `push_back`。|Do not pre-size `vector<int> a(n);` and then `push_back` `n` times—that produces `2n` items starting with `n` zeros. Use an empty vector with `push_back` when filtering or when the final size is unknown.',
 K('vector<int> a;   // starts empty\na.push_back(8);  // append to end\na.size();        // current length\na.back();        // last item (when nonempty)','`push_back` 追加到末尾；读取最后一项用 `a.back()` 而不是 `a[-1]`。|`push_back` appends at the end; read the last item with `a.back()`, never `a[-1]`.')),
 S('范围 for 循环：for (int x : a)|Range-based for loop',
 '只需读取每个元素的值、不需要下标时，可以写范围循环 `for (int x : a)`，对应 Python 的 `for x in a`。每轮会把当前元素复制给 `x`。|When you only need each element’s value and not its index, use a range-based loop `for (int x : a)`—the counterpart of Python’s `for x in a`. Each pass copies the current item into `x`.',
 X('vector<int> a = {3, 7, 2};\nfor (int x : a) {\n    cout << x * 2 << " ";\n}','6 14 4'),
 '花括号 `{3, 7, 2}` 直接列出初始元素。若需要访问相邻位置（如 `a[i - 1]`、`a[i + 1]`）或记录下标，仍应使用带下标的 `for` 循环。|Braces `{3, 7, 2}` list explicit initial values. Keep an indexed `for` loop whenever you need positions or neighbors such as `a[i - 1]` and `a[i + 1]`.',
 K('vector<int> a = {3, 7, 2};\nfor (int x : a) {\n    cout << x << " ";\n}','按值遍历所有元素；只读且不需要下标时最简洁。|Visits every element by value; cleanest when reading without needing indices.'))
],Q('哪一种写法会创建四个初始值都为 0 的位置？|Which declaration creates four zero-initialized integers?', ['vector<int> a(4);','vector<int> a = {4};','vector<int> a;'],0,'圆括号表示长度；`{4}` 列出的是一个值。|Parentheses specify a length. `{4}` lists one value.'),'cpp-neighbors');
D('cpp-neighbors','高于两侧|Higher than both neighbors','一排高度中，统计严格大于左右两项的元素个数。两端只有一个邻居，不计入。|Count entries strictly higher than both immediate neighbors. Endpoints have only one neighbor and do not count.',
 '- 输入：第一行整数 n；第二行 n 个整数\n- 范围：1 ≤ n ≤ 200000，高度绝对值不超过 10⁹\n- 输出：一个整数，表示严格高于左右邻居的项数|- Input: line 1 has n; line 2 has n integers\n- Constraints: 1 ≤ n ≤ 200000, heights have magnitude at most 10⁹\n- Output: one integer, the count of entries strictly higher than both neighbors',
 [['5\n1 4 2 4 1',2],['1\n9',0],['2\n1 3',0],['4\n1 3 3 2',0],['3\n-3 -1 -2',1]],
 ['只有下标 `1` 到 `n - 2` 之间的内部元素同时存在左右两个邻居，两端下标 `0` 和 `n - 1` 直接跳过。|Only interior indices from `1` to `n - 2` have both neighbors; skip endpoints `0` and `n - 1`.','先用 `vector<int> a(n)` 读完所有数，再用 `for (int i = 1; i + 1 < n; i++)` 统计满足 `a[i] > a[i - 1] && a[i] > a[i + 1]` 的个数（`i + 1 < n` 在 `n < 3` 时自然不进入循环）。|Read all heights into `vector<int> a(n)`, then loop `for (int i = 1; i + 1 < n; i++)` and count where `a[i] > a[i - 1] && a[i] > a[i + 1]` (`i + 1 < n` safely skips when `n < 3`).'],
 '从下标 1 遍历到 n−2，保证 `i - 1` 和 `i + 1` 都在合法范围内。每个内部位置检查一次即可。样例中两个 4 都满足条件；当 n 小于 3 时循环不会执行，直接输出 0。|Visit indices 1 through n−2 so both `i - 1` and `i + 1` stay in bounds. Test every interior position once. Both 4s qualify in the sample; for n below 3 the loop runs zero times and prints 0.',
 `int n;
cin >> n;
vector<int> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
int answer = 0;
for (int i = 1; i + 1 < n; i++) {
    if (a[i] > a[i - 1] && a[i] > a[i + 1]) answer++;
}
cout << answer;`,{sample:'五个高度 `1 4 2 4 1` 中，两个 `4` 都严格大于各自的左右邻居；首尾两个 `1` 只有一个邻居，不计入。|In `1 4 2 4 1`, both `4`s strictly exceed both neighbors; the two outer `1`s have only one neighbor and do not count.'});

L('11.7','区分字符和字符串|Characters and strings',[
 S('字符 char 与字符串 string|Single char vs. string',
 'Python 中单引号和双引号都表示字符串。C++ 严格区分两者：单引号里是单个字符 `char`，双引号里是一串文本，用 `string`（头文件 `<string>`）保存。对 `string` 取下标会得到一个 `char`。|Python accepts either quote for strings, while C++ distinguishes them strictly: single quotes hold one `char`, and double quotes hold text stored in a `string` (from `<string>`). Indexing a `string` produces a `char`.',
 X(`string word = "MOO";
char first = word[0];
cout << first << " " << word.size();`,'M 3'),
 '比较 `word[0]` 是否为大写 M 时必须写单引号 `word[0] == \'M\'`，不能写成双引号 `"M"`。遍历每个字符可用 `for (char c : word)` 或下标循环。|Compare `word[0]` using single quotes (`word[0] == \'M\'`), never double quotes `"M"`. Iterate over characters with `for (char c : word)` or by index.',
 K('#include <string>\n\nstring word = "MOO";\nchar first = word[0];\nif (first == \'M\') { ... }','`word[i]` 是 `char`，必须与单引号字符比较；长度用 `word.size()`。|`word[i]` is a `char`, so compare it with single quotes; get length with `word.size()`.')),
 S('按词读入与按行读入：getline|Reading words vs. full lines with getline',
 '`cin >> word` 遇到空格或换行就会停止。当输入是一整句包含空格的文本时，改用 `getline(cin, line)` 读取整行。|`cin >> word` stops at the next space or newline. When an input line contains spaces that must be preserved, use `getline(cin, line)` to read the whole line.',
 X(`string line;
getline(cin, line);
int spaces = 0;
for (char c : line) {
    if (c == ' ') spaces++;
}
cout << spaces;`,2,'red and blue'),
 '如果前面刚用 `cin >> n` 读完整数，输入流里还留着那行末尾的换行符。若下一行不以有意义的空格开头，写 `getline(cin >> ws, line)` 先跳过空白再读整行。竞赛中无空格的单词直接用 `cin >> s` 即可。|After `cin >> n`, the trailing newline remains in the input stream. When leading whitespace on the next line is not significant, use `getline(cin >> ws, line)` to skip it before reading. For space-separated words, stick with `cin >> s`.',
 K('string line;\ngetline(cin, line);        // read full line\ngetline(cin >> ws, line);  // skip leftover whitespace','`cin >> s` 按空白分词；`getline` 保留行内空格。|`cin >> s` stops at whitespace; `getline` preserves spaces inside the line.'))
],Q('`string s = "O";` 怎样比较第一个字符？|For `string s = "O";`, how do you test the first character?', ["s[0] == 'O'",'s[0] == "O"'],0,'下标给出 `char`，用单引号中的字符比较。|Indexing yields a `char`. Compare it with a single-quoted character.'),'cpp-word');
D('cpp-word','一处不同|Exactly one difference','给定两行等长的大写字母字符串，判断是否恰好只有一个位置字符不同。|Given two uppercase strings of equal length, determine whether they differ at exactly one position.',
 '- 输入：两行，各含一个长度相同的非空大写字符串\n- 范围：字符串长度 1 ≤ n ≤ 100000\n- 输出：恰好一处不同输出 `YES`，否则输出 `NO`|- Input: two lines, each a nonempty uppercase string of the same length\n- Constraints: string length 1 ≤ n ≤ 100000\n- Output: `YES` if they differ at exactly one index, otherwise `NO`',
 [['MOO\nMOM','YES'],['AA\nAA','NO'],['ABC\nBBC','YES'],['A\nZ','YES'],['BA\nAB','NO']],
 ['统计所有满足 `a[i] != b[i]` 的下标数量，只有总数恰好等于 `1` 时才输出 `YES`（完全相同即 `0` 处不同，应输出 `NO`）。|Count indices where `a[i] != b[i]`; print `YES` only when the total is exactly `1` (identical strings have count `0` and print `NO`).','用 `cin >> a >> b;` 读入两个字符串，循环 `i` 从 `0` 到 `a.size() - 1` 累加不同位置数，最后判断 `differences == 1`。|Read both strings with `cin >> a >> b;`, loop `i` from `0` to `a.size() - 1` to count mismatches, and test `differences == 1`.'],
 '用一个计数器记录两串同一位置字符不同的次数，每个下标只比较一次。`MOO` 和 `MOM` 只在末尾不同，计数为 1；最后检查计数是否恰好等于 1。|Count unequal positions, comparing each index once. `MOO` and `MOM` differ only at the last character (count 1). Finally test whether the count equals 1.',
 `string a, b;
cin >> a >> b;
int n = a.size();
int differences = 0;
for (int i = 0; i < n; i++) {
    if (a[i] != b[i]) differences++;
}
if (differences == 1) cout << "YES";
else cout << "NO";`,{sample:'`MOO` 与 `MOM` 只在第 3 个字符不同（`O` 对 `M`），恰好一处不同，输出 `YES`。|`MOO` and `MOM` differ only at the third character (`O` vs `M`), exactly one position, so print `YES`.'});

L('11.8','重复到条件改变|Repeat while a condition holds',[
 S('条件循环：while 循环|Condition-based loops with while',
 '把一个正整数不断整除 2 直到剩下 1 时，预先不知道步数，但清楚何时停止。这类场景使用 `while` 循环，每轮进入循环体前都会先检查条件。|When repeatedly halving a positive integer until it reaches 1, you know the stopping condition rather than the exact step count. Use a `while` loop, which tests its condition before every pass.',
 X('int x = 10;\nwhile (x > 1) {\n    x /= 2;\n    cout << x << " ";\n}','5 2 1'),
 '`x /= 2` 是 `x = x / 2` 的简写。若初始值本身就是 1，首次检查条件即为假，循环体一次也不执行。|`x /= 2` is shorthand for `x = x / 2`. Starting at 1 makes the initial test false, so the body executes zero times.',
 K('while (condition) {\n    // repeat while condition stays true\n}','先检查条件再执行循环体；条件一开始为假则执行 0 次。|Checks the condition before each pass; runs 0 times if initially false.')),
 S('确保循环终止：避免死循环|Guaranteeing termination and avoiding infinite loops',
 '如果把刚才的条件 `x > 1` 误写成 `x >= 0`，当 `x` 降到 `0` 时，`0 / 2` 仍然是 `0`，条件永远为真，程序会陷入死循环。逐行查看下表的变化过程。|If `x > 1` is mistakenly changed to `x >= 0`, once `x` reaches `0`, `0 / 2` stays `0` forever and the loop never ends. Step through the table below to trace it.',
 W(['x','x >= 0','下一个 x|Next x'],[[1,'true',0],[0,'true',0],[0,'true',0]]),
 '写每个 `while` 循环都要确认两件事：明确的停止条件，以及每轮都能严格逼近该条件的状态变化。若代码陷入死循环，点右侧的 **停止** 可中断运行。|Every `while` loop needs a clear stopping condition and a state update that strictly approaches it each pass. If a program hangs in the editor, click **Stop** to interrupt execution.')
],Q('从 16 开始，每次整数除以 2，直到 1。共几次？|How many integer halvings take 16 to one?', ['3','4','5'],1,'16 → 8 → 4 → 2 → 1，共四次变化。|16 → 8 → 4 → 2 → 1 is four changes.'));

L('12.1','函数、参数和返回值|Write a function',[
 S('定义函数：返回类型与参数类型|Defining functions: return and parameter types',
 'Python 写 `def even(x):` 即可定义函数；C++ 还必须写明返回类型以及每个参数的类型。把辅助函数定义在 `main` 上方，`main` 就能直接调用它。|Where Python writes `def even(x):`, C++ also declares the return type and every parameter’s type. Define helper functions above `main` so `main` can call them directly.',
 X('cout << even(8) << " " << even(5);','1 0','',`bool even(int x) {
    return x % 2 == 0;
}`),
 '`return` 把计算结果交还给调用者；真正把结果打印到屏幕上的是 `main` 中的 `cout`。|`return` sends the computed value back to the caller; `cout` inside `main` is what prints it.',
 K('bool even(int x) {\n    return x % 2 == 0;\n}','返回类型写在函数名前，每个参数前都要写类型；无返回值写 `void`。|Put the return type before the function name and a type before each parameter; use `void` for no return value.')),
 S('按值传递与 void 函数|Pass by value and void functions',
 '不需要返回值的函数使用返回类型 `void`。普通参数 `int x` 采用**按值传递**：函数拿到的是原变量的一份副本，在函数内修改副本不会改变外部原变量。|Functions that return nothing use return type `void`. A plain parameter `int x` is **passed by value**: the function receives a copy, so modifying it leaves the caller’s variable unchanged.',
 X('int n = 4;\nraiseByOne(n);\ncout << n;',4,'',`void raiseByOne(int x) {
    x++;
}`),
 '运行示例会输出 `4`，说明 `main` 中的 `n` 没有被改动。|Running the example prints `4`, confirming that `n` in `main` was untouched.',
 K('void raiseByOne(int x) {\n    x++;  // changes only the local copy\n}','默认按值传参会复制实参，函数内改动不影响调用者。|Default pass-by-value copies the argument; edits inside do not affect the caller.')),
 S('按引用传递：& 与 const &|Pass by reference: & and const &',
 '在参数类型后加上 `&` 变为**引用**参数，此时 `x` 直接绑定到调用者的原变量，函数内的修改会直接作用到外部变量。|Adding `&` after the parameter type makes it a **reference**, binding `x` directly to the caller’s variable so edits inside the function update the original.',
 X('int n = 4;\nraiseByOne(n);\ncout << n;',5,'',`void raiseByOne(int& x) {
    x++;
}`),
 '传递大向量或字符串时，按值传递会整份复制、拖慢程序。只读场景统一写 `const vector<int>& a`：`&` 避免复制，`const` 防止意外修改。|Passing a large vector or string by value copies every element on each call. For read-only parameters, always write `const vector<int>& a`: `&` avoids copying and `const` prevents accidental edits.',
 K('void raiseByOne(int& x);             // modifies caller\nlong long sum(const vector<int>& a); // fast, read-only','只读大容器一律用 `const 类型&`，既省时间又安全。|Always pass large read-only containers as `const Type&` for speed and safety.'))
],Q('函数只读取一个很长的向量。怎样避免复制，同时避免误改？|A function only reads a long vector. How do you avoid copying and accidental edits?', ['vector<int> a','vector<int>& a','const vector<int>& a'],2,'引用避免复制，const 限制写入。|The reference avoids copying and const prevents writing.'),'cpp-func');
D('cpp-func','得分区间|Scores inside an interval','有 n 个分数和 q 个询问。每次询问给出区间 [l, r]，求所有落在 [l, r] 内（含端点）分数的总和。|There are n scores and q queries. For each interval [l, r], report the sum of all scores between l and r inclusive.',
 '- 输入：第一行 n、q；第二行 n 个分数；接下来 q 行每行两个整数 l、r（l ≤ r）\n- 范围：1 ≤ n, q ≤ 500，分数和界限均在 0 到 10⁹ 之间\n- 输出：q 行，每行输出对应询问的总和|- Input: line 1 has n, q; line 2 has n scores; next q lines each have l, r (l ≤ r)\n- Constraints: 1 ≤ n, q ≤ 500; scores and bounds are between 0 and 10⁹\n- Output: q lines, one sum per query',
 [['4 2\n3 8 3 7\n3 7\n1 2','13\n0'],['1 1\n2\n2 2',2],['3 1\n1000000000 1000000000 1000000000\n0 1000000000','3000000000'],['3 2\n0 1 4\n0 1\n2 4','1\n4']],
 ['`n` 和 `q` 至多为 500，总检查次数最多 `500 × 500 = 250000`，每次询问直接遍历所有分数即可；总和最大可达 `5 × 10¹¹`，必须用 `long long`。|With `n, q ≤ 500`, scanning all scores per query takes at most `250000` steps; sums can reach `5 × 10¹¹`, so use `long long`.','编写函数 `long long sumWithin(const vector<int>& a, int l, int r)`，每次调用把 `long long sum = 0;` 清零，累加所有满足 `l <= x && x <= r` 的分数并返回。|Write `long long sumWithin(const vector<int>& a, int l, int r)`, start `long long sum = 0;`, add every `x` with `l <= x && x <= r`, and return `sum`.'],
 '一次询问最多查看 500 项，全部至多 250000 次。把分数数组和左右界限传给辅助函数，每次重新从 0 累加在界内的分数。样例第一个区间保留 3、3、7，和为 13。|Each query scans at most 500 scores for at most 250000 operations total. Pass the scores by `const` reference along with both bounds, starting each sum at zero. The sample keeps 3, 3, and 7 for a sum of 13.',
 r`int n, q;
cin >> n >> q;
vector<int> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
for (int i = 0; i < q; i++) {
    int l, r;
    cin >> l >> r;
    cout << sumWithin(a, l, r) << "\n";
}`,{helpers:`long long sumWithin(const vector<int>& a, int l, int r) {
    long long sum = 0;
    for (int x : a) {
        if (l <= x && x <= r) sum += x;
    }
    return sum;
}`,sample:'区间 `[3, 7]` 包含分数 `3, 3, 7`（总和 13）；区间 `[1, 2]` 内没有分数，总和为 0。|Interval `[3, 7]` includes scores `3, 3, 7` (sum 13); interval `[1, 2]` contains no scores (sum 0).'});

L('12.2','用一对数记录一件事|Keep two related values together',[
 S('配对类型：pair<T1, T2>|Pairing two values with pair',
 '需要按分数排序又必须保留对应的编号时，不能把两者拆散。`pair<int, int>`（头文件 `<utility>`）把两个值捆成一项，分别用 `.first` 和 `.second` 访问。|When sorting scores while keeping each owner’s ID, keep both values together. `pair<int, int>` (from `<utility>`) bundles two values accessed via `.first` and `.second`.',
 X('pair<int,int> entry = {92, 7};\ncout << entry.first << " " << entry.second;','92 7'),
 '把多组配对放进 `vector<pair<int, int>>` 后，排序时分数和编号会始终跟着一起移动。|Storing pairs inside `vector<pair<int, int>>` keeps every score permanently bound to its ID during sorting.',
 K('#include <utility>\n\npair<int, int> p = {92, 7};\ncout << p.first << " " << p.second;','用花括号 `{a, b}` 构造 `pair`，通过 `.first` 和 `.second` 读取或修改两项。|Construct a `pair` with `{a, b}` and access its fields via `.first` and `.second`.')),
 S('类型推断 auto 与结构化绑定|Type deduction (auto) and structured bindings',
 '`auto` 让编译器根据初始值自动推断变量类型，减少冗长类型名的重复书写。C++17 还提供结构化绑定 `auto [x, y]`，一行把 `pair` 拆成两个具名变量。|`auto` lets the compiler deduce a variable’s type from its initializer, avoiding verbose type names. C++17 structured bindings `auto [x, y]` unpack a `pair` into two named variables in one line.',
 X(`vector<pair<int,int>> rows = {{7, 2}, {9, 1}};
for (auto row : rows) {
    auto [score, id] = row;
    cout << id << " ";
}`,'2 1'),
 '用范围循环往向量里读入数据时，必须写成 `for (auto& x : a) cin >> x;`。漏掉 `&` 时，读入的值只会写进临时副本，原向量保持不变。|To read into every vector element with a range loop, write `for (auto& x : a) cin >> x;`. Without `&`, input only writes to temporary copies and leaves the vector unchanged.',
 K('for (auto [score, id] : rows) { ... }  // unpack pair\nfor (auto& x : a) cin >> x;            // read by ref','修改或读入元素必须加 `&`（`auto&`）；只读大元素可写 `const auto&`。|Use `auto&` to read into or modify elements; use `const auto&` for read-only access to large items.'))
],Q('`auto x = 3;` 之后 x 的类型是什么？|What type does `auto x = 3;` give x?', ['int','string','bool'],0,'初始值 3 是一个整数。|The initial value 3 is an int.'));

L('12.3','选择排序规则|Choose a sorting rule',[
 S('原地排序：sort 与迭代器区间|In-place sorting with sort and iterators',
 '`sort`（头文件 `<algorithm>`）直接在原向量上做 O(n log n) 升序排序。它接收两个指向位置的**迭代器**：`begin()` 指向首元素，`end()` 指向末元素之后的哨兵位置，左闭右开不含终点。|`sort` (from `<algorithm>`) sorts a vector ascending in place in O(n log n) time. It takes two **iterators** forming a half-open range: `begin()` points to the first element and `end()` points just past the last.',
 X('vector<int> a = {9, 4, 5};\nsort(a.begin(), a.end());\nfor (int x : a) cout << x << " ";','4 5 9'),
 '空向量时 `begin()` 等于 `end()`，表示空区间。`end()` 本身不指向有效元素，不可读取。|On an empty vector, `begin()` equals `end()`. Never read from `end()`—it only marks the boundary past the last element.',
 K('#include <algorithm>\n\nsort(a.begin(), a.end());  // ascending, in place','排序区间 `[begin(), end())` 左闭右开，与 Python 切片一样不含右端点。|The range `[begin(), end())` is half-open, excluding the end just like a Python slice.')),
 S('自定义比较函数与平局规则|Custom comparators and tie-breaking',
 'C++ 默认按 `pair` 的 `.first` 升序排列，相等时再按 `.second` 升序。若要自定义顺序（例如分数从高到低、同分时编号从小到大），给 `sort` 传入第三个参数：一个判断 `a` 是否应严格排在 `b` 前面的比较函数。|By default, C++ compares pairs by `.first` ascending and breaks ties by `.second` ascending. For any other rule (such as higher score first, smaller ID on ties), pass a third argument to `sort`: a comparator returning `true` strictly when `a` must precede `b`.',
 X(`vector<pair<int,int>> a = {{8, 3}, {9, 2}, {8, 1}};
sort(a.begin(), a.end(), before);
for (auto x : a) cout << x.second << " ";`,'2 1 3','',`bool before(pair<int,int> a, pair<int,int> b) {
    if (a.first != b.first) return a.first > b.first;
    return a.second < b.second;
}`),
 '比较函数必须满足严格弱序：两条完全相同的记录比较时必须返回 `false`。末尾绝不能写成 `<=` 或 `>=`，否则在含重复元素的大数据上会破坏排序甚至导致程序崩溃。|A comparator must define a strict ordering: equal elements must return `false`. Never end with `<=` or `>=`, which breaks sorting and can crash on large inputs with ties.',
 K('bool before(pair<int,int> a, pair<int,int> b) {\n    if (a.first != b.first) return a.first > b.first;\n    return a.second < b.second;\n}\nsort(a.begin(), a.end(), before);','严格判断“a 排在 b 前面”，相等时必须返回 `false`（不用 `<=` / `>=`）。|Strictly tests whether `a` precedes `b`; equal items must return `false` (never `<=` or `>=`).'))
],Q('按到达时间升序，再按编号升序。要用默认排序，哪项放前面？|For arrival time first, ID second, both ascending, what should come first in the pair?', ['编号|ID','时间|Time'],1,'默认排序先比较第一项。|Default pair ordering compares first entries first.'),'cpp-ranking');
D('cpp-ranking','比赛名次|Race order','n 位选手按输入顺序编号 1 到 n。按用时从短到长排序；用时相同时编号大的排在前面。依次输出排序后的编号。|Runners are numbered 1 through n in input order. Sort by shorter time first, breaking equal times by larger ID first. Print the resulting ID order.',
 '- 输入：第一行整数 n；第二行 n 个用时\n- 范围：1 ≤ n ≤ 100000，用时为 1 到 10⁹ 的整数\n- 输出：一行 n 个编号，用空格分隔|- Input: line 1 has n; line 2 has n finish times\n- Constraints: 1 ≤ n ≤ 100000; times are integers from 1 to 10⁹\n- Output: one line of n space-separated runner IDs',
 [['4\n5 3 5 2','4 2 3 1'],['1\n1','1'],['4\n3 3 3 3','4 3 2 1'],['3\n9 1 1','3 2 1'],['3\n1 2 3','1 2 3']],
 ['把每位选手的 `(用时, 编号)` 存成 `pair<int, int>` 放进 `vector`，保证排序后仍保留原始的 1 到 n 编号。|Store each runner as a `pair<int, int>` `{time, id}` in a `vector` so original 1-based IDs stay attached during sorting.','自定义比较函数 `before(a, b)`：若 `a.first != b.first` 返回 `a.first < b.first`（用时短在前），否则返回 `a.second > b.second`（编号大在前）。|Write `before(a, b)`: return `a.first < b.first` when times differ (shorter first), otherwise return `a.second > b.second` (larger ID first).'],
 '每条记录存 `{time, id}`。用时不等时取较短者在前，用时相同时取较大编号在前。样例中 3 号和 1 号都用时 5，因此 3 排在 1 前面。排序时间复杂度为 O(n log n)。|Store `{time, id}` for each runner. Prefer the smaller time, breaking ties with the larger ID. In the sample, runners 3 and 1 both took 5 units, so 3 precedes 1. Sorting runs in O(n log n) time.',
 `int n;
cin >> n;
vector<pair<int,int>> a;
for (int i = 1; i <= n; i++) {
    int time;
    cin >> time;
    a.push_back({time, i});
}
sort(a.begin(), a.end(), before);
for (auto row : a) cout << row.second << " ";`,{helpers:`bool before(pair<int,int> a, pair<int,int> b) {
    if (a.first != b.first) return a.first < b.first;
    return a.second > b.second;
}`,sample:'按用时从短到长依次是 4 号（2）、2 号（3），1 号和 3 号并列用时 5 且编号大的 3 号排在 1 号前面，故输出 `4 2 3 1`。|By finish time: runner 4 (2), runner 2 (3), then runners 3 and 1 tied at 5 with larger ID 3 first, giving `4 2 3 1`.'});

L('12.4','用 map 和 set 记录信息|Remember values with maps and sets',[
 S('有序键值映射：map<K, V>|Ordered key-value map: map<K, V>',
 '`map<string, int>`（头文件 `<map>`）按键有序保存键值对，功能对应 Python 的字典。用方括号 `[]` 访问不存在的键时，C++ 会自动插入该键并赋默认值（`int` 默认为 0），计数时可直接写 `stock[k]++`。|`map<string, int>` (from `<map>`) stores key-value pairs sorted by key, like a Python dict. Indexing a missing key with `[]` automatically inserts it with a default value (`0` for `int`), making counting as short as `stock[k]++`.',
 X(`map<string, int> stock;
stock["red"]++;
stock["red"]++;
cout << stock["red"] << " " << stock.count("blue");`,'2 0'),
 '只想查询某个键是否存在而不插入新键时，用 `stock.count(key)`。它只返回 `0`（不存在）或 `1`（存在），不是该键对应的数值。|To check whether a key exists without inserting it, call `stock.count(key)`. It returns `0` or `1`, not the stored value.',
 K('#include <map>\n\nmap<string, int> stock;\nstock["red"]++;       // inserts 0 if missing, then +1\nstock.count("blue");  // 0 or 1, never inserts','用 `[]` 访问不存在的键会自动插入；只检查存在性用 `count(key)`。|`[]` inserts missing keys automatically; use `count(key)` to test presence safely.')),
 S('有序去重集合：set<T>|Ordered distinct set: set<T>',
 '`set<int>`（头文件 `<set>`）只保存不重复的元素，并且始终按从小到大的顺序维护。常用操作包括 `insert`（加入）、`erase`（删除）和 `count`（检查是否存在）。|`set<int>` (from `<set>`) keeps distinct elements in ascending order. Core operations are `insert` (add), `erase` (remove), and `count` (test membership).',
 X('set<int> a = {7, 1, 7};\na.insert(3);\na.erase(1);\nfor (int x : a) cout << x << " ";','3 7'),
 '和 Python 无序的 `set` 不同，遍历 C++ 的 `set` 始终按升序输出。`map` 和 `set` 的查找、插入和按键删除都只需 O(log n) 时间。|Unlike Python’s unordered `set`, iterating a C++ `set` always yields elements in ascending order. Lookup, insertion, and erasure by key all run in O(log n) time for both `map` and `set`.',
 K('#include <set>\n\nset<int> s = {7, 1, 7};\ns.insert(3);  // {1, 3, 7}\ns.erase(1);   // {3, 7}\ns.count(7);   // 1','`map` 与 `set` 内部自动有序，单次增删查时间复杂度均为 O(log n)。|Both `map` and `set` stay sorted with O(log n) lookup, insert, and erase.'))
],Q('在 `map<int, int>` 中，`d[7]` 存着 9。`d.count(7)` 是多少？|In a `map<int, int>`, `d[7]` stores 9. What is `d.count(7)`?', ['0','1','9'],1,'它问有几个键等于 7。map 中一个键只存在一次。|It counts keys equal to 7. Each map key is unique.'),'cpp-freq');
D('cpp-freq','恰好一次|Exactly once','给出一列整数，求恰好只出现一次的不同整数有多少种。|Given a list of integers, count how many distinct values appear exactly once.',
 '- 输入：第一行整数 n；第二行 n 个整数\n- 范围：1 ≤ n ≤ 200000，每个数在 −10⁹ 到 10⁹ 之间\n- 输出：一个整数，表示恰好出现一次的数值种数|- Input: line 1 has n; line 2 has n integers\n- Constraints: 1 ≤ n ≤ 200000; each value is between −10⁹ and 10⁹\n- Output: one integer, the count of values appearing exactly once',
 [['5\n7 4 7 8 0',3],['1\n-7',1],['3\n1 1 1',0],['5\n1 2 3 4 5',5],['6\n8 8 8 4 4 -1',1]],
 ['数值范围可达 `±10⁹` 且需要区分“出现 1 次”和“出现多次”，无法用普通数组下标或 `set`，应使用 `map<int, int> freq` 统计每个数的频次。|Values span `±10⁹` and you must distinguish count 1 from count 2+, so use `map<int, int> freq` rather than a flat array or `set`.','读入每个 `value` 时执行 `freq[value]++`；最后遍历 `freq`，其中 `item.first` 是原数、`item.second` 是出现次数，统计 `item.second == 1` 的项数。|Increment `freq[value]++` for each input; then iterate over `freq` (where `item.first` is the number and `item.second` is its frequency) and count items with `item.second == 1`.'],
 '每读到一个值就在 `map` 中把对应键的次数加 1。遍历 `map` 时，第一项是原数，第二项是出现次数，统计第二项等于 1 的键即可。每个不同的数最终只检查一次，总时间 O(n log n)。|Increment `freq[value]` for each input value. Each map entry holds the number in `.first` and its count in `.second`; count entries whose `.second` equals 1. Total runtime is O(n log n).',
 `int n;
cin >> n;
map<int,int> freq;
for (int i = 0; i < n; i++) {
    int value;
    cin >> value;
    freq[value]++;
}
int answer = 0;
for (auto item : freq) {
    if (item.second == 1) answer++;
}
cout << answer;`,{sample:'在 `7 4 7 8 0` 中，`7` 出现了两次，恰好只出现一次的是 `4`、`8`、`0`，共 3 种。|In `7 4 7 8 0`, `7` appears twice, while `4`, `8`, and `0` each appear once—3 values.'});

L('12.5','二维数据|Rows, columns and grids',[
 S('二维动态数组：vector<vector<int>>|2D vectors: vector<vector<int>>',
 '把一整行 `vector<int>(w, 0)` 当作外层向量的元素，就能构造出 `h` 行 `w` 列的二维整数表，初始值全为 0。|Nest `vector<int>(w, 0)` inside an outer `vector` to build an `h` by `w` integer table initialized to all zeros.',
 X(`vector<int> row(3, 0);
vector<vector<int>> a(2, row);
a[0][1] = 5;
cout << a[0][1] << " " << a[1][1];`,'5 0'),
 '每一行都是独立副本，改动 `a[0][1]` 不会影响 `a[1][1]`。平时通常合并写成一行 `vector<vector<int>> a(h, vector<int>(w, 0));`。|Each row is an independent copy, so editing `a[0][1]` never changes `a[1][1]`. In practice, combine both lines into `vector<vector<int>> a(h, vector<int>(w, 0));`.',
 K('vector<vector<int>> g(h, vector<int>(w, 0));\ng[r][c] = 5;  // row r (0..h-1), col c (0..w-1)','外层下标选行、内层下标选列；各行相互独立，不会共享内存。|Outer index selects row, inner selects column; rows are independent copies.')),
 S('字符网格：vector<string>|Character grids with vector<string>',
 '当字符网格同行内没有空格时，直接用 `vector<string> g(h)` 存下 `h` 行即可。`g[r]` 是第 `r` 行字符串，`g[r][c]` 是第 `r` 行第 `c` 列的 `char`。|When a character grid has no spaces between cells in a row, store it as `vector<string> g(h)`. Then `g[r]` is row `r` and `g[r][c]` is the `char` at row `r`, column `c`.',
 X(`int h, w;
cin >> h >> w;
vector<string> g(h);
for (auto& row : g) cin >> row;
cout << g[1][0] << " " << g[0][2];`,'D C','2 3\nABC\nDEF'),
 '示例输入有 2 行 3 列，因此 `g[1][0]` 和 `g[0][2]` 都合法。若实际只有 1 行，访问 `g[1]` 属于越界：C++ 不会自动报错，可能崩溃也可能读出垃圾值。|The sample has 2 rows and 3 columns, so `g[1][0]` and `g[0][2]` are valid. On a 1-row grid, `g[1]` is out of bounds: C++ does not bounds-check `[]`, so it may crash or silently read garbage.',
 K('vector<string> g(h);\nfor (auto& row : g) cin >> row;\nchar cell = g[r][c];','访问 `g[r][c]` 前务必保证 `0 <= r < h` 且 `0 <= c < w`。|Always ensure `0 <= r < h` and `0 <= c < w` before accessing `g[r][c]`.'))
],Q('`vector<vector<int>> g(4, vector<int>(5));` 最后一项是什么位置？|What is the final position of `vector<vector<int>> g(4, vector<int>(5));`?', ['g[4][5]','g[3][4]','g[4][3]'],1,'行下标 0 到 3，列下标 0 到 4。|Rows run from 0 to 3 and columns from 0 to 4.'),'cpp-grid');
D('cpp-grid','整列计数|Column counts','网格中 `#` 表示标记，`.` 表示空格。按从左到右的顺序输出每一列的标记数。|A grid uses `#` for a mark and `.` for an empty cell. Print the number of marks in each column from left to right.',
 '- 输入：第一行两个整数 h、w；接下来 h 行，每行一个长度为 w 的字符串\n- 范围：1 ≤ h, w ≤ 1000，字符仅为 `#` 或 `.`\n- 输出：一行 w 个整数，依次为各列的标记数，用空格分隔|- Input: line 1 has h, w; next h lines each have a string of length w\n- Constraints: 1 ≤ h, w ≤ 1000; characters are `#` or `.`\n- Output: one line of w space-separated column mark counts',
 [['2 3\n#.#\n.##','1 1 2'],['1 1\n.',0],['3 1\n#\n.\n#',2],['1 4\n#..#','1 0 0 1'],['2 2\n##\n##','2 2']],
 ['答案按列输出，因此维护一个长度为 `w` 的计数向量 `vector<int> counts(w, 0)`，第 `c` 项累计第 `c` 列的 `#` 个数。|Because output is per column, keep a vector `vector<int> counts(w, 0)` where `counts[c]` tracks `#` marks in column `c`.','外层逐行读入 `string row`，内层遍历列 `c`（`0` 到 `w - 1`），遇到 `row[c] == \'#\'` 就执行 `counts[c]++`；无需保存整张网格。|Read one `string row` per outer pass, loop `c` from `0` to `w - 1`, and increment `counts[c]++` whenever `row[c] == \'#\'`—you do not even need to store the full grid.'],
 '逐行读入并扫描各列，看到 `#` 就把对应列 `c` 的计数加 1。每个格子只访问一次，时间复杂度 O(hw)，只需保存当前行和长度为 w 的计数数组。|Read each row and scan its columns, incrementing `counts[c]` for every `#`. Each cell is visited once in O(hw) time, storing only the current row and w counts.',
 `int h, w;
cin >> h >> w;
vector<int> counts(w, 0);
for (int r = 0; r < h; r++) {
    string row;
    cin >> row;
    for (int c = 0; c < w; c++) {
        if (row[c] == '#') counts[c]++;
    }
}
for (int x : counts) cout << x << " ";`,{sample:'三列从左到右依次为 `#.`（1 个 `#`）、`.#`（1 个 `#`）和 `##`（2 个 `#`），故输出 `1 1 2`。|From left to right the columns are `#.` (1 `#`), `.#` (1 `#`), and `##` (2 `#`s), giving `1 1 2`.'});

L('12.6','检查 C++ 程序|Debug a C++ program',[
 S('区分编译错误与逻辑错误|Compiler errors vs. logic bugs',
 '程序还没开始运行就报错时，是编译器发现了语法或类型错误。务必先修掉报错列表里的**第一条**错误，后面的报错往往只是由它引发的连锁反应。|When a program fails before running, the compiler has caught a syntax or type error. Always fix the **first** reported error first, because later messages are often cascade effects from it.',
 T(['信息|Message','先检查|Check first'],[['expected ;','本行和上一行末尾|This line and the preceding one'],['undeclared identifier','拼写与作用域|Spelling and scope'],['no matching function','参数的个数和类型|Number and types of arguments']]),
 '编译通过只代表语法合法，不代表答案正确。遇到错误输出时，继续用 0.7 节的最小反例法，定位程序第一次偏离手算的步骤。|Clean compilation only guarantees valid syntax, not a right answer. For wrong outputs, construct a tiny counterexample (as in 0.7) and locate the first step that diverges from hand tracing.'),
 S('竞赛快速输入输出：Fast I/O|Fast I/O for large inputs and outputs',
 '默认情况下，C++ 会把 `cin`/`cout` 与 C 语言输入输出同步，且每次 `cin` 读入前都会强制刷新 `cout`。在十几万行的大输入中，这种开销很容易导致超时。在首次读写前加上两行固定设置即可关闭这些额外开销。|By default, C++ synchronizes `cin`/`cout` with C I/O and flushes `cout` before every `cin` read. On inputs of 10⁵+ lines, this overhead can cause timeouts. Add two setup lines once before the first I/O call to disable it.',
 X(r`ios::sync_with_stdio(false);
cin.tie(nullptr);
int x;
cin >> x;
cout << x << "\n";`,42,'42'),
 '第一行解除与 C 流的同步，第二行解除 `cin` 与 `cout` 的绑定。启用后全程统一使用 `cin`/`cout` 并用 `"\\n"` 换行（不要用频繁刷新的 `endl`）。阶段 3 的 Silver 参考程序都会包含这两行。|The first line decouples C++ streams from C I/O; the second unties `cin` from `cout`. Stick to `cin`/`cout` with `"\\n"` (avoid `endl`, which forces a flush). Every Stage 3 Silver reference solution includes these two lines.',
 K('ios::sync_with_stdio(false);\ncin.tie(nullptr);','放在 `main` 开头首次读写前；启用后勿混用 `scanf`/`printf`，换行用 `"\\n"`。|Place at the top of `main` before any I/O; do not mix with `scanf`/`printf`, and use `"\\n"` for newlines.')),
 S('进入 Silver 前的独立检验|Final readiness check before Silver',
 '关掉前面的示例，独立用 C++ 完成接下来的阶段检验题。如果解题思路清晰、只是忘记某一句语法，打开 **速查** 查完再回来继续写。|Close earlier examples and solve the gate exercise below independently in C++. If the algorithm is clear and only one syntax detail slips your mind, check **Reference** for that pattern and keep writing.',
 T(['完成后|After solving','检查什么|What to check'],[['输入|Input','核对边界记录与变量类型是否完整读入|Verify boundary records and input types are read completely'],['数值|Values','检查中间乘积与求和是否需要 `long long`|Check whether intermediate products or sums need `long long`'],['方法|Method','用最小与最大边界用例确认逻辑和复杂度|Verify logic and complexity on min and max edge cases']]))
],Q('所有样例都过了，最大输入上乘积可能是 10¹⁶。先查什么？|All samples pass, but products can reach 10¹⁶. What should you inspect?', ['计算乘积时的类型|Types used for multiplication','变量名的长度|Length of variable names'],0,'样例小，可能没有触发溢出。|Small examples may never trigger overflow.'),'cpp-gate');
D('cpp-gate','同价配对|Matching prices','每个商品有一个标价。任选两件不同的商品，若价格相同就算一种合法配对（交换两件商品的顺序视为同一配对）。求合法配对总数。|Each item has a price. Any pair of distinct items with equal prices is valid, and swapping the two items does not create a new pair. Count the valid pairs.',
 '- 输入：第一行整数 n；第二行 n 个商品价格\n- 范围：1 ≤ n ≤ 200000，价格为 1 到 10⁹ 的整数\n- 输出：一个整数，表示合法配对总数|- Input: line 1 has n; line 2 has n item prices\n- Constraints: 1 ≤ n ≤ 200000; prices are integers from 1 to 10⁹\n- Output: one integer, the total number of valid pairs',
 [['6\n7 4 7 4 7 1',4],['1\n7',0],['4\n4 4 4 4',6],['5\n4 2 3 1 9',0],['6\n1 1 2 2 3 3',3],['70000\n'+'9 '.repeat(69999)+'9',2449965000]],
 ['按顺序读到一件新商品时，它恰好能与之前所有同价商品各组成 1 个新配对：先累加 `seen[price]`，再执行 `seen[price]++`，避免自己与自己配对。|As each item arrives, it forms one new pair with every earlier item of the same price: add `seen[price]` first, then run `seen[price]++` so an item never pairs with itself.','用 `map<int, int> seen` 统计已出现价格的次数；当 `n = 200000` 且全同价时配对数接近 `2 × 10¹⁰`，答案必须声明为 `long long answer = 0;`。|Track prior counts in `map<int, int> seen`; with `n = 200000` equal prices the pair count nears `2 × 10¹⁰`, so declare `long long answer = 0;`.'],
 '每一对一定有较晚读入的一件。在读到它时，之前同价的每一件都能和它配对。\n\n样例中的三件 7 依次增加 0、1、2 对，两件 4 增加 0、1 对。先查后加，避免自己配自己。\n\n最多有 n(n−1)/2 对，答案要用 `long long`。每项对 map 操作常数次，总时间 O(n log n)。|Each pair has a later item in input order. At that moment, each earlier item of the same price forms one new pair.\n\nThe three 7s add 0, 1, and 2 pairs; the two 4s add 0 and 1. Count first, then insert, so an item never pairs with itself.\n\nUp to n(n−1)/2 pairs require `long long`. A constant number of map operations per item gives O(n log n) time.',
 `int n;
cin >> n;
map<int,int> seen;
long long answer = 0;
for (int i = 0; i < n; i++) {
    int price;
    cin >> price;
    answer += seen[price];
    seen[price]++;
}
cout << answer;`,{syntax:X('int n = 4;\nlong long x = 1000000000;\ncout << n * x;',4000000000),sample:'三件价格为 `7` 的商品两两组成 3 对，两件价格为 `4` 的商品组成 1 对，共 4 对。|The three items priced `7` form 3 pairs and the two priced `4` form 1 pair, totaling 4 pairs.'});

L('12.7','从练习到提交|From practice to submission',[
 S('本地编译与运行：clang++ / g++|Compile and run locally',
 '网页里的 C++ 编译器适合快速验证思路，赛前也要在自己电脑上熟悉本地编译。点击编辑器上方的 **main.cpp**，选择 **下载 main.cpp**。若文件保存在 Downloads 文件夹中，打开 Mac 的 Terminal，依次输入下表中的三行命令并回车。|The in-browser C++ compiler is great for quick checks, and before a contest you should also practice compiling locally. Click **main.cpp** above the editor, then **Download main.cpp**. Assuming it is in Downloads, run the three lines below in Terminal on a Mac.',
 T(['命令|Command','作用|Purpose'],[['cd ~/Downloads','进入文件夹|Enter the folder'],['clang++ -std=c++17 -O2 main.cpp -o main','编译并生成 main|Compile to a program called main'],['./main','运行，再粘贴输入|Run, then paste the input']]),
 '`-O2` 开启常用优化，使本地运行速度接近评测机。运行读入固定行数的程序时，粘贴完最后一行后再按一次回车。比赛提交的是源文件 `main.cpp`，不是编译出的可执行文件。|`-O2` enables standard optimizations matching contest speed. After pasting the last line of a fixed-size input, press Return once more. Always submit your source file `main.cpp`, not the compiled binary.',
 K('clang++ -std=c++17 -O2 main.cpp -o main\n./main','`-std=c++17` 指定 C++17 标准，`-O2` 开启优化；Linux 或部分环境可将 `clang++` 换为 `g++`。|`-std=c++17` selects C++17 and `-O2` enables optimizations; substitute `g++` where `clang++` is unavailable.')),
 S('标准输入输出与旧题文件流|Standard I/O vs. legacy file streams',
 '现代 USACO 与本站练习统一使用标准输入输出（即编辑器下方的输入和输出栏）。正式提交较早年份的 USACO 旧题前，先核对题面的输入输出说明；若明确要求 `example.in` 和 `example.out`，下载后在本地改用 `<fstream>` 文件流。|Modern USACO problems and this site always use standard I/O (the Input and Output panels). Before submitting an older archived USACO problem, check its I/O instructions; if it explicitly requires `example.in` and `example.out`, redirect streams locally with `<fstream>`.',
 T(['放在哪里|Where','添加的代码|Add'],[['文件开头|Top of file','#include <fstream>'],['main 内，首次读写前|Inside main, before I/O','std::ifstream cin("example.in");'],['下一行|Next line','std::ofstream cout("example.out");']]),
 '把 `example` 换成题目要求的文件名，这样 `main` 内未加 `std::` 的 `cin` 和 `cout` 会直接读写这两个文件，其余代码无需改动。使用标准输入输出的题目不要添加这几行。|Replace `example` with the problem’s filename; unqualified `cin` and `cout` inside `main` now use those files while the rest of your code stays unchanged. Omit these lines for standard I/O problems.',
 K('#include <fstream>\n// inside main, before any I/O:\nstd::ifstream cin("example.in");\nstd::ofstream cout("example.out");','仅在旧题要求文件输入输出时添加，并替换 `example` 为题面指定名称。|Add only for legacy file-I/O problems, replacing `example` with the required filename.')),
 S('提交前核对清单与 Silver 起步模板|Pre-submission checklist and Silver starter',
 '编译通过后，选一组调试时没用过的陌生输入，先手算预期答案，再运行核对。随后用官方练习评测验证完整数据规模下的正确性与速度。若结果不符，先核对提交语言、文件名和输入格式，再排查复杂度与算法逻辑。\n\n进入 Silver 后，空白练习可点击 **main.cpp** → **插入 C++ 框架** 快速填入模板代码；模拟赛中请自行手写完整程序。|Once your code compiles, pick a fresh input you did not use while debugging, work out the expected answer by hand first, and run to compare. Then verify full-scale behavior on the official practice judge. If results differ, check language selection, filename, and input format before debugging runtime or logic.\n\nIn Silver exercises with a blank editor, **main.cpp** → **Insert C++ starter** inserts the boilerplate quickly. Write the full program yourself in mocks.')
],Q('在本网站打开一道要求文件的历史题，应该怎样读入？|While practicing an archived file-based problem on this site, what input should you use?', ['标准输入|Standard input','从电脑读取文件|Read a file from disk'],0,'本站的测试会通过标准输入交给程序，提交到原评测时再按原题要求调整。|This site supplies standard input. Adapt the downloaded source to the original judge’s instructions.'));
