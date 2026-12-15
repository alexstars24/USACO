import {L,S,Q,C,T,W} from './model.js';

// 1. Simulation
L('1.1','逐条执行规则|Follow the rules in order',[
 S('水箱里还剩多少水？|How much water is left?',
 '一个水箱最多装 8 升，现在有 6 升。先倒入 5 升，溢出的水流走。然后取走 4 升。\n\n如果把两个变化合起来，6 + 5 − 4 = 7。但装满时溢出的水已经流走了。试着只算第一步，再算第二步。|A tank holds at most 8 liters. It starts with 6. Add 5 liters, let any overflow drain away, then remove 4.\n\nCombining the changes gives 6 + 5 − 4 = 7. But some of that water has already spilled. Work out the first step on its own before doing the second.',
 W(['操作|Action','计算|Calculation','实际水量|Water left'],[['开始|Start','',6],['加入 5|Add 5','6 + 5 = 11 → 8',8],['取走 4|Remove 4','8 − 4 = 4',4]])),
 S('下一步需要知道什么？|What does the next step need?',
 '取水时，只要知道当时有 8 升就够了。之前溢出了多少并不影响下一步。我们给“继续操作所需的当前信息”取个名字，叫**状态**。这里用一个数 `water` 表示状态。\n\n按原顺序对状态做每一次修改，这种解题方法叫**模拟**。|To remove water we only need to know that 8 liters are present. The amount lost earlier no longer matters. The information you keep so you can perform the next action is the **state**. Here one number, `water`, is enough.\n\nFollowing the actions in order and updating that state is called **simulation**.',
 C('water = 6\ncapacity = 8\nfor change in [5, -4]:\n    water += change\n    water = min(water, capacity)\n    print(water)','','8\n4'),
 '`min` 留下两个数中较小的那个。这里保证不会取走比现有水量更多的水。把两个操作交换，预测输出，再运行。|`min` keeps the smaller of the two numbers. Here we are guaranteed never to remove more than is present. Swap the actions and predict the output before running it.')
],Q('如果还要输出总共溢出多少，除了当前水量，需要另记什么？|If we also need the total spilled, what else should we keep?', ['上一次操作|The last action','每次超出容量的部分之和|The sum of the excess at each fill','历史最高水量|The highest level'],1,'每次截到容量之前累加多出来的部分。截过之后就看不出溢出了多少。|Add the excess before capping the level. Once capped, the amount lost is no longer visible.'),'battery');

L('1.2','同时修改两个数|Change two values together',[
 S('一次到底能倒多少？|How much can you pour?',
 'A 桶有 7 升，B 桶有 4 升且容量为 9 升。从 A 尽量往 B 倒。先只看 A，最多倒 7 升。再只看 B，还能装 9 − 4 = 5 升。\n\n两个限制要同时满足，所以最多能倒 5 升。|Bucket A contains 7 liters. B contains 4 and can hold 9. Pour as much as possible from A into B. Looking at A alone, you can pour at most 7. Looking at B alone, it can take 9 − 4 = 5.\n\nBoth limits must hold at once. You can pour 5 liters.',
 T(['A','B','能倒的量|Can pour'],[[7,4,'min(7, 5) = 5'],[2,4,'min(2, 5) = 2'],[2,9,'min(2, 0) = 0']])),
 S('先算出同一个转移量|Compute the transfer once',
 'A 减少多少，B 就增加多少。若先改 A，再用变化后的 A 去计算 B，你其实是在计算另一次倒水。先把这一次的量存在 `moved` 里。|Whatever leaves A enters B. If you change A and then use its new value to calculate the gain for B, you are calculating a different pour. Save this pour in `moved` first.',
 C('a = 7\nb = 4\nmoved = min(a, 9 - b)\na -= moved\nb += moved\nprint(a, b)','','2 9'),
 '倒之前一共 11 升，倒之后仍是 11 升。试试把 B 的初始水量改成 9；两只桶都应该保持原样。|The total is 11 both before and after. Start B at 9 instead. Both amounts should stay the same.')
],Q('A 有 3 升水。B 的容量是 9 升，已有 1 升。从 A 往 B 尽量多倒。最后 A、B 各有几升？|A has 3 liters. B holds up to 9 and has 1. Pour as much as possible from A into B. How much is in A and B now?', ['0, 4','0, 9','3, 4'],0,'B 有 8 升空位，但 A 只能给 3 升。|There is room for 8, but A can supply only 3.'));

