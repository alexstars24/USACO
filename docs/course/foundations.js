import {L,S,Q,T,W,C,P} from './model.js';

L('0.1','读懂第一道题|Read your first problem',[
  S('这道题要你数什么？|What are you counting?',
    '四只水桶分别装了 2、5、3、5 升水。**有几只桶装了至少 3 升水？**\n\n先想一想，你的答案应该用“只”还是“升”作单位？\n\n每只符合要求的桶给答案加 1。那只刚好装了 3 升的桶也算吗？“至少”包括相等。先预测下面这行代码会打印什么，再点它旁边的 **运行**。|Four buckets hold 2, 5, 3 and 5 liters of water. **How many buckets hold at least 3 liters?**\n\nBefore you write any code, decide what unit belongs after your answer. Would you say “buckets” or “liters”?\n\nEach qualifying bucket adds one to the answer. Does the bucket with exactly 3 liters count? The words “at least” include equality. Predict the result, then click **Run** beside the example.',
    C('print(3 >= 3)','','True')),
  S('用手算清楚规则|Work out the rule by hand',
    '从左往右，每遇到一只符合条件的桶，就把计数加一。从 0 开始，因为还没检查任何桶。|Read from left to right. Add one each time a bucket qualifies. Start at zero because you have checked no buckets yet.',
    W(['读到|Amount','达到 3 升？|At least 3?','已数到|Count so far'],[[2,'否|No',0],[5,'是|Yes',1],[3,'是，恰好相等|Yes, exactly',2],[5,'是|Yes',3]]),
    '两只 5 升的桶要分别算。加上那只 3 升的桶，答案是 3。|Count the two 5-liter buckets separately. Together with the 3-liter bucket, that makes three.'),
  S('用 Python 核对|Check your answer in Python',
    '程序中的 `count` 就是表格最后一列。`>=` 表示“大于或等于”。点示例的 **运行**，把结果和最后一行比较。|Here `count` keeps the last column of the table. The comparison `>=` means “greater than or equal to.” Click **Run** and compare the result with the last row.',
    C('water = [2, 5, 3, 5]\ncount = 0\n\nfor amount in water:\n    if amount >= 3:\n        count += 1\n\nprint(count)','','3'),
    '如果第一只桶也装了 3 升，结果会怎样？先预测，再点 **试一试**，把示例复制到右边。把列表中的 2 改成 3，点右上方的 **运行**。|Suppose the first bucket also held 3 liters. Predict the new count. Click **Try** to copy the example to the editor. Change the 2 to a 3, then click **Run** above the editor.'),
  S('把一次手算变成一般任务|From one example to any input',
    '比赛时，系统会换一批数据检查你的程序。我们把题目给程序的数据叫**输入**，程序需要打印的结果叫**输出**。下一课会把水量和门槛都改为由程序读入。|In a contest, your program will be tested with different data. The data you receive is the **input**. The result you must print is the **output**. In the next lesson you’ll read both the amounts and the minimum instead of typing them into the code.',
    T(['角色|Role','在这道题里|In this problem'],[['输入|Input','各桶的水量、最低要求|Amounts and a minimum'],['规则|Rule','水量大于或等于最低要求就算一只|Count each amount at or above the minimum'],['输出|Output','符合要求的桶数|Number of qualifying buckets']]),
    '读英文题时，先找最后的问题，再回去看哪些条件限制了答案。`at least` 是至少，`more than` 是严格大于。|In an English statement, find the question first. Then read the conditions. Compare “at least” with “more than”: only the first includes equality.')
],Q('还是 2、5、3、5 升。这次问：装水超过 3 升的桶有几只？|Same 2, 5, 3, 5 liters. How many hold more than 3 liters?', ['1','2','3'],1,'超过 3 升不含 3 升。两只 5 升的桶各算一次。|More than 3 excludes 3 itself. Count both 5-liter buckets.'));

