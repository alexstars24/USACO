import {L,S,Q,C,T,W} from './model.js';

// 4. Sorting and greedy arguments
L('4.1','排序后能直接知道什么？|Read counts from a sorted list',[
 S('哪些人够得着横杆？|Who can reach the bar?',
 '四个人能摸到的高度分别是 8、3、6、6。横杆放在 6，谁能摸到？原来的顺序里要逐个问。把高度从小到大排好，能摸到的人就排在一起。|Four people can reach heights 8, 3, 6 and 6. Who can touch a bar set at 6? In the original order, we have to ask each person. Put the heights in increasing order and everyone who qualifies ends up together.',
 T(['下标|Index',0,1,2,3], [['高度|Reach',3,6,6,8],['能摸到？|Reaches 6?','否|No','是|Yes','是|Yes','是|Yes']]),
 '第一个够高的下标是 1。它左边有 1 个人，所以右边连同它共有 4 − 1 = 3 人。一般地，从下标 i 到结尾一共是 n−i 项。|The first qualifying index is 1. There is one person to its left, leaving 4 − 1 = 3 people including that index. In general, n−i items remain from index i onward.'),
 S('保留原顺序还是改原列表？|Do you still need the original order?',
 '`sorted` 返回排好的新列表。`a.sort()` 则直接改变 a，返回 `None`。如果还要按原顺序输出，就保留原列表。|`sorted` returns a new, sorted list. `a.sort()` changes a in place and returns `None`. Keep the original if you still need to report in the original order.',
 C('reach = [8, 3, 6, 6]\na = sorted(reach)\nprint(a)\nfor i in range(len(a)):\n    if a[i] >= 6:\n        print(len(a) - i)\n        break','','[3, 6, 6, 8]\n3'),
 '从第二个 6 开始会漏掉第一个 6。想想如果横杆比 8 更高，怎样让程序输出 0。|Starting at the second 6 would miss the first. How would you make the program print 0 when the bar is higher than 8?'),
 S('排序本身要花多久？|How much work does sorting cost?',
 '先想一个更小的问题：把 8 个数平分成两组，每组再平分，直到每组只有一个数。组的大小是 8 → 4 → 2 → 1。平分了 3 次，因为 2³ = 8。这个次数叫以 2 为底的对数，写作 log₂ 8。|First consider a smaller question. Split eight values into two equal groups, then split each group again until each holds one value. Sizes go 8 → 4 → 2 → 1. That takes three halvings because 2³ = 8. This count is the base-two logarithm, written log₂ 8.',
 T(['n','减半次数（向上取整）|Halvings, rounded up','n × 次数|n × steps'],[[8,3,24],[16,4,64],[1024,10,10240]]),
 '如果数目不能整除，就把较大的一组再平分，直到每组最多一个数。比如 5 → 3 → 2 → 1 仍然只需三次。|If the groups are uneven, follow the larger half until only one item remains. For example, 5 → 3 → 2 → 1 still takes just three steps.'),
 S('排序和减半有什么关系？|Why does halving matter for sorting?',
 '一个数本身已经排好。两个排好序的小组，可以每次比较各自剩下的第一项，取较小的一项放到结果末尾。试着合并 `[2, 7]` 和 `[1, 4]`。|A single value is already sorted. To merge two sorted groups, compare their first remaining items and move the smaller one to the result. Try merging `[2, 7]` and `[1, 4]`.',
 W(['左|Left','右|Right','合并结果|Result'],[['2, 7','1, 4','—'],['2, 7','4','1'],['7','4','1, 2'],['7','—','1, 2, 4'],['—','—','1, 2, 4, 7']]),
 '哪一边先空了？另一边的剩余部分已经排好，可以直接接上。再想想：两组都排好时，为什么只比较各组剩下的第一项就够了？|Which group ran out first? The other group is already in order, so we can copy the rest. Why was it enough to compare only the first remaining item in each group?'),
 S('每一轮要移动多少个数？|How much work is one round?',
 '每组的第一项都是该组剩下的最小值。两个最小值里较小的那个，就是所有剩余数里最小的。这样每次能放好一个数。\n\n把 8 个数各自看成排好序的一组，开始两两合并。第一轮做四次小合并，第二轮只有两次。第二轮的工作量也减半了吗？|The first item in each group is its smallest remaining value. The smaller of those two is the smallest remaining value overall. Each step puts one item in place.\n\nStart with eight groups of one. Merge pairs of groups. We do four merges in the first round and only two in the second. Does the work halve too?',
 W(['轮次|Round','合并后的组长|New group size','移入结果的项数|Items moved'],[[1,2,'4 × 2 = 8'],[2,4,'2 × 4 = 8'],[3,8,'1 × 8 = 8']]),
 '合并次数减半，每次移动的项数却翻倍。每轮仍处理 8 项，三轮共 24 项。组长翻倍到 n 和从 n 减半到 1 需要同样多轮，约为 log₂ n。每轮处理 n 项，因此时间是 O(n log n)。这也是估计 Python 对普通整数排序时常用的最坏情况上界。|Half as many merges move twice as many items each. That is eight per round and 24 in total. Doubling the group size to n takes as many rounds as halving n down to 1: about log₂ n. With n items per round this takes O(n log n) time. Use that worst-case estimate for Python sorting ordinary integers too.')
],Q('`[1, 3, 3, 3, 9]` 中至少为 3 的数有几个？|How many entries of `[1, 3, 3, 3, 9]` are at least 3?', ['2','3','4'],2,'第一个 3 在下标 1。从这里起有 5 − 1 = 4 项。|The first 3 is at index 1. There are 5 − 1 = 4 entries from there onward.'));

