import {L,S,Q,T,W,C,P,K} from './model.js';

L('0.1','读懂第一道题|Read your first problem',[
  S('明确题目要你求什么|Identify what the problem asks for',
    '四只水桶分别装了 2、5、3、5 升水。题目要求：**计算有几只桶装了至少 3 升水。**\n\n先确认两件事：\n- 答案的单位是**桶数**，不是总升数；每只符合条件的桶给计数加 1。\n- “至少 3 升”包含恰好等于 3 升，对应的比较符号是 `>=`。点击下方示例旁的 **运行** 验证结果。|Four buckets hold 2, 5, 3, and 5 liters of water. Goal: **count how many buckets hold at least 3 liters.**\n\nCheck two details before writing code:\n- The answer is a number of **buckets**, not liters. Each qualifying bucket adds 1 to the count.\n- “At least 3” includes 3 itself, which uses `>=`. Click **Run** beside the example to check.',
    C('print(3 >= 3)','','True')),
  S('用手算清楚规则|Work out the rule by hand',
    '从左往右检查每只桶。开始前还没检查任何桶，计数从 0 起步；每遇到一只水量 `>= 3` 的桶，计数加 1。|Scan the buckets from left to right. Start the count at 0 before checking any bucket, and add 1 for each bucket with amount `>= 3`.',
    W(['读到|Amount','达到 3 升？|At least 3?','已数到|Count so far'],[[2,'否|No',0],[5,'是|Yes',1],[3,'是，恰好相等|Yes, exact tie',2],[5,'是|Yes',3]]),
    '两只 5 升的桶分别计入，加上那只 3 升的桶，最终结果是 3。|Count both 5-liter buckets separately. Together with the 3-liter bucket, the answer is 3.'),
  S('把计数过程写成 Python|Write the counting loop in Python',
    '下面这段代码把表格的最后一列写成变量 `count`。点示例旁的 **运行**，核对输出是否与表格最后一行一致。|The code below turns the last column of the table into the variable `count`. Click **Run** and compare the output with the last row.',
    C('water = [2, 5, 3, 5]\ncount = 0\n\nfor amount in water:\n    if amount >= 3:\n        count += 1\n\nprint(count)','','3'),
    '若把第一只桶从 2 改成 3，计数会变成 4。点 **试一试** 把代码复制到右侧编辑器，把 `2` 改成 `3` 再点 **运行** 验证。|Changing the first bucket from 2 to 3 raises the count to 4. Click **Try** to copy the code to the editor, change `2` to `3`, and click **Run** to confirm.',
    K('count = 0\nfor x in items:\n    if condition(x):\n        count += 1','通用计数模式：先置 0，逐项检查条件，满足就加 1。|Standard counting pattern: start at 0, test each item, add 1 when it qualifies.')),
  S('从单组例子到任意输入|From one example to any input',
    '比赛评测时会把多组不同的数据送进你的程序。程序收到的数据叫**输入（input）**，打印的结果叫**输出（output）**。下一课学习如何从输入读取水量和门槛，而不再把数字写死在代码里。|In a contest, the judge tests your program on many different inputs. The data sent to your program is the **input**, and what your program prints is the **output**. In the next lesson you will read the amounts and threshold from input instead of hardcoding them.',
    T(['角色|Role','在这道题里|In this problem'],[['输入|Input','各桶的水量、最低要求|Amounts and minimum threshold'],['规则|Rule','水量大于或等于最低要求就算一只|Count each amount at or above the threshold'],['输出|Output','符合要求的桶数|Number of qualifying buckets']]),
    '读英文题面时，先定位最终要求输出什么，再逐条核对边界词：`at least` 是 `>=`（含相等），`more than` 是 `>`（不含相等）。|When reading a problem statement, identify the required output first, then check boundary words carefully: “at least” means `>=` (inclusive) and “more than” means `>` (strict).')
],Q('还是 2、5、3、5 升。这次问：装水超过 3 升的桶有几只？|Same 2, 5, 3, 5 liters. How many hold more than 3 liters?', ['1','2','3'],1,'超过 3 升不含 3 升。两只 5 升的桶各算一次。|More than 3 excludes 3 itself. Count both 5-liter buckets.'));