L('0.2','让程序读入数据|Read data into a program',[
  S('评测程序怎样和你交流？|How does the judge communicate?',
    '在 PyForge 里，你可能写过 `def count(items)`，然后由练习调用这个函数。这里需要交一份从头运行的程序。**评测程序**会送入文本，再检查你的程序打印了什么。|In PyForge you might have written `def count(items)` for a test to call. Here you submit a whole program. The **judge** sends text and checks what your program prints.',
    C('water = int(input())\nprint(water + 2)','5','7'),
    '点示例的“运行”看看。`input()` 取一行文本，`int` 把它转成整数。题目只要 7 时，打印 “Answer: 7” 就多了文字。|Run the example. `input()` reads one line of text; `int` turns it into an integer. If the problem asks for 7, printing “Answer: 7” adds unwanted text.'),
  S('一行里有几个数|Several numbers on one line',
    '第一行 `4 3` 表示有 4 只桶，至少装 3 升才计数。先把这行按空格分开，再把两段文字转成整数。|The first line `4 3` means four buckets with a minimum of three liters. Split the line, then turn both parts into integers.',
    W(['表达式|Expression','得到什么|Result'],[['line = input()', 'line = "4 3"'],['parts = line.split()', 'parts = ["4", "3"]'],['n, limit = map(int, parts)','n = 4, limit = 3']]),
    '`map(int, parts)` 让 `int` 依次处理每一段。左边写两个名字，就依次接收两个数。输入的数必须刚好有两个，否则两个名字就接不下或分不够。|`map(int, parts)` applies `int` to each piece. Two names on the left take two values in order. This assignment needs exactly two values. More or fewer will give an error.'),
  S('如果一行有很多个数呢？|What if a line has many numbers?',
    '第二行的水量是 `2 5 3 5`。如果不知道有几个数，就不方便给每个数单独起名。用 `list` 把转换后的整数收在一个列表里。|The next line contains `2 5 3 5`. We might not know how many numbers the line will contain, so separate names are awkward. Use `list` to collect the converted integers.',
    C('line = input()\nparts = line.split()\nwater = list(map(int, parts))\nprint(water)','2 5 3 5','[2, 5, 3, 5]'),
    '把前两行的表达式逐一代入第三行，就得到 `water = list(map(int, input().split()))`。每一层都和刚才做了同一件事。|Replace `parts` by `line.split()`, then replace `line` by `input()`. The condensed line is `water = list(map(int, input().split()))`. The steps stay the same.'),
  S('把两行连起来|Read the two lines in order',
    '第二行才是每只桶的水量。第一次调用 `input()` 会读走第一行，再调用一次就会读第二行。|The amounts are on line two. The first `input()` consumes line one, so the next call reads line two.',
    C('n, limit = map(int, input().split())\nwater = list(map(int, input().split()))\ncount = 0\nfor amount in water:\n    if amount >= limit:\n        count += 1\nprint(count)','4 3\n2 5 3 5','3'),
    '第一行给出的 `n` 告诉我们应该有几个数。这里 `for` 会逐个访问列表里的数，所以无需再用 `n` 控制循环。现在点 **试一试**，把程序和这两行输入一起放到右侧。|`n` tells us how many amounts to expect. The `for` loop already visits every item, so we do not need `n` to control it. Click **Try** now to put this program and both input lines on the right.'),
  S('如何测试自己的程序？|How do you test your own program?',
    '在右侧 **输入** 中找到刚才的两行数据。把第一行改为 `4 5`。现在问有几只桶装了至少 5 升。预测一下，再运行。|In **Input**, find the two lines you just copied. Change the first line to `4 5`. How many buckets hold at least 5 liters now? Predict, then run.',
    T(['操作|Action','使用的数据|Data used'],[['运行|Run','输入栏里的内容|Your Input tab'],['检查|Check','这道练习的多组本地测试|Several local tests for the exercise']]),
    '两只桶各装了 5 升，正确输出是 2。自测后点 **本课练习**。新题的编辑器从空白开始，输入栏已经放好样例。请写一个能处理其他输入的程序，再点 **检查**。|Two buckets hold 5 liters each. The output should be 2. After the quiz, open **Exercise**. Its editor starts blank with the sample in **Input**. Write a program that works for other inputs too, then click **Check**.')
],Q('输入共两行：第一行 `3`，第二行 `8 6 4`。调用两次 `input()`，第二次拿到什么？|The input has two lines: `3` and `8 6 4`. What does the second call to `input()` return?', ['8','"8 6 4"','[8, 6, 4]'],1,'一次取完整的一行，结果仍是字符串。拆分、转整数需要我们自己做。|One call returns a whole line as text. Splitting and converting are separate steps.'),'rain');
P('rain','低温记录|Cold readings','气象站记录了若干次温度。请数出有多少次温度严格低于给定的警戒值。相同温度可以出现多次。|Count readings strictly below a warning temperature. Equal readings can occur more than once.',
  '第一行是记录数 n 和警戒值 t，第二行有 n 个整数。1 ≤ n ≤ 1000，温度和 t 都在 −100 到 100 之间。输出一个整数，表示低于警戒值的次数。|Line one has the number n of readings and the threshold t. Line two has n integers. 1 ≤ n ≤ 1000; readings and t range from −100 to 100. Print the number below t.',
  [['5 3\n2 4 3 1 3',2],['1 -2\n-2',0],['4 0\n-1 -1 -2 0',3],['2 10\n1 2',2],['3 -10\n0 8 7',0]],
  ['恰好是警戒值时应该算吗？|Does a reading equal to the threshold count?', '每看过一次记录，想一想已经数到了多少次。|After each reading, what should the count mean?'],
  '开始时还没有读数符合条件。每检查一个温度，只有它比 t 小才多一次。样例中 2 和 1 符合，两个 3 都不算。循环结束时每条记录都恰好检查了一次。|Start with zero qualifying readings. Each temperature contributes one only if it is less than t. In the example, 2 and 1 count but neither 3 does. Each reading is checked exactly once.',
  `n, t = map(int, input().split())
values = list(map(int, input().split()))
count = 0
for value in values:
    if value < t:
        count += 1
print(count)`,{sample:'`5 3` 表示有 5 次读数，警戒值为 3。只有 2 和 1 低于 3，两个恰好等于 3 的读数都不算。|`5 3` means five readings and a threshold of 3. Only 2 and 1 are below 3. Neither copy of 3 counts.'});

