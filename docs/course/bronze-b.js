import {L,S,Q,C,T,W,K} from './model.js';

// 4. Sorting and greedy arguments
L('4.1','排序后直接统计数量|Read counts from a sorted list',[
 S('排序后，满足阈值条件的元素连成一段|Sorting groups all qualifying values together',
 '四个人能摸到的高度分别是 `8, 3, 6, 6`，横杆设在 `6`。未排序时必须逐个检查；按从小到大排序后，所有能摸到横杆的人都连续排在右侧。|Four people reach heights `8, 3, 6, 6` and the bar is at `6`. After sorting in increasing order, everyone who reaches the bar sits in one contiguous suffix on the right.',
 T(['下标|Index',0,1,2,3], [['高度|Reach',3,6,6,8],['能摸到 6？|Reaches 6?','否|No','是|Yes','是|Yes','是|Yes']]),
 '第一个达到 6 的位置是下标 `1`，它左边有 1 个人，因此右边连同自己共有 `4 − 1 = 3` 人。一般地，长度为 `n` 的排序列表从下标 `i` 到末尾共有 `n − i` 项。|The first qualifying index is `1`, with 1 person to its left, leaving `4 − 1 = 3` people from index `1` onward. In general, a list of length `n` has `n − i` elements from index `i` through the end.'),
 S('区分 sorted(a) 与 a.sort()|Distinguish sorted(a) from a.sort()',
 '`sorted(reach)` 返回一个排好序的**新列表**，原列表 `reach` 保持不变；`reach.sort()` 直接原地修改 `reach` 并返回 `None`。如果后续还需要原顺序，用 `sorted(...)`。|`sorted(reach)` returns a **new** sorted list and leaves `reach` unchanged; `reach.sort()` modifies `reach` in place and returns `None`. Use `sorted(...)` when you still need the original order.',
 C('reach = [8, 3, 6, 6]\na = sorted(reach)\nprint(a)\nfor i in range(len(a)):\n    if a[i] >= 6:\n        print(len(a) - i)\n        break','','[3, 6, 6, 8]\n3'),
 '找到第一个 `>= 6` 的下标后立刻 `break`，避免重复计数。若没有任何人达到横杆高度，提前设 `ans = 0` 就能自然输出 `0`。|Stop with `break` at the first index where `a[i] >= 6`. Initializing `ans = 0` before the loop ensures `0` is printed if nobody qualifies.',
 K('b = sorted(a)           # new sorted list (keeps a)\na.sort()                # sort a in place (returns None)\na.sort(reverse=True)    # sort descending in place','Python 排序常用写法：注意不要写 `a = a.sort()`（那会把 `a` 变成 `None`）。|Standard Python sorting forms; never write `a = a.sort()` because `.sort()` returns `None`.')),
 S('对数 log₂ n：不断减半的次数|Logarithm log₂ n: how many halvings reach 1',
 '把 8 个数平分成两组，每组再平分，直到每组只剩 1 个数：大小依次为 `8 → 4 → 2 → 1`，共减半 3 次，因为 `2³ = 8`。这个次数叫做以 2 为底的对数，写作 `log₂ 8 = 3`。|Repeatedly splitting 8 items in half gives sizes `8 → 4 → 2 → 1`—3 halvings, because `2³ = 8`. This count is the base-2 logarithm, written `log₂ 8 = 3`.',
 T(['n','减半次数（向上取整）|Halvings (rounded up)','n × 次数|n × steps'],[[8,3,24],[16,4,64],[1024,10,10240]]),
 '如果不能整除，每步按较大的一半继续拆，例如 `5 → 3 → 2 → 1` 同样只需 3 次。即使 `n = 100,000`，`log₂ n` 也只有约 17。|For uneven splits, follow the larger half (`5 → 3 → 2 → 1` takes 3 steps). Even at `n = 100,000`, `log₂ n` is only about 17.'),
 S('合并两个已排序的小组|Merge two already-sorted groups',
 '把两个已排好序的小组 `[2, 7]` 和 `[1, 4]` 合成一个有序列表时，每一步只需比较两队**队首**的元素，把较小的移入结果即可。|To merge two sorted groups `[2, 7]` and `[1, 4]`, compare only the **first** remaining element of each group and move the smaller one to the output.',
 W(['左|Left','右|Right','合并结果|Result'],[['2, 7','1, 4','—'],['2, 7','4','1'],['7','4','1, 2'],['7','—','1, 2, 4'],['—','—','1, 2, 4, 7']]),
 '每组队首都是该组剩余元素里的最小值，因此两者中较小的必然是全体剩余元素里的最小值。当一边用完后，另一边剩下的有序元素直接接到末尾。|Each group’s front is its minimum, so the smaller of the two fronts is the overall minimum. Once one group empties, append the rest of the other directly.'),
 S('排序的时间复杂度：O(n log n)|Why sorting takes O(n log n) time',
 '把 8 个单独的数两两合并成 4 组，再合并成 2 组，最后合并成 1 组。虽然每轮合并次数减半，但每次合并的元素翻倍，所以**每一轮**都恰好移动 `n = 8` 个元素。|Starting with 8 groups of 1 and merging pairs takes 3 rounds. Each round halves the number of merges while doubling their size, so **every round** moves all `n = 8` items.',
 W(['轮次|Round','合并后的组长|New group size','移入结果的项数|Items moved'],[[1,2,'4 × 2 = 8'],[2,4,'2 × 4 = 8'],[3,8,'1 × 8 = 8']]),
 '共有约 `log₂ n` 轮，每轮处理 `n` 项，总工作量为 `O(n log n)`。估算 Python `sorted()` / `.sort()` 对普通整数排序的耗时，统一按 `O(n log n)` 计算（`n = 100,000` 非常快）。|About `log₂ n` rounds of `n` items each give `O(n log n)` total work. Use `O(n log n)` as the standard complexity bound for Python’s `sorted()` and `.sort()`.')
],Q('`[1, 3, 3, 3, 9]` 中至少为 3 的数有几个？|How many entries of `[1, 3, 3, 3, 9]` are at least 3?', ['2','3','4'],2,'第一个 3 在下标 1。从这里起有 5 − 1 = 4 项。|The first 3 is at index 1. There are 5 − 1 = 4 entries from there onward.'));

