// The bridge keeps the underlying problem simple while one C++ idea changes at a time.
import {L,S,T,W,Q,X,D,raw} from './cpp-model.js';
const r=String.raw;

L('11.1','运行第一个 C++ 程序|Run your first C++ program',[
 S('先用熟悉的输出|Start with familiar output',
 '在 Python 中，`print(3 + 4)` 会打印 7。下面是完成同一件事的整个 C++ 程序。先直接点示例旁的 **运行**。\n\nC++ 程序运行前需要翻译成电脑能执行的指令。这一步叫**编译**。第一次运行会加载编译器，后面的示例会复用它。|In Python, `print(3 + 4)` prints 7. Below is a complete C++ program that does the same thing. Click **Run** beside it first.\n\nBefore C++ runs, a tool translates the program into instructions the computer can execute. This is **compilation**. The first run loads the compiler. Later examples reuse it.',
 raw(`#include <iostream>

int main() {
    std::cout << 3 + 4;
}`,7)),
 S('程序从哪里开始执行？|Where does execution start?',
 '像 Python 的函数一样，C++ 函数也有名字。`main` 是程序开始执行的函数。它后面的 `{` 和 `}` 包围函数里的语句。大括号确定范围，缩进帮助人阅读。|A C++ function has a name, just as a Python function does. Execution starts in the function named `main`. The braces `{` and `}` enclose its statements. Braces define the block. Indentation helps us read it.',
 T(['写法|Part','作用|Purpose'],[['#include <iostream>','提供输入和输出工具|Make input and output available'],['int main()','起点；结束时返回整数状态|Start here; return an integer status'],['std::cout << 7;','把 7 送到输出|Send 7 to the output']]),
 '分号表示一条语句结束。开头那行 `#include` 是编译前的指令，不加分号。|A semicolon ends a statement. The opening `#include` is an instruction processed before compilation. It takes no semicolon.'),
 S('怎样另起一行？|How do you start a new line?',
 '和 `print` 不同，`cout` 不自动换行。连续的 `<<` 依次送出多个内容。双引号里的 `\\n` 表示换行。|Unlike `print`, `cout` does not add a line break. A chain of `<<` sends several items in order. Inside quotes, `\\n` means a new line.',
 raw(r`#include <iostream>

int main() {
    std::cout << 3 << " " << 4 << "\n";
    std::cout << 3 + 4 << "\n";
    return 0;
}`,'3 4\n7'),
 '`return 0;` 表示程序正常结束，不打印 0。`main` 走到结尾也相当于返回 0。点 **试一试**，删掉第一个空格，再运行。|`return 0;` reports successful completion. It does not print a zero. Reaching the end of `main` also returns zero. Click **Try** and remove the first space inside the quotes. Run again.')
],Q('`std::cout << 2 << 5;` 的输出是什么？|What does `std::cout << 2 << 5;` print?',['7','2 5','25'],2,'连续送出 2 和 5，之间没有空格，也没有做加法。|It sends 2 and 5 in order, with no separator or addition.'));

L('11.2','读入整数|Read integers',[
 S('先告诉编译器要存什么|Tell the compiler what you need to store',
 'Python 可以直接写 `apples = 6`。在 C++ 中，第一次引入变量时要写明它存放哪一类值。这一类叫做变量的**类型**。`int` 用来存整数。|Python lets you write `apples = 6` directly. In C++ you say what kind of value a variable holds when introducing it. This is its **type**. Use `int` for integers.',
 X('int apples = 6;\napples = apples + 2;\ncout << apples;',8),
 '示例多了一行 `using namespace std;`。标准库中的工具属于名为 `std` 的一组名字。加上这行，短程序里就能把 `std::cout` 写成 `cout`。|Notice `using namespace std;`. The standard library groups its names under `std`. With this line, our short programs can write `cout` instead of `std::cout`.'),
 S('按顺序取数|Read the next value',
 '`cin` 从输入中取值。`cin >> a` 把接下来的数读进 a。`int a, b;` 同时声明两个整数。声明之后，要先给它们值，再拿它们计算。|`cin` reads from the input. `cin >> a` puts the next value into a. `int a, b;` declares two integers. Give them values before computing with them.',
 X(r`int a, b;
cin >> a >> b;
cout << a + b << "\n";`,14,'9 5'),
 '读整数时，空格和换行都会被跳过。点 **试一试**，把 9 和 5 放到两行，结果会变吗？|When reading integers, spaces and line breaks both separate values. Click **Try** and put 9 and 5 on separate lines. Does the result change?')
],Q('a 已经声明为 `int`。怎样把输入的下一个数放进去？|With a already declared as an `int`, how do you read a value into it?',['cin << a;','cin >> a;','cout << a;'],1,'`cin` 负责输入，`>>` 后面写要接收的变量。|`cin` handles input. The variable after `>>` receives the value.'),'cpp-time');
D('cpp-time','总时长|Total minutes','有 h 小时和 m 分钟，一共多少分钟？|How many minutes are in h hours and m additional minutes?',
 '输入两个整数 h 和 m。0 ≤ h ≤ 1000，0 ≤ m < 60。输出总分钟数。|Read h and m, with 0 ≤ h ≤ 1000 and 0 ≤ m < 60. Print the total number of minutes.',
 [['2 15',135],['0 0',0],['1 0',60],['0 59',59],['1000 59',60059]],
 ['一小时是几分钟？|How many minutes are in one hour?','把两个量换成同一个单位再相加。|Use the same unit before adding.'],
 '一小时有 60 分钟，h 小时有 60h 分钟。m 已经是分钟数。样例得到 120 + 15 = 135。|Each hour contributes 60 minutes, giving 60h. The remaining m is already in minutes. The example gives 120 + 15 = 135.',
 r`int h, m;
cin >> h >> m;
cout << h * 60 + m << "\n";`);