L('0.3','把手算写成算法|Turn a hand calculation into an algorithm',[
  S('先解决一小件事|Start with a small case',
    '三只篮子分别装了 3、7、5 个苹果。只能选一只，想拿到最多的苹果。你可以一眼看出答案。换成一万只篮子，怎样把刚才做的事说清楚？|Three baskets contain 3, 7 and 5 apples. You may take just one. You can see the largest at a glance. How would you describe the same task for ten thousand baskets?',
    W(['新篮子|New basket','动作|Action','到目前最多|Best so far'],[[3,'先把第一只记下来|Keep the first one',3],[7,'7 比 3 大，改记 7|7 beats 3, replace it',7],[5,'5 比 7 小，保留 7|5 loses to 7, keep it',7]])),
  S('给记住的量取个名字|Name the information you keep',
    '把“看过的篮子中最多的苹果数”叫作 `best`。每看到一个新篮子，只需要比较新数与 `best`。这一套对任意合法输入都能执行的有限步骤，就叫作**算法**。|Call the largest amount seen so far `best`. Each new basket needs one comparison with `best`. A finite set of steps that solves the task for every allowed input is an **algorithm**.',
    C('baskets = [3, 7, 5]\nbest = baskets[0]\nfor value in baskets[1:]:\n    if value > best:\n        best = value\nprint(best)','','7'),
    '`baskets[1:]` 从第二项取到结尾，因为第一项已经记过。这里只处理至少有一只篮子的情况。|`baskets[1:]` starts with the second item because we already kept the first. Here we assume there is at least one basket.'),
  S('换一个要求，看看哪里要改|Change one requirement',
    '如果题目要的是篮子的位置，光记住 7 就不够了，还要知道它在哪里。题目从 1 开始编号，而列表从 0 开始。|If the question asks for a position, keeping 7 alone is not enough. We need to know where it appeared. The statement counts from 1; Python counts from 0.',
    T(['篮子编号|Basket number','Python 下标|Python index','苹果数|Apples'],[[1,0,3],[2,1,7],[3,2,5]]),
    '下标就是访问列表元素时方括号里的位置。这里 `baskets[1]` 对应第 2 只。|An index is the position inside the square brackets. `baskets[1]` refers to basket number 2.'),
 S('只记一个下标够吗？|Can one index tell us both things?',
 '换成四只篮子，苹果数为 `[3, 7, 5, 7]`。要报告第一只苹果最多的篮子。假设看到第二只时，我们只记下 `best_i = 1`。还能知道它有几个苹果吗？|Try four baskets with `[3, 7, 5, 7]` apples. We need the first basket with the most apples. After the second basket, suppose all we save is `best_i = 1`. Can we still find its apple count?',
 W(['i','比较|Compare','best_i','baskets[best_i]'],[[0,'起点|Start',0,3],[1,'7 > 3',1,7],[2,'5 < 7',1,7],[3,'7 = 7',1,7]]),
 '列表还在，`baskets[best_i]` 就是要比较的数量。最后一个 7 没有超过它，所以保留下标 1。输出时才加一，得到第 2 只篮子。|We still have the list, so `baskets[best_i]` gives the count to compare against. The final 7 does not beat it. Keep index 1. Add one only when reporting the basket number: 2.')
],Q('题目要第一只最大的篮子。若遇到与当前最大值相同的篮子怎么办？|We want the first largest basket. What should happen on a tie?', ['保留原位置|Keep the old position','换到新位置|Take the new one','停止检查|Stop searching'],0,'原位置更早。还要继续检查，因为后面可能有更大的篮子。|The current position is earlier. Continue looking because a larger value might still appear.'),'minimum');
P('minimum','最早的低点|First low','连续 n 天各记录一次水位。找出水位最低的那一天；若有多天并列，输出最早的一天。第一天编号为 1。|A river is measured once per day. Report the earliest day with the lowest reading. Days start at 1.',
 '第一行 n（1 到 10000），第二行 n 个整数，绝对值不超过一百万。输出一个天数编号。|Line one: n (1 to 10000). Line two: n integers between −1000000 and 1000000. Print one day number.',
 [['5\n7 3 5 3 8',2],['1\n8',1],['4\n0 0 0 0',1],['4\n3 2 1 -1',4],['3\n-5 -1 -5',1]],
 ['水位和日期，最后要交的是哪个？|Do you report the measurement or its day?', '记住某一天的下标，就能从列表中再查到它的水位。|An index lets you look up its water level again.'],
 '记住当前最低水位的下标。只有遇到更低的水位才替换，因而并列时保留第一次出现的位置。最后加一，把下标变回天数编号。|Keep the index of the lowest reading. Replace it only for a strictly lower value, preserving the first occurrence. Add one to convert the index to a day.',
 `n = int(input())
levels = list(map(int, input().split()))
best = 0
for i in range(1, n):
    if levels[i] < levels[best]:
        best = i
print(best + 1)`,{sample:'水位 3 在第 2 天、第 4 天各出现一次。题目问最早是哪一天，所以输出 2。|The lowest reading, 3, occurs on days 2 and 4. The question asks for the earlier day, so print 2.'});