L('1.3','所有位置一起变化|Update all positions at once',[
 S('第二盏灯应该看到哪个值？|Which value does the next lamp see?',
 '三盏灯用 `1` 表示亮，`0` 表示灭。每秒开始时，每盏灯记住左边那盏灯的状态，随后一起变成记住的状态。最左边的灯每次都熄灭。\n\n从 `1 0 0` 出发，第一秒后应该是 `0 1 0`。如果先把第一盏改成 0，第二盏再去看它，就会得到 0。|Three lamps use `1` for on and `0` for off. At the start of each second each lamp reads the lamp on its left, then all adopt what they read. The leftmost lamp always turns off.\n\nStarting at `1 0 0`, we expect `0 1 0` after a second. If we turn the first lamp off before the second one looks, the second lamp sees 0.',
 T(['位置|Index','读旧的一行|Read old row','写入新的一行|Write new row'],[[0,'无左邻|No neighbor',0],[1,'old[0]',1],[2,'old[1]',0]])),
 S('同一秒里，哪一行可以读？|Which row can we read?',
 '从 `[1, 0, 0]` 开始。假如从左向右改原列表，写完第一个 0 后，第二盏灯就读不到原来的 1 了。单独开一个空列表来收集结果，原来的一行先保留。写下每一步结束后的两个列表。|Start at `[1, 0, 0]`. Overwriting the first light with 0 would erase the 1 needed by the second light. Keep the old list intact and collect the answers in an empty list. Predict both lists after each step.',
 W(['动作|Action','lights','new'],[['开始|Start','[1, 0, 0]','[]'],['最左边熄灭|First turns off','[1, 0, 0]','[0]'],['读 `lights[0]`|Read `lights[0]`','[1, 0, 0]','[0, 1]'],['读 `lights[1]`|Read `lights[1]`','[1, 0, 0]','[0, 1, 0]']]),
 '到最后一行才可以换成 `lights = new`。下一秒，哪一盏灯会读到这个 1？|Only now can we set `lights = new`. Which light will read that 1 in the next second?'),
 S('分开读和写|Read from one list, write to another',
 '先把第一盏的结果放入新列表。其余位置 i 读取旧列表的 i−1。整行写完才用它替换旧行。|Start a fresh list with the answer for the first lamp. For every other position i, read i−1 in the old list. Replace the old list only after the new row is complete.',
 C('lights = [1, 0, 0]\nfor second in range(2):\n    new = [0]\n    for i in range(1, len(lights)):\n        new.append(lights[i - 1])\n    lights = new\n    print(lights)','','[0, 1, 0]\n[0, 0, 1]'),
 '`new = lights` 只会让两个名字指向同一张列表。要单独保存结果，用新列表，或者用 `lights.copy()` 复制这一行的数。|`new = lights` would give the same list a second name. To keep the results separate, create a new list or use `lights.copy()` to copy this row of numbers.')
],Q('灯的初始状态是 `1 1 0 1`。最左一盏熄灭，其余同时变成左邻原来的状态。一秒后是什么？|Start at `1 1 0 1`. The first light turns off. All others copy their left neighbor’s old value at the same time. What is the new row?', ['0 0 0 0','0 1 0 1','0 1 1 0'],2,'第一位是 0，其余三位依次读取原来的前三位。|Write 0 first, then the original first three values.'),'lamps');

L('1.4','起点未知时怎么办？|Try an unknown starting position',[
 S('交换后，标记去了哪儿？|Where did the marker go?',
 '桌上有三个位置，编号从 1 到 3，每个盖着一个杯子。标记在其中一只杯子下，跟着杯子移动。交换位置 1 和 3 的杯子。如果标记从 1 出发，它就到了 3；从 2 出发，它还在 2。\n\n我们只关心标记。记下标记所在的位置比记录三只杯子的身份更简单。|Three positions numbered 1 to 3 each hold a cup. A marker moves with one cup. Swap the cups at 1 and 3. If the marker started at 1, it moves to 3. If it started at 2, it stays there.\n\nWe care only about the marker. It is enough to track its position instead of the identities of all three cups.',
 T(['原位置|Before','交换 1 和 3|Swap 1 and 3','再交换 2 和 3|Then swap 2 and 3'],[[1,3,2],[2,2,3],[3,1,1]])),
 S('怎样记下一次交换？|How do we store a swap?',
 '交换 1 和 3 是一个动作，需要两个位置。把它们写成一个元组 `(1, 3)`。第二次交换是 `(2, 3)`。列表 `swaps` 按发生的顺序存这两个动作。|Swapping 1 and 3 is one action with two positions. Store them together as a tuple, `(1, 3)`. The second swap is `(2, 3)`. The list `swaps` keeps these actions in order.',
 C('swaps = [(1, 3), (2, 3)]\nfor pair in swaps:\n    a, b = pair\n    print(a, b)','','1 3\n2 3'),
 '第一轮 `pair` 是 `(1, 3)`，所以 a 是 1，b 是 3。第二轮呢？把前两行循环代码合起来写成 `for a, b in swaps:`，Python 每次取出一对数就直接分给 a 和 b。下一页用这个写法。|On the first pass `pair` is `(1, 3)`, so a is 1 and b is 3. What are they on the next pass? We can combine the loop header and the assignment into `for a, b in swaps:`. Python assigns each pair directly to a and b. We’ll use that form next.'),
 S('每种起点都重新模拟|Simulate each start from scratch',
 '只知道最后在 2？把表格最后一列等于 2 的那一行找出来。代码里每次给 `pos` 赋一个新起点，再重复相同的交换。|What if we know only that it ended at 2? Find the row whose last entry is 2. In code we give `pos` a fresh start for each row and repeat the same swaps.',
 C('swaps = [(1, 3), (2, 3)]\nfor start in range(1, 4):\n    pos = start\n    for a, b in swaps:\n        if pos == a:\n            pos = b\n        elif pos == b:\n            pos = a\n    if pos == 2:\n        print(start)','','1'),
 '这里用 `elif` 是因为一次交换最多移动标记一次。两个独立的 `if` 会让刚从 a 到 b 的标记立刻又回到 a。|`elif` matters: one swap moves the marker at most once. Two separate `if` statements could move it straight from a to b and back again.'),
 S('怎样把相同的交换再做一遍？|How can we replay the same swaps?',
 '如果交换记录来自输入，试完第一个起点，`input()` 就已经读到最后一行了。要让第二个起点也用上这些记录，我们可以先把每一行存成一对数。|Suppose the swaps come from the input. After trying the first start, `input()` would already be at the end. To replay the moves for a second start, first save each line as a pair of numbers.',
 C('n = int(input())\nswaps = []\nfor i in range(n):\n    a, b = map(int, input().split())\n    swaps.append((a, b))\n\nprint(swaps)\nfor a, b in swaps:\n    print(a, b)','2\n1 3\n2 3','[(1, 3), (2, 3)]\n1 3\n2 3'),
 '在 `append((a, b))` 中，内层括号把两个位置组成一个元组，外层括号用来调用 `append`。下面的循环每次取出一对，依次交给 a 和 b。列表还在，所以可以再走一遍。|In `append((a, b))`, the inner parentheses group two positions into a tuple. The outer ones call `append`. The last loop takes one pair at a time and assigns its values to a and b. The list is still there for another pass.')
],Q('有 s 个起点，每个要模拟 m 次交换。共检查几次交换？|For s starts and m swaps per start, how many swaps are examined?', ['s + m','s × m','m'],1,'表格有 s 行，每行做 m 步。|There are s rows and m steps per row.'),'marker');