L('4.2','排除不可能更优的选择|Rule out unnecessary candidates',[
 S('横杆能放在任意整数高度|Which heights are worth trying?',
 '继续用高度 3、6、6、8。这次至少需要两个人能摸到，目标是横杆尽量高。高度 4、5、6 都有同样三个人够得着。只考虑这三种高度，选哪一种？|Keep the heights 3, 6, 6 and 8. This time at least two people must reach the bar and we want it as high as possible. At heights 4, 5 and 6 the very same three people qualify. Which height wins among these three?',
 T(['横杆高度|Bar height','够得着的人数|People who reach'],[['1–3',4],['4–6',3],['7–8',1]]),
 '选 6。从 4 抬到 6，最矮的合格者仍够得着。抬到 7，才有人退出。|Choose 6. Raising the bar from 4 to 6 keeps even the shortest qualifying reach. Only at 7 does someone drop out.'),
 S('为什么只试给出的高度就够了？|Why do the listed heights suffice?',
 '任取一个可行高度。把横杆抬到当前合格者中最低的高度，所有原本合格的人仍合格，目标也不会变差。于是一定有一个最优高度出现在输入里。\n\n一种值得检查的选择叫**候选**。把许多选择归到同一个候选，需要这样的理由。|Take any feasible height. Raise it to the shortest reach among those who qualify. Everyone who qualified still does, and the height cannot get worse. So some best height must appear in the input.\n\nA choice worth checking is a **candidate**. We need a reason like this to replace many choices with one candidate.',
 C('a = sorted([8, 3, 6, 6])\nbest = 0\nfor i in range(len(a)):\n    if i > 0 and a[i] == a[i - 1]:\n        continue\n    if len(a) - i >= 2:\n        best = a[i]\nprint(best)','','6'),
 '`i > 0` 先确认存在前一项。若当前高度与前一项相同，`continue` 跳过这一轮。为什么要留第一个 6？试着算出从两个 6 各自往后看能数到几个人。|The check `i > 0` makes sure a previous entry exists. If the heights agree, `continue` skips this iteration. Why keep the first 6? Count the people from each 6 to the end.'),
 S('第二个 6 漏掉了谁？|Who is missing at the second 6?',
 '给排好序的四个人取名 A、B、C、D，对应高度 `[3, 6, 6, 8]`。把横杆放到 6，B 和 C 都摸得到。试着用 `n - i` 分别从下标 1 和 2 开始计数。|Call the four people A, B, C and D in sorted order, with heights `[3, 6, 6, 8]`. At height 6 both B and C qualify. Try counting with `n - i` from index 1 and then index 2.',
 W(['i','高度|Height','从 i 到末尾|From i onward','n − i'],[[0,3,'A B C D',4],[1,6,'B C D',3],[2,6,'C D',2],[3,8,'D',1]]),
 '第二个 6 漏掉了 B。只有取第一次出现的下标，左边的人才都严格低于横杆。跳过重复值后，横杆越来越高。每遇到一个仍有至少两个人够到的高度，就能替换旧答案。|The second 6 misses B. Only at the first occurrence is everyone to the left strictly below the bar. Once we skip duplicates, the heights increase. Each new height that at least two people can reach improves the answer.'),
 S('最高分有两个，留哪一个？|What if two choices tie?',
 '比赛按得分选人，同分选编号小的。按编号从小到大读成绩。读到 6 号时，他与 4 号同分。若用 `score >= best`，程序会留下谁？|Select the highest score, breaking ties by smaller ID. Read scores in increasing ID order. Player 6 ties player 4. Who wins if we update on `score >= best`?',
 C('best = -1\nwinner = 0\nfor player, score in [(2, 8), (4, 12), (6, 12)]:\n    if score >= best:\n        best = score\n        winner = player\nprint(winner)','','6'),
 '这里所有分数都非负，所以用 −1 开始。把 `>=` 改成 `>`，再试一次。为什么这次能保留较小的编号？如果打乱输入顺序，这个办法还可靠吗？|All scores here are nonnegative, so we start at −1. Change `>=` to `>` and run again. Why does that keep the smaller ID? Would it still work if the IDs came in a different order?')
],Q('两种方案得分都是 12，要求同分时选较小编号。已记录 4，后来看到 6，怎么办？|Scores tie at 12. Smaller ID wins. You recorded 4, then saw 6. What now?', ['保留 4|Keep 4','换成 6|Switch to 6','相加|Add them'],0,'同分时保留较小编号。若先读到 6 号，再读到同分的 4 号，就要换成 4 号。只有按编号递增处理时，才可以直接忽略同分者。|The smaller ID wins. If 6 came first and 4 tied it later, we would need to switch to 4. Ignoring ties works here because we process IDs in increasing order.'),'college');