L('0.2','让程序读入数据|Read data into a program',[
  S('从标准输入读取一个整数|Read a single integer from input',
    'USACO 要求提交完整程序。**评测程序（judge）**把测试文本送入标准输入，再逐字比对你的输出。只打印题目要求的值，不要附带 `"Answer: "` 之类的多余文字。|USACO expects a complete standalone program. The **judge** feeds test text into standard input and checks your exact printed output. Print only the requested value, with no extra labels like `"Answer: "`.',
    C('water = int(input())\nprint(water + 2)','5','7'),
    '`input()` 每次读入一整行字符串，`int(...)` 把这串文字转成整数。点 **运行** 查看结果。|`input()` reads one full line as text, and `int(...)` converts it to an integer. Click **Run** to verify.',
    K('x = int(input())','读取单独占一行的一个整数。|Read one integer on its own line.')),
  S('读取同一行的几个整数|Read fixed integers on one line',
    '如果第一行写着 `4 3`（表示 4 只桶、门槛 3 升），分三步拆解：先用 `input()` 读整行，再用 `.split()` 按空格拆成字符串列表，最后用 `map(int, ...)` 把每段转成整数并按顺序赋给两个变量。|When line one contains `4 3` (4 buckets, threshold 3), parse it in three steps: read the line with `input()`, split on spaces with `.split()`, and convert each piece with `map(int, ...)`.',
    W(['表达式|Expression','得到什么|Result'],[['line = input()', 'line = "4 3"'],['parts = line.split()', 'parts = ["4", "3"]'],['n, limit = map(int, parts)','n = 4, limit = 3']]),
    '等号左边的变量个数必须与这一行输入的数字个数完全一致，多一个或少一个都会报 `ValueError`。|The number of variable names on the left must exactly match the number of values on that line; any mismatch raises `ValueError`.',
    K('a, b = map(int, input().split())','一行恰好有两个整数时，一步拆包赋给 `a` 和 `b`。三个数同理写 `a, b, c = ...`。|Read exactly two integers on one line into `a` and `b`. Use `a, b, c = ...` for three.')),
  S('读取一整行未知个数的整数|Read a whole line of integers into a list',
    '第二行给出所有桶的水量 `2 5 3 5`，数字个数由输入决定，不能提前写死变量名。用 `list(map(int, ...))` 把转换后的整数全部收进一个列表。|Line two holds all bucket amounts (`2 5 3 5`). Because the count varies with the input, wrap `map(int, ...)` in `list(...)` to store them in a list.',
    C('line = input()\nparts = line.split()\nwater = list(map(int, parts))\nprint(water)','2 5 3 5','[2, 5, 3, 5]'),
    '把 `line` 和 `parts` 直接合进同一行，就得到竞赛最常用的读入写法 `water = list(map(int, input().split()))`。|Combining those three steps gives the standard contest one-liner `water = list(map(int, input().split()))`.',
    K('nums = list(map(int, input().split()))','把一整行以空格分隔的整数读入列表 `nums`。|Read a full line of space-separated integers into a list `nums`.')),
  S('按顺序读取多行输入|Read multiple lines in order',
    '每次调用 `input()` 都会读走下一行。下面第一行读入 `n` 和 `limit`，第二行读入列表 `water`，然后计数并打印结果。|Each call to `input()` consumes the next line. Below, the first call reads `n` and `limit`, and the second reads the list `water`.',
    C('n, limit = map(int, input().split())\nwater = list(map(int, input().split()))\ncount = 0\nfor amount in water:\n    if amount >= limit:\n        count += 1\nprint(count)','4 3\n2 5 3 5','3'),
    '`for amount in water:` 会自动遍历列表里的全部元素，因此这里不必用 `n` 控制循环。点 **试一试** 把代码和这两行输入一起复制到右侧。|Because `for amount in water:` visits every item in the list, `n` is not needed to control the loop. Click **Try** to load both the code and input into the editor.'),
  S('区分「运行」与「检查」|Test with Run and grade with Check',
    '在右侧 **输入** 栏把第一行从 `4 3` 改为 `4 5`，点 **运行**。因为有两只 5 升桶，输出会变成 `2`。|In the **Input** tab on the right, change line one from `4 3` to `4 5` and click **Run**. Two buckets hold 5 liters, so the output becomes `2`.',
    T(['操作|Action','使用的数据|Data used'],[['运行|Run','右侧输入栏里的内容|Your Input tab'],['检查|Check','本道练习的全部本地测试点|All local test cases for the exercise']]),
    '完成自测后点 **本课练习**。练习页编辑器从空白开始，样例已放在 **输入** 栏。写完通用程序后点 **检查**。|After the quiz, open **Exercise**. The editor starts blank with the sample in **Input**. Write a general solution and click **Check**.')
],Q('输入共两行：第一行 `3`，第二行 `8 6 4`。调用两次 `input()`，第二次拿到什么？|The input has two lines: `3` and `8 6 4`. What does the second call to `input()` return?', ['8','"8 6 4"','[8, 6, 4]'],1,'一次取完整的一行，结果仍是字符串。拆分、转整数需要我们自己做。|One call returns a whole line as text. Splitting and converting are separate steps.'),'rain');
P('rain','低温记录|Cold readings','气象站记录了若干次温度。统计有多少次温度**严格低于**警戒值 `t`（恰好等于 `t` 不计入，相同温度可以出现多次）。|Count how many recorded temperatures are **strictly below** a warning threshold `t` (values equal to `t` do not count; duplicate readings can occur).',
  '- 输入：第一行是记录数 `n` 和警戒值 `t`；第二行是 `n` 个整数。\n- 范围：`1 ≤ n ≤ 1000`，所有温度与 `t` 都在 `−100` 到 `100` 之间。\n- 输出：一个整数，表示严格低于 `t` 的记录次数。|- Input: line 1 has `n` and `t`; line 2 has `n` integers.\n- Constraints: `1 ≤ n ≤ 1000`; all readings and `t` are between `−100` and `100`.\n- Output: a single integer, the number of readings strictly less than `t`.',
  [['5 3\n2 4 3 1 3',2],['1 -2\n-2',0],['4 0\n-1 -1 -2 0',3],['2 10\n1 2',2],['3 -10\n0 8 7',0]],
  ['“严格低于”不包含相等，因此判断条件要用 `< t` 而不是 `<= t`。|“Strictly below” excludes equality, so test `value < t` rather than `<= t`.', '先把 `count` 设为 0，再用 `for` 循环逐个检查第二行读入的列表，每满足 `value < t` 就给 `count` 加 1。|Initialize `count = 0`, loop through the list from line two, and increment `count` whenever `value < t`.'],
  '开始时还没有读数符合条件。每检查一个温度，只有它比 t 小才多一次。样例中 2 和 1 符合，两个 3 都不算。循环结束时每条记录都恰好检查了一次。|Start with zero qualifying readings. Each temperature contributes one only if it is less than t. In the example, 2 and 1 count but neither 3 does. Each reading is checked exactly once.',
  `n, t = map(int, input().split())
values = list(map(int, input().split()))
count = 0
for value in values:
    if value < t:
        count += 1
print(count)`,{sample:'`5 3` 表示有 5 次读数，警戒值为 3。只有 2 和 1 低于 3，两个恰好等于 3 的读数都不算。|`5 3` means five readings and a threshold of 3. Only 2 and 1 are below 3. Neither copy of 3 counts.'});