// 2. Complete search
L('2.1','找出所有位置对|List every pair once',[
 S('两张票能选出几种组合？|How many pairs of tickets are there?',
 '三张票上的数分别是 2、2、5。要选两张不同的票，使和为 7。票的下标是 0、1、2。先在纸上列出所有下标对。\n\n如果 0 和 2 算过了，2 和 0 是同一对。可两张写着 2 的票是不同的票。|Three tickets read 2, 2 and 5. Pick two different tickets with sum 7. Their indices are 0, 1 and 2. List the possible pairs of indices on paper.\n\nPicking 2 then 0 is the same pair as 0 then 2. But the two tickets marked 2 are separate tickets.',
 W(['i','j','和|Sum'],[[0,1,4],[0,2,7],[1,2,7]])),
 S('固定较小的下标|Fix the smaller index',
 '一对不同的下标总有较小的一个。让它叫 i，另一个叫 j。选定 i 后，j 必须从 i+1 开始。这样不会用同一张票两次，也不会颠倒顺序再算一次。|Of two distinct indices, one must be smaller. Call that one i and the other j. Once i is fixed, start j at i+1. This rules out reusing a ticket and counting a reversed pair.',
 C('tickets = [2, 2, 5]\nn = len(tickets)\nfor i in range(n):\n    for j in range(i + 1, n):\n        if tickets[i] + tickets[j] == 7:\n            print(i, j)','','0 2\n1 2'),
 '这样把所有候选情况都列出并检查，叫作**完全搜索**。这里恰好打印两对。试着把第二张票改成 3，哪一对还在？|Listing and checking every candidate is called **complete search**. This program prints two pairs. If the second ticket changes to 3, which pair remains?'),
 S('一共会检查多少对？|How many pairs do we check?',
 '先暂时允许两种顺序。第一张可以选任意一张，共 n 种。第二张不能重复，所以还剩 n−1 种。每种第一张都有这么多选法，合起来就是 n(n−1) 种。|For a moment, allow both orders. There are n choices for the first ticket. We cannot reuse it, so n−1 remain for the second. Each first ticket offers this many choices, giving n(n−1) orders.',
 T(['三张票|Three tickets','这两种顺序算同一对|Two orders, one pair'],[['0, 1','(0, 1)  (1, 0)'],['0, 2','(0, 2)  (2, 0)'],['1, 2','(1, 2)  (2, 1)']]),
 '每一对在刚才的乘法里都算了两次。要求较小的下标在前，只剩一半，即 n(n−1)/2 对。它不超过 n²，所以用 O(n²) 估算。|Each pair appeared twice in our product. Putting the smaller index first leaves half: n(n−1)/2 pairs. This is bounded by n², giving an O(n²) estimate.')
],Q('四张票都写着 5。要选出和为 10 的两张，多少种？|All four tickets read 5. How many pairs sum to 10?', ['1','6','12'],1,'固定第一张有 3 种，再往后有 2、1、0 种。|Fixing each first ticket gives 3, 2, 1 and 0 choices.'),'pairs');

L('2.2','找出所有连续段|List every contiguous segment',[
 S('什么时候可以只取一个位置？|Can a segment contain one item?',
 '一排有 A、B、C 三盏灯。选一段相邻的灯拍照，至少选一盏。这样的连续部分叫**区间**。A 和 C 中间隔着 B，不能单独选 A 和 C。\n\n先选最左端 `l`，再选最右端 `r`，两端都算进去。只取一盏时两个端点相同。|Three lamps A, B and C stand in a row. Pick a continuous part of the row for a photo, with at least one lamp. This is a **contiguous segment**. You cannot pick just A and C because B lies between them.\n\nChoose a left endpoint `l` and a right endpoint `r`, including both ends. A single lamp has the same endpoint twice.',
 T(['l','可用的 r|Possible r','连续段|Segments'],[[0,'0, 1, 2','A, AB, ABC'],[1,'1, 2','B, BC'],[2,'2','C']])),
 S('为什么右边要加一？|Why add one to the right end?',
 '选下标 1 到 2，一共有 2 − 1 + 1 = 2 盏。Python 的切片不包含停止下标，所以要写 `row[1:3]` 才能保留位置 2。|Indices 1 through 2 contain 2 − 1 + 1 = 2 lamps. Python slicing leaves out the stop index. Use `row[1:3]` to keep index 2.',
 C('row = "ABC"\nn = len(row)\nfor l in range(n):\n    for r in range(l, n):\n        print(row[l:r + 1])','','A\nAB\nABC\nB\nBC\nC')),
 S('打印六段，要读几个字符？|How much gets copied?',
 '刚才的程序只打印六行。可复制 `"ABC"` 要读三个字符，复制 `"A"` 只要一个。按左端点分组，先算每一组实际要复制的字符数。|The last program prints six lines. Copying `"ABC"` takes three characters, while `"A"` takes one. Group the slices by their starting index. How many characters does each group copy?',
 W(['起点|Start','切片|Slices','复制的字符数|Characters copied'],[[0,'A, AB, ABC','1 + 2 + 3 = 6'],[1,'B, BC','1 + 2 = 3'],[2,'C','1']]),
 '共复制 10 个字符。仅数循环次数会漏掉这部分工作。对于长度为 n 的一行，不必算出精确总数也能判断是否太慢：先估计最多有几段，再估计每段最多要读多少项。|That is 10 characters for six slices. Counting only the loop iterations misses this work. For a row of length n, we can estimate the total without finding an exact formula. How many segments could there be at most? How long could each one be?'),
 S('算上检查每段的花费|Count the work inside a segment',
 '有至多 n² 对端点。如果每段都逐项查看，检查一段最多读 n 个值。总次数上界就是 n² × n = n³，写作 O(n³)。复制一个长切片也要逐项复制。|There are at most n² endpoint pairs. Scanning one segment looks at up to n items. This bounds the total by n² × n = n³, written O(n³). Copying a long slice also takes work per item.',
 T(['n','n³'],[[100,'1,000,000'],[10000,'1,000,000,000,000']]),'这只是上界。短段实际检查得更少。|This is an upper bound. Shorter segments cost less.')
],Q('四个位置中有多少个非空连续段？|How many nonempty segments are there in a row of four?', ['6','10','16'],1,'按左端点分组，有 4 + 3 + 2 + 1 个。|Group by left end to get 4 + 3 + 2 + 1.'),'daisy');