L('4.3','眼前的选择何时可靠？|Justify a greedy choice',[
 S('有限的钱能买几本书？|How many books can you buy?',
 '有 10 元，书价为 7、2、3、4。目标是本数最多。先买 7 元的，剩下的钱只能再买一本。先买最便宜的三本，一共 9 元。\n\n每一步按同一条规则选当前最合适的选项，选完就保留，这种方法叫**贪心**。接下来要证明它在这里可靠。|You have 10 dollars and books cost 7, 2, 3 and 4 dollars. You want the most books. Buying the 7-dollar book leaves room for only one more. The three cheapest together cost 9.\n\nA **greedy** method commits to a locally preferred choice at each step. We need to justify that choice for this particular goal.',
 C('money = 10\ncount = 0\nfor price in sorted([7, 2, 3, 4]):\n    if price > money:\n        break\n    money -= price\n    count += 1\nprint(count)','','3')),
 S('最便宜的书一定能选吗？|Can we include the cheapest book?',
 '这次预算为 8，书价为 2、3、4、8。最便宜的三本也要 9，最多只能买两本。若已经选了 3 和 4，用 2 替换其中一本，会失去什么？|Try a budget of 8 with prices 2, 3, 4 and 8. Even the three cheapest cost 9, so buying two is optimal. Suppose you chose 3 and 4. What do you lose by replacing one of them with 2?',
 W(['选择|Books','花费|Cost','本数|Count'],[['3, 4',7,2],['2, 4',6,2],['2, 3',5,2]]),
 '原方案已经达到最多本数。换入更便宜的书既不会超预算，也不会减少本数。我们找到了另一份同样好的方案，而且它包含最便宜的书。要把这个结论用到任意书价，刚才的推理依赖哪些具体数字？|We already had the maximum number. Substituting a cheaper book stays within budget and preserves the count. We found an equally good purchase that includes the cheapest book. Which specific numbers did that argument depend on?'),
 S('换掉一本会变差吗？|Can an exchange make things worse?',
 '取任意一种本数最多的买法。如果它没买最便宜的书，把买到的一本换成最便宜的。本数没变，花费只会减少或不变。于是有一种最优买法包含最便宜的书。\n\n扣掉这本的价格，剩下的还是同样的问题。每次都能这样换，直到下一本买不起。之后的书更贵或同价，也买不起。这就证明了贪心的每一步都安全。|Take any purchase with the maximum number of books. If it omits the cheapest book, swap a purchased book for that one. The count stays the same and the cost cannot rise. So an optimal purchase can include the cheapest book.\n\nPay for that book. The remaining problem has the same form. Repeat the exchange until the next book is unaffordable. Later books cost at least as much, so none will fit. This justifies each greedy step.',
 T(['如果换了目标|Change the goal','会怎样？|What changes?'],[['总页数最多|Most pages','一册贵书可能比两册便宜书厚|One expensive book may be longer than two cheap ones']]),
 '这里交换保持的是本数。目标换成页数，原证明就失效了。|The exchange preserves book count. It no longer proves anything about page count.')
],Q('同样目标，预算 8，书价 5、3、3、2。最多买几本？|Budget 8, prices 5, 3, 3 and 2. Maximum number of books?', ['1','2','3'],2,'最便宜的三本恰好花 8 元。|The three cheapest cost exactly 8.'),'trips');