L('0.4','程序要做多少次计算？|How much work is there?',[
 S('用次数比较两种方法|Count work before measuring time',
 '用 n 表示参加训练的人数。给每人发一张号码牌，需要走过 n 个人。如果要把每个人的成绩和所有人成绩各比一次呢？|Let n be the number of runners. Handing out one number per runner takes n visits. What if you compare each result with every result, including itself?',
 W(['人数 n|Runners n','发号码牌|Hand out numbers','逐一比较|All comparisons'],[[3,3,'3 × 3 = 9'],[10,10,100],[100,100,10000],['100,000','100,000','10,000,000,000']]),
 '第二种方法中，每个人都做 n 次比较。共有 n 个人，所以要做 n × n 次，写成 n²。|There are n comparisons per runner. Across n runners that makes n × n, written n².'),
 S('两段程序都有两个循环|Two loops in each program',
 '三位选手分别编号 0、1、2。第一段先点一次名，再点一次。第二段让每个人依次与所有人比较。先预测两个计数器的值。|Three runners are numbered 0, 1 and 2. First take attendance twice. Then pair each runner with everyone, including themselves. Predict both counts.',
 C('n = 3\nvisits = 0\nfor i in range(n):\n    visits += 1\nfor j in range(n):\n    visits += 1\n\npairs = 0\nfor i in range(n):\n    for j in range(n):\n        pairs += 1\nprint(visits, pairs)','','6 9'),
 '上面两个循环先后执行，次数相加：3 + 3。下面的 `for j` 缩进了一层，每换一个 i 都从头跑 3 次，所以是 3 × 3。把 n 改成 6，哪个计数会变成原来的四倍？|The first loops run one after the other: 3 + 3 visits. The indented `for j` starts over for each i, so we get 3 × 3 pairs. Change n to 6. Which count quadruples?'),
 S('给增长速度一个简写|A shorthand for growth',
 '人数翻倍时，发号码牌的工作量翻倍。逐一比较时，人数翻倍，每人要比的次数也翻倍，总量变成四倍。我们把工作量随输入规模增长的情况叫**时间复杂度**。\n\n用**大 O 记号**描述增长的上限。比如每人检查一次，共 n 次，就写 O(n)，读作“大 O 的 n”。|Double the number of runners. Handing out numbers costs twice as much work. For comparisons, both the runners and the comparisons per runner double, giving four times the work. **Time complexity** describes how work grows with input size.\n\nWe use **Big O notation** to describe an upper bound on that growth. One check per runner gives n checks, written O(n) and read “big O of n.”',
 T(['写法|Notation','增长方式|Growth','例子|Example'],[['O(1)','不随人数增长|Independent of n','读列表的第一项|Read the first item'],['O(n)','大约成正比|Roughly proportional','检查每一项|Check each item'],['O(n²)','与人数的平方同级|Quadratic growth','每人比较 n 次|n checks per person']]),
 '括号里写的是工作量随 n 增长的方式。比如 `O(1)` 表示工作量有固定上限。它可以是三次比较，只要不会因为 n 变大而增加。|Inside the parentheses is a growth rate. For example, `O(1)` means there is a fixed limit on the work. It can be three comparisons, as long as the count stays bounded as n grows.'),
 S('走两遍，为什么还是 O(n)？|Why are two passes still O(n)?',
 '同一批成绩，第一遍找最高分，第二遍数有几人并列第一。每遍都查看 n 个数，合计查看 2n 次。试着把人数从 4 改为 8。|Scan the results once for the highest score. Scan again to count how many runners share it. Each pass visits n entries, so you make 2n visits. Try increasing n from four to eight.',
 W(['n','两遍 · 2n|Two passes · 2n','每人和每人比 · n²|All comparisons · n²'],[[4,8,16],[8,16,64],[16,32,256]]),
 '两遍比一遍工作量多，但人数每翻倍，两者都只翻倍。用 O 记号描述增长的上限时，可以忽略固定倍数，所以这里都写作 O(n)。最后一列每次变为四倍，写作 O(n²)。|Two passes take more work than one. But doubling n doubles the work in both cases. Big O describes an upper bound on growth and leaves out constant factors, so both are O(n). The last column quadruples instead: O(n²).'),
 S('再看题面给的上限|Use the largest allowed input',
 '题目中的 `1 ≤ n ≤ 100` 是限制条件，说明 n 最小为 1，最大为 100。即使样例很小，我们也要考虑最大的合法输入。|A constraint such as `1 ≤ n ≤ 100` tells us the smallest and largest allowed n. Even if the sample is tiny, plan for the largest legal input.',
 T(['n 的上限|Max n','n² 次比较|n² checks','下一步|Next move'],[[100,'10,000','可以尝试|Worth trying'],['100,000','10,000,000,000','先找重复计算|Look for duplicate work']]),
 '一次操作可能只是加法，也可能是复制整个列表。次数用来筛选方案，不能直接换算成固定秒数。|An operation might add two numbers or copy a whole list. Counts help compare plans; they do not translate directly into seconds.')
],Q('把 n 从 100 改成 300，恰好 n² 次检查会变成原来的几倍？|If n grows from 100 to 300, how many times as many checks does n² give?', ['3','6','9'],2,'(3n)² = 3 × 3 × n²。两个方向的次数都变为原来的三倍。|(3n)² = 3 × 3 × n². Each of the two factors triples.'));