L('2.3','顺序也算一种选择|Try every ordering',[
 S('谁站在中间？|Who stands in the middle?',
 'A、B、C 都要上场，顺序不同算不同方案。把每个对象恰好用一次排出来，得到一个**排列**。\n\n先选第一位，有 3 种。选好后只有 2 人能排第二，最后一位只剩 1 种。|A, B and C must all appear. Different orders count separately. An ordering that uses every object exactly once is a **permutation**.\n\nThere are three choices for the first place. That leaves two choices for second and one for last.',
 T(['第一位|First','可能的排列|Possible orders'],[['A','ABC, ACB'],['B','BAC, BCA'],['C','CAB, CBA']]),'3 × 2 × 1 写作 3!，读作“三的阶乘”。8! 是 40,320，12! 已有 479,001,600。先看 n 多大。|We write 3 × 2 × 1 as 3!, pronounced “three factorial.” 8! is 40,320; 12! is already 479,001,600. Check n first.'),
 S('先看 Python 怎样列出排列|What does Python give us?',
 '我们已经手写了六种顺序。Python 自带一个名为 `itertools` 的模块，里面有一个函数 `permutations` 可以逐个生成这些排列。第一行把这个函数引入程序。先看只有两个字母的情形。|We listed six orders by hand. Python includes a module called `itertools`, a collection of tools for loops. The first line below makes one of its functions, `permutations`, available to our program. Try just two letters first.',
 C('from itertools import permutations\nfor row in permutations("AB"):\n    print(row, row[0])','',"('A', 'B') A\n('B', 'A') B"),
 '每一轮 `row` 是一个元组。`row[0]` 取第一个字母。把输入改成 `"ABC"`，对照手写的六种顺序。要检查中间那一位，应该读哪个下标？|Each `row` is a tuple. `row[0]` reads the first letter. Change the input to `"ABC"` and compare with the six orders you listed. Which index would you read to check the middle letter?'),
 S('生成顺序，再检查条件|Generate orders, then test the rule',
 '现在只保留 B 站中间的排列。下标从 0 开始，三个人里中间那一位是 `row[1]`。运行前，先圈出上页六种排列中会打印的两种。|Keep just the orders with B in the middle. Indices start at 0, so the middle of three letters is `row[1]`. Which two of the six orders will be printed? Predict them before running.',
 C('from itertools import permutations\nfor row in permutations("ABC"):\n    if row[1] == "B":\n        print("".join(row))','','ABC\nCBA'),
 '`"".join(row)` 把字符串依次接起来，中间用空字符串隔开。这里字母都不同。如果输入有重复的字母，两种位置顺序可能印出相同的字符串。|`"".join(row)` joins the strings with nothing between them. Here the letters are distinct. Repeated letters could make different position orders print the same text.')
],Q('5 人排队，第一人已定。还要试多少种顺序？|Five people line up. The first person is fixed. How many orders remain?', ['5','24','120'],1,'剩下四人有 4 × 3 × 2 × 1 种排法。|Four people remain, giving 4 × 3 × 2 × 1 orders.'),'lineup');

L('2.4','每一件都可以选或不选|Choose a subset',[
 S('要拿哪些物品？|Which items will you take?',
 '有一个重 2 的包和一个重 5 的包。可以空手，也可以全拿。只在意选了谁，不在意拿起的顺序。这样选出来的一组物品叫**子集**。|One bag weighs 2, another weighs 5. Taking neither or both is allowed. We care about which bags we take, regardless of order. Such a selection is a **subset**.',
 W(['选 2？|Take 2?','选 5？|Take 5?','总重|Weight'],[['否|No','否|No',0],['否|No','是|Yes',5],['是|Yes','否|No',2],['是|Yes','是|Yes',7]]),
 '再加一只包，表里的每一行都有拿和不拿两种后续，行数翻倍。n 只包给出 n 个 2 相乘，即 2ⁿ 种。|Add a bag. Each row now has two continuations, take it or leave it, so the row count doubles. For n bags this gives 2 multiplied n times, or 2ⁿ choices.'),
 S('为什么需要另一张列表？|Why make a second list?',
 '只考虑重 2 的包时，总重可以是 0 或 2。现在加一只重 5 的包。先写下不拿它的两种总重，再分别算拿了它的两种。|With just the 2-unit bag, the possible totals are 0 and 2. Now add the 5-unit bag. Write the totals for leaving it behind. Then work out one new total for each way of taking it.',
 W(['之前|Old','不拿 5|Leave 5','拿 5|Take 5'],[[0,0,'0 + 5 = 5'],[2,2,'2 + 5 = 7']]),
 '如果把新的 5 立刻放进正在遍历的列表，循环还会读到它，再加 5 就是 10。哪只包被拿了两次？所以先把 5 和 7 放在另一个列表里，等旧列表读完再合并。|If we append 5 to the list we are looping over, the loop will eventually read that new 5. Adding 5 again would give 10. Which bag did we use twice? Keep 5 and 7 in a separate list until the loop finishes.'),
 S('把上一步的结果扩成两组|Extend the previous totals',
 '没有物品时，只有总重 0。处理新包时，原来每个总重都可以保留，也可以加上新包的重量。先单独收集后一组，免得把新包取两次。|With no items, zero is the only total. For a new bag, keep every old total and also make a copy with the new weight added. Build these new totals separately so the bag cannot be taken twice.',
 C('totals = [0]\nfor w in [2, 5]:\n    extra = []\n    for old in totals:\n        extra.append(old + w)\n    totals.extend(extra)\n    print(totals)','','[0, 2]\n[0, 2, 5, 7]'),
 '`extend` 把另一张列表的元素逐个接到末尾。每个子集在这里占一个位置。20 件时已经超过一百万个总重。|`extend` appends the elements of another list one by one. Each subset takes one spot. With 20 items there are already over a million totals.')
],Q('两只不同的包都重 3。总重 3 出现几次？|Two different bags each weigh 3. How often does total 3 occur?', ['1','2','3'],1,'只拿第一只和只拿第二只是不同的子集。|Taking just the first bag and taking just the second are distinct subsets.'),'packs');