L('4.4','按结束时间安排活动|Choose non-overlapping events',[
 S('最早开始的活动一定要参加吗？|Should you pick the earliest start?',
 '想参加尽量多场活动。每场都要全程参加；一场结束时可以立刻参加下一场。A 从 1 到 9，B 从 2 到 4，C 从 4 到 6。最早开始的 A 占满了 B 和 C 的时间。选 B、C 能参加两场。|Attend as many full events as possible. You may start another as soon as one ends. A runs from 1 to 9, B from 2 to 4 and C from 4 to 6. The earliest start, A, blocks both B and C. Choosing B and C allows two events.',
 T(['活动|Event','开始|Start','结束|Finish'],[['B',2,4],['C',4,6],['A',1,9]])),
 S('换掉第一场，后面还能去吗？|Can we keep the later events?',
 '你选了 1–5、5–7、8–9 三场。现在多了一场 3–4。试着用它替换第一场。虽然出发晚了，哪一场让你更早有空？|Your schedule is 1–5, 5–7 and 8–9. Another event runs from 3 to 4. Try replacing your first event with it. Even though it starts later, when will you be free?',
 W(['第一场|First event','空闲时刻|Free at','还能参加|Still possible'],[['1–5',5,'5–7, 8–9'],['3–4',4,'5–7, 8–9']]),
 '以后每场的开始时间都不早于 5，自然也不早于 4。后面的安排原样保留。要保证换完不损失场次，替换进去的活动最迟可以什么时候结束？|Every later start is at least 5, so it is also at least 4. We can keep the entire rest of the schedule. How late could the replacement finish while still guaranteeing that?'),
 S('让空闲时间尽早开始|Become free as early as possible',
 '把最优方案的第一场换成结束最早的一场。新活动结束得不晚，所以后面的活动仍能全部参加。接着只考虑来得及参加的活动，再用同一个理由。|Replace the first event in an optimal schedule with the one that ends earliest. It ends no later, so every later event still fits. Now restrict attention to events we can still reach and repeat the same argument.',
 C('events = [(1, 9), (2, 4), (4, 6)]\norder = []\nfor start, end in events:\n    order.append((end, start))\nfree = 0\nfor end, start in sorted(order):\n    if start >= free:\n        print(start, end)\n        free = end','','2 4\n4 6'),
 'Python 排元组时先看第一项，相同才看第二项。把结束时间放在前面就能按结束时间排。这里所有活动都在 0 时刻之后。|Python orders tuples by their first item, using the second only to break a tie. Put the end first to sort by finish time. All events here start at or after time 0.')
],Q('上一场占用时间 `[2, 6)`，不包括结束时刻。下一场从 6 到 8。两场都能参加吗？|The first event runs from 2 up to but not including 6. Can you also attend an event from 6 to 8?', ['能|Yes','不能|No'],0,'允许相接，所以比较用 `>=`。|Touching is allowed, hence `>=`.'),'shows');