L('0.3','把手算写成算法|Turn a hand calculation into an algorithm',[
  S('用单次扫描找最大值|Find the maximum in one scan',
    '三只篮子分别装了 3、7、5 个苹果，目标是找出最大的苹果数。数据量很大时不能靠肉眼看，需要固定步骤：先记住第一只篮子的数量，再从左到右逐只比较，遇到更大的就替换。|Three baskets hold 3, 7, and 5 apples, and the goal is the largest count. To handle any number of baskets, follow one fixed rule: record the first basket, scan left to right, and replace your record whenever a larger value appears.',
    W(['新篮子|New basket','动作|Action','到目前最多|Best so far'],[[3,'先把第一只记下来|Keep the first one',3],[7,'7 比 3 大，改记 7|7 beats 3, replace it',7],[5,'5 比 7 小，保留 7|5 loses to 7, keep it',7]])),
  S('用变量记录当前最优值|Track the best value in code',
    '用变量 `best` 保存“目前见过的最大值”。这种对任意合法输入都能按步骤求出答案的有限过程，叫做**算法（algorithm）**。|Store the largest value seen so far in `best`. A finite sequence of steps that solves a task for every valid input is an **algorithm**.',
    C('baskets = [3, 7, 5]\nbest = baskets[0]\nfor value in baskets[1:]:\n    if value > best:\n        best = value\nprint(best)','','7'),
    '用 `baskets[0]` 初始化能保证初值来自输入本身（全为负数也不会出错）。`baskets[1:]` 从第二项起遍历剩余元素。|Initializing with `baskets[0]` ensures the starting value comes from the input itself (so all-negative lists still work). `baskets[1:]` loops over the remaining items.',
    K('best = a[0]\nfor x in a[1:]:\n    if x > best:\n        best = x','求非空列表最大值的标准模板；求最小值只需把 `>` 改为 `<`。|Standard running-maximum pattern for a nonempty list; change `>` to `<` for minimum.')),
  S('区分题目编号与 Python 下标|Convert between 1-based numbers and 0-based indices',
    '如果题目要求输出“第几只篮子”而不是苹果数，就需要记录位置。竞赛题面通常从 **1** 开始编号，而 Python 列表下标从 **0** 开始。|When a problem asks for the basket’s position instead of its count, you must track its index. Problem statements usually number items from **1**, while Python indices start at **0**.',
    T(['篮子编号|Basket number','Python 下标|Python index','苹果数|Apples'],[[1,0,3],[2,1,7],[3,2,5]]),
    '计算时全程使用 0 起始的下标（例如 `baskets[1]` 对应第 2 只篮子），只在最后输出时加 1。|Work with 0-based indices throughout your code (so `baskets[1]` is basket 2), and add 1 only when printing the final answer.'),
  S('只记下标就能同时查位置和值|Track only the best index',
    '四只篮子的苹果数为 `[3, 7, 5, 7]`，要找出**第一只**苹果最多的篮子。只需保存当前最优位置的下标 `best_i`：因为列表 `baskets` 仍在内存里，随时可以用 `baskets[best_i]` 取出对应的苹果数。|With four baskets `[3, 7, 5, 7]`, we want the **earliest** basket with the most apples. Store just the index `best_i`: because `baskets` stays available, `baskets[best_i]` always gives its apple count.',
    W(['i','比较|Compare','best_i','baskets[best_i]'],[[0,'起点|Start',0,3],[1,'7 > 3，更新|7 > 3, update',1,7],[2,'5 < 7，保留|5 < 7, keep',1,7],[3,'7 = 7，保留|7 = 7, keep',1,7]]),
    '比较时用严格大于 `>`，这样遇到并列的第二个 7 时不会覆盖原下标 1。最后输出 `best_i + 1`，得到第 2 只篮子。|Use strict `>` so the tied second 7 does not overwrite index 1. Print `best_i + 1` at the end to report basket 2.',
    K('best_i = 0\nfor i in range(1, n):\n    if a[i] > a[best_i]:\n        best_i = i\nprint(best_i + 1)','记录最值首次出现的位置：严格比较保留最早下标，输出时加 1 转为 1 起始编号。|Track the earliest index of the best value: strict comparison preserves the first tie, and `+ 1` converts to 1-based output.'))
],Q('题目要第一只最大的篮子。若遇到与当前最大值相同的篮子怎么办？|We want the first largest basket. What should happen on a tie?', ['保留原位置|Keep the old position','换到新位置|Take the new one','停止检查|Stop searching'],0,'原位置更早。还要继续检查，因为后面可能有更大的篮子。|The current position is earlier. Continue looking because a larger value might still appear.'),'minimum');
P('minimum','最早的低点|First low','连续 `n` 天每天记录一次水位。找出水位**最低**的那一天；如果有多天并列最低，输出**最早**的一天（第一天编号为 1）。|A river’s water level is recorded for `n` days. Report the **earliest** day with the **lowest** reading (days are numbered starting from 1).',
 '- 输入：第一行是天数 `n`；第二行是 `n` 个整数水位。\n- 范围：`1 ≤ n ≤ 10000`，每个水位在 `−1000000` 到 `1000000` 之间。\n- 输出：一个整数，表示最早的最低水位天数编号（从 1 开始）。|- Input: line 1 has `n`; line 2 has `n` integer readings.\n- Constraints: `1 ≤ n ≤ 10000`; each reading is between `−1000000` and `1000000`.\n- Output: a single 1-based day number.',
 [['5\n7 3 5 3 8',2],['1\n8',1],['4\n0 0 0 0',1],['4\n3 2 1 -1',4],['3\n-5 -1 -5',1]],
 ['题目要求输出的是天数编号（从 1 开始），不是最低水位数值本身。|Report the 1-based day number, not the lowest water level itself.', '用 `best = 0` 保存目前最低水位的下标，只在 `levels[i] < levels[best]`（严格小于）时更新，以保留最早出现的并列日；最后输出 `best + 1`。|Store the index `best = 0`, update only when `levels[i] < levels[best]` (strict `<`) to keep the earliest tie, and print `best + 1`.'],
 '记住当前最低水位的下标。只有遇到更低的水位才替换，因而并列时保留第一次出现的位置。最后加一，把下标变回天数编号。|Keep the index of the lowest reading. Replace it only for a strictly lower value, preserving the first occurrence. Add one to convert the index to a day.',
 `n = int(input())
levels = list(map(int, input().split()))
best = 0
for i in range(1, n):
    if levels[i] < levels[best]:
        best = i
print(best + 1)`,{sample:'水位 3 在第 2 天、第 4 天各出现一次。题目问最早是哪一天，所以输出 2。|The lowest reading, 3, occurs on days 2 and 4. The question asks for the earlier day, so print 2.'});