L('2.5','一个函数能调用自己吗？|How can a function call itself?',[
 S('只负责当前这一步|Handle one step at a time',
 '让程序从 3 倒数到 1。一个办法是循环。为了理解下一课的搜索，换种写法：先打印 3，剩下的任务就是从 2 倒数。\n\n如果一个函数能从任意正整数倒数，那么它也能完成这个更小的任务。函数在运行时调用自身叫**递归**。|Count down from 3 to 1. A loop works. To prepare for the next search, try a different description: print 3, then count down from 2.\n\nA function that counts down from any positive number can handle this smaller job too. When a function calls itself, we call that **recursion**.',
 C('def down(n):\n    if n == 0:\n        return\n    print(n)\n    down(n - 1)\n\ndown(3)','','3\n2\n1'),
 '每次调用都有自己的 n。执行 `down(2)` 时，`down(3)` 暂停等待。n 减到 0，`return` 结束当前这次调用。这一条停下来的规则叫**终止条件**。|Each call has its own n. While `down(2)` runs, `down(3)` waits. When n reaches 0, `return` ends that call. This stopping rule is the **base case**.'),
 S('一次返回会结束所有调用吗？|Does one return end every call?',
 '先只看 `down(2)`。每次调用开始时都会得到自己的 n。调用另一个函数时，当前这次调用会等到它返回。试着说出每一行之后，是哪一次调用在等。|Trace `down(2)` alone. Each call receives its own n. A call waits while the function it called is running. After each row, name the call that is waiting.',
 W(['执行中|Running','动作|Action','等待中|Waiting'],[['down(2)','打印 2，调用 down(1)|Print 2, call down(1)','—'],['down(1)','打印 1，调用 down(0)|Print 1, call down(0)','down(2)'],['down(0)','直接返回|Return immediately','down(2), down(1)'],['down(1)','已到结尾，返回|End reached, return','down(2)'],['down(2)','已到结尾，返回|End reached, return','—']]),
 '返回只结束当前这一次。上一层会从调用语句之后继续。这里后面没有其他语句，于是也返回。|A return ends just the current call. Its caller continues after the call. Here nothing follows, so it returns too.'),
 S('返回后从哪里继续？|Where does execution resume?',
 '在调用的下一行再加一句打印。先自己写出 `visit(2)` 的输出顺序。|Add a print on the line after the call. Write the output of `visit(2)` on paper first.',
 C('def visit(n):\n    if n == 0:\n        return\n    print("start", n)\n    visit(n - 1)\n    print("end", n)\n\nvisit(2)','','start 2\nstart 1\nend 1\nend 2'),
 '0 立即返回，1 才能打印 `end 1`。1 结束后，2 才能继续。递归适合这里很短的选择过程；层数很深时 Python 可能报 `RecursionError`。|Zero returns immediately, so 1 can print `end 1`. Only when 1 finishes can 2 continue. Recursion fits the short choice sequences here. Too many nested calls can cause a Python `RecursionError`.'),
 S('调用者怎样用返回值？|How does a caller use a result?',
 '让 `total(3)` 求 1 + 2 + 3。假如已经知道 `total(2)` 的结果，接下来只需要加几？把这个较小的结果叫作 `earlier`。当 n 为 0，没有数要加，总和是 0。|Let `total(3)` compute 1 + 2 + 3. If you already knew `total(2)`, what would you add to finish the job? Call that smaller result `earlier`. At n = 0 there are no numbers to add, so the sum is 0.',
 C('def total(n):\n    if n == 0:\n        return 0\n    earlier = total(n - 1)\n    return earlier + n\n\nprint(total(3))','','6'),
 '调用 `total(1)` 时，`earlier` 收到 0，于是返回 1。`total(2)` 收到 1，返回 3。`total(3)` 收到 3，返回 6。只有最外面的 `print` 打印结果。把最后一行改为 `print(total(4))`，这次最后一个 `earlier` 是几？|In `total(1)`, `earlier` receives 0 and the call returns 1. Then `total(2)` receives 1 and returns 3. Finally `total(3)` receives 3 and returns 6. Only the outer `print` displays a result. Try `print(total(4))`. What value does `earlier` hold in that outermost call?')
],Q('如果 n 从 3 开始，每次减 2，但只在恰好为 0 时停，会怎样？|Start n at 3 and subtract 2 each time. What if we stop only at exactly 0?', ['正常结束|It finishes','跳过 0，继续调用|It skips zero and keeps calling','只调用一次|Only one call'],1,'3、1、−1、−3……不会等于 0。若任务允许，改成 n ≤ 0 时停。|3, 1, −1, −3… never hits zero. If the task permits it, stop at n ≤ 0.'));