L('4.2','排除不可能更优的选择|Rule out unnecessary candidates',[
 S('把无限个候选缩减为输入里的值|Narrow candidates down to values in the input',
 '沿用高度 `3, 6, 6, 8`，要求至少 2 人能摸到横杆，且横杆尽量高。把横杆设在 `4`、`5`、`6` 时，合格的都是同一批 3 个人，显然设在 `6` 最高。|With heights `3, 6, 6, 8`, we want the highest bar that at least 2 people can reach. Heights `4`, `5`, and `6` qualify the exact same 3 people, so `6` always beats `4` and `5`.',
 T(['横杆高度|Bar height','够得着的人数|People who reach'],[['1–3',4],['4–6',3],['7–8',1]]),
 '把任意可行高度抬高到“当前合格者中的最低高度”，人数不变而高度更优。因此，最优横杆高度一定等于输入里的某个高度，无需枚举区间内的所有整数。|Raising any valid bar up to the shortest qualifying person never loses anyone and improves the height. Thus an optimal bar height must equal one of the input values.'),
 S('只检查每个不同高度的第一次出现|Test only the first copy of each distinct value',
 '值得检查的选择叫做**候选（candidate）**。排序后遍历每个元素，当 `i > 0 and a[i] == a[i - 1]` 时跳过重复值，只对每个高度的首次出现计算人数 `len(a) - i`。|A choice worth testing is a **candidate**. After sorting, skip duplicate values with `if i > 0 and a[i] == a[i - 1]: continue` so each height is checked once at its first index.',
 C('a = sorted([8, 3, 6, 6])\nbest = 0\nfor i in range(len(a)):\n    if i > 0 and a[i] == a[i - 1]:\n        continue\n    if len(a) - i >= 2:\n        best = a[i]\nprint(best)','','6'),
 '`i > 0` 确保访问 `a[i - 1]` 时不会读到列表末尾。下一页看为什么必须保留第一次出现的 `6` 而不是第二次。|`i > 0` prevents `a[i - 1]` from wrapping to the end of the list. The next page shows why the first `6` is the only index whose `n - i` count is accurate.',
 K('a.sort()\nfor i in range(n):\n    if i > 0 and a[i] == a[i - 1]:\n        continue\n    count_ge = n - i   # items >= a[i]','排序后统计 `>= a[i]` 的元素个数：跳过重复值，保证 `n - i` 不会漏掉相等项。|Count items `>= a[i]` after sorting: skipping duplicates ensures `n - i` includes every equal element.')),
 S('为什么重复值必须取首次出现的下标|Why duplicates must use the first index',
 '把排序后的四个人记作 A、B、C、D（高度 `[3, 6, 6, 8]`）。分别在下标 1 和下标 2 用 `n − i` 计算合格人数：|Label the four sorted people A, B, C, D with heights `[3, 6, 6, 8]`, and compare `n − i` at indices 1 and 2:',
 W(['i','高度|Height','从 i 到末尾|From i onward','n − i'],[[0,3,'A B C D',4],[1,6,'B C D',3],[2,6,'C D',2],[3,8,'D',1]]),
 '下标 2 会把同样高度为 6 的 B 漏掉。只有首次出现的下标 1 才保证左边所有人严格小于 6，从而使 `n − i` 准确等于合格人数。|Index 2 wrongly excludes B (who also has height 6). Only the first index guarantees everyone to the left is strictly smaller, making `n − i` exact.'),
 S('按顺序遍历时的平局处理：> 与 >=|Tie-breaking in sorted order: > vs >=',
 '按编号递增依次读入成绩，要求“分数最高优先，同分选编号较小者”。下面代码误用了 `score >= best`，导致同分的 6 号覆盖了 4 号：|When scanning IDs in increasing order and breaking ties by smaller ID, using `>=` wrongly lets player 6 overwrite player 4:',
 C('best = -1\nwinner = 0\nfor player, score in [(2, 8), (4, 12), (6, 12)]:\n    if score >= best:\n        best = score\n        winner = player\nprint(winner)','','6'),
 '把 `>=` 改成严格大于 `>`，就能保留先出现的较小编号 `4`。注意：直接忽略平局只适用于候选已经按“优先级从高到低（如编号从小到大）”排好序的情况；若顺序杂乱，需显式比较 `(score > best) or (score == best and player < winner)`。|Changing `>=` to strict `>` keeps the earlier smaller ID `4`. Ignoring ties only works when candidates are already visited in tie-break priority order; otherwise check `score > best or (score == best and player < winner)`.')
],Q('两种方案得分都是 12，要求同分时选较小编号。已记录 4，后来看到 6，怎么办？|Scores tie at 12. Smaller ID wins. You recorded 4, then saw 6. What now?', ['保留 4|Keep 4','换成 6|Switch to 6','相加|Add them'],0,'同分时保留较小编号。若先读到 6 号，再读到同分的 4 号，就要换成 4 号。只有按编号递增处理时，才可以直接忽略同分者。|The smaller ID wins. If 6 came first and 4 tied it later, we would need to switch to 4. Ignoring ties works here because we process IDs in increasing order.'),'college');