L('11.3','选择能装下结果的类型|Choose a large enough integer',[
 S('两个小数相乘，结果能多大？|How big can the product get?',
 '长和宽都是 100000。它们各自都放得进 `int`。但乘积有一百亿。本站和常用竞赛环境中的 `int` 最大约为 21 亿，存不下这个结果。|A board is 100000 units wide and 100000 units tall. Each dimension fits in `int`, but the area is ten billion. Here, as in common contest environments, `int` stops at about 2.1 billion.',
 T(['类型|Type','常用环境的上限约为|Approximate upper limit here'],[['int','2.1 × 10⁹'],['long long','9.2 × 10¹⁸']]),
 '计算结果超出类型允许的范围叫**溢出**。有符号整数溢出后，不能依赖程序给出某个固定答案。|An arithmetic result outside the type’s range is an **overflow**. With signed integer overflow there is no reliable result.'),
 S('乘法发生在赋值之前|Multiplication comes before assignment',
 '先算等号右边的乘积，才会存进左边的变量。仅把左边写成 `long long` 来不及。让参与乘法的数从一开始就是 `long long`。|The right side is evaluated before its result is stored. Making just the destination `long long` is too late. Give the operands the wider type before multiplying.',
 X('long long w = 100000;\nlong long h = 100000;\nlong long area = w * h;\ncout << area;',10000000000),
 '如果 w、h 已经是 `int`，也可以写 `1LL * w * h`。`1LL` 是值为 1 的 `long long`，第一次乘法就会使用较宽的类型。|If w and h are already `int`, write `1LL * w * h`. The `LL` makes 1 a `long long`, so even the first multiplication uses the wider type.'),
 S('除法与 Python 有什么差别？|How does division differ from Python?',
 '两个整数用 `/` 相除，C++ 会丢弃小数部分。对非负数，这和 Python 的 `//` 一样。遇到负数，C++ 向 0 取整。|With two integers, C++ `/` drops the fractional part. For nonnegative numbers this matches Python `//`. With negative numbers, C++ truncates toward zero.',
 X('cout << 7 / 3 << " " << 7 % 3 << " " << -7 / 3;','2 1 -2'),
 '如果要保留小数，先让一个操作数成为小数，例如 `7.0 / 3`。表示整数个数时先考虑能否全程用整数。|For a fractional result, use a floating-point operand such as `7.0 / 3`. For counts, see whether you can stay with integers.')
],Q('两个 `int` 值 x、y 都可能是 100000。哪一行能安全计算乘积？|Both `int` values x and y may reach 100000. Which expression is safe?', ['long long p = x * y;', 'long long p = 1LL * x * y;'],1,'在第一次乘法前扩大类型。|Widen the type before the first multiplication.'),'cpp-packs');
D('cpp-packs','装箱|Packing boxes','n 箱中每箱有 m 件物品。把所有物品重新装成每袋 k 件，只保留装满的袋子。求袋数和剩余件数。|Each of n boxes holds m objects. Repack them into bags of k. How many bags are full, and how many objects remain?',
 '读入 n、m、k，均为 1 到 10⁹ 的整数。输出袋数和剩余件数，中间空一格。|Read n, m and k, each from 1 to 10⁹. Print the two counts separated by a space.',
 [['3 5 4','3 3'],['1 1 10','0 1'],['4 6 3','8 0'],['100000 100000 3','3333333333 1'],['1000000000 1000000000 1','1000000000000000000 0']],
 ['先把物品总数算出来。它最大是多少？|What is the largest possible total?','整数商和余数分别表示什么？|What do the quotient and remainder count?'],
 '物品总数为 n×m，最多 10¹⁸，所以先用 `long long` 读入。每满 k 件装一袋，余数一定小于 k。例如 15 件装成 3 袋，每袋 4 件，剩 3 件。|The total n×m can reach 10¹⁸, so read the values into `long long`. Every complete group gives a bag; the remainder is smaller than k. Fifteen items give three bags of four, with three left over.',
 r`long long n, m, k;
cin >> n >> m >> k;
long long total = n * m;
cout << total / k << " " << total % k << "\n";`);

L('11.4','判断一个条件|Test a condition',[
 S('用大括号划定分支|Mark the boundaries of a branch',
 '判断温度是否低于 0。Python 把条件放在 `if` 和冒号之间。C++ 把条件放在圆括号里。条件成立就运行紧接着的一对大括号中的语句。|Is a temperature below zero? Python puts the condition between `if` and a colon. C++ puts it in parentheses. If true, the statements in the following braces run.',
 X(`int t;
cin >> t;
if (t < 0) {
    cout << "cold";
} else {
    cout << "other";
}`,'other','0'),
 '`=` 给变量赋值，`==` 比较是否相等。增加分支时，Python 的 `elif` 在 C++ 写作 `else if`。|`=` assigns a value; `==` compares for equality. Add another branch with `else if`, the C++ counterpart of `elif`.'),
 S('同时满足两个条件|Require both conditions',
 '温度需要在 2 到 8 之间，两端都包括。把它拆成“至少是 2”和“至多是 8”。用 `&&` 连接必须同时成立的两个条件。|A temperature must be between 2 and 8 inclusive. Separate this into “at least 2” and “at most 8”. Join conditions that must both hold with `&&`.',
 X('int t = 10;\nbool safe = (2 <= t && t <= 8);\ncout << safe;',0),
 '`bool` 只存 `true` 或 `false`。默认打印成 1 或 0。不要连写 `2 <= t <= 8`：C++ 会先得到 0 或 1，再用它与 8 比。|`bool` holds `true` or `false`. They print as 1 or 0 by default. In `2 <= t <= 8`, C++ would first get a 0 or 1 and then compare that to 8.'),
 S('只要一个条件成立|Allow either condition',
 '如果太冷或太热，都要发出警报。两个竖线表示“或”。也可以先判断温度是否安全，再在前面用 `!` 取反。|Raise an alarm if the temperature is too low or too high. Two vertical bars mean “or”. You could also test whether it is safe and use `!` to reverse that answer.',
 X('int t = 10;\nbool warning = (t < 2 || t > 8);\ncout << warning << " " << !warning;','1 0'))
],Q('x 是 8。哪个条件为真？|For x = 8, which is true?', ['2 <= x && x < 8','2 <= x && x <= 8'],1,'第二个条件包括右端点 8。|The second condition includes the right endpoint.'));