L('2.6','试完一种选择，再试另一种|Backtrack after a choice',[
 S('怎样逐个生成方案？|How do we generate choices one at a time?',
 '要写长度为 2 的字符串，每位可用 A 或 B。用 `path` 存当前写下的字母。写好第一位 A 后，试 AA，再试 AB。回到开头，换成 B 开头。\n\n为了让第二种尝试从正确的位置开始，需要撤销刚才的选择。这种“选择、继续、撤销”的搜索叫**回溯**。|Build a two-letter word from A and B. Store the letters so far in `path`. Start with A, try AA and AB, then go back and try starting with B.\n\nEach alternative needs the same starting point, so undo the last choice before trying another. Searching by choosing, continuing and undoing is **backtracking**.',
 W(['动作|Action','path'],[['写 A|Add A','A'],['再写 A，记录|Add A and record','AA'],['撤销末位|Undo last letter','A'],['改写 B，记录|Add B and record','AB']])),
 S('函数返回时，列表会自动恢复吗？|Does returning restore the list?',
 '上一课中，每次调用都有自己的参数 `n`。这次我们把 `path` 写在函数外。函数内部和外面读到的是同一张列表。预测下面第二行输出会是 A 还是 AB。|In the last lesson each call had its own parameter `n`. This time we create `path` outside the function. The function and its caller both read the same list. Will the second line print A or AB?',
 C('path = ["A"]\ndef add_b():\n    path.append("B")\n    print("".join(path))\n\nadd_b()\nprint("".join(path))\npath.pop()\nprint("".join(path))','','AB\nAB\nA'),
 '函数结束时，`append` 加的 B 仍在列表里。要从 A 再试另一个字母，就得用 `pop()` 去掉最后一项。下一页把 `add_b()` 换成一次递归调用：每一层只负责撤销自己加的那一项。|The B added by `append` remains after the function ends. To try a different letter after A, use `pop()` to remove the last item. In the recursive version, each call undoes only the additions it made itself.'),
 S('撤销应该写在哪里？|Where does the undo belong?',
 '调用 `build()` 试完以当前字母开头的全部后续。它返回时，刚才放入的字母还在末尾。`pop()` 去掉末尾元素，恢复到这一轮开始前。|The call to `build()` tries every continuation of the current word. When it returns, the letter just added is still at the end. `pop()` removes that last element to restore the earlier state.',
 C('path = []\ndef build():\n    if len(path) == 2:\n        print("".join(path))\n        return\n    for letter in "AB":\n        path.append(letter)\n        build()\n        path.pop()\n\nbuild()','','AA\nAB\nBA\nBB')),
 S('什么时候可以提前放弃？|When is it safe to skip a branch?',
 '现在禁止相邻的两个 A。若开头已经是 AA，后面写什么都无法补救。提前跳过整组不可能的后续叫**剪枝**。\n\n在 `append` 前检查：当前要加的是 A、列表非空、末位也是 A 时，就 `continue`，直接试下一个字母。先判断非空才能安全读 `path[-1]`。|Now forbid adjacent A’s. A word starting with AA can never be repaired by adding more letters. Skipping all such continuations is called **pruning**.\n\nBefore `append`, use `continue` to move to the next letter when the new letter is A, the list is nonempty and its last letter is A. Test that the list is nonempty before reading `path[-1]`.',
 C('path = []\ndef build():\n    if len(path) == 3:\n        print("".join(path))\n        return\n    for letter in "AB":\n        if letter == "A" and path and path[-1] == "A":\n            continue\n        path.append(letter)\n        build()\n        path.pop()\nbuild()','','ABA\nABB\nBAB\nBBA\nBBB')),
 S('只求个数时，函数返回什么？|What if we only need a count?',
 '仍然不能出现 AA，先把长度改回 2。`count()` 的任务是回答：“从当前的 `path` 出发，能写完几个合法的词？”已经写完一个合法的词时，就返回 1。试着从写完的词往回算。|Keep the rule against AA and go back to length 2. Let `count()` answer one question: how many valid words can we finish from the current `path`? A complete valid word contributes 1. Work backward from the finished words.',
 W(['已有字母|So far','能写成|Completions','返回值|Return value'],[['AB','AB',1],['A','AB',1],['B','BA, BB','1 + 1 = 2'],['空|Empty','AB, BA, BB','1 + 2 = 3']]),
 '从空串出发，以 A 开头和以 B 开头的词没有重复，合起来又包含所有方案。所以每次调用都可以从 `total = 0` 开始，依次加上每种选择返回的数，再把总数返回。|No word starts with both A and B, and every word starts with one of them. That is why we can add the counts. Each call starts its own `total = 0`, adds the result of each allowed choice and returns the sum.')
],Q('要求最后至少有一个 B，已写 A，仍有两位。能直接放弃吗？|We need at least one B. We have written A with two places left. Can we prune?', ['可以|Yes','还不能|Not yet'],1,'后面可以补 B。只有所有后续都失败才可剪枝。|A later B can still make it valid. Only prune when all continuations fail.'),'codes');