L('4.3','用交换论证验证贪心|Justify a greedy choice',[
 S('贪心策略：每步按固定规则做局部最优选择|Greedy: commit to the locally best choice at each step',
 '预算 10 元，书价为 `7, 2, 3, 4`，目标是买到**最多本数**。每一步都优先买当前最便宜的书（2、3、4，共 9 元买 3 本）。这种每步直接锁定局部最优选择的方法叫做**贪心（greedy）**。|With 10 dollars and book prices `7, 2, 3, 4`, buying the cheapest books first (2, 3, 4 for 9 dollars) gives 3 books. Committing to a locally best choice at every step is a **greedy** algorithm.',
 C('money = 10\ncount = 0\nfor price in sorted([7, 2, 3, 4]):\n    if price > money:\n        break\n    money -= price\n    count += 1\nprint(count)','','3')),
 S('用替换法验证：换入更便宜的书不会变差|Exchange check: swapping in a cheaper book never hurts',
 '预算 8 元，书价为 `2, 3, 4, 8`，最多买 2 本。假设某份最优买法选了 `3` 和 `4`（未选最便宜的 `2`），把其中任意一本换成 `2`，对比花费和本数：|With budget 8 and prices `2, 3, 4, 8`, the max count is 2. If an optimal buy chose `3` and `4` (skipping `2`), replacing either book with `2` keeps the count at 2 and lowers the cost:',
 W(['选择|Books','花费|Cost','本数|Count'],[['3, 4',7,2],['2, 4',6,2],['2, 3',5,2]]),
 '替换后本数不变，总花费更低（绝不超预算）。这个推理不依赖具体数字，只依赖“2 是所有书里最便宜的”。|The count stays optimal and the cost can only drop (never exceeding budget). That logic depends only on `2` being the cheapest book.'),
 S('交换论证（Exchange Argument）与适用边界|The exchange argument and when greedy fails',
 '对任意本数最多的方案：若它没买最便宜的书，把其中一本换成最便宜的书，本数不变且花费不增。因此一定存在一份最优方案包含最便宜的书；扣掉这本书后，剩余预算面对相同子问题，重复该步骤即可证明贪心全程正确。|Take any optimal purchase. If it omits the cheapest book, swap one chosen book for the cheapest: count stays equal and cost never rises. Deduct that book and repeat on the remaining budget to prove the greedy plan optimal.',
 T(['改变目标|Change the goal','原贪心是否成立|Still valid?'],[['总页数最多|Maximize total pages','不成立：1 本贵书的页数可能超过 2 本便宜书|No: one expensive book can have more pages than two cheap ones']]),
 '交换论证依赖“每本书对目标的贡献相同（都是 +1 本）”。一旦目标改成总页数或总价值，按单价排序的贪心就不再成立。|This proof relies on every book adding the same value (+1 book). Changing the goal to total pages breaks the exchange proof.')
],Q('同样目标，预算 8，书价 5、3、3、2。最多买几本？|Budget 8, prices 5, 3, 3 and 2. Maximum number of books?', ['1','2','3'],2,'最便宜的三本恰好花 8 元。|The three cheapest cost exactly 8.'),'trips');