// 5. Elementary math, from the operation to the reason it works.
L('5.1','整除、余数与奇偶|Quotients, remainders and parity',[
 S('两两配对后剩几个？|What remains after pairing?',
 '把 7 只手套两两放在一起，能放成 3 对，剩 1 只。把结果写回去：7 = 2 × 3 + 1。3 是整数商，1 是余数。\n\n对非负整数 a 和正整数 b，`a // b` 算出能凑齐几组，`a % b` 算剩几个。剩下的数在 0 到 b−1 之间，否则还能再凑一组。|Pair up seven gloves. You get three pairs and one left over: 7 = 2 × 3 + 1. Three is the integer quotient and one is the remainder.\n\nFor nonnegative a and positive b, `a // b` gives complete groups and `a % b` gives the leftovers. The remainder is between 0 and b−1; otherwise another group would fit.',
 T(['a','a // 2','a % 2'],[[0,0,0],[6,3,0],[7,3,1]]),
 '余数为 0 就叫整除。除以 2 时余数为 0 的是偶数，余 1 的是奇数。一个整数是奇是偶，叫它的**奇偶性**。|A zero remainder means exact divisibility. With a divisor of 2, remainder 0 means even and 1 means odd. This property is called **parity**.'),
 S('重复的顺序从哪里开始？|Where does a repeating sequence restart?',
 '三种颜色按红、绿、蓝重复。用从 0 开始的下标，每走完三步就回到红色。去掉完整的三步，剩下的步数决定颜色。|Red, green and blue repeat. Number the positions from 0. After three steps we are back at red. Remove all complete groups of three and the remaining steps determine the color.',
 C('colors = ["red", "green", "blue"]\nfor i in [0, 2, 3, 7]:\n    print(i, colors[i % 3])','','0 red\n2 blue\n3 red\n7 green'),
 '若题目问“第 7 个”而首个编号为 1，先减一得到下标 6，颜色就是红色。|If the question asks for the seventh item counting from 1, first subtract one. Index 6 is red.')
],Q('红、绿、蓝按顺序反复出现。第 1 个是红色，第 12 个是什么颜色？|Red, green, blue repeat in order. The first color is red. What is the twelfth?', ['红|Red','绿|Green','蓝|Blue'],2,'下标 11，除以 3 余 2。|Index 11 leaves remainder 2 on division by 3.'),'cycle');

L('5.2','证明一种结果不可能|Prove an outcome impossible',[
 S('每步取走两颗，能取空吗？|Can you remove all the stones?',
 '桌上有 7 颗石子。每次可以拿走 2 颗或 4 颗。把几种开头写下来，会发现每一步后都剩奇数颗。\n\n奇数可以写成“一些对，再多 1”。拿走偶数就只是拿走若干对，所以那个多出来的 1 始终存在。|Start with seven stones. Remove two or four at a time. Try several first moves. The number left is always odd.\n\nAn odd number is some pairs plus one extra. Removing an even number takes whole pairs, so the extra one remains.',
 W(['剩下|Left','拿走|Remove','新数量|New count'],[[7,2,5],[5,4,1]]),
 '在每个合法操作下都保持不变的性质叫**不变量**。这里石子数在变，不变的是奇偶性。0 是偶数，故从 7 出发到不了 0。|A property preserved by every legal move is an **invariant**. The count changes here, but its parity stays fixed. Zero is even, so seven cannot reach zero.'),
 S('必要条件够不够？|Is a necessary condition enough?',
 '要取空，初始数量必须是偶数。这样的限制叫**必要条件**。在这道题里它也够用，因为每次取 2 就能取空任意非负偶数。给出一条总能走通的办法，才证明了条件充分。|Starting even is required to reach zero. We call this a **necessary condition**. Here it is also sufficient: repeatedly remove two to empty any nonnegative even pile. A method that always works proves sufficiency.',
 C('for stones in [0, 2, 5, 8]:\n    if stones % 2 == 0:\n        print("YES")\n    else:\n        print("NO")','','YES\nYES\nNO\nYES'),
 '如果改成只能取 4，偶数仍然是必要条件，但 2 就是反例。|If removing four is the only allowed move, evenness is still necessary, but two shows it is no longer sufficient.')
],Q('每次只拿走 3 颗。哪个量保持不变？|Remove exactly three stones per step. What stays fixed?', ['剩余数量|Number left','除以 3 的余数|Remainder on division by 3','奇偶性|Parity'],1,'减 3 是少一整组 3，余数没变。|Subtracting 3 removes one whole group, keeping the remainder.'));