// 3. Remember only the information the next step needs.
L('3.1','相同的东西出现了几次？|Count repeated values',[
 S('三次请求能满足几次？|How many requests can you fill?',
 '你有两张 A 票和一张 B 票。三个人依次要 A、A、A。每张票只能用一次。如果每次只问“A 是否出现过”，就会答应三次。\n\n要做出正确的决定，需要知道 A 还剩几张。这个出现次数也叫**频数**。|You have two A tickets and one B ticket. Three people ask for A, A and A. Each ticket can be used once. Asking only “Have I seen A?” would let you accept all three requests.\n\nTo decide correctly, you need to know how many A tickets are left. The count of an item is also called its **frequency**.',
 W(['请求|Request','还剩几张 A？|A left','满足的请求数|Filled'],[['开始|Start',2,0],['A',1,1],['A',0,2],['A',0,2]])),
 S('第一次见到一个字母时怎么办？|What about a letter we have never seen?',
 '一开始字典是空的。这时读 `stock["A"]` 会出错。我们希望读到 0，表示还没有 A 票。`stock.get("A", 0)` 正好可以这样读。|The dictionary starts empty. Reading `stock["A"]` would fail. We want a zero because no A tickets have arrived. `stock.get("A", 0)` supplies that zero.',
 C('stock = {}\nold = stock.get("A", 0)\nprint(old)\nstock["A"] = old + 1\nprint(stock.get("A", 0))','','0\n1'),
 '第一次读取只得到 0。真正把 A 存入字典的是赋值那一行。下一次读取就得到 1。|The first read returns zero. The assignment is what adds A to the dictionary. The next read returns one.'),
 S('用字典把名字和次数放在一起|Keep the count under each name',
 '先读三张票 `AAB`，把每张票的次数加一。再处理请求 `AAAC`。每次发票前，先检查这种票还剩几张。|First read `AAB`, adding one to the count for each ticket. Then process requests `AAAC`. Before handing out a ticket, check how many of that type remain.' ,
 C('stock = {}\nfor c in "AAB":\n    stock[c] = stock.get(c, 0) + 1\nprint(stock)\nfilled = 0\nfor c in "AAAC":\n    if stock.get(c, 0) > 0:\n        stock[c] -= 1\n        filled += 1\nprint(filled)', '',"{'A': 2, 'B': 1}\n2"),
 '最后一个 C 从没在库存里出现过，`get` 返回 0。想一想同一种票能满足的请求数与库存、需求两个数有什么关系。|The final C was never stocked, so `get` returns 0. How does the number of requests filled for one letter relate to supply and demand?'),
 S('先数两边，再比较|Can we count both sides first?',
 '有 `AAB` 三张票，收到 `AAAC` 四个请求。上一页按顺序处理了每个请求。如果只要知道能满足几个，能否分别统计库存和请求，再逐个字母比较？|There are three tickets, `AAB`, and four requests, `AAAC`. We just handled the requests one at a time. If we only want the total filled, could we count tickets and requests separately, then compare one letter at a time?',
 W(['字母|Letter','票|Tickets','请求|Requests','满足|Filled'],[['A',2,3,2],['B',1,0,0],['C',0,1,0]]),
 '每配成一对，两边就各少一张。先用完的一边限制了总数：`min(2, 3)` 是 2。换成两张 B 票和五个 B 请求，哪边先用完？如果某些票已被别人预留，应该在哪一步把它们扣掉？|Each match uses one ticket and one request. We stop when the smaller supply runs out: `min(2, 3)` gives 2. Which side runs out with two B tickets and five B requests? If some tickets are already reserved, when should you remove them?')
],Q('有 4 张 B，只有 2 个请求要 B。可以用掉几张 B？|Four B tickets, two B requests. How many B tickets can be used?', ['2','4','6'],0,'每成功一次，消耗一张票和一个请求。能匹配的对数正好是两边数目中较小的那个。|Each success consumes one ticket and one request. The smaller of the two counts is exactly the number of matches.'),'herdle');

L('3.2','区分“出现过”和“出现几次”|Track what you have seen',[
 S('这个标签已经印过了吗？|Have we printed this label?',
 '打印机依次收到 `B`、`R`、`B`、`G` 四个请求。每种标签只印一张。收到第二个 `B` 时，只需知道以前印过 B，不必记录它来过几次。\n\n用一个**集合**保存已经印过的字母。集合中的每个值只保留一份。先猜这一次要不要印，再看表的下一行。|A printer receives four requests: `B`, `R`, `B`, `G`. Print each label only once. When the second `B` arrives, it is enough to know whether we have printed B. We do not need its count.\n\nA **set** keeps one copy of each distinct value. Use it to remember the printed letters. Predict each decision before revealing the next row.',
 W(['请求|Request','之前印过的字母|Letters already printed','要印吗？|Print?'],[['B','空集合|Empty set','是|Yes'],['R','B','是|Yes'],['B','B, R','否|No'],['G','B, R','是|Yes']])),
 S('先查看集合，再添加字母|Check the set before adding',
 '`set()` 创建空集合。`letter not in printed` 问这个字母是否还没印过。如果确实没印过，就打印它，再用 `add` 把它加入集合。|`set()` creates an empty set. `letter not in printed` asks whether the letter is missing from that set. If so, print it. Then use `add` to put it in the set.',
 C('printed = set()\nfor letter in "BRBG":\n    if letter not in printed:\n        print(letter)\n        printed.add(letter)','','B\nR\nG'),
 '若要统计每种标签出现几次，用上一课的字典。`{}` 创建空字典，`set()` 创建空集合。|For a count per label, use the dictionary from the previous lesson. Remember that `{}` creates an empty dictionary and `set()` creates an empty set.'),
 S('用列表查找会多做多少事？|Why not keep a list?',
 '要存放 n 个不同的整数。每来一个新数，就用 `in` 查它是否已经出现。列表要从头比较到哪里，才能确定一个数没有出现过？|Suppose n distinct integers arrive one by one. Each time we use `in` to test whether the new number has appeared. How far must a list search to establish that a number is missing?',
 W(['新数|Incoming','之前的列表|List before lookup','比较次数|Checks'],[[8,'[]',0],[4,'[8]',1],[7,'[8, 4]',2],[1,'[8, 4, 7]',3]]),
 '列表得查到末尾。共比较 0 + 1 + … + (n−1) 次，正好等于 2.1 中的位置对数。集合用整数算出先到哪个位置查；如果不同的数落到同一位置，可能要再查几处。\n\n对一般的整数数据，集合和字典查找平均花费 O(1)，所以查 n 次平均共 O(n)。单次查找仍有可能较慢。|A list checks every earlier item. The total is 0 + 1 + … + (n−1), the pair count from 2.1. A set uses the integer to compute where to look first. Different numbers can lead to the same spot, so it may have to check other spots too.\n\nFor typical integer data, set and dictionary lookups take O(1) time on average. That makes n lookups O(n) on average, even though an individual lookup can be slower.')
],Q('`[3, 1, 3, 3]` 里有几个不同的数？|How many distinct values are in `[3, 1, 3, 3]`?', ['1','2','3'],1,'集合只有 1 和 3。|The set contains only 1 and 3.'),'visits');