L('4.4','按结束时间安排活动|Choose non-overlapping events',[
 S('按开始时间贪心会失败|Sorting by start time fails',
 '想参加尽可能多场互不重叠的活动（前一场结束时刻允许下一场立刻开始）。活动 A 为 `1–9`，B 为 `2–4`，C 为 `4–6`。最早开始的 A 占满整段时间只能选 1 场，而选 B、C 可参加 2 场。|To attend as many non-overlapping events as possible (back-to-back allowed), compare A (`1–9`), B (`2–4`), and C (`4–6`). Earliest start A blocks both B and C, while B and C allow 2 events.',
 T(['活动|Event','开始|Start','结束|Finish'],[['B',2,4],['C',4,6],['A',1,9]])),
 S('替换第一场：结束越早，留给后面的时间越多|Replacing with an earlier finish leaves more room',
 '假设某份最优日程选了 `1–5`、`5–7`、`8–9`。如果存在一场更早结束的活动 `3–4`，用它替换第一场 `1–5`：|Suppose an optimal schedule picks `1–5`, `5–7`, `8–9`. Replacing the first event with an earlier-finishing event `3–4` keeps every later event valid:',
 W(['第一场|First event','空闲时刻|Free at','后续活动|Remaining events'],[['1–5',5,'5–7, 8–9（全部保留|all fit）'],['3–4',4,'5–7, 8–9（全部保留|all fit）']]),
 '后续所有活动都从时刻 5 或更晚开始，因此也必然不早于时刻 4。只要替换进去的活动结束得更早或同样早，就绝不会挤掉后面的任何一场。|Every later event starts at 5 or later, so it also starts at 4 or later. Any replacement finishing no later preserves the entire remaining schedule.'),
 S('按结束时间排序的标准区间贪心|Sort by finish time: standard interval scheduling',
 '根据上面的交换论证，总存在一份最优方案以**结束最早**的活动开头；选完后更新空闲时刻 `free = end`，在剩余满足 `start >= free` 的活动中重复选择结束最早的一场。|By that exchange argument, an optimal schedule always starts with the earliest-finishing event. Update `free = end`, then repeatedly pick the earliest-finishing event with `start >= free`.',
 C('events = [(1, 9), (2, 4), (4, 6)]\norder = []\nfor start, end in events:\n    order.append((end, start))\nfree = 0\nfor end, start in sorted(order):\n    if start >= free:\n        print(start, end)\n        free = end','','2 4\n4 6'),
 'Python 排序元组时默认先比第一项、再比第二项。把 `(end, start)` 放进列表再 `sorted(order)`，即可直接按结束时间升序遍历。|Python sorts tuples by their first element, then the second. Storing `(end, start)` lets `sorted(order)` sort directly by finish time.',
 K('order = [(end, start) for start, end in events]\nfree = 0\nfor end, start in sorted(order):\n    if start >= free:\n        count += 1\n        free = end','最多不重叠区间模板：按 `(end, start)` 升序排序，维护最早空闲时刻 `free`。|Interval scheduling pattern: sort by `(end, start)` and maintain `free = end`.'))
],Q('上一场占用时间 `[2, 6)`，不包括结束时刻。下一场从 6 到 8。两场都能参加吗？|The first event runs from 2 up to but not including 6. Can you also attend an event from 6 to 8?', ['能|Yes','不能|No'],0,'允许相接，所以比较用 `>=`。|Touching is allowed, hence `>=`.'),'shows');