L('5.3','从结果倒推起点|Work backward from a result',[
 S('先撤销哪一步？|Which step do we undo first?',
 '一个正整数先乘 2，再加 3，得到 17。最后一步是加 3，所以先从 17 减去 3，得到 14。然后撤销乘 2，得到 7。|Double a positive integer, then add 3 to obtain 17. The last operation added 3, so subtract it first to obtain 14. Now undo doubling to get 7.',
 T(['方向|Direction','第一步|First step','第二步|Second step'],[['正向|Forward','7 × 2 = 14','14 + 3 = 17'],['倒推|Backward','17 − 3 = 14','14 ÷ 2 = 7']]),
 '若结果是 18，减去 3 得到 15。没有整数翻倍得到 15。这里不能直接用 `//` 把小数部分丢掉。|For result 18, subtracting 3 gives 15. No integer doubles to 15. Using `//` without checking would quietly discard the remainder.'),
 S('把可能的情况分开|Separate the cases',
 '剩下的数要是正数，也必须能被 2 整除。先处理不满足条件的情形，余下的都是有解的。这叫**分类讨论**。要检查每个可能的输入都有归属。|The value left must be positive and divisible by two. Handle the invalid cases first; all remaining cases have solutions. This is **casework**. Make sure every possible input is covered.',
 C('for result in [3, 17, 18]:\n    x = result - 3\n    if x <= 0 or x % 2 != 0:\n        print("NO")\n    else:\n        print(x // 2)','','NO\n7\nNO'),
 '若每一步都能唯一撤销，倒推只走一条路。若某一步是取绝对值，结果 4 可能来自 4 或 −4，就要保留两种可能。|A uniquely reversible step gives one backward path. If a step takes the absolute value, result 4 could come from 4 or −4. Retain both possibilities then.')
],Q('正向先加 5 再乘 3，最后是 24。原值？|Add 5, then multiply by 3 to get 24. What was the start?', ['3','8','19'],0,'先 24 ÷ 3 = 8，再 8 − 5 = 3。|First 24 ÷ 3 = 8, then 8 − 5 = 3.'),'undo');

L('5.4','用配对找出全部因数|Find divisors in pairs',[
 S('长方形有几种尺寸？|Which side lengths are possible?',
 '用 24 个单位方块拼长方形。若宽是 3，长就必须是 24 ÷ 3 = 8。能整除 24 的正整数叫它的**因数**。交换长宽仍是同一种尺寸。|Arrange 24 unit squares in a rectangle. With width 3, the length must be 24 ÷ 3 = 8. A positive integer dividing 24 exactly is a **divisor** of 24. Swapping the sides gives the same dimensions.',
 T(['较短边|Shorter side','较长边|Longer side'],[[1,24],[2,12],[3,8],[4,6]])),
 S('为什么可以提前停？|Why can we stop early?',
 '设短边 d，长边至少是 d，面积 n 至少是 d × d。若 d × d 已大于 n，后面的数都不可能是短边。\n\n使 d² ≤ n 的最大整数约为 √n，所以试除到这里需要 O(√n) 步。判断时直接乘整数，就不用担心开平方后的舍入。|If the short side is d, the other is at least d, so the area n is at least d × d. Once d × d exceeds n, no larger number can be the short side.\n\nThe largest integer with d² ≤ n is about √n, so trying these divisors takes O(√n) steps. Multiplying integers avoids rounding a square root.',
 C('n = 36\nd = 1\nwhile d * d <= n:\n    if n % d == 0:\n        print(d, n // d)\n    d += 1','','1 36\n2 18\n3 12\n4 9\n6 6'),
 '如果目标改为数不同因数，一般每对贡献两个，正方形 6 × 6 只贡献一个。|To count distinct divisors, a pair normally contributes two, but 6 × 6 contributes only one.')
],Q('面积 25，若循环用 `d*d < n`，会漏掉什么？|Area 25. What does `d*d < n` miss?', ['1 × 25','5 × 5','没有|Nothing'],1,'5² 恰好等于 25，应包含等号。|5² equals 25, so equality must be included.'),'tiles');