L('0.4','估算计算量与时间复杂度|Estimate work and time complexity',[
 S('用操作次数比较两种做法|Compare plans by operation count',
 '设训练人数为 `n`。给每人发一张号码牌需要访问 `n` 个人；而把每个人的成绩与所有 `n` 个人的成绩逐一比较，需要 `n × n = n²` 次比较。对比它们随 `n` 增大的变化：|Let `n` be the number of runners. Handing out one bib per runner takes `n` visits, whereas comparing every runner’s score with all `n` scores takes `n × n = n²` comparisons. Compare how the two counts grow:',
 W(['人数 n|Runners n','发号码牌|Hand out bibs','逐一比较|All comparisons'],[[3,3,'3 × 3 = 9'],[10,10,100],[100,100,10000],['100,000','100,000','10,000,000,000']]),
 '当 `n = 100,000` 时，`n` 只有十万，而 `n²` 已经达到一百亿，远超比赛时限。|At `n = 100,000`, `n` is manageable, while `n²` reaches ten billion—far too slow for a contest time limit.'),
 S('并列循环相加，嵌套循环相乘|Sequential loops add; nested loops multiply',
 '下面两段代码各有两个循环：第一段先后执行两个循环，共做 `3 + 3 = 6` 次；第二段把 `for j` 嵌套在 `for i` 里面，共做 `3 × 3 = 9` 次。|Both snippets below contain two loops. The first runs them one after the other (`3 + 3 = 6`). The second nests `for j` inside `for i` (`3 × 3 = 9`).',
 C('n = 3\nvisits = 0\nfor i in range(n):\n    visits += 1\nfor j in range(n):\n    visits += 1\n\npairs = 0\nfor i in range(n):\n    for j in range(n):\n        pairs += 1\nprint(visits, pairs)','','6 9'),
 '把 `n` 从 3 翻倍到 6 时，`visits` 翻倍到 12，而 `pairs` 变成原来的四倍（36）。|Doubling `n` from 3 to 6 doubles `visits` to 12, while `pairs` quadruples to 36.'),
 S('用大 O 记号表示增长速度|Describe growth rate with Big O notation',
 '操作次数随输入规模 `n` 增长的趋势叫做**时间复杂度（time complexity）**。我们用**大 O 记号（Big O notation）**表示增长速度的上限：例如每人检查一次共 `n` 次，写作 `O(n)`。|**Time complexity** describes how operation count grows with input size `n`. **Big O notation** gives an upper bound on that growth rate: for example, `n` checks is written `O(n)`.',
 T(['写法|Notation','增长方式|Growth','例子|Example'],[['O(1)','固定上限，不随 n 增长|Bounded, independent of n','读取列表第一项|Read the first item'],['O(n)','随 n 成正比增长|Proportional to n','扫描列表每一项|Scan every item'],['O(n²)','随 n² 增长|Proportional to n²','两层嵌套循环|Two nested loops over n']]),
 '`O(1)` 不一定是一次操作，只要操作次数不随 `n` 变大（例如固定的 3 次比较），就是 `O(1)`。|`O(1)` does not mean literally one operation; any fixed number of operations independent of `n` (such as 3 comparisons) is `O(1)`.'),
 S('忽略常数倍数：两遍扫描仍是 O(n)|Constant factors drop out: two passes are still O(n)',
 '对同一批成绩扫两遍（第一遍找最高分，第二遍数最高分人数），共访问 `2n` 次。当 `n` 翻倍时，`2n` 也只翻倍，增长率与 `n` 相同。|Scanning a list twice (once for the max, once to count ties) visits `2n` entries. Doubling `n` still only doubles `2n`, the same linear growth rate as `n`.',
 W(['n','两遍 · 2n|Two passes · 2n','嵌套 · n²|Nested · n²'],[[4,8,16],[8,16,64],[16,32,256]]),
 '大 O 记号忽略固定的常数倍数，因此 `n` 和 `2n` 都记作 `O(n)`。相比之下，最后一列每次翻四倍，记作 `O(n²)`。|Big O drops constant multipliers, so both `n` and `2n` are `O(n)`. The last column quadruples each time and is `O(n²)`.'),
 S('按最大数据范围筛选做法|Check your plan against the maximum constraint',
 '题面中的 `1 ≤ n ≤ 100` 给出了输入上限。即使样例只有几个数，估算复杂度时也必须代入**最大的合法 `n`**。|A constraint like `1 ≤ n ≤ 100` states the maximum allowed input. Even when the sample is tiny, always plug in the **largest legal `n`** when checking feasibility.',
 T(['n 的上限|Max n','n² 次比较|n² checks','判断|Assessment'],[[100,'10,000','完全可行|Fast enough'],['100,000','10,000,000,000','太慢，需要消除重复计算|Too slow; remove repeated work']]),
 '操作次数用来快速淘汰明显超时的方案；单次操作本身也有快慢（例如加法比复制整个列表快得多），因此不能把次数机械换算成固定秒数。|Operation counts help filter out slow plans quickly. Because individual operations vary in cost (addition is much faster than copying a whole list), counts are estimates rather than exact seconds.')
],Q('把 n 从 100 改成 300，恰好 n² 次检查会变成原来的几倍？|If n grows from 100 to 300, how many times as many checks does n² give?', ['3','6','9'],2,'(3n)² = 3 × 3 × n²。两个方向的次数都变为原来的三倍。|(3n)² = 3 × 3 × n². Each of the two factors triples.'));