// 5. Elementary math, from the operation to the reason it works.
L('5.1','整除、余数与奇偶|Quotients, remainders and parity',[
 S('整除 //、取余 % 与奇偶性|Integer division //, remainder %, and parity',
 '7 只手套两两配对，得到 3 对余 1 只：`7 = 2 × 3 + 1`。对非负整数 `a` 和正整数 `b`，`a // b` 是完整组数（商），`a % b` 是剩余数（余数，范围 `0` 到 `b − 1`）。|Pairing 7 gloves gives 3 pairs and 1 left over: `7 = 2 × 3 + 1`. For nonnegative `a` and positive `b`, `a // b` is the quotient and `a % b` is the remainder in `0 .. b − 1`.',
 T(['a','a // 2','a % 2'],[[0,0,0],[6,3,0],[7,3,1]]),
 '`a % b == 0` 表示 `a` 能被 `b` 整除。`a % 2 == 0` 是偶数，`a % 2 == 1` 是奇数，这一性质叫做**奇偶性（parity）**。|`a % b == 0` means `b` divides `a` evenly. Remainder 0 mod 2 is even and 1 is odd—this property is **parity**.'),
 S('用取余 % 直接定位周期循环中的位置|Jump directly inside a repeating cycle with %',
 '红、绿、蓝按长度 3 循环出现。从 0 开始编号时，去掉所有完整的 3 步循环，剩下的 `i % 3` 直接决定颜色。|Red, green, and blue repeat with cycle length 3. With 0-based indices, `i % 3` strips out full cycles and directly gives the color.',
 C('colors = ["red", "green", "blue"]\nfor i in [0, 2, 3, 7]:\n    print(i, colors[i % 3])','','0 red\n2 blue\n3 red\n7 green'),
 '如果题目从 **1** 开始编号（例如第 `s` 位起步，前进 `steps` 步），先减 1 转成 0 起始做取余，最后再加 1 转回 1 起始。|If the problem uses **1-based** numbering (start at `s`, advance `steps`), subtract 1 before taking `% n`, then add 1 back.',
 K('idx = (start_0 + steps) % n           # 0-based cycle\npos = ((s - 1) + steps) % n + 1       # 1-based cycle (1..n)','周期定位模板：1 起始编号务必先减 1 取模再加 1，避免出现 0。|Cycle wrap-around pattern: convert 1-based positions to 0-based before `% n`, then add 1 back.'))
],Q('红、绿、蓝按顺序反复出现。第 1 个是红色，第 12 个是什么颜色？|Red, green, blue repeat in order. The first color is red. What is the twelfth?', ['红|Red','绿|Green','蓝|Blue'],2,'下标 11，除以 3 余 2。|Index 11 leaves remainder 2 on division by 3.'),'cycle');

L('5.2','证明一种结果不可能|Prove an outcome impossible',[
 S('用不变量证明目标无法达到|Use an invariant to prove an outcome impossible',
 '桌上有 7 颗石子，每次只能拿走 2 颗或 4 颗。每走一步，石子数都会减少偶数，因此剩余石子数永远保持奇数。|Start with 7 stones and remove 2 or 4 per move. Every move subtracts an even number, so the remaining count stays odd forever.',
 W(['剩下|Left','拿走|Remove','新数量|New count'],[[7,2,5],[5,4,1]]),
 '在所有合法操作下始终保持不变的性质叫做**不变量（invariant）**。这里的不变量是奇偶性：起点 7 是奇数，终点 0 是偶数，因此绝不可能取空。|A property unchanged by every legal move is an **invariant**. Here parity is invariant: 7 is odd and 0 is even, so reaching 0 is impossible.'),
 S('同时检查必要条件与充分条件|Verify both necessity and sufficiency',
 '初始石子数为偶数，是能取空的**必要条件**（不满足就一定无解）。为了确认它也**充分**（满足就一定有解），还需给出一个总能走通的构造：每次取 2 颗即可清空任意非负偶数堆。|Starting even is a **necessary condition** (odd piles fail). To prove it is also **sufficient**, give a strategy that always works: repeatedly removing 2 empties any nonnegative even pile.',
 C('for stones in [0, 2, 5, 8]:\n    if stones % 2 == 0:\n        print("YES")\n    else:\n        print("NO")','','YES\nYES\nNO\nYES'),
 '如果规则改为每次只能拿 4 颗，偶数依然是必要条件，但 `stones = 2` 是反例——此时充分条件应是 `stones % 4 == 0`。|If you may only remove 4 stones, evenness is still necessary, but `stones = 2` disproves sufficiency—the exact condition becomes `stones % 4 == 0`.')
],Q('每次只拿走 3 颗。哪个量保持不变？|Remove exactly three stones per step. What stays fixed?', ['剩余数量|Number left','除以 3 的余数|Remainder on division by 3','奇偶性|Parity'],1,'减 3 是少一整组 3，余数没变。|Subtracting 3 removes one whole group, keeping the remainder.'));