// 6. Strings and contiguous data
L('6.1','比较相邻字符|Compare neighboring characters',[
 S('什么时候要换颜色？|When does the color change?',
 '一排标记是 `AABBA`。按从左到右的顺序涂色。第一位只要拿起画笔，从第二位开始，若颜色与前一位不同就要换笔。先数换笔的次数。|Paint `AABBA` from left to right. At the first mark you simply pick up a brush. Starting at the second, switch brushes if the color differs from the previous mark. Count the switches.',
 T(['下标 i|Index i','目前和前一位|Current and previous','要换吗？|Switch?'],[[1,'A, A','否|No'],[2,'B, A','是|Yes'],[3,'B, B','否|No'],[4,'A, B','是|Yes']])),
 S('循环从 1 开始|Start the loop at 1',
 'i 是这一对中靠右的下标，左边就是 i−1。从 0 开始会访问 `s[-1]`，它在 Python 里是最后一个字符，相当于额外比较了首尾。|Use i for the right index in the pair, so the left one is i−1. Starting at 0 would read `s[-1]`, the last character in Python, and compare the two ends by accident.',
 C('s = "AABBA"\nswitches = 0\nfor i in range(1, len(s)):\n    if s[i] != s[i - 1]:\n        switches += 1\nprint(switches)','','2'),
 '相同颜色连成的一整段叫一组。第一组已经存在，此后每换一次笔就多一组。所以非空字符串的组数是换笔次数加一。|A full stretch of one color is a **run**. The first run already exists. Every switch starts one more, so a nonempty string has one more run than switches.')
],Q('`BAAABB` 有几组？|How many runs are in `BAAABB`?', ['2','3','4'],1,'B、AAA、BB 共三组。|B, AAA and BB make three runs.'),'runs');

L('6.2','找出所有匹配的短串|Find matching substrings',[
 S('两次匹配可以重叠吗？|Can two matches overlap?',
 '在 `ABABA` 中找 `ABA`。从下标 0 和 2 开始都能找到，中间的 A 被两次使用。由原串中连续字符组成的短串叫**子串**。如果题目允许重叠，就要把这两次都计入。|Look for `ABA` in `ABABA`. Matches start at indices 0 and 2. Both use the middle A. A **substring** consists of consecutive characters from the original string. If overlaps are allowed, both matches count.',
 W(['起点|Start','取三个字符|Take three','匹配？|Match?'],[[0,'ABA','是|Yes'],[1,'BAB','否|No'],[2,'ABA','是|Yes']])),
 S('最晚从哪里开始？|What is the last possible start?',
 '原串有 n 个字符，目标有 k 个。从 i 开始取 k 个，用 `s[i:i+k]`。停止下标最大是 n，所以 i 最大是 n−k。`range` 又不含终点，因此写成 `range(n-k+1)`。|Let n be the text length and k the pattern length. Use `s[i:i+k]` for k characters from index i. The stop index can be at most n, so i can be at most n−k. Since `range` excludes its stop, write `range(n-k+1)`.',
 C('s = "ABABA"\npattern = "ABA"\nk = len(pattern)\nfor i in range(len(s) - k + 1):\n    if s[i:i + k] == pattern:\n        print(i)','','0\n2'),
 'Python 的 `s.count(pattern)` 数的是不重叠的匹配。在这个例子中只会返回 1。每个起点复制和比较至多 k 个字符，逐个尝试约需 O(nk)。|Python’s `s.count(pattern)` counts non-overlapping matches. It returns just 1 here. Copying and comparing up to k characters at each start costs O(nk) overall.')
],Q('允许重叠。`AAAA` 中有几处 `AA`？|With overlaps, how often does `AA` occur in `AAAA`?', ['2','3','4'],1,'起点是 0、1、2。|Start indices are 0, 1 and 2.'),'pattern');