L('11.5','写一个循环|Write a loop',[
 S('把 range 拆开看|Unpack a range',
 'Python 的 `range(3)` 依次给出 0、1、2。C++ 的 `for` 把起点、继续条件和走向下一项的动作写在圆括号里，用分号隔开。|Python’s `range(3)` produces 0, 1 and 2. A C++ `for` puts the starting value, condition for continuing and update inside parentheses, separated by semicolons.',
 X(r`for (int i = 0; i < 3; i++) {
    cout << i << "\n";
}`,'0\n1\n2'),
 '`i++` 把 i 加一。它发生在每次循环体结束之后。|`i++` adds one to i. It happens after each pass through the body.'),
 S('哪一步决定停止？|Which step stops the loop?',
 '起点只设置一次。每轮先测试条件，为真才进循环体。预测最后一行：i 已经是 3 时会打印什么？|Set the initial value just once. Check the condition before each pass. What will print when i reaches 3?',
 W(['i','i < 3','输出|Print'],[[0,'true',0],[1,'true',1],[2,'true',2],[3,'false','无|Nothing']]),
 '倒着遍历时可以从 `n - 1` 开始，每轮用 `i--` 减一。`break` 和 `continue` 的作用与 Python 一样。|To go backward, start at `n - 1` and subtract one with `i--` each time. `break` and `continue` work as in Python.'),
 S('边读边处理|Process values as they arrive',
 '先读 n，再读 n 个整数。下面的 `total` 在循环外，因为它要记住前几轮的总和。`x` 只在这一轮里有用。|Read n, then n integers. Declare `total` outside the loop so it retains previous additions. We need `x` only during one pass.',
 X(`int n;
cin >> n;
long long total = 0;
for (int i = 0; i < n; i++) {
    int x;
    cin >> x;
    total += x;
}
cout << total;`,10,'4\n1 5 2 2'),
 '在大括号内声明的局部变量，只能在里面使用。这个范围叫它的**作用域**。|A local name declared inside braces is usable only within that block. This region is its **scope**.')
],Q('`for (int i = 2; i < 8; i += 2)` 会执行几次？|How many passes does `for (int i = 2; i < 8; i += 2)` make?', ['2','3','4'],1,'依次是 2、4、6，8 不满足条件。|The values are 2, 4 and 6. Eight fails the test.'),'cpp-range');
D('cpp-range','合格记录|Readings in range','给出一批读数，统计落在闭区间 [a,b] 内的个数。闭区间包含两个端点。|Count readings in the closed interval [a,b]. A closed interval includes its endpoints.',
 '第一行 n、a、b，第二行 n 个整数。1 ≤ n ≤ 100000，−10⁹ ≤ a ≤ b ≤ 10⁹。读数绝对值不超过 10⁹。输出个数。|First read n, a, b and then n integers. Here 1 ≤ n ≤ 100000 and −10⁹ ≤ a ≤ b ≤ 10⁹. Readings have magnitude at most 10⁹. Print a count.',
 [['5 2 6\n1 2 6 9 3',3],['1 0 0\n0',1],['3 -3 -1\n-4 -3 -1',2],['3 4 8\n1 2 3',0],['4 7 7\n7 7 5 7',3]],
 ['一个读数要同时满足哪两个条件？|Which two tests must each reading pass?','计数器要一直保留。把它写在哪一对大括号里？|Which block should hold the count so it survives every iteration?'],
 '每次读一个值。若下界和上界两个比较都成立就加一。样例中 2、6、3 被计入。读完 n 个数后，计数器正好记录所有合格读数。|Read each value once. Count it when both comparisons hold. In the sample, 2, 6 and 3 qualify. After n reads the count covers every qualifying value.',
 `int n, a, b;
cin >> n >> a >> b;
int answer = 0;
for (int i = 0; i < n; i++) {
    int x;
    cin >> x;
    if (a <= x && x <= b) answer++;
}
cout << answer;`);