L('5.3','从结果倒推起点|Work backward from a result',[
 S('按逆序撤销每一步操作|Undo operations in reverse order',
 '一个正整数先乘 2，再加 3，得到 17。倒推时必须从**最后一步**开始撤销：先减 3 得 14，再除以 2 得 7。|A positive integer is doubled, then increased by 3, yielding 17. To reverse it, undo the **last** step first: subtract 3 to get 14, then divide by 2 to get 7.',
 T(['方向|Direction','第一步|First step','第二步|Second step'],[['正向|Forward','7 × 2 = 14','14 + 3 = 17'],['倒推|Backward','17 − 3 = 14','14 ÷ 2 = 7']]),
 '若结果是 18，减 3 后得到 15，无法被 2 整除，说明无解。倒推除法前必须先检查余数是否为 0，不能直接用 `//` 丢弃余数。|For result 18, subtracting 3 leaves 15, which is not divisible by 2 (impossible). Always verify `% 2 == 0` before dividing with `//`.'),
 S('用分类讨论筛掉所有非法情况|Filter invalid cases first with casework',
 '把所有可能导致无解的条件先筛出来（例如减 3 后 `x <= 0` 或 `x % 2 != 0`），剩下的分支就一定有唯一合法解。这种穷尽所有分支的分析叫做**分类讨论（casework）**。|Handle every invalid condition first (`x <= 0` or `x % 2 != 0`); every remaining input has a unique valid answer. Splitting all inputs into exhaustive branches is **casework**.',
 C('for result in [3, 17, 18]:\n    x = result - 3\n    if x <= 0 or x % 2 != 0:\n        print("NO")\n    else:\n        print(x // 2)','','NO\n7\nNO'),
 '每一步逆操作唯一时，倒推只有一条路径；若正向含多对一操作（如取绝对值，4 可来自 4 或 −4），则需要同时保留所有可能的分支。|When every step has a unique inverse, working backward follows one line. If a step is many-to-one (like absolute value), keep all valid branches.')
],Q('正向先加 5 再乘 3，最后是 24。原值？|Add 5, then multiply by 3 to get 24. What was the start?', ['3','8','19'],0,'先 24 ÷ 3 = 8，再 8 − 5 = 3。|First 24 ÷ 3 = 8, then 8 − 5 = 3.'),'undo');

L('5.4','用配对找出全部因数|Find divisors in pairs',[
 S('因数成对出现：d 与 n // d|Divisors come in pairs: d and n // d',
 '用 24 块单位方块拼长方形：宽为 `d` 时，长必为 `24 // d`。能整除 `n` 的正整数叫做 `n` 的**因数（divisor）**。只要找到较短边 `d`，就能直接算出配对的较长边 `n // d`。|Tiling a rectangle of area 24 pairs every width `d` with length `24 // d`. Positive integers dividing `n` evenly are **divisors**. Finding the shorter side `d` immediately gives its partner `n // d`.',
 T(['较短边 d|Shorter side d','较长边 n // d|Longer side n // d'],[[1,24],[2,12],[3,8],[4,6]])),
 S('只枚举到 d × d ≤ n，时间降到 O(√n)|Stop at d * d <= n for O(√n) time',
 '若 `d` 是较短边，则 `d ≤ n // d`，即 `d × d ≤ n`。超过这个界限后只是把之前的长宽对调，无需再试。用整数乘法 `d * d <= n` 代替开平方，避免浮点误差。|Since the shorter side satisfies `d ≤ n // d`, we only need `d * d <= n`. Using integer multiplication avoids floating-point rounding errors and runs in `O(√n)` time.',
 C('n = 36\nd = 1\nwhile d * d <= n:\n    if n % d == 0:\n        print(d, n // d)\n    d += 1','','1 36\n2 18\n3 12\n4 9\n6 6'),
 '统计不同因数个数时注意完全平方数：`d * d == n`（如 `6 × 6`）只贡献 1 个因数，其余每对贡献 2 个。|When counting distinct divisors, remember that a perfect square pair (`d == n // d`, like `6 × 6`) contributes 1 divisor instead of 2.',
 K('d = 1\nwhile d * d <= n:\n    if n % d == 0:\n        pair = (d, n // d)\n    d += 1','O(√n) 枚举全部因数对模板：用 `d * d <= n` 避免浮点开方误差。|O(√n) divisor-pair pattern using exact integer comparison `d * d <= n`.'))
],Q('面积 25，若循环用 `d*d < n`，会漏掉什么？|Area 25. What does `d*d < n` miss?', ['1 × 25','5 × 5','没有|Nothing'],1,'5² 恰好等于 25，应包含等号。|5² equals 25, so equality must be included.'),'tiles');

// 6. Strings and contiguous data
L('6.1','比较相邻字符|Compare neighboring characters',[
 S('通过相邻字符变化统计连续段|Detect runs by comparing adjacent characters',
 '从左到右扫描 `AABBA`。第 1 个字符开启第 1 段；从第 2 个字符开始，只要当前字符与前一个字符不同，就发生一次切换并开启新的一段。|Scan `AABBA` from left to right. Index 0 starts the first run; from index 1 onward, every position differing from its left neighbor starts a new run.',
 T(['下标 i|Index i','s[i] 与 s[i−1]|Current and previous','是否切换|Switch?'],[[1,'A, A','否|No'],[2,'B, A','是|Yes'],[3,'B, B','否|No'],[4,'A, B','是|Yes']])),
 S('循环从下标 1 开始，避免 s[-1] 越界回绕|Start the loop at index 1 to avoid wrapping to s[-1]',
 '比较 `s[i]` 与 `s[i - 1]` 时，`i` 必须从 `1` 开始。若误从 `0` 开始，`s[-1]` 在 Python 里会读取字符串末尾字符，把首尾错当成相邻字符。|When comparing `s[i]` and `s[i - 1]`, start `i` at `1`. Starting at `0` reads `s[-1]`—the last character in Python—accidentally comparing both ends.',
 C('s = "AABBA"\nswitches = 0\nfor i in range(1, len(s)):\n    if s[i] != s[i - 1]:\n        switches += 1\nprint(switches)','','2'),
 '连续相同字符组成的整段叫做一个**连续段（run）**。对非空字符串，连续段个数恒等于 `switches + 1`。|Each maximal stretch of equal characters is a **run**. Any nonempty string has exactly `switches + 1` runs.',
 K('for i in range(1, len(s)):\n    if s[i] != s[i - 1]:\n        switches += 1','相邻元素比较模板：从 `1` 遍历到 `len(s) - 1`，确保 `i - 1` 合法。|Adjacent-comparison pattern: start at `1` so `i - 1` never wraps to `-1`.'))
],Q('`BAAABB` 有几组？|How many runs are in `BAAABB`?', ['2','3','4'],1,'B、AAA、BB 共三组。|B, AAA and BB make three runs.'),'runs');