L('0.5','估算内存与空间复杂度|Estimate memory and space complexity',[
 S('按需决定是否保存全部输入|Save only what later steps need',
 '每天读入一个数，最后只输出总和。你可以把全部数存进列表再求和，也可以每读一个数就直接加到累计变量里。|One reading arrives per day and only the total is needed at the end. You can store every value in a list, or add each value directly into a running total.',
 W(['读入|Read','保存全部|Keep all','只留累计值|Running total'],[[4,'[4]',4],[2,'[4, 2]',6],[7,'[4, 2, 7]',13]]),
 '两种做法都得到 13。只留累计值省去了列表存储，代价是事后无法回查某一天的单独读数。|Both give 13. Keeping only the running total saves list memory, at the cost of not being able to inspect an earlier day afterward.'),
 S('用空间复杂度衡量存储量|Measure storage with space complexity',
 '算法同时占用的存储量随输入规模 `n` 的增长趋势，叫做**空间复杂度（space complexity）**。下面只用几个固定变量累加，不需要随 `n` 增长的列表。|**Space complexity** describes how memory usage grows with input size `n`. Below, a few fixed variables hold the sum without storing a list of length `n`.',
 C('n = int(input())\ntotal = 0\nfor day in range(n):\n    value = int(input())\n    total += value\nprint(total)','3\n4\n2\n7','13'),
 '`value` 每轮被新读入的数覆盖，额外空间是 `O(1)`。如果把全部 `n` 个数存入列表，空间就是 `O(n)`。|`value` is overwritten each iteration, so extra space is `O(1)`. Storing all `n` numbers in a list takes `O(n)` space.'),
 S('列表切片会新建一份拷贝|List slicing allocates a new copy',
 '切片 `baskets[1:]` 会在循环开始前新建一个长度为 `n−1` 的列表拷贝。如果只是想跳过下标 0，用 `range(1, len(baskets))` 直接按原列表下标读取，不需要额外复制内存。|The slice `baskets[1:]` builds a brand-new list of length `n−1` before the loop starts. To skip index 0 without copying, loop over `range(1, len(baskets))` and index the original list directly.',
 C('baskets = [3, 7, 5]\nfor value in baskets[1:]:\n    print(value)\n\nfor i in range(1, len(baskets)):\n    print(baskets[i])','','7\n5\n7\n5'),
 '两段代码输出相同，但第一段多花了 `O(n)` 的时间和额外空间来复制切片，第二段只需 `O(1)` 额外空间。|Both print the same values, but the first spends `O(n)` time and extra space copying the slice, while the second uses `O(1)` extra space.',
 K('for i in range(1, len(a)):\n    x = a[i]','按起始下标遍历原列表，避免 `a[1:]` 产生额外列表拷贝。|Iterate by index from 1 to avoid the extra copy created by `a[1:]`.')),
 S('区分总空间与额外空间|Distinguish total space from extra space',
 '如果输入已经存放在列表 `values` 里，程序总空间是 `O(n)`；但在这个列表上求最大值只多用了一个记录变量，因此这一步的**额外空间（extra space）**是 `O(1)`。|If the input is already stored in `values`, total space is `O(n)`. Scanning that list for the maximum adds only one variable, so its **extra space** is `O(1)`.',
 T(['操作|Operation','新增存储|Extra space'],[['values[0]','O(1)'],['values[:]','O(n)']]),
 '`values[:]` 会新建一个包含全部元素引用的列表副本，额外空间为 `O(n)`。|`values[:]` creates a new list containing references to every item, using `O(n)` extra space.')
],Q('有 n 条读数。若要保存相邻两天的差值，存下全部 n−1 个差值需要多少空间？|For n readings, how much space holds all n−1 differences between neighbors?', ['O(1)','O(n)','O(n²)'],1,'每增加一天，只多一个差值。n−1 和 n 的增长速度一样。|Each extra day adds just one difference. The growth of n−1 is linear.'));

L('0.6','验证算法对所有输入正确|Verify an algorithm is always correct',[
 S('样例通过不代表做法正确|Passing one sample does not prove correctness',
 '目标是求非空列表的最大值。直接取最后一项在 `[2, 5, 9]` 上能得到 9，但题面并没有保证列表有序——换到 `[9, 2, 5]` 就会出错。|Suppose the goal is the maximum of a nonempty list. Taking the last item works on `[2, 5, 9]`, but the problem never promises sorted order, so it fails on `[9, 2, 5]`.',
 T(['输入|Input','最后一项|Last item','真正最大值|Maximum'],[['2, 5, 9',9,9],['9, 2, 5',5,9]]),
 '样例只检验了一组输入。要确认算法可靠，必须给出对**所有合法输入**都成立的理由。|A sample checks only one case. To trust a method, you need an argument that covers **every legal input**.'),
 S('为什么每次只需和 best 比较一次|Why one comparison against best is enough',
 '假设已经看过 `[9, 2, 5]` 并记下 `best = 9`。读入第四个数时，不需要回去和 2、5 逐一比较，只需和 9 比较一次。|After reading `[9, 2, 5]`, we hold `best = 9`. When the fourth number arrives, one comparison against 9 settles the new maximum without re-checking 2 or 5.',
 W(['第四个数|Fourth value','比较|Compare','新的最大值|New maximum'],[[7,'7 < 9',9],[12,'12 > 9',12],[9,'9 = 9',9]]),
 '因为 9 已经不小于前三个数里的任何一个：新数超过 9 就一定超过所有旧数；不超过 9 则 9 仍是最大。这个推理依赖一个前提：`best` 确实始终等于已看过的数的最大值。|Because 9 is already at least as large as every earlier number, any value above 9 beats them all, and any value at most 9 leaves 9 largest. This relies on one condition: `best` truly holds the maximum of all numbers seen so far.'),
 S('用循环不变量保证每一步都对|State what stays true at every step',
 '把上面这个前提明确写出来：**检查完前 `k` 个数后，`best` 一定是这 `k` 个数中的最大值**。验证它在起点和每一步更新后都成立：|State that guarantee explicitly: **after checking the first `k` numbers, `best` is the largest of those `k` numbers.** Verify it holds at the start and after every update:',
 W(['阶段|Point','理由|Reason'],[['第一个数|First number','只有它可选，所以它就是前 1 个数的最大值。|It is the only item seen, so it is the max of the first 1.'],['新数更大|New value is larger','新数大于旧 best，因而大于所有旧数，替换 best。|It beats the old best and thus every earlier item; replace best.'],['新数不更大|New value is no larger','旧 best 仍不小于所有旧数和新数，保留 best。|The old best is still at least every item seen; keep best.']]),
 '起点成立，且每个新数只会落入后两种情况之一，因此循环每结束一轮，这条性质都继续成立。|It starts true, and every new value falls into one of the two update cases, so the claim stays true after every iteration.'),
 S('把循环终点接回题目目标|Connect the end of the loop to the answer',
 '循环结束时，`k` 等于列表总长度 `n`。此时“前 `n` 个数中的最大值”正好就是题目要求的“整个列表的最大值”。|When the loop finishes, `k` equals the full length `n`. “Largest of the first `n` numbers” is now literally “largest of the entire list.”',
 T(['正确性三步检查|Three-step correctness check','核对内容|Verify'],[['起点|Start','初始化后性质是否成立|The claim holds after initialization'],['推进|Step','每种新情况更新后是否仍成立|Every branch preserves the claim'],['终点|Finish','循环结束时性质是否正好推出最终答案|At termination, the claim gives the required output']]))
],Q('求最大值时把 `best` 初始设为 0。题目允许负数，什么情况下会出错？|Starting the maximum at 0, which input exposes a mistake if negatives are allowed?', ['[-5, -2]','[0, -2]','[2, -2]'],0,'全为负数时 0 始终不会被替换。它甚至不在输入里。用第一个数初始化就避免了这个问题。|With all negatives, 0 is never replaced and is not even an input value. Start with the first value.'));