L('0.5','程序需要记住多少东西？|What must the program remember?',[
 S('求总数需要保存每一项吗？|Does a total need every value?',
 '每天送来一条记录，最后只问总量。我们可以保存全部记录再求和，也可以每来一条就把它加入总数。|One reading arrives per day. Only the total is needed at the end. We can keep every value and add later, or add each value as it arrives.',
 W(['读入|Read','保存全部|Keep all','只留累计值|Running total'],[[4,'[4]',4],[2,'[4, 2]',6],[7,'[4, 2, 7]',13]]),
 '两种方法最后都得到 13。只存总数的代价是，事后无法单独查出第二天的记录。|Both give 13. Keeping only the total means we can no longer look up day two.'),
 S('数一数同时需要的存储位置|Count storage needed at the same time',
 '算法需要的存储量随输入规模怎样增长，叫作**空间复杂度**。这里先假设每条记录和总数都能用大小固定的整数保存。|**Space complexity** describes how storage grows with input size. For this comparison, assume each reading and total fits in a fixed-size integer.',
 C('n = int(input())\ntotal = 0\nfor day in range(n):\n    value = int(input())\n    total += value\nprint(total)','3\n4\n2\n7','13'),
 '每行一个数时，`value` 每轮被替换，始终只留几个数，额外空间是 O(1)。如果保存全部 n 条记录，列表需要 O(n) 空间。|With one reading per line, `value` is replaced each time. Only a few numbers remain, O(1) extra space. Keeping a list of all n readings takes O(n) space.'),
 S('复制的列表有多长？|How much does a slice store?',
 '回到 0.3 的 `baskets[1:]`。我们只想跳过第一只篮子。运行循环之前，Python 要先算出切片。下面两次打印的结果相同吗？|Recall `baskets[1:]` in 0.3. We only wanted to skip the first basket. Python has to build that slice before the loop starts. Will these two loops print the same values?',
 C('baskets = [3, 7, 5]\nfor value in baskets[1:]:\n    print(value)\n\nfor i in range(1, len(baskets)):\n    print(baskets[i])','','7\n5\n7\n5'),
 '第一种先建一个有两个位置的新列表 `[7, 5]`。有 n 只篮子时，新列表就要 n−1 个位置。第二种只让下标依次取 1、2，直接读原列表。两种都读了 n−1 个值，但只有第一种需要把它们同时存入另一个列表。|The first loop makes a new list, `[7, 5]`, with two slots. For n baskets it needs n−1 slots. The second loop takes indices 1 and 2 in turn and reads the original list. Both visit n−1 values. Only the first stores all of them in another list at once.'),
 S('先说清在计算哪一部分|State what is included',
 '如果输入本来就在 `values` 列表里，整个程序仍需 O(n) 存储。不过，在已有列表上找最大值只新增一个记录，所以这一步只需 O(1) **额外空间**。|If the input already sits in a list called `values`, the program still uses O(n) storage. Finding the maximum in that list adds only one running value, so this step needs O(1) **extra space**.',
 T(['操作|Operation','新增存储|Extra space'],[['values[0]','O(1)'],['values[:]','O(n)']]),
 '第二行的切片会新建一个列表，把所有元素的引用复制过去。|The slice in the second row makes a new list and copies a reference to every item.')
],Q('有 n 条读数。若要保存相邻两天的差值，存下全部 n−1 个差值需要多少空间？|For n readings, how much space holds all n−1 differences between neighbors?', ['O(1)','O(n)','O(n²)'],1,'每增加一天，只多一个差值。n−1 和 n 的增长速度一样。|Each extra day adds just one difference. The growth of n−1 is linear.'));

L('0.6','怎样说明做法一定正确？|Why does a method always work?',[
 S('通过样例说明了什么？|What does a passing sample show?',
 '要求一个非空列表里的最大数。有人建议直接取最后一个。对 `[2, 5, 9]` 的确会得到 9，可题目没有保证数字按顺序排列。|We need the largest number in a nonempty list. Taking the last number works for `[2, 5, 9]`. The statement never promises the list is in order.',
 T(['输入|Input','最后一项|Last item','真正最大值|Maximum'],[['2, 5, 9',9,9],['9, 2, 5',5,9]]),
 '样例只验证了这一次。要说明方法对每一次都有效，就需要一个覆盖所有合法输入的理由。|A sample checks one case. To justify the method we need an argument covering every allowed input.'),
 S('丢掉前面的数，为什么还能比较？|Why is one comparison enough?',
 '已经读过 `[9, 2, 5]`，记下 `best = 9`。先别管第四个数是多少。它要成为新的最大值，至少得超过谁？先试 7，再把第四个数换成 12。|We have read `[9, 2, 5]` and kept `best = 9`. Which value must the fourth number beat to set a new record? Try 7, then replace that fourth number with 12.',
 W(['第四个数|Fourth value','比较|Compare','新的最大值|New maximum'],[[7,'7 < 9',9],[12,'12 > 9',12],[9,'9 = 9',9]]),
 '若第四个数超过 9，它一定也超过之前的 2 和 5，因为它们都不超过 9。若它没超过 9，9 仍是最大值。这里用到一个前提：之前保存的 9 确实是前三个数的最大值。怎样保证每一步都有这个前提？|A number above 9 also beats 2 and 5 because neither exceeds 9. Otherwise 9 stays largest. This reasoning depends on one fact: 9 really was the largest of the first three. How can we guarantee that at every step?'),
 S('先说自己一直记对了什么|State what stays true',
 '回到逐个比较的方法。我们想保证：检查完前 k 个数时，`best` 是这 k 个数里最大的。这里 k 只表示已经看了多少个数。|Return to the running maximum. The claim is: after k numbers, `best` is the largest of those k. Here k is simply how many numbers we have seen.',
 W(['阶段|Point','理由|Reason'],[['第一个数|First number','只有它可选，所以它就是最大值。|It is the only candidate, hence the largest.'],['新数更大|New value is larger','它也大于之前所有数，替换 best。|It beats all earlier values, so replace best.'],['新数不更大|New value is no larger','旧 best 仍不小于任何数，保留它。|The old best still covers every value.']]),
 '初始时成立。之后无论新数怎样，以上两种情况总会发生一种，所以每一步结束时这句话都成立。|It holds initially. Every new number falls into one of the last two rows, so the claim survives every step.'),
 S('把最后一步接回题目|Connect the last step to the goal',
 '最后 k 等于列表长度。此时“前 k 个数中最大”正好就是“整个列表中最大”。到这里，推理才解释了程序为什么返回题目所求的结果。|At the end k equals the length. The largest of the first k is now the largest of the entire list. This last connection shows why the returned value answers the question.',
 T(['自己检查|Check your argument','要问的问题|Question'],[['开始|Start','第一步成立吗？|Is the claim initially true?'],['继续|Continue','每一种新情况都能保持它吗？|Does every new case preserve it?'],['结束|Finish','最后它就是要求的答案吗？|Does it imply the requested result?']]))
],Q('求最大值时把 `best` 初始设为 0。题目允许负数，什么情况下会出错？|Starting the maximum at 0, which input exposes a mistake if negatives are allowed?', ['[-5, -2]','[0, -2]','[2, -2]'],0,'全为负数时 0 始终不会被替换。它甚至不在输入里。用第一个数初始化就避免了这个问题。|With all negatives, 0 is never replaced and is not even an input value. Start with the first value.'));