L('3.3','只改受影响的计数|Update only the affected counts',[
 S('擦掉一张标签，哪几项会变？|Which counts change after one edit?',
 '三个盒子的标签是 A、A、B。把第二个盒子改成 C。A 减一，C 加一，B 不变。若有很多次修改，仍然只需改这两项。|Three boxes are labeled A, A, B. Change the second box to C. A loses one, C gains one and B stays unchanged. Even with many edits, only those two counts need attention.',
 W(['标签|Labels','A','B','C','不同种数|Distinct'],[['AAB',2,1,0,2],['ACB',1,1,1,3],['CCB',0,1,2,2]])),
 S('总种数什么时候变？|When does the total number of types change?',
 '把一个 A 拿走，只有当最后一个 A 也拿走时，种数才减一。加入 C 时，只有第一个 C 能增加种数。所以只需检查次数是否跨过 0。|Removing an A loses a type only when the last A leaves. Adding a C gains a type only for the first C. We only need to detect counts crossing zero.',
 C('boxes = list("AAB")\nfreq = {"A": 2, "B": 1, "C": 0}\nkinds = 2\nfor i, new in [(1, "C"), (0, "C")]:\n    old = boxes[i]\n    freq[old] -= 1\n    if freq[old] == 0:\n        kinds -= 1\n    if freq[new] == 0:\n        kinds += 1\n    freq[new] += 1\n    boxes[i] = new\n    print(kinds)','','3\n2'),
 '每次修改后还要写回盒子本身，否则下次改同一位置时就会减错。试试把 C 改成 C，看中间发生了什么。|Also write the new label into the box. Otherwise the next change at that position will subtract the wrong label. Try changing C to C and trace the intermediate steps.'),
 S('次数为零时，键还在吗？|Does a zero count remove a key?',
 '字典 `freq` 保存每种字母的出现次数。若想用 `len(freq)` 直接得到现有的种类数，最后一个 A 消失时会怎样？先预测两行输出。|The dictionary `freq` holds a count for each letter. Suppose we want `len(freq)` to tell us how many kinds remain. What happens when the last A disappears? Predict both lines.',
 C('freq = {"A": 1, "B": 3}\nfreq["A"] -= 1\nprint(len(freq), freq)\ndel freq["A"]\nprint(len(freq), freq)', '',"2 {'A': 0, 'B': 3}\n1 {'B': 3}"),
 '减到零只改了值，键 A 还在。`del freq["A"]` 把这一项删掉。以后若又来了 A，怎样在不引发错误的情况下读出它之前的次数？|Subtracting one changes the value but leaves the key A. `del freq["A"]` removes the entry. If another A arrives later, how could you read its previous count without an error?')
],Q('A 只剩一个，B 已有两个。把 A 换成 B，种数怎样变？|One A and two B remain. Change the A to B. What happens to the type count?', ['增加 1|Up one','不变|Unchanged','减少 1|Down one'],2,'A 消失，B 本来就有。|A disappears. B was already present.'),'badges');

L('3.4','沿着指向关系前进|Follow a chain of links',[
 S('传球会停在哪里？|Where does the ball go?',
 '有四个队员。1 总传给 3，2 传给 4，3 传给 2，4 传给 3。用数字表示人，用箭头表示谁传给谁。这种一组对象以及它们之间的连接叫**图**；对象叫点，连接叫边。这里每条边有方向。|There are four players. Player 1 always passes to 3, 2 to 4, 3 to 2 and 4 to 3. Numbers stand for people and arrows tell who passes to whom. A **graph** consists of objects, called vertices, and connections, called edges. Each edge here has a direction.',
 T(['现在持球|Player','下一位|Next'],[[1,3],[2,4],[3,2],[4,3]]),
 '每人只有一个下一位，可以把接球人的编号放在传球人的下标上。空出下标 0，就能直接用队员编号。|Each player has one next player. Store the recipient at the index of the passer. Leave index 0 unused to match the player numbers.'),
 S('什么时候可以不再传？|When can you stop following links?',
 '从 1 开始，顺序是 1、3、2、4、3。第二次遇到 3，接下来仍会是 2、4、3。这段反复出现的路径叫**环**。因为接球规则始终没变，再走也遇不到新队员。|From 1 the visits are 1, 3, 2, 4, 3. On the second visit to 3, the next players must again be 2, 4 and 3. This repeating route is a **cycle**. Since the rules stay fixed, we can never reach a new player now.',
 C('to = [0, 3, 4, 2, 3]\nseen = set()\np = 1\nwhile p not in seen:\n    seen.add(p)\n    p = to[p]\nprint(p, len(seen))','','3 4'),
 'n 个人最多各第一次接到球一次。集合最多装 n 项。若传给谁取决于第几次接球，仅仅回到同一个人就不足以判断重复。|At most n players can receive the ball for the first time, so the set has at most n entries. If the next pass depended on the visit count, seeing the same player would no longer prove a repeat.')
],Q('从 1 出发，按 1 → 2，2 → 2 移动。第一次重复的编号是几？|Start at 1 and follow 1 → 2 and 2 → 2. Which number repeats first?', ['1','2','没有|None'],1,'路径是 1、2、2。环可以只有一个点。|The visits are 1, 2, 2. A cycle can have one vertex.'),'relay');