L('11.6','保存一列数|Store a sequence in a vector',[
 S('什么时候要把数留下？|When must you keep the numbers?',
 '若要倒着输出输入的数，读到最后才知道第一个该输出什么。需要先存下这一列数。C++ 标准库的 `vector` 可以完成 Python 列表在这里的工作。|To print input in reverse, we cannot print even the first answer until the last value arrives. Store the sequence first. A standard C++ `vector` can do the job of a Python list here.',
 X(`int n;
cin >> n;
vector<int> a(n);
for (int i = 0; i < n; i++) {
    cin >> a[i];
}
cout << a[n - 1];`,9,'3\n7 2 9'),
 '`#include <vector>` 提供这个工具。`<int>` 表示每项是整数，`(n)` 表示建立 n 项。下标仍然从 0 开始。|`#include <vector>` makes it available. `<int>` specifies the element type. `(n)` creates n entries. Indexing still starts at zero.'),
 S('空列表怎样增加一项？|How do you grow an empty vector?',
 '`vector<int> a;` 起初没有位置可以写。用 `push_back` 把新值放到末尾。`size()` 给出已有的项数。|`vector<int> a;` begins with no positions to write to. `push_back` adds a new value at the end. `size()` returns the current length.',
 X(`vector<int> a;
a.push_back(8);
a.push_back(6);
cout << a.size() << " " << a[0];`,'2 8'),
 '如果建了 n 项再追加 n 项，就会有 2n 项。`a[-1]` 也不是最后一项。要读非空向量的最后一项，可以用 `a.back()`。|Starting with n entries and then appending n more gives 2n entries. Negative indexing does not work. Read the last element of a nonempty vector with `a.back()`.'),
 S('不需要下标时|When you do not need an index',
 '只读每个值时，可以写 `for (int x : a)`。这和 Python 的 `for x in a` 对应。每次循环会把当前值复制到 x。|If you just need each value, write `for (int x : a)`. This corresponds to Python’s `for x in a`. Each pass copies the current value into x.',
 X('vector<int> a = {3, 7, 2};\nfor (int x : a) {\n    cout << x * 2 << " ";\n}','6 14 4'),
 '花括号列出初始值。若想知道位置，仍然使用带下标的循环。|Braces list initial values. If the position matters, use an indexed loop.')
],Q('哪一种写法会创建四个初始值都为 0 的位置？|Which declaration creates four zero-initialized integers?', ['vector<int> a(4);','vector<int> a = {4};','vector<int> a;'],0,'圆括号表示长度；`{4}` 列出的是一个值。|Parentheses specify a length. `{4}` lists one value.'),'cpp-neighbors');
D('cpp-neighbors','高于两侧|Higher than both neighbors','一排高度中，有多少项严格大于左右两项？两端只有一个邻居，不计入。|Count entries strictly higher than both immediate neighbors. Endpoints have only one neighbor and do not count.',
 '第一行 n（1 到 200000），之后一行 n 个整数，绝对值不超过 10⁹。打印个数。|Read n (1 to 200000) followed by a line of n integers of magnitude at most 10⁹. Print the count.',
 [['5\n1 4 2 4 1',2],['1\n9',0],['2\n1 3',0],['4\n1 3 3 2',0],['3\n-3 -1 -2',1]],
 ['哪两个下标不能作为中间项？|Which indices cannot be the middle item?','检查 i−1 和 i+1 在循环中是否一直合法。|Check that i−1 and i+1 exist throughout the loop.'],
 '从下标 1 开始，到 n−2 为止。这样左右下标都有效。每个内部位置只检查一次。样例中两个 4 都满足。n 小于 3 时循环体不会运行。|Visit indices 1 through n−2 so both neighbors exist. Test every interior position once. Both 4s qualify in the example. For n below three the loop makes no passes.',
 `int n;
cin >> n;
vector<int> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
int answer = 0;
for (int i = 1; i + 1 < n; i++) {
    if (a[i] > a[i - 1] && a[i] > a[i + 1]) answer++;
}
cout << answer;`);

L('11.7','区分字符和字符串|Characters and strings',[
 S('一个字母和一串字母|One character or a whole string?',
 'Python 中单引号和双引号都能表示字符串。C++ 中，单引号里的一个字母是 `char`，双引号可以写整串文本。用 `string` 保存这串文本。|Python accepts either kind of quote for strings. In C++, single quotes enclose one `char`. Double quotes enclose text. Use `string` to store that text.',
 X(`string word = "MOO";
char first = word[0];
cout << first << " " << word.size();`,'M 3'),
 '判断第一个字符是否是 M，写 `word[0] == \'M\'`。下标访问得到一个字符。|Test the first character with `word[0] == \'M\'`. Indexing yields a character.'),
 S('输入中有空格时|When spaces matter',
 '`cin >> word` 读到下一个空白就停。若输入的是一整句，包括空格，可以直接用 `getline(cin, line)` 读一整行。|`cin >> word` stops at whitespace. If the input is a whole sentence including spaces, `getline(cin, line)` reads the whole line.',
 X(`string line;
getline(cin, line);
int spaces = 0;
for (char c : line) {
    if (c == ' ') spaces++;
}
cout << spaces;`,2,'red and blue'),
 '前面如果刚用 `cin >> n` 读整数，行尾换行还在。若下一行不以有意义的空白开头，可写 `getline(cin >> ws, line)` 先跳过空白。|After `cin >> n` the newline is still waiting. If leading whitespace on the next line is unimportant, `getline(cin >> ws, line)` skips it first.')
],Q('`string s = "O";` 怎样比较第一个字符？|For `string s = "O";`, how do you test the first character?', ["s[0] == 'O'",'s[0] == "O"'],0,'下标给出 `char`，用单引号中的字符比较。|Indexing yields a `char`. Compare it with a single-quoted character.'),'cpp-word');
D('cpp-word','一处不同|Exactly one difference','两行等长的大写字母中，是否恰好有一个位置不同？|Do two uppercase strings of the same length differ at exactly one position?',
 '输入两个长度为 1 到 100000 的非空字符串，各占一行。输出 `YES` 或 `NO`。|Read two nonempty strings of equal length 1 to 100000, one per line. Print `YES` or `NO`.',
 [['MOO\nMOM','YES'],['AA\nAA','NO'],['ABC\nBBC','YES'],['A\nZ','YES'],['BA\nAB','NO']],
 ['完全相同是否合格？|Are identical strings acceptable?','需要同时看两个字符串同一个下标的字符。|You need characters at the same index in both strings.'],
 '用一个计数器记录不相同的位置。每个下标都只比较一次。`MOO` 和 `MOM` 只在末尾不同。最后检查计数恰好为 1。|Count unequal positions, comparing each index once. `MOO` and `MOM` differ only at the last character. Test whether the count is exactly one.',
 `string a, b;
cin >> a >> b;
int n = a.size();
int differences = 0;
for (int i = 0; i < n; i++) {
    if (a[i] != b[i]) differences++;
}
if (differences == 1) cout << "YES";
else cout << "NO";`);

L('11.8','重复到条件改变|Repeat while a condition holds',[
 S('不知道要走几步|When the step count is unknown',
 '把一个正整数不断除以 2，丢掉小数部分，直到剩下 1。要做几次？你只知道什么时候该停，因此用 `while`，每轮开始前都检查条件。|Keep dividing a positive integer by two, dropping the fractional part, until it reaches one. How many steps does that take? We know when to stop. A `while` checks the condition before each pass.',
 X('int x = 10;\nwhile (x > 1) {\n    x /= 2;\n    cout << x << " ";\n}','5 2 1'),
 '`x /= 2` 是 `x = x / 2` 的简写。若开始就是 1，循环体一次也不执行。|`x /= 2` is short for `x = x / 2`. Starting at one gives zero passes.'),
 S('每次都离终点更近吗？|Does every pass make progress?',
 '如果有人把 `x > 1` 改为 `x >= 0`，当 x 到达 0 会怎样？先在纸上做两步。|What happens at zero if someone changes the test to `x >= 0`? Work out two more steps by hand.',
 W(['x','x >= 0','下一个 x|Next x'],[[1,'true',0],[0,'true',0],[0,'true',0]]),
 '条件始终为真。每个循环都需要说明两件事：什么时候不再继续，以及为什么一定会到达那里。右侧可以点 **停止** 结束运行。|The condition stays true. For every loop, identify a stopping point and explain why it must be reached. Use **Stop** in the editor to interrupt execution.')
],Q('从 16 开始，每次整数除以 2，直到 1。共几次？|How many integer halvings take 16 to one?', ['3','4','5'],1,'16 → 8 → 4 → 2 → 1，共四次变化。|16 → 8 → 4 → 2 → 1 is four changes.'));