L('0.7','用一个反例找到漏洞|Find a counterexample',[
 S('用最短的反例推翻错误猜想|Disprove a false rule with a short counterexample',
 '要求判断列表是否从左到右非递减（允许相等）。如果只检查 `a[0] <= a[-1]`，只要找到**一个**会让它判断错的合法输入，就能推翻这个做法。这样的输入叫**反例（counterexample）**。|Suppose we want to check whether a list is nondecreasing from left to right (ties allowed). Checking only `a[0] <= a[-1]` is wrong if even **one** legal input breaks it. Such an input is a **counterexample**.',
 W(['输入|Input','首尾判断|Ends test','实际情况|Actual order'],[['[1, 3]','通过|Pass','正确|Ordered'],['[1, 4, 3]','通过|Pass','错误：4 降到了 3|Wrong: drops from 4 to 3']]),
 '两个数时首尾覆盖整列；加到三个数，就能把下降藏在中间。尽量构造最短的反例，方便排查。|With two items the ends cover the whole list; a third item lets a drop hide in the middle. Keep counterexamples as short as possible.'),
 S('定位程序第一次偏离手算的位置|Locate the first disagreement',
 '调试时先手算出反例的正确答案，再跟踪程序运行，找出变量第一次和手算不一致的那一行。|When debugging, compute the right answer for your short counterexample by hand first, then trace your code to find the first line where it diverges.',
 C('a = [1, 4, 3]\nprint(a[0] <= a[-1])','','True'),
 '这里手算应为 `False`，程序却打印 `True`，因为它从未检查中间的 4。问题立即定位在判断逻辑本身。|The hand answer is `False`, while the code prints `True` because it never inspects the middle 4. That isolates the bug to the condition itself.'),
 S('围绕边界条件设计自测|Design tests around boundary cases',
 '**边界情况（boundary case）**指规则刚发生切换，或规模取到最小/最大允许值的输入。直接对照题面条件构造它们：|A **boundary case** sits right where a rule flips or a constraint hits its minimum or maximum. Build them straight from the statement:',
 T(['题面条件|Condition','对应自测|Boundary tests'],[['至少 3|At least 3','2, 3, 4'],['允许相等|Ties allowed','[2, 2]'],['至少一项|At least one item','[7]']])),
 S('用「逐行」单步定位错误行|Find the buggy line with Step',
 '规则是“分数至少为 7 就算通过”。输入只有一个分数 `7`，正确输出应为 `1`，但下方代码输出了 `0`。\n\n点 **试一试**，再点编辑器上方的 **逐行**。高亮表示即将执行的行。点 **下一步** 走到第 4 行，观察 `score` 和 `limit` 的值。|Rule: a score of at least 7 passes. For the single score `7`, the right count is `1`, yet the code below prints `0`.\n\nClick **Try**, then **Step** above the editor. The highlight marks the next line to run. Click **Next** until line 4 is highlighted and inspect `score` and `limit`.',
 C('limit = 7\ncount = 0\nfor score in [7]:\n    if score > limit:\n        count += 1\nprint(count)','','0'),
 '第 4 行算得 `7 > 7` 为假，直接跳过了第 5 行。把 `>` 改成 `>=` 后结果变为 `1`。做练习时若 **检查** 失败，点 **用这个输入再试**，再用同样的方法单步定位。|Line 4 evaluates `7 > 7` as false and skips line 5. Changing `>` to `>=` fixes the count to `1`. When **Check** fails on an exercise, click **Use failing input** and trace it the same way.')
],Q('要求严格递增，即每一项都大于前一项。哪个例子能区分 `<` 与 `<=`？|For strictly increasing values, which test separates `<` from `<=`?', ['[2, 4]','[4, 2]','[4, 4]'],2,'只有相等时这两个比较才给出不同结果。|Only equality makes these comparisons disagree.'),'order');
P('order','上坡记录|Uphill','一条线路有 `n` 个高度记录。如果从第二个位置开始，每个高度都**大于或等于**前一个高度（允许相等），输出 `YES`；只要存在任意一处下降，输出 `NO`。只有 1 个记录时输出 `YES`。|A route has `n` recorded heights. Print `YES` if every height after the first is **greater than or equal to** the previous height (ties allowed); print `NO` if any step goes down. A single height outputs `YES`.',
 '- 输入：第一行是 `n`；第二行是 `n` 个整数高度。\n- 范围：`1 ≤ n ≤ 10000`，每个高度在 `0` 到 `9000` 之间。\n- 输出：仅输出 `YES` 或 `NO`。|- Input: line 1 has `n`; line 2 has `n` integer heights.\n- Constraints: `1 ≤ n ≤ 10000`; each height is between `0` and `9000`.\n- Output: `YES` or `NO` only.',
 [['4\n2 2 5 9','YES'],['1\n9','YES'],['3\n2 9 3','NO'],['2\n3 1','NO'],['3\n4 4 4','YES'],['4\n1 2 3 2','NO']],
 ['必须逐对检查所有相邻位置，不能只比较首尾两端，因为下降可能发生在中间。|Check every adjacent pair, not just the first and last items, because a drop can occur in the middle.', '先把答案设为 `"YES"`，从下标 `1` 遍历到 `n - 1`；一旦发现 `heights[i] < heights[i - 1]`，就把答案改成 `"NO"` 并 `break`。|Start with `answer = "YES"`, loop `i` from `1` to `n - 1`, and if `heights[i] < heights[i - 1]`, set `answer = "NO"` and `break`.'],
 '从下标 1 开始，每个位置都有一个前邻。出现一次下降，整段就不符合要求。若没有任何下降，正好满足题目定义。只有一个数时没有下降，结果也为 YES。|Start at index 1 so a predecessor always exists. One drop disqualifies the whole route. Without a drop every neighboring pair satisfies the definition, including the one-item case with no pairs.',
 `n = int(input())
heights = list(map(int, input().split()))
answer = 'YES'
for i in range(1, n):
    if heights[i] < heights[i - 1]:
        answer = 'NO'
        break
print(answer)`,{sample:'开头两个高度都是 2，接着升到 5 和 9。相等也符合要求。|The first two heights are both 2. Ties are allowed, and the heights then rise to 5 and 9.'});