L('6.3','预先算好每个开头的和|Build prefix sums',[
 S('同一串数字要加很多次|What if many sums reuse the same numbers?',
 '四天的降雨量是 3、5、2、4。有人问前两天的总量，又有人问前三天的总量。第二个问题可以从第一个答案接着算：8 + 2 = 10。\n\n从开头连续取若干项，叫一个**前缀**。把每一种前缀的和都记下来，就得到**前缀和**。|Rainfall over four days is 3, 5, 2 and 4. Someone asks for the first two days, then the first three. Continue from the first answer: 8 + 2 = 10.\n\nA **prefix** is the first few items of a sequence. Record the sum of every prefix to build **prefix sums**.',
 W(['已取项数 k|Items taken k','新加的数|Added','前 k 项和 P[k]|Sum P[k]'],[[0,'—',0],[1,3,3],[2,5,8],[3,2,10],[4,4,14]])),
 S('为什么多存一个 0？|Why store an extra zero?',
 '`P[k]` 表示前 k 项之和。一个都没取时和是 0，因此先放入 `P[0] = 0`。再把每个数加到上一个和上。`P[-1]` 总是取当前最后一项。|`P[k]` means the sum of the first k values. Taking no items gives 0, so start with `P[0] = 0`. Add each new value to the latest total. `P[-1]` always reads the last entry so far.',
 C('rain = [3, 5, 2, 4]\nP = [0]\nfor amount in rain:\n    P.append(P[-1] + amount)\nprint(P)','','[0, 3, 8, 10, 14]'),
 'n 项原数据有 n+1 个前缀和。`rain[2]` 是第三天的雨量，`P[2]` 却是前两天的总量，因为这里的 2 表示项数。|For n input values, there are n+1 prefix sums. `rain[2]` is day three, but `P[2]` is the total for two days because the 2 here is a count.')
],Q('用 `P[i]` 表示前 i 项的和。原数据是 `[4, -1, 2]`，`P[2]` 是多少？|`P[i]` is the sum of the first i items. For `[4, -1, 2]`, what is `P[2]`?', ['−1','3','5'],1,'只取前两项，4 + (−1) = 3。|Take the first two values: 4 + (−1) = 3.'));

L('6.4','用两个前缀和求中间一段|Subtract two prefixes',[
 S('如何只留下第 2 到第 3 天？|How can we keep just days 2 and 3?',
 '仍用第 1 到 4 天的降雨量 3、5、2、4。先取前三天共 10，再减去第一天的 3，剩下 7。被减去的部分恰好是目标区间开始之前的所有天。|Use the rainfall 3, 5, 2 and 4 on days 1 through 4. Take the first three days, totaling 10, then subtract day one’s 3 to leave 7. The part removed is everything before our interval.',
 T(['要求|Days wanted','保留到|Take through','减去|Remove','结果|Result'],[['2–3','P[3]','P[1]',7],['1–2','P[2]','P[0]',8],['4–4','P[4]','P[3]',4]])),
 S('先写清编号从哪里开始|Choose the numbering first',
 '天数从 1 开始，左右两端都要。要 L 到 R 天，就取前 R 天之和，减去前 L−1 天之和。L 等于 1 时，正好能用那个额外的 0。|Number days from 1 and include both ends. For days L through R take the first R days and subtract the first L−1 days. When L is 1, the extra zero makes this work without any exception.',
 C('P = [0, 3, 8, 10, 14]\nfor L, R in [(2, 3), (1, 2), (4, 4)]:\n    print(P[R] - P[L - 1])','','7\n8\n4'),
 '准备 P 时把 n 天的雨量各加一次。每次提问只读两个数，做一次减法。若有 q 次提问，两部分先后执行，合起来用时 O(n+q)。|Building P adds each of the n readings once. Each question needs two lookups and one subtraction. With q questions, preparation and answering take O(n+q) time together.'),
 S('改用从零开始的下标呢？|What changes with zero-based indices?',
 '还是求第二、三天的雨量。这两天在 `rain` 里的下标是 1 和 2。`P` 的下标却表示天数。先别套公式：算到下标 2 为止一共包含几天？又要去掉开头几天？|We still want days two and three. Their indices in `rain` are 1 and 2, but an index in `P` counts days. Up to and including index 2, how many days have we counted? How many must we remove from the beginning?',
 W(['项目|Part','下标|Indices','天数|Days','总量|Sum'],[['取到右端|Through right end','0, 1, 2',3,'P[3] = 10'],['去掉左端之前|Before left end','0',1,'P[1] = 3'],['剩下|Kept','1, 2',2,'10 − 3 = 7']]),
 '下标 0 到 r 共 r+1 项。下标 l 前面正好是 l 项。要保留下标 l 到 r，含两端，就用 `P[r+1] - P[l]`。试试只留下下标 0：你应该得到哪两个前缀的差？|From index 0 through r there are r+1 items. Exactly l items come before index l. For indices l through r inclusive, use `P[r+1] - P[l]`. If you want only index 0, which two prefixes do you subtract?')
],Q('天数从 1 编号。只求第 5 天，应写什么？|For days starting at 1, how do you get just day five?', ['P[5] − P[4]','P[5] − P[5]','P[6] − P[5]'],0,'前五天减去前四天。|Subtract the first four days from the first five.'),'rainfall');