L('12.1','函数、参数和返回值|Write a function',[
 S('把判断单独命名|Give a decision a name',
 '检查一个数是否为偶数。Python 写 `def even(x):`。C++ 还要告诉编译器：输入什么类型，返回什么类型。下面的函数接收一个整数，返回一个真假值。|Test whether a number is even. Python would start with `def even(x):`. C++ also needs the input and return types. This function takes an integer and returns a true-or-false value.',
 X('cout << even(8) << " " << even(5);','1 0','',`bool even(int x) {
    return x % 2 == 0;
}`),
 '`return` 只把结果交给调用者。真正决定打印结果的是 `main` 中的 `cout`。|`return` passes a result to the caller. It is `cout` in `main` that prints it.'),
 S('调用后原来的变量变了吗？|Does the original change?',
 '不需要返回值的函数写 `void`。一般的 `int x` 参数会拿到一份副本。函数内改动这份副本，外面的变量没有改变。|Write `void` when a function needs no return value. An ordinary `int x` parameter receives a copy. Changing that copy does not affect the original variable.',
 X('int n = 4;\nraiseByOne(n);\ncout << n;',4,'',`void raiseByOne(int x) {
    x++;
}`)),
 S('什么时候使用引用？|When do you need a reference?',
 '给参数加 `&`，让 x 成为调用者那个变量的另一个名字。这叫**引用**。只改函数声明，再预测一次。|Add `&` to the parameter. Now x is another name for the caller’s variable. This is a **reference**. Predict the result when we change only the declaration.',
 X('int n = 4;\nraiseByOne(n);\ncout << n;',5,'',`void raiseByOne(int& x) {
    x++;
}`),
 '读取大向量时，`const vector<int>& a` 很有用。`&` 避免复制整个向量，`const` 表示不能通过 a 修改它。|For a large read-only vector, `const vector<int>& a` is useful. `&` avoids copying the entire vector. `const` prevents changes through a.')
],Q('函数只读取一个很长的向量。怎样避免复制，同时避免误改？|A function only reads a long vector. How do you avoid copying and accidental edits?', ['vector<int> a','vector<int>& a','const vector<int>& a'],2,'引用避免复制，const 限制写入。|The reference avoids copying and const prevents writing.'),'cpp-func');
D('cpp-func','得分区间|Scores inside an interval','有 n 个分数和 q 个询问。每次询问给一个范围，求范围内分数的总和，包含两个端点。|There are n scores and q questions. For each pair of score limits, report the sum of scores between them, including both limits.',
 '第一行 n、q，各为 1 到 500。第二行 n 个整数。接下来 q 行各有 l、r（l ≤ r）。分数和界限均为 0 到 10⁹。每个回答占一行。|Read n and q (1 to 500), then n scores. Each of q more lines has l and r with l ≤ r. Scores and limits are between 0 and 10⁹. Print one answer per line.',
 [['4 2\n3 8 3 7\n3 7\n1 2','13\n0'],['1 1\n2\n2 2',2],['3 1\n1000000000 1000000000 1000000000\n0 1000000000','3000000000'],['3 2\n0 1 4\n0 1\n2 4','1\n4']],
 ['数据量允许每个询问重看一遍吗？|Can you inspect every score for every query?','试着把回答一个询问写成函数。哪几样数据需要传给它？|Try a function that answers one query. Which values does it need?'],
 '一次询问最多查看 500 项，全部至多 250000 次。把分数、左右界限交给函数，重新把总和设为 0。分数在界内才加。样例第一个区间保留 3、3、7。|Each query reads at most 500 scores for at most 250000 visits overall. Pass the scores and both bounds to a function. Begin each sum at zero. Add only values in range. The sample keeps 3, 3 and 7 for the first query.',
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
}`});

L('12.2','用一对数记录一件事|Keep two related values together',[
 S('不能把成绩和名字拆散|Keep a score with its owner',
 '想按分数排序，最后要报出编号。只存分数就会丢失编号。`pair<int,int>` 把两个整数存成一项。用 `.first` 和 `.second` 访问第一项和第二项。|We want to sort scores and then report IDs. Keeping just scores would lose the IDs. A `pair<int,int>` stores two integers together. Access them with `.first` and `.second`.',
 X('pair<int,int> entry = {92, 7};\ncout << entry.first << " " << entry.second;','92 7')),
 S('让编译器推断类型|Let the compiler deduce a type',
 '`auto` 表示让编译器用初始值判断类型。这里 `row` 的类型是 `pair<int,int>`。C++17 还可以通过 `auto [x, y]` 给一对数里的两个值分别起名。|`auto` asks the compiler to deduce a type from the initial value. Here `row` is a `pair<int,int>`. C++17 also lets you name both parts with `auto [x, y]`.',
 X(`vector<pair<int,int>> rows = {{7, 2}, {9, 1}};