L('0.7','用一个反例找到漏洞|Find a counterexample',[
 S('找出能推翻猜想的输入|Look for an input that breaks the claim',
 '要判断一列数字是否从小到大排列，允许相等。有人说，只要首项不大于末项就行。要推翻这个判断，只需要找到一个合法输入，让它判断错。这样的输入叫**反例**。|A list should increase from left to right, with ties allowed. Someone suggests checking only that the first item is at most the last. One legal input that fools the test is enough to disprove it. That input is a **counterexample**.',
 W(['试一试|Try','首尾判断|Ends test','实际顺序|Actual order'],[['[1, 3]','通过|Pass','正确|Ordered'],['[1, 4, 3]','通过|Pass','4 到 3 下降了|Drops from 4 to 3']]),
 '只有两个数时，首尾已经覆盖整列。加入第三个，就可以把错误藏在中间。|With two entries the ends cover everything. A third lets us hide a mistake in the middle.'),
 S('找出第一次不一致|Find the first disagreement',
 '先不用程序，写下正确输出。再逐行跟踪程序，找它第一次偏离手算的地方。用尽量短的反例，能少看很多无关步骤。|Write the correct answer by hand. Follow the program until its behavior first disagrees. A short counterexample keeps unrelated steps out of the way.',
 C('a = [1, 4, 3]\nprint(a[0] <= a[-1])','','True'),
 '程序打印了 True，因为根本没看中间的 4。这样就把问题定位到了判断条件，而非读入。|The program prints True because it never looked at the 4. That locates the fault in the condition rather than the input.'),
 S('再检查边界|Check the edges',
 '**边界情况**指规则刚好发生变化，或数据刚好取到允许极限的情况。每一道题都可以从自己的条件中找测试。|A **boundary case** sits where a rule changes or an allowed limit is reached. Derive tests from the statement itself.',
 T(['条件|Condition','值得检查|Useful tests'],[['至少 3|At least 3','2, 3, 4'],['允许相等|Ties allowed','[2, 2]'],['至少一项|At least one entry','[7]']])),
 S('哪一行做错了决定？|Which line makes the wrong decision?',
 '分数至少为 7 就算通过。这段程序有一个错误。我们只给它一份成绩 7，正确的通过人数应该是 1。\n\n点 **试一试**，再点编辑器上方的 **逐行**。高亮表示这一行还没执行。点 **下一步**，直到第 4 行高亮。对照 `score` 和 `limit`，先猜下一步会不会进入第 5 行。|A score of at least 7 passes. This program has a bug. We give it just one score, 7, so the correct count is 1.\n\nChoose **Try**, then **Step** above the editor. The highlighted line is about to run. Click **Next** until line 4 is highlighted. Look at `score` and `limit`. Will line 5 run next?',
 C('limit = 7\ncount = 0\nfor score in [7]:\n    if score > limit:\n        count += 1\nprint(count)','','0'),
 '程序跳过了第 5 行，因为 `7 > 7` 不成立。把条件改成 `>=`，再运行。做练习时，若 **检查** 失败，可以点 **用这个输入再试**，用同样的方法定位分歧。|Line 5 is skipped because `7 > 7` is false. Change the comparison to `>=` and run again. When **Check** fails on an exercise, choose **Use failing input** and trace that case the same way.')
],Q('要求严格递增，即每一项都大于前一项。哪个例子能区分 `<` 与 `<=`？|For strictly increasing values, which test separates `<` from `<=`?', ['[2, 4]','[4, 2]','[4, 4]'],2,'只有相等时这两个比较才给出不同结果。|Only equality makes these comparisons disagree.'),'order');
P('order','上坡记录|Uphill','一条线路有 n 个高度记录。若从第二个位置开始，每个位置都不低于前一个位置，输出 YES，否则输出 NO。|A route has n recorded heights. Print YES if every height after the first is at least the previous height. Otherwise print NO.',
 '第一行是 n（1 到 10000），第二行是 n 个整数，高度在 0 到 9000 之间。仅输出 YES 或 NO。|Line one is n (1 to 10000); line two has n integer heights from 0 to 9000. Output YES or NO.',
 [['4\n2 2 5 9','YES'],['1\n9','YES'],['3\n2 9 3','NO'],['2\n3 1','NO'],['3\n4 4 4','YES'],['4\n1 2 3 2','NO']],
 ['首尾正确时，中间还会发生什么？|If the endpoints look right, what can happen in between?', '一处下降就足以决定结果。|One drop is enough to determine the result.'],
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
 S('一道题会运行很多次|One problem, many runs',
 '评测程序会用不同的输入分别运行你的代码。一次单独评测的输入叫一个**测试点**。题目的 **Scoring** 部分有时会保证，某几个测试点的条件比完整题目更简单。|A judge runs your program several times with different inputs. Each run is graded separately. The **Scoring** section may promise simpler conditions for certain numbered inputs.',
 T(['假设的评分说明|Illustrative scoring','保证|Guarantee'],[['测试点 1–3|Tests 1–3','n ≤ 100'],['测试点 4–10|Tests 4–10','n ≤ 100,000']]),
 '假设各点分值相同，通过前三个就能拿到这道题的 30%。这就是部分分。真实比赛要读当题的评分说明。|With equal weights, the first three earn 30% of this problem. This is partial credit. Always read the actual scoring notes.'),
 S('给较小的输入一个完整办法|Make the smaller version correct',
 '假设要在 n 个价钱中找两个不同位置，使两数之和刚好是 10。先把所有位置对都试一次。100 个数最多尝试 100 × 100 次，足够小。|Suppose you need two different price positions that sum to 10. First try every pair. With 100 prices, at most 100 × 100 attempts is a small amount of work.',
 C('prices = [6, 7, 4]\nfound = False\nfor i in range(len(prices)):\n    for j in range(len(prices)):\n        if i != j and prices[i] + prices[j] == 10:\n            found = True\nprint(found)','','True'),
 '这份算法也能得到大数据的正确答案，但可能来不及算完。小数据分来自真正解对了受限问题。|This algorithm is correct on larger inputs too, but may take too long. The smaller cases are earned by solving a real restricted problem.'),
 S('再决定是否继续优化|Decide whether to improve it',
 '把当前能工作的版本保存好。问自己：限制放宽之后，最先变得昂贵的是哪一步？这里，给每个数再扫一遍列表很费时。以后会学怎样记住查过的信息。|Save the working version. Which step becomes expensive when the limit increases? Here it is scanning the entire list for every price. Later we will learn how to remember what we saw.',
 T(['剩余时间内|With time left','可选行动|Possible action'],[['已经想到怎样改快|You have a faster plan','先在小例子上与旧版核对|Compare it to the old version on small inputs'],['另一题有把握|Another problem is within reach','先去做另一题|Work on the other problem first']])),
 S('同一次运行要算几组？|How many answers in one run?',
 '有些题的第一行会写 `T`，表示这一次输入里有几组独立的数据。比如每组给出一行分数，问其中有几人达到 7 分。下面的表就是一次运行收到的全部输入。|Some problems start with a number `T`. It tells you how many separate cases to solve **in this run**. Suppose each case gives a row of scores. Count how many reach 7 in each row. The table shows the entire input for one run.',
 W(['输入行|Input line','含义|Meaning','打印什么？|What to print'],[['2','接下来有两组|Two cases follow','—'],['7 6 8','第一组|First case','2'],['4 5','第二组|Second case','0']]),
 '第一行的 2 只告诉你要处理几组。第二行和第三行各要一个答案。两行都对，这次运行才算通过。|The first 2 tells you how many cases to process. Each of the next two lines needs its own answer. Both answers must be correct for this input to pass.'),
 S('第二组从哪里开始计数？|Where does the second count start?',
 '第一组有两人通过。到了第二组，还没看任何分数，所以计数要回到 0。外层循环每次读一组；内层循环逐个查看这一组的分数。|Two people pass in the first case. At the start of the second, we have checked none of its scores. Reset the count to zero. The outer loop reads one case at a time. The inner loop visits the scores in that case.',
 C('t = int(input())\nfor case in range(t):\n    scores = list(map(int, input().split()))\n    count = 0\n    for score in scores:\n        if score >= 7:\n            count += 1\n    print(count)','2\n7 6 8\n4 5','2\n0'),
 '为什么 `print` 和 `count = 0` 对齐？这一组的分数全部看完，就打印一次。点 **试一试**，把 `count = 0` 移到外层循环之前，预测第二个答案再运行。|Why does `print` line up with `count = 0`? Each case needs exactly one answer, after all its scores have been checked. Choose **Try**. Move `count = 0` before the outer loop. Predict the second answer, then run.')
],Q('12 个等分测试点中有 4 个保证 n ≤ 50。你的程序只通过这 4 个，拿到本题的多少？|Of 12 equal tests, four guarantee n ≤ 50. If only those four pass, what fraction do you earn?', ['1/4','1/3','全部|All'],1,'4 ÷ 12 = 1/3。知道小数据组的范围有助于合理分配时间。|4 ÷ 12 = 1/3. Knowing the smaller group helps you budget time.'));