L('6.2','找出所有匹配的短串|Find matching substrings',[
 S('允许重叠时，逐个起点检查子串|Check every start index when matches may overlap',
 '原串中连续的一段字符叫做**子串（substring）**。在 `ABABA` 中找 `ABA`，起点 `0` 和起点 `2` 都能匹配，共用了中间的 `A`。题目允许重叠时，不能在匹配后跳过整段长度，必须逐个起点检查。|A **substring** is a consecutive piece of a string. In `ABABA`, `"ABA"` matches at both index `0` and index `2`, sharing the middle `A`. When overlaps count, check every single start index.',
 W(['起点|Start','切片 s[i:i+3]|Slice s[i:i+3]','匹配？|Match?'],[[0,'ABA','是|Yes'],[1,'BAB','否|No'],[2,'ABA','是|Yes']])),
 S('最后一个合法起点是 n − k|Last valid start index is n − k',
 '设原串长 `n`、短串长 `k`。切片 `s[i:i + k]` 的右端 `i + k` 不能超过 `n`，因此最大起点 `i = n − k`。由于 `range` 不含右端，循环写成 `range(len(s) - k + 1)`。|With text length `n` and pattern length `k`, `s[i:i + k]` requires `i + k ≤ n`, so `i` runs up to `n − k`. Because `range` stops one early, write `range(len(s) - k + 1)`.',
 C('s = "ABABA"\npattern = "ABA"\nk = len(pattern)\nfor i in range(len(s) - k + 1):\n    if s[i:i + k] == pattern:\n        print(i)','','0\n2'),
 '注意：Python 内置的 `s.count(pattern)` 只统计**不重叠**的匹配（上例只会返回 `1`）。逐起点比较的时间复杂度是 `O(nk)`。|Note that Python’s built-in `s.count(pattern)` counts **non-overlapping** matches only (returning `1` above). Checking every start takes `O(nk)` time.',
 K('k = len(pattern)\nfor i in range(len(s) - k + 1):\n    if s[i:i + k] == pattern:\n        ...','允许重叠的子串查找模板：起点范围 `0 .. len(s) - k`。|Overlapping substring search pattern over starts `0 .. len(s) - k`.'))
],Q('允许重叠。`AAAA` 中有几处 `AA`？|With overlaps, how often does `AA` occur in `AAAA`?', ['2','3','4'],1,'起点是 0、1、2。|Start indices are 0, 1 and 2.'),'pattern');

L('6.3','预先算好每个开头的和|Build prefix sums',[
 S('前缀和：把从头开始的累计和存成数组|Prefix sums: store every cumulative total from the start',
 '连续四天的降雨量为 `3, 5, 2, 4`。从第 1 天开始连续取前 `k` 项叫做一个**前缀（prefix）**，把每个前缀的总和预先算出来保存，就得到**前缀和（prefix sums）**。每新增一天，只需在前一个前缀和上加当天雨量。|With rainfall `3, 5, 2, 4`, the first `k` days form a **prefix**. Precomputing every prefix total builds a **prefix sum** array where each entry equals the previous total plus the new day.',
 W(['已取项数 k|Items taken k','新加的数|Added','前 k 项和 P[k]|Sum P[k]'],[[0,'—',0],[1,3,3],[2,5,8],[3,2,10],[4,4,14]])),
 S('在开头放一个 P[0] = 0|Start with P[0] = 0',
 '约定 `P[k]` 表示**前 `k` 项之和**。取 0 项时和为 0，因此先放 `P = [0]`，再逐项追加 `P[-1] + amount`。|Define `P[k]` as the sum of the **first `k` elements**. Starting with `P = [0]` (sum of zero items), append `P[-1] + amount` for each element.',
 C('rain = [3, 5, 2, 4]\nP = [0]\nfor amount in rain:\n    P.append(P[-1] + amount)\nprint(P)','','[0, 3, 8, 10, 14]'),
 '长度为 `n` 的原数组对应长度为 `n + 1` 的前缀和数组 `P`。注意区分：`rain[2]` 是第 3 天的值，而 `P[2]` 是前 2 天的总和。|An array of length `n` produces `n + 1` prefix sums. Keep the indices clear: `rain[2]` is day 3’s value, whereas `P[2]` is the sum of the first 2 days.',
 K('P = [0]\nfor x in a:\n    P.append(P[-1] + x)   # P[k] = sum of first k items','构建一维前缀和的标准模板。|Standard 1D prefix-sum construction.'))
],Q('用 `P[i]` 表示前 i 项的和。原数据是 `[4, -1, 2]`，`P[2]` 是多少？|`P[i]` is the sum of the first i items. For `[4, -1, 2]`, what is `P[2]`?', ['−1','3','5'],1,'只取前两项，4 + (−1) = 3。|Take the first two values: 4 + (−1) = 3.'));