for (auto row : rows) {
    auto [score, id] = row;
    cout << id << " ";
}`,'2 1'),
 '若想读进向量的每一项，用 `for (auto& x : a) cin >> x;`。`&` 很重要，否则读入的值只写进副本。|To read into every vector element, use `for (auto& x : a) cin >> x;`. Without `&`, the input would only change copies.')
],Q('`auto x = 3;` 之后 x 的类型是什么？|What type does `auto x = 3;` give x?', ['int','string','bool'],0,'初始值 3 是一个整数。|The initial value 3 is an int.'));

L('12.3','选择排序规则|Choose a sorting rule',[
 S('告诉 sort 排哪一段|Tell sort which portion to sort',
 '`sort` 在原来的向量上排序。它需要两个指向位置的值，这种值叫**迭代器**。`begin()` 指向第一项，`end()` 指向最后一项之后。和 Python 切片一样，终点不包含在内。|`sort` rearranges the vector itself. Give it two values that point to positions, called **iterators**. `begin()` points to the first item. `end()` points just past the last. Like a Python slice, the range excludes its end.',
 X('vector<int> a = {9, 4, 5};\nsort(a.begin(), a.end());\nfor (int x : a) cout << x << " ";','4 5 9'),
 '向量为空时，起点等于终点，区间为空。终点本身不是一个可以读取的元素。|An empty vector has equal begin and end positions. The end position itself never holds a readable element.'),
 S('相同成绩怎么排？|What breaks a tie?',
 'C++ 比较两个 `pair` 时先看第一项，第一项相同才看第二项。如果分数要从高到低，编号从小到大，就写一个函数回答“a 该排在 b 前面吗？”|C++ compares pairs by the first item, using the second for ties. To put high scores first but smaller IDs first in a tie, write a function answering “Should a precede b?”',
 X(`vector<pair<int,int>> a = {{8, 3}, {9, 2}, {8, 1}};
sort(a.begin(), a.end(), before);
for (auto x : a) cout << x.second << " ";`,'2 1 3','',`bool before(pair<int,int> a, pair<int,int> b) {
    if (a.first != b.first) return a.first > b.first;
    return a.second < b.second;
}`),
 '相同的记录不应该排在自己前面，所以比较函数必须返回 `false`。不能在最后写 `<=`。|An item cannot come before itself. Equal records must give `false`. Do not end with `<=`.')
],Q('按到达时间升序，再按编号升序。要用默认排序，哪项放前面？|For arrival time first, ID second, both ascending, what should come first in the pair?', ['编号|ID','时间|Time'],1,'默认排序先比较第一项。|Default pair ordering compares first entries first.'),'cpp-ranking');
D('cpp-ranking','比赛名次|Race order','n 位选手按照输入顺序编号 1 到 n。用时短的排在前面；用时一样时编号大的排在前面。依次输出编号。|Runners are numbered 1 through n in input order. Shorter times come first. Break equal times by placing the larger ID first. Print IDs in order.',
 '输入 n 和一行 n 个用时。1 ≤ n ≤ 100000，用时为 1 到 10⁹ 的整数。输出一行，用空格分隔。|Read n and a line of n times. Here 1 ≤ n ≤ 100000 and times are integers between 1 and 10⁹. Print one space-separated line.',
 [['4\n5 3 5 2','4 2 3 1'],['1\n1','1'],['4\n3 3 3 3','4 3 2 1'],['3\n9 1 1','3 2 1'],['3\n1 2 3','1 2 3']],
 ['排序后还要知道原编号。你会让哪两个数待在一起？|Which two values must travel together when you sort?', '当用时相同，只比较编号。要让较大的排前面，比较符号朝哪边？|For equal times compare only the IDs. Which sign puts the larger first?'],
 '每个记录存用时和编号。用时不等时取较短的，否则取较大编号。样例中编号 3 和 1 都用时 5，所以 3 在 1 前。排序用 O(n log n) 时间。|Store each time with its ID. Prefer the smaller time, using the larger ID only if times match. In the sample 3 precedes 1 because both took five units. Sorting takes O(n log n).',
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
}`});