L('0.8','先拿到一部分分数|Solve a smaller case first',[
 S('通过部分测试点拿部分分|Earn partial credit from smaller test groups',
 '评测程序会用多组独立输入分别运行你的代码，每组输入叫一个**测试点（test case）**。题目的 **Scoring** 说明常常会为前几个测试点给出更小的 `n` 限制。|The judge runs your program separately on multiple inputs called **test cases**. The **Scoring** section often promises a smaller limit on `n` for earlier test groups.',
 T(['示例评分说明|Illustrative scoring','保证|Guarantee'],[['测试点 1–3|Tests 1–3','n ≤ 100'],['测试点 4–10|Tests 4–10','n ≤ 100,000']]),
 '若 10 个测试点等分，稳定通过前 3 个就能拿到这道题的 30%。正式做题时务必先读清每组的限制。|If all 10 tests carry equal weight, passing the first 3 earns 30% of the problem. Always read the actual scoring groups first.'),
 S('先写出小范围下的正确解法|Implement a clean solution for the small range',
 '例如：在 `n` 个价钱中判断是否存在两个不同位置，使两数之和恰好等于 10。当 `n ≤ 100` 时，两层循环尝试所有位置对最多只需 `100 × 100 = 10,000` 次检查，可以稳拿小数据分。|Suppose you need to check whether two distinct positions in `prices` sum to 10. For `n ≤ 100`, checking every pair takes at most `100 × 100 = 10,000` steps—plenty fast for the small cases.',
 C('prices = [6, 7, 4]\nfound = False\nfor i in range(len(prices)):\n    for j in range(len(prices)):\n        if i != j and prices[i] + prices[j] == 10:\n            found = True\nprint(found)','','True'),
 '这个做法在逻辑上对任意输入都正确，只是大数据会超时。先保住小数据分，之后还能拿它来对拍验证更快的版本。|This solution is correct for all inputs and only times out on large `n`. Securing it earns partial credit and gives you a reliable reference to test a faster version later.'),
 S('拿到部分分后的取舍|Decide whether to optimize or switch problems',
 '保存好能通过小数据的版本，再判断下一步：定位最耗时的步骤（上面例子里是每次重扫整个列表），或者先去写另一道更有把握的题。|Save your working version before editing. Then decide whether to optimize the bottleneck (here, rescanning the whole list) or move to another problem first.',
 T(['剩余时间内|With time left','建议行动|Recommended move'],[['已经想到更快的做法|You have a faster plan','在小数据上与旧版对拍后再提交|Compare against the slow version on small tests first'],['另一题有清晰思路|Another problem is clearer','先拿另一题的分数再回来优化|Score on the other problem first, then return']])),
 S('单次运行包含多组数据（T 组测试）|Multiple test cases in one run (T cases)',
 '很多 USACO 题目第一行会给出一个整数 `T`，表示**这一次运行**里有 `T` 组独立数据。每组数据都需要单独打印一行答案，所有组都对才算通过该测试点。|Many USACO problems start with an integer `T` telling you how many independent test cases appear **in one run**. Print one answer per case; every case in the file must be right to pass.',
 W(['输入行|Input line','含义|Meaning','输出|Output'],[['2','接下来有 2 组数据|2 test cases follow','—'],['7 6 8','第 1 组：达到 7 分的人数|Case 1: scores ≥ 7','2'],['4 5','第 2 组：达到 7 分的人数|Case 2: scores ≥ 7','0']]),
 '第一行的 `2` 只控制外层循环次数，不产生输出；后面两组分别输出 `2` 和 `0`。|The leading `2` only sets the outer loop count and produces no output; the two cases print `2` and `0`.'),
 S('每组数据都要重置状态|Reset variables inside the T loop',
 '处理多组数据时，每组专用的变量（例如 `count = 0`）必须初始化在 `for case in range(t):` **内部**，否则上一组的结果会污染下一组。|With multiple test cases, initialize per-case variables like `count = 0` **inside** `for case in range(t):` so data from one case never leaks into the next.',
 C('t = int(input())\nfor case in range(t):\n    scores = list(map(int, input().split()))\n    count = 0\n    for score in scores:\n        if score >= 7:\n            count += 1\n    print(count)','2\n7 6 8\n4 5','2\n0'),
 '`print(count)` 放在内层循环结束后、外层循环内部，保证每组恰好打印一次。若把 `count = 0` 误移到外层循环外，第二组会错误输出 `2`。|`print(count)` sits inside the outer loop right after the inner loop so each case prints once. Moving `count = 0` outside the outer loop would wrongly make case 2 print `2`.',
 K('t = int(input())\nfor _ in range(t):\n    # read one case, reset variables, print one answer','多组测试模板：每组的读入、变量重置与输出都在外层循环内完成。|Multi-case template: read, reset state, and print inside the outer loop.'))
],Q('12 个等分测试点中有 4 个保证 n ≤ 50。你的程序只通过这 4 个，拿到本题的多少？|Of 12 equal tests, four guarantee n ≤ 50. If only those four pass, what fraction do you earn?', ['1/4','1/3','全部|All'],1,'4 ÷ 12 = 1/3。知道小数据组的范围有助于合理分配时间。|4 ÷ 12 = 1/3. Knowing the smaller group helps you budget time.'));