L('6.4','用两个前缀和求中间一段|Subtract two prefixes',[
 S('区间和 = 右端前缀 − 左端之前的前缀|Range sum = prefix through right minus prefix before left',
 '雨量仍为 `3, 5, 2, 4`。求第 2 天到第 3 天的总雨量：先取前 3 天之和 `P[3] = 10`，再减去第 2 天之前（前 1 天）之和 `P[1] = 3`，直接得到 `7`。|For rainfall `3, 5, 2, 4`, the total for days 2 through 3 is the first 3 days (`P[3] = 10`) minus the 1 day before day 2 (`P[1] = 3`), giving `7`.',
 T(['查询区间|Days wanted','取到右端|Take through','减去左端之前|Remove before','结果|Result'],[['2–3','P[3]','P[1]',7],['1–2','P[2]','P[0]',8],['4–4','P[4]','P[3]',4]])),
 S('1 起始闭区间 [L, R]：P[R] − P[L − 1]|1-based inclusive range [L, R]: P[R] − P[L − 1]',
 '当位置从 1 开始编号时，闭区间 `[L, R]` 的和恒等于 `P[R] - P[L - 1]`。当 `L == 1` 时减去 `P[0] = 0`，无需任何特判。|For 1-based inclusive queries `[L, R]`, the sum is always `P[R] - P[L - 1]`. When `L == 1`, subtracting `P[0] = 0` works with no special case.',
 C('P = [0, 3, 8, 10, 14]\nfor L, R in [(2, 3), (1, 2), (4, 4)]:\n    print(P[R] - P[L - 1])','','7\n8\n4'),
 '预处理 `P` 需 `O(n)`，每次查询只需一次减法 `O(1)`，回答 `q` 次查询总计 `O(n + q)`。|Building `P` takes `O(n)` and each query takes `O(1)`, giving `O(n + q)` total time.',
 K('ans = P[R] - P[L - 1]   # 1-based inclusive [L, R]\nans = P[r + 1] - P[l]   # 0-based inclusive [l, r]','两种编号体系的前缀和查询公式；做题前先确认题面是 1 起始还是 0 起始。|Range-sum formulas for 1-based and 0-based inclusive intervals.')),
 S('0 起始闭区间 [l, r]：P[r + 1] − P[l]|0-based inclusive range [l, r]: P[r + 1] − P[l]',
 '如果查询的是原数组的 **0 起始**下标 `l` 到 `r`（例如下标 `1` 到 `2`），按“项数”换算即可：下标 `0..r` 共 `r + 1` 项，下标 `l` 之前正好有 `l` 项。|For **0-based** inclusive indices `l` through `r` (such as indices `1` and `2`), convert to counts: indices `0..r` contain `r + 1` items, and `l` items come before index `l`.',
 W(['部分|Part','包含下标|Indices','项数|Count','前缀和|Prefix sum'],[['取到右端|Through right end','0, 1, 2',3,'P[3] = 10'],['去掉左端之前|Before left end','0',1,'P[1] = 3'],['剩下|Kept','1, 2',2,'10 − 3 = 7']]),
 '因此 0 起始闭区间 `[l, r]` 的和是 `P[r + 1] - P[l]`。例如只取下标 `0` 一项时，得到 `P[1] - P[0]`。|Thus the 0-based inclusive sum is `P[r + 1] - P[l]`. For index `0` alone, this gives `P[1] - P[0]`.')
],Q('天数从 1 编号。只求第 5 天，应写什么？|For days starting at 1, how do you get just day five?', ['P[5] − P[4]','P[5] − P[5]','P[6] − P[5]'],0,'前五天减去前四天。|Subtract the first four days from the first five.'),'rainfall');