L('12.4','用 map 和 set 记录信息|Remember values with maps and sets',[
 S('字典里的键可能不存在|What if a key is missing?',
 '`map<string, int>` 把字符串和整数对应起来。用方括号访问不存在的键时，C++ 会插入这个键。值的类型是 `int` 时，新值为 0。|A `map<string, int>` pairs string keys with integer values. Accessing a missing key with brackets inserts that key. For an `int` value the initial value is zero.',
 X(`map<string, int> stock;
stock["red"]++;
stock["red"]++;
cout << stock["red"] << " " << stock.count("blue");`,'2 0'),
 '只想知道键是否存在，写 `stock.count(key)`，不会插入。它返回 0 或 1，不是键对应的库存量。|`stock.count(key)` checks for a key without inserting it. The answer is zero or one, not the quantity in stock.'),
 S('只记不同的值|Keep only distinct values',
 '`set<int>` 保存不重复的整数。`insert` 加入，`erase` 删除，`count` 检查存在性。和 Python 的集合不同，C++ 的 `set` 按从小到大的顺序遍历。|A `set<int>` keeps distinct numbers. Use `insert` to add, `erase` to remove and `count` to test membership. Unlike a Python set, a C++ `set` iterates in increasing order.',
 X('set<int> a = {7, 1, 7};\na.insert(3);\na.erase(1);\nfor (int x : a) cout << x << " ";','3 7'),
 '`map` 和 `set` 保持有序，查找、插入和按键删除通常用 O(log n) 时间。可把它们看作标准库提供的有序查找工具。|`map` and `set` maintain order. Searching, inserting and deleting by key take O(log n) time. Use them when you need ordered lookup.')
],Q('在 `map<int, int>` 中，`d[7]` 存着 9。`d.count(7)` 是多少？|In a `map<int, int>`, `d[7]` stores 9. What is `d.count(7)`?', ['0','1','9'],1,'它问有几个键等于 7。map 中一个键只存在一次。|It counts keys equal to 7. Each map key is unique.'),'cpp-freq');
D('cpp-freq','恰好一次|Exactly once','给一列整数，求恰好出现一次的数有多少种。|How many distinct integers in a list appear exactly once?',
 '输入 n 和一行 n 个整数，1 ≤ n ≤ 200000，每个数在 −10⁹ 到 10⁹ 之间。输出一个整数。|Read n and then n integers, where 1 ≤ n ≤ 200000 and each value is between −10⁹ and 10⁹. Print one integer.',
 [['5\n7 4 7 8 0',3],['1\n-7',1],['3\n1 1 1',0],['5\n1 2 3 4 5',5],['6\n8 8 8 4 4 -1',1]],
 ['只记出现过哪些数够吗？|Is it enough to know which numbers appeared?', '遍历 map 时，每项是一对数。哪一项是出现次数？|Each map entry is a pair. Which part is the frequency?'],
 '每读到一个值就在对应键上加一。遍历 map 的每项，第一项是原数，第二项是次数。只数第二项等于 1 的键。每个数只会被最终检查一次。|Increment the key for each input. Each map entry holds the original number first and its frequency second. Count keys whose second value is one. Every distinct number is checked exactly once.',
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
cout << answer;`);

L('12.5','二维数据|Rows, columns and grids',[
 S('先造一行，再造整张表|Build one row, then the whole table',
 '`vector<int> row(3, 0)` 创建三个零。把一整行当作一个元素，就可以创建两行这样的整数。|`vector<int> row(3, 0)` creates three zeros. Use that entire row as one element to make a table with two such rows.',
 X(`vector<int> row(3, 0);
vector<vector<int>> a(2, row);
a[0][1] = 5;
cout << a[0][1] << " " << a[1][1];`,'5 0'),
 '两行是独立副本。合成一句就是 `vector<vector<int>> a(2, vector<int>(3, 0));`。|The rows are independent copies. Combine the declarations as `vector<vector<int>> a(2, vector<int>(3, 0));`.'),
 S('字母表格只要一列字符串|Read a grid as strings',
 '一行字符之间没有空格时，可以把一整行读为字符串。`g[r][c]` 先选字符串，再选字符。访问前始终检查下标。|When a row has no spaces, read it as a single string. `g[r][c]` selects a row, then a character. Keep both indices in bounds.',
 X(`int h, w;
cin >> h >> w;
vector<string> g(h);
for (auto& row : g) cin >> row;
cout << g[1][0] << " " << g[0][2];`,'D C','2 3\nABC\nDEF'),
 '这里样例保证有两行三列。若只有一行，`g[1]` 就没有定义。越界可能出错，也可能表面上能运行。|Our example has two rows and three columns. With only one row, `g[1]` would be invalid. An out-of-bounds access might crash or seem to work.')
],Q('`vector<vector<int>> g(4, vector<int>(5));` 最后一项是什么位置？|What is the final position of `vector<vector<int>> g(4, vector<int>(5));`?', ['g[4][5]','g[3][4]','g[4][3]'],1,'行下标 0 到 3，列下标 0 到 4。|Rows run from 0 to 3 and columns from 0 to 4.'),'cpp-grid');
D('cpp-grid','整列计数|Column counts','网格中 `#` 是标记，`.` 是空格。按从左到右的顺序输出每一列的标记数。|A grid uses `#` for a mark and `.` for an empty cell. Print the number of marks in each column, left to right.',
 '读入 h、w，均为 1 到 1000，再读 h 行，每行 w 个字符。输出 w 个整数。|Read h, w (1 through 1000) followed by h strings of length w. Print w space-separated integers.',
 [['2 3\n#.#\n.##','1 1 2'],['1 1\n.',0],['3 1\n#\n.\n#',2],['1 4\n#..#','1 0 0 1'],['2 2\n##\n##','2 2']],
 ['该为每行保留一个计数，还是每列？|Should you keep one count per row or per column?', '一行中的第 c 个字符影响哪个答案？|Which answer depends on character c in the current row?'],
 '读完一行后，依次检查各列。看到标记就把该列的计数加一。每个格子处理一次，时间 O(hw)，只需存当前行和 w 个计数。|Read a row and inspect its columns. A mark adds one to the count for its own column. Each cell is processed once, O(hw) time, storing only one row and w counts.',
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
for (int x : counts) cout << x << " ";`);

L('12.6','检查 C++ 程序|Debug a C++ program',[
 S('先分清错误发生在哪一步|Which step failed?',
 '有时程序还没开始运行就停了。编译器在检查语法和类型。先看它报告的第一个错误，后面的几条可能只是它的连锁反应。|Sometimes the program stops before running. The compiler is checking syntax and types. Start with the first error. Later ones can be consequences of it.',
 T(['信息|Message','先检查|Check first'],[['expected ;','本行和上一行末尾|This line and the preceding one'],['undeclared identifier','拼写与作用域|Spelling and scope'],['no matching function','参数的个数和类型|Number and types of arguments']]),
 '编译成功只表示可以执行。答案不对时，继续用 0.7 的小反例，找到第一次偏离手算的位置。|Successful compilation only means it can run. For a wrong answer, use a small counterexample as in 0.7 and locate the first step that differs from your hand work.'),
 S('在输出很多行之前|Before printing many lines',
 '默认情况下，`cin` 每次读取前会要求 `cout` 先把等着输出的内容送出去。在大批输入中，这些等待可能很费时。下面两行设置只需在第一次读写前运行一次。|By default `cin` asks `cout` to send pending output before reading. Repeated waits can be expensive for large inputs. The two settings below go before the first input or output.',
 X(r`ios::sync_with_stdio(false);
cin.tie(nullptr);
int x;
cin >> x;
cout << x << "\n";`,42,'42'),
 '第一行让 C++ 的输入输出独立于 C 的那套工具。第二行解除刚才的等待。之后统一用 `cin` 和 `cout`。换行用 `"\\n"`。Silver 的参考程序会沿用这两行。|The first separates C++ streams from C-style input and output. The second removes the wait just described. Stick with `cin` and `cout`, using `"\\n"` for line breaks. Silver solutions use these settings.'),
 S('可以开始 Silver 了吗？|Ready for Silver?',
 '关掉示例。用 C++ 独立做下一题。若题意清楚，但忘了某一句怎么写，打开 **速查** 找那个语法，再回来写。|Close the examples and solve the next problem in C++. If the idea is clear but one statement escapes you, look up just that syntax in **Reference**, then keep writing.',
 T(['完成后|After solving','检查什么|What to check'],[['输入|Input','边界的记录都读到了吗？|Did you read the first and last records?'],['数值|Values','中间计算会溢出吗？|Can an intermediate result overflow?'],['方法|Method','换数据后为什么还成立？|Why will it still work on new data?']]))
],Q('所有样例都过了，最大输入上乘积可能是 10¹⁶。先查什么？|All samples pass, but products can reach 10¹⁶. What should you inspect?', ['计算乘积时的类型|Types used for multiplication','变量名的长度|Length of variable names'],0,'样例小，可能没有触发溢出。|Small examples may never trigger overflow.'),'cpp-gate');
D('cpp-gate','同价配对|Matching prices','每个商品有一个标价。任选两件不同的商品，若价格相同就算一种合法配对。交换两件商品的顺序不产生新配对。求配对数。|Each item has a price. A pair of distinct items is valid when their prices are equal. Swapping the two does not give a new pair. Count the valid pairs.',
 '第一行 n（1 到 200000），第二行有 n 个价格（1 到 10⁹ 的整数）。打印一个整数。|Read n (1 to 200000) and a line of n prices (integers from 1 to 10⁹). Print a single count.',
 [['6\n7 4 7 4 7 1',4],['1\n7',0],['4\n4 4 4 4',6],['5\n4 2 3 1 9',0],['6\n1 1 2 2 3 3',3],['70000\n'+'9 '.repeat(69999)+'9',2449965000]],
 ['拿到一件新商品时，有哪些配对是现在才第一次能组成的？|When a new item arrives, which pairs become possible for the first time?', '先查以前的同价数量，还是先把当前商品加进去？|Should the current item be recorded before or after counting earlier matches?'],
 '每一对一定有较晚读入的一件。在读到它时，之前同价的每一件都能和它配对。\n\n样例中的三件 7 依次增加 0、1、2 对。两件 4 增加 0、1 对。先查后加，避免自己配自己。\n\n最多有 n(n−1)/2 对，答案要用 `long long`。每项对 map 操作常数次，总时间 O(n log n)。|Each pair has a later item in input order. At that moment, each earlier item of the same price forms one new pair.\n\nThe three 7s add 0, 1 and 2 pairs. The two 4s add 0 and 1. Count first, then insert, so an item never pairs with itself.\n\nUp to n(n−1)/2 pairs require `long long`. A constant number of map operations per item gives O(n log n) time.',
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
cout << answer;`,{syntax:X('int n = 4;\nlong long x = 1000000000;\ncout << n * x;',4000000000)});