const study=(lesson,end)=>({lesson,label:end?`${lesson}–${end}`:lesson});
L('0.9','在限时内安排三道题|Plan a timed contest',[
 S('先通读三题，再决定做题顺序|Read all three problems before choosing an order',
 '比赛开始时同时拿到三道题。先花几分钟把三道题都读一遍，记下每题的输入、目标和数据范围，再从把握最稳的一题动手。|A contest gives you three problems at once. Read all three first, note each problem’s input, goal, and constraints, and start with the one you can solve most cleanly.',
 T(['题目|Problem','当前把握|Assessment'],[['A','有初步想法，但还没验证正确性|Rough idea, not yet justified'],['B','步骤与边界都清楚，可直接编码|Clear steps and edge cases; ready to code'],['C','能稳定写出小数据部分分|Can implement the small subtask cleanly']]),
 '按表格情况应先写 B。做题顺序取决于你对解法的把握，而不是题号 A/B/C 的先后。|Here B is the best starting point. Order problems by clarity of your plan, not by problem number.'),
 S('卡住时的切换原则与提交前检查|When to switch problems and what to check before submitting',
 '只要仍在验证明确的新想法或新反例，就继续推进；如果连续十几分钟反复改同一段代码却说不清错因，就记录卡点并切换到另一道题。提交前固定核对三项：|Keep working while testing concrete new ideas or counterexamples. If you spend over ten minutes tweaking the same lines without diagnosing the bug, jot down the blocker and switch. Before every submission, verify three things:',
 W(['提交前|Before submitting','核对项|Checklist'],[['输入|Input','按题面格式读完每一行，不漏读不多读|Every input line is read in the exact format'],['输出|Output','只打印要求的内容，大小写与换行完全匹配|Only the requested output, exact case and spacing'],['自测|Custom tests','测过最小规模、相等边界和最大复杂度|Tested minimum size, ties, and max constraints']]),
 '本站的 **检查** 使用本地测试点；做往届真题时，通过本地测试后再去官方题库提交一次，确认官方全部测试点和时限都能通过。|Local **Check** runs this site’s test suite. For past USACO problems, also submit to the official judge to verify all official tests and time limits.'),
 S('区分平时练习与限时模拟|Separate daily study from timed mocks',
 '平时练习重在弄懂原理、补齐漏洞；限时模拟会关闭所有提示，专门训练在连续时间内独立读题、决策与排错的能力。|Daily study is for building understanding and fixing gaps. Timed mocks hide all hints so you practice reading, budgeting time, and debugging independently.',
 T(['场景|Setting','规则|Rule'],[['平时学习|Study','独立思考后可按需查看语法、提示与题解|Try on your own first; use Syntax, Hints, and Explanation if stuck'],['正式比赛|Live contest','关闭本站与 AI 工具，严格遵守当场官方规则|Close this site and AI tools; follow official contest rules']]),
 '正式参赛前提前确认 USACO 账号、本地编辑器与当季官方规则（时长、允许工具和评分说明）。|Before a live contest, check your USACO account, editor setup, and the current official rules.'),
 S('判断一道题是否真正过关|Decide when to move on or retry',
 '接下来按章节顺序推进。遇到熟悉主题可直接点 **本课练习** 从空白写起。做完每题按下面标准决定下一步：|Work through the chapters in order. For a familiar topic, jump straight to **Exercise** from a blank editor. Use this guide after each attempt:',
 T(['本次情况|Outcome','下一步|Next step'],[['独立通过且能讲清为什么对|Solved independently and can explain why','继续下一课|Move to the next lesson'],['思路清楚，只卡在某条语法|Plan is clear; stuck only on syntax','查清那条语法后继续自己写|Look up that syntax and finish writing it yourself'],['看了提示或题解才写出|Needed a hint or explanation for the key idea','隔几天回到空白编辑器独立重做|Come back later and re-solve from blank']]),
 '卡住时先自己编小例子排查；确实想不出新角度再打开第一条提示，看懂方向就关掉继续自己写。|When stuck, test small hand-made examples first. If you run out of angles, open Hint 1, close it as soon as you see the direction, and finish on your own.'),
 S('首场比赛前的核心路线|Core study path before your first contest',
 '通过 1.4 的练习后，可以点 **试一道新题** 体验不带章节标签的真题。如果备赛时间紧张，优先完成下表列出的核心章节：|After passing 1.4, try **Try an unseen problem** to practice without a chapter hint. If time before your contest is limited, prioritize these core lessons:',
 T(['核心问题|Core skill','对应章节|Lessons'],[
   ['按步骤追踪变化的状态|Track changing state step by step',study('1.1','1.4')],
   ['枚举所有候选并检验条件|Enumerate and test every candidate',study('2.1','2.2')],
   ['用字典和集合做频数与查重|Count frequencies and track seen items',study('3.1','3.2')],
   ['排序并筛选最优候选|Sort and narrow down candidates',study('4.1','4.2')],
   ['提交官方评测与赛后复盘|Submit officially and review mocks',study('10.4')]]),
 '想做更多不带提示的真题，打开 **主页 → 课外真题**；准备练整场四小时节奏时，打开 **整卷限时模拟**，并预留赛后复盘时间。|For more unlabeled past problems, open **Home → Extra problems**. For a full four-hour simulation, open **Timed mock contests** and reserve time to review afterward.')
],Q('某题通过样例但一个自测失败。首先做什么？|A sample passes but a custom test fails. What should you do first?', ['手算并缩小失败输入|Check by hand and shrink the failure','换一门语言|Change language','重复提交同一份代码|Submit the same code again'],0,'先确认预期结果本身正确，再找第一次偏离手算的位置。|Check the expected result itself, then find the first point where the program goes wrong.'));