const study=(lesson,end)=>({lesson,label:end?`${lesson}–${end}`:lesson});
L('0.9','在限时内安排三道题|Plan a timed contest',[
 S('先看一圈，再决定从哪题开始|Read before choosing a starting point',
 '模拟时会同时看到三道题。先用自己的话各说一遍“给我什么，要我求什么”，再看数据范围。下面是一份假想的草稿。|A mock presents three problems together. Restate the inputs and goals, then inspect the constraints. Here is one possible set of notes.',
 T(['题目|Problem','当前把握|What I know'],[['A','有想法，还无法说明为什么对|An idea, but no justification yet'],['B','能直接写，边界也清楚|Ready to implement and test'],['C','会做前几组小数据|Can solve the small cases']]),
 '可以先写 B。它的把握来自你能说清每一步，而非它在题单中的位置。|Starting with B is reasonable. Confidence comes from understanding the steps, not the problem number.'),
 S('什么情况值得暂时换题？|When should you switch?',
 '如果你正在检验一个新猜想，可以继续。如果十几分钟里反复改同一行，却说不出它哪里错了，先记下卡点，去做另一道更有把握的题。|Keep going when you are testing a new idea. If you have spent a while changing the same line without explaining the error, note the obstacle and try a more promising task.',
 W(['提交前|Before submitting','检查|Question'],[['输入|Input','能读完所有行吗？|Can I read every line?'],['输出|Output','是否只打印要求的结果？|Only the requested result?'],['测试|Tests','最小情况、相等、最大规模呢？|Smallest case, ties and maximum size?']]),
 '提交就是把代码交给评测程序。网站的本地检查只覆盖自编测试。做往届题时，还要在官方题库核对正式测试结果。|Submitting sends your program to a judge. Local checks here use original examples. For past problems, also check the official practice judge.'),
 S('把练习和正式比赛分开|Separate study and competition',
 '限时模拟会关闭提示。准备好一段连续的时间，从读题到提交都自己做。模拟后先找出哪一步出了问题，再看题解。|Mocks hide hints. Set aside uninterrupted time and do everything from reading to submitting on your own. Locate the first difficulty before opening the analysis.',
 T(['场景|Setting','行动|Action'],[['平时|Study','练习后可以查看分层提示与题解|Use hints and explanations after attempting'],['正式比赛|Live contest','关闭本站和 AI，遵守当场官方规则|Close this site and AI tools. Follow official rules']]),
 '正式比赛前提前检查账号、编程环境和官方规则。比赛时间、允许使用的资源和评分方式以当场公告为准。|Before a live contest, check your account, editor and the current official rules, including time, allowed resources and scoring.'),
 S('做完一道题后，怎样决定下一步？|When are you ready to move on?',
 '接下来按章节顺序学。遇到已经熟悉的内容，可以先点 **本课练习**，关掉示例，从空白写起。想一想：换一组输入，我能解释每一步为什么仍然成立吗？|Follow the chapters in order. When a topic looks familiar, open **Exercise** first. Start with a blank editor and keep the example closed. Could you explain why each step still works on different inputs?',
 T(['这次做题时|On this attempt','接下来|Next step'],[['能独立写出并解释|You solved it and can explain why','继续下一课|Continue to the next lesson'],['知道怎么做，卡在语法上|You know the plan but lack the syntax','只查那条语法，再接着写|Look up just that syntax and keep writing'],['看过提示才想到办法|You needed a hint for the key idea','隔一段时间从空白重做|Return later and solve it from blank']]),
 '只要还能想到一个值得检验的新例子，就先试它。如果一直在重复同一个想法，打开第一条提示。看出下一步就关掉提示，自己写下去。|If you can still think of a new example to test, try it. If you keep repeating the same idea, open one hint. Close it as soon as you see a next step and continue on your own.'),
 S('首场比赛前，先练什么？|What should you practice first?',
 '通过 1.4 的练习后，点 **试一道新题**。这次没有章节名提示你用哪种方法。先自己编一组输入，手算答案，再写程序。做完后，用下表找出值得回去补的课。|After passing the exercise in 1.4, choose **Try an unseen problem**. This time no chapter title suggests a method. Work out an input of your own by hand before coding. Use the table to decide what to study next.',
 T(['我想弄清楚|My question','从这里开始|Start here'],[
   ['每一步之后，哪些量变了？|What changes after each action?',study('1.1','1.4')],
   ['怎样保证每一种选择都试过？|Have I tried every choice?',study('2.1','2.2')],
   ['相同的东西出现多次，怎样计数？|How do I count repeated values?',study('3.1','3.2')],
   ['哪些数值值得检查？|Which values are worth checking?',study('4.1','4.2')],
   ['怎样提交和复盘？|How do I submit and review?',study('10.4')]]),
 '时间有限时，优先练表中的课。部分课内练习就是 USACO 真题。想额外做一道，可以到 **主页** → **课外真题**。要练整场比赛，就在 **整卷限时模拟** 选一套没见过的卷，另留时间订正。|If time is short, prioritize the lessons above. Some exercises are past USACO problems. For another one, choose **Home** → **Extra problems**. For a full paper, use **Timed mock contests** and set aside time to review it.')
],Q('某题通过样例但一个自测失败。首先做什么？|A sample passes but a custom test fails. What should you do first?', ['手算并缩小失败输入|Check by hand and shrink the failure','换一门语言|Change language','重复提交同一份代码|Submit the same code again'],0,'先确认预期结果本身正确，再找第一次偏离手算的位置。|Check the expected result itself, then find the first point where the program goes wrong.'));