L('12.7','从练习到提交|From practice to submission',[
 S('保存你实际要交的文件|Save the file you intend to submit',
 '网页里的 C++ 编译器适合验证思路。赛前再用电脑上的编译器试一次。点击编辑器上的 **main.cpp**，选择 **下载 main.cpp**。如果下载到了 Downloads 文件夹，在 Mac 的 Terminal 中，每次输入一行，按回车。|The in-browser C++ compiler is useful for checking ideas. Before competing, also practice with a compiler on your computer. Click **main.cpp** above the editor, then **Download main.cpp**. If the file went to Downloads, enter each line below in Terminal on a Mac, pressing Return after each.',
 T(['命令|Command','作用|Purpose'],[['cd ~/Downloads','进入文件夹|Enter the folder'],['clang++ -std=c++17 -O2 main.cpp -o main','编译并生成 main|Compile to a program called main'],['./main','运行，再粘贴输入|Run, then paste the input']]),
 '`-O2` 要求编译器做常用优化。运行一个读入固定行数的程序，贴完样例后再按一次回车。提交的是自己写的源文件 `main.cpp`。|`-O2` requests common compiler optimizations. For a program reading a fixed input, press Return after pasting the final line. Submit your own source file `main.cpp`.'),
 S('旧题为什么提到文件名？|Why do older problems name files?',
 '本站始终用标准输入输出，也就是编辑器下方的输入和输出。正式提交旧题前，读它的输入输出说明。若明确要求 `example.in` 和 `example.out`，下载后可在本机改用文件流。|This site always uses standard input and output: the Input and Output panels. Before submitting an older problem, read its I/O instructions. If it explicitly requires `example.in` and `example.out`, use file streams in the downloaded program.',
 T(['放在哪里|Where','添加的代码|Add'],[['文件开头|Top of file','#include <fstream>'],['main 内，首次读写前|Inside main, before I/O','std::ifstream cin("example.in");'],['下一行|Next line','std::ofstream cout("example.out");']]),
 '把 example 换成题目要求的文件名。这样 `main` 内未加 `std::` 的 `cin` 和 `cout` 会使用这两个文件。若使用标准输入输出，就保持本来的代码。|Replace example with the required name. Inside `main`, unqualified `cin` and `cout` now use those files. For standard input and output, keep your original code.'),
 S('用一次陌生输入确认|Check one fresh input',
 '编译成功后，找一个没有用来调试的输入，先手算，再运行。用官方练习评测核对程序能否处理完整规模。若有差异，先检查提交语言、文件名和输入格式，再查复杂度与程序逻辑。\n\n进入 Silver 后，空白练习可以从 **main.cpp** 菜单选择 **插入 C++ 框架**，节省重复输入。模拟中请自行写完整程序。|Once it compiles, choose an input you did not use while debugging. Solve it by hand, then run it. Check full-scale behavior with the official practice judge. If results differ, check the selected language, filename and input format before investigating runtime and logic.\n\nIn a Silver exercise with an empty editor, **main.cpp** → **Insert C++ starter** saves retyping the setup. Write the entire program yourself in mocks.')
],Q('在本网站打开一道要求文件的历史题，应该怎样读入？|While practicing an archived file-based problem on this site, what input should you use?', ['标准输入|Standard input','从电脑读取文件|Read a file from disk'],0,'本站的测试会通过标准输入交给程序，提交到原评测时再按原题要求调整。|This site supplies standard input. Adapt the downloaded source to the original judge’s instructions.'));
