import {L,S,Q,C,T,W,K} from './model.js';

// 1. Simulation
L('1.1','逐条执行规则|Follow the rules in order',[
 S('按步骤计算，不能合并溢出|Apply steps in order because overflow is lost',
 '一个水箱容量为 8 升，现有 6 升。先倒入 5 升（超出的水流走），再取走 4 升。\n\n直接合并变化量会算出 `6 + 5 − 4 = 7`，这是错的，因为第一步溢出的 3 升已经流失。必须先完成第一步并截断到容量上限，再执行第二步。|A tank holds at most 8 liters and starts with 6. First pour in 5 liters (excess drains away), then remove 4.\n\nCombining the changes gives `6 + 5 − 4 = 7`, which is wrong because 3 liters spilled in step 1. You must cap the water after step 1 before doing step 2.',
 W(['操作|Action','计算|Calculation','实际水量|Water left'],[['开始|Start','',6],['加入 5|Add 5','6 + 5 = 11 → 截断为 8|6 + 5 = 11 → cap at 8',8],['取走 4|Remove 4','8 − 4 = 4',4]])),
 S('维护状态并逐步模拟|Track state and simulate each step',
 '执行第二步时，只需要知道当前水量是 8 升，不需要记住之前溢出了多少。像这样为了让下一步继续执行而保存的当前信息叫做**状态（state）**。按输入顺序逐步更新状态的方法叫做**模拟（simulation）**。|Step 2 only needs the current water level (8 liters), not how much spilled earlier. The information you keep to perform the next step is the **state**. Updating that state in order is **simulation**.',
 C('water = 6\ncapacity = 8\nfor change in [5, -4]:\n    water += change\n    water = min(water, capacity)\n    print(water)','','8\n4'),
 '`min(water, capacity)` 把超过上限的值截回 `capacity`；若还可能出现负数，再加一行 `water = max(water, 0)`。把 `[5, -4]` 换成 `[-4, 5]` 后，输出变为 `2` 和 `7`。|`min(water, capacity)` caps the value at `capacity`; if the level can also drop below 0, add `water = max(water, 0)`. Swapping `[5, -4]` to `[-4, 5]` changes the output to `2` and `7`.',
 K('val += delta\nval = min(val, cap)   # cap upper bound\nval = max(val, 0)     # cap lower bound','每步更新后立即把状态限制在合法区间 `[0, cap]` 内。|Clamp the state into `[0, cap]` immediately after each step.'))
],Q('如果还要输出总共溢出多少，除了当前水量，需要另记什么？|If we also need the total spilled, what else should we keep?', ['上一次操作|The last action','每次超出容量的部分之和|The sum of the excess at each fill','历史最高水量|The highest level'],1,'每次截到容量之前累加多出来的部分。截过之后就看不出溢出了多少。|Add the excess before capping the level. Once capped, the amount lost is no longer visible.'),'battery');

L('1.2','同时修改两个数|Change two values together',[
 S('一次倒水量由两个上限共同决定|Two limits determine the transfer amount',
 'A 桶现有 7 升，B 桶现有 4 升、容量 9 升。从 A 尽量往 B 倒水，同时受两个上限约束：\n- A 最多倒出自己现有的量：`7` 升。\n- B 最多装下剩余的空位：`9 − 4 = 5` 升。\n\n实际倒水量取两者的较小值：`min(7, 5) = 5` 升。|Bucket A holds 7 liters; bucket B holds 4 liters with capacity 9. Pouring from A to B is bounded by two limits:\n- A can give at most what it holds: `7` liters.\n- B can accept at most its empty space: `9 − 4 = 5` liters.\n\nThe actual pour is the smaller limit: `min(7, 5) = 5` liters.',
 T(['A','B','能倒的量|Can pour'],[[7,4,'min(7, 5) = 5'],[2,4,'min(2, 5) = 2'],[2,9,'min(2, 0) = 0']])),
 S('先算出转移量，再同时更新两桶|Compute the transfer once before updating both buckets',
 'A 减少的量必须等于 B 增加的量。如果先修改 `a`，再用改过的 `a` 去算 `b`，结果就会错。先用 `moved` 保存本次转移量，再分别更新 `a` 和 `b`。|What leaves A must enter B. Modifying `a` before computing the change to `b` breaks the rule. Store the transfer in `moved` first, then update both.',
 C('a = 7\nb = 4\nmoved = min(a, 9 - b)\na -= moved\nb += moved\nprint(a, b)','','2 9'),
 '转移前后总水量都是 `7 + 4 = 11`。把 `b` 的初值改成 `9` 时，`moved` 为 `0`，两只桶保持不变。|Total water stays `7 + 4 = 11` before and after. Starting with `b = 9` gives `moved = 0`, leaving both buckets unchanged.',
 K('moved = min(a, cap_b - b)\na -= moved\nb += moved','先算转移量 `moved`，再同步增减两个状态变量。|Compute `moved` once, then subtract from source and add to target.'))
],Q('A 有 3 升水。B 的容量是 9 升，已有 1 升。从 A 往 B 尽量多倒。最后 A、B 各有几升？|A has 3 liters. B holds up to 9 and has 1. Pour as much as possible from A into B. How much is in A and B now?', ['0, 4','0, 9','3, 4'],0,'B 有 8 升空位，但 A 只能给 3 升。|There is room for 8, but A can supply only 3.'));

L('1.3','所有位置一起变化|Update all positions at once',[
 S('同步更新必须读取旧状态|Simultaneous updates must read from the old row',
 '三盏灯用 `1` 表示亮、`0` 表示灭。每秒所有灯**同时**变化：最左边的灯熄灭，其余每盏灯变成左邻在**上一秒**的状态。\n\n从 `1 0 0` 出发，1 秒后应为 `0 1 0`。如果直接把第一盏改写成 `0`，第二盏再去读它就会错读成 `0`。|Three lamps use `1` for on and `0` for off. Every second all lamps update **simultaneously**: the leftmost turns off, and every other lamp copies its left neighbor’s **previous** state.\n\nFrom `1 0 0`, the next state is `0 1 0`. Overwriting lamp 0 with `0` in place would cause lamp 1 to read `0` instead of `1`.',
 T(['位置|Index','读旧的一行|Read old row','写入新的一行|Write new row'],[[0,'无左邻|No neighbor',0],[1,'old[0]',1],[2,'old[1]',0]])),
 S('保留旧列表，用新列表收集结果|Keep the old list intact while building the new list',
 '逐步跟踪从 `[1, 0, 0]` 生成下一行的过程：原列表 `lights` 全程只读，新结果逐项写入 `new`。|Trace building the next row from `[1, 0, 0]`: `lights` stays read-only while `new` collects the next values.',
 W(['动作|Action','lights','new'],[['开始|Start','[1, 0, 0]','[]'],['最左边熄灭|First turns off','[1, 0, 0]','[0]'],['读 `lights[0]`|Read `lights[0]`','[1, 0, 0]','[0, 1]'],['读 `lights[1]`|Read `lights[1]`','[1, 0, 0]','[0, 1, 0]']]),
 '整行构造完成后，再执行 `lights = new` 一次性切换。下一秒，下标 2 的灯会读到下标 1 里的 `1`，整行变成 `[0, 0, 1]`。|Only after the whole row is finished do you run `lights = new`. In the next second, index 2 reads that `1` from index 1, producing `[0, 0, 1]`.'),
 S('分离读写的代码模板|Separate reading and writing in code',
 '每一秒先创建全新的 `new = [0]`，其余位置从旧列表 `lights[i - 1]` 读取并追加到 `new`，循环结束再替换 `lights`。|Each second, build a fresh `new = [0]`, read every other lamp from `lights[i - 1]`, and assign `lights = new` only after the inner loop ends.',
 C('lights = [1, 0, 0]\nfor second in range(2):\n    new = [0]\n    for i in range(1, len(lights)):\n        new.append(lights[i - 1])\n    lights = new\n    print(lights)','','[0, 1, 0]\n[0, 0, 1]'),
 '注意不要写 `new = lights`，那只会让两个名字指向同一张列表。需要拷贝已有列表时写 `new = lights.copy()`。|Never write `new = lights`, which only makes an alias to the same list. To copy an existing list, write `new = lights.copy()`.',
 K('for step in range(t):\n    nxt = [...]          # build fresh list from cur\n    for i in range(n):\n        nxt[i] = rule(cur, i)\n    cur = nxt            # swap only after full row','同步更新模板：全程读 `cur`、写 `nxt`，一整轮结束后再 `cur = nxt`。|Simultaneous update pattern: read from `cur`, write to `nxt`, then assign `cur = nxt`.'))
],Q('灯的初始状态是 `1 1 0 1`。最左一盏熄灭，其余同时变成左邻原来的状态。一秒后是什么？|Start at `1 1 0 1`. The first light turns off. All others copy their left neighbor’s old value at the same time. What is the new row?', ['0 0 0 0','0 1 0 1','0 1 1 0'],2,'第一位是 0，其余三位依次读取原来的前三位。|Write 0 first, then the original first three values.'),'lamps');

L('1.4','枚举未知起点分别模拟|Try every unknown starting position',[
 S('只追踪标记所在的位置|Track only the marker’s position',
 '桌上有 1、2、3 三个位置，各放一只杯子，标记藏在其中一只下面。每次交换两个位置的杯子，标记跟着移动。我们只关心标记在哪，因此只需追踪一个位置数字 `pos`，不必追踪每只杯子的身份。|Three cups sit at positions 1, 2, and 3, with a marker under one cup. Swapping two cups moves the marker if it is under either cup. Because only the marker matters, track a single position number `pos` instead of all three cups.',
 T(['原位置|Start','交换 1 和 3|Swap 1 and 3','再交换 2 和 3|Then swap 2 and 3'],[[1,3,2],[2,2,3],[3,1,1]])),
 S('用元组列表保存每一次交换|Store each swap as a tuple in a list',
 '把一次交换的两个位置打包成元组 `(a, b)`，按顺序放进列表 `swaps`。遍历时可以直接拆包取出 `a` 和 `b`。|Pack each swap’s two positions into a tuple `(a, b)` inside a list `swaps`, then unpack `a` and `b` as you loop.',
 C('swaps = [(1, 3), (2, 3)]\nfor pair in swaps:\n    a, b = pair\n    print(a, b)','','1 3\n2 3'),
 '上面的两行循环可以简写成 `for a, b in swaps:`，每轮直接把一对数拆给 `a` 和 `b`。下一页直接用这种简写。|The loop header and unpacking combine into `for a, b in swaps:`, which assigns each pair directly to `a` and `b`.',
 K('for a, b in swaps:\n    # a and b hold the two values of each tuple','直接拆包遍历元组列表。|Unpack each tuple directly in the `for` header.')),
 S('枚举每个可能的起点分别模拟|Simulate every possible start from scratch',
 '如果不知道标记最初在哪个位置，只知道它最后停在位置 2，就把 1、2、3 三个起点各模拟一遍，保留最终 `pos == 2` 的起点。|If the start is unknown and you only know the marker ended at 2, simulate all three starts (1, 2, 3) from scratch and keep the start that finishes at `pos == 2`.',
 C('swaps = [(1, 3), (2, 3)]\nfor start in range(1, 4):\n    pos = start\n    for a, b in swaps:\n        if pos == a:\n            pos = b\n        elif pos == b:\n            pos = a\n    if pos == 2:\n        print(start)','','1'),
 '这里必须用 `elif` 而不是两个独立的 `if`：如果写成两个 `if`，刚从 `a` 移到 `b` 的标记会立刻命中第二个 `if` 又被移回 `a`。|`elif` is essential: two separate `if` statements would move a marker from `a` to `b` and immediately move it back to `a`.'),
 S('先读入全部操作，再多次重放|Read all operations into a list before replaying',
 '`input()` 读完一次就到输入末尾，无法倒带。要把同一批交换重放多次，先用循环把每行输入存进 `swaps` 列表，再对每个起点重复遍历 `swaps`。|`input()` can only be read once. To replay the same swaps for multiple starts, read every line into a `swaps` list first, then iterate over `swaps` as many times as needed.',
 C('n = int(input())\nswaps = []\nfor i in range(n):\n    a, b = map(int, input().split())\n    swaps.append((a, b))\n\nprint(swaps)\nfor a, b in swaps:\n    print(a, b)','2\n1 3\n2 3','[(1, 3), (2, 3)]\n1 3\n2 3'),
 '`swaps.append((a, b))` 里有两层括号：内层 `(a, b)` 构造元组，外层 `append(...)` 调用方法。存入列表后，任意循环都可以反复读取。|In `swaps.append((a, b))`, the inner parentheses create the tuple and the outer ones call `append`. Once stored, the list can be replayed for every candidate start.',
 K('ops = []\nfor _ in range(n):\n    a, b = map(int, input().split())\n    ops.append((a, b))','先把多行输入存成元组列表，方便后续多次模拟重放。|Store multi-line input as a list of tuples so you can replay it for multiple starts.'))
],Q('有 s 个起点，每个要模拟 m 次交换。共检查几次交换？|For s starts and m swaps per start, how many swaps are examined?', ['s + m','s × m','m'],1,'表格有 s 行，每行做 m 步。|There are s rows and m steps per row.'),'marker');

// 2. Complete search
L('2.1','找出所有位置对|List every pair once',[
 S('按位置区分元素，每对只数一次|Distinguish items by index and count each pair once',
 '三张票上的数值为 `2, 2, 5`（下标 `0, 1, 2`），要求选两张不同的票使其和为 7。注意两条规则：\n- 下标 0 和 2 与下标 2 和 0 是同一对，只数一次。\n- 下标 0 和下标 1 虽然数值都是 2，但位置不同，所以 `(0, 2)` 和 `(1, 2)` 是两对不同的票。|Three tickets hold `2, 2, 5` at indices `0, 1, 2`, and we want pairs of distinct tickets summing to 7. Follow two rules:\n- Indices `(0, 2)` and `(2, 0)` are the same pair; count it once.\n- Indices 0 and 1 are different tickets even though both hold 2, so `(0, 2)` and `(1, 2)` are two distinct pairs.',
 W(['i','j','和|Sum'],[[0,1,4],[0,2,7],[1,2,7]])),
 S('规定 i < j，避免重复与自配|Enforce i < j to avoid duplicates and self-pairs',
 '任选两个不同下标，必有一小一大。让外层循环枚举较小下标 `i`，内层循环从 `i + 1` 开始枚举较大下标 `j`。这样既不会自己配自己（`i == j`），也不会正反各数一遍。|In any pair of distinct indices, one is smaller. Loop `i` from `0` to `n - 1` and `j` from `i + 1` to `n - 1`. This automatically prevents self-pairs and reversed duplicates.',
 C('tickets = [2, 2, 5]\nn = len(tickets)\nfor i in range(n):\n    for j in range(i + 1, n):\n        if tickets[i] + tickets[j] == 7:\n            print(i, j)','','0 2\n1 2'),
 '把所有候选方案不重不漏地枚举并检验，这种方法叫做**完全搜索（complete search）**。|Systematically generating and testing every candidate is called **complete search**.',
 K('for i in range(n):\n    for j in range(i + 1, n):\n        # check pair (i, j) once','枚举所有无序不同位置对 `(i, j)`（`0 ≤ i < j < n`）的标准模板。|Standard pattern to visit every unordered pair `(i, j)` with `0 ≤ i < j < n` exactly once.')),
 S('计算位置对总数：n(n−1)/2|Count total pairs: n(n−1)/2',
 '如果暂时区分顺序：第一张有 `n` 种选法，第二张不能重复有 `n−1` 种选法，共 `n(n−1)` 种有序对。每对无序组合被算了两次（`(i, j)` 和 `(j, i)`），除以 2 就得到 `n(n−1)/2` 对。|If order mattered, there would be `n` choices for the first ticket and `n−1` for the second, giving `n(n−1)` ordered pairs. Dividing by 2 removes reversed duplicates, leaving `n(n−1)/2` unordered pairs.',
 T(['三张票|Three tickets','对应两种顺序|Two orders, one pair'],[['0, 1','(0, 1)  (1, 0)'],['0, 2','(0, 2)  (2, 0)'],['1, 2','(1, 2)  (2, 1)']]),
 '`n(n−1)/2` 随 `n²` 增长，因此枚举所有位置对的时间复杂度是 `O(n²)`。|`n(n−1)/2` grows quadratically with `n`, so checking all pairs takes `O(n²)` time.')
],Q('四张票都写着 5。要选出和为 10 的两张，多少种？|All four tickets read 5. How many pairs sum to 10?', ['1','6','12'],1,'固定第一张有 3 种，再往后有 2、1、0 种。|Fixing each first ticket gives 3, 2, 1 and 0 choices.'),'pairs');

L('2.2','找出所有连续段|List every contiguous segment',[
 S('用左右端点 [l, r] 确定连续段|Specify a contiguous segment by endpoints [l, r]',
 '一排灯为 `A, B, C`。从中选取一段相邻且不间断的灯（至少一盏），叫做**连续段（contiguous segment）**或**区间**。`A` 和 `C` 中间隔着 `B`，不是连续段。\n\n任意连续段由左端点 `l` 和右端点 `r`（`0 ≤ l ≤ r < n`）唯一确定；当 `l == r` 时表示只含 1 盏灯的连续段。|Three lamps stand in a row: `A, B, C`. A **contiguous segment** is any nonempty uninterrupted stretch (so `A` and `C` alone do not form one).\n\nEvery segment is uniquely defined by its left endpoint `l` and right endpoint `r` with `0 ≤ l ≤ r < n`. When `l == r`, the segment has length 1.',
 T(['l','可用的 r|Possible r','连续段|Segments'],[[0,'0, 1, 2','A, AB, ABC'],[1,'1, 2','B, BC'],[2,'2','C']])),
 S('枚举所有连续段：切片右端要写 r + 1|Enumerate all segments with slice row[l:r + 1]',
 '下标 `l` 到 `r`（含两端）共有 `r − l + 1` 个元素。因为 Python 切片 `[start:stop]` 不包含 `stop`，所以取到下标 `r` 必须写 `row[l:r + 1]`。|Indices `l` through `r` inclusive contain `r − l + 1` items. Because Python slices `[start:stop]` exclude `stop`, write `row[l:r + 1]` to include index `r`.',
 C('row = "ABC"\nn = len(row)\nfor l in range(n):\n    for r in range(l, n):\n        print(row[l:r + 1])','','A\nAB\nABC\nB\nBC\nC'),
 '',
 K('for l in range(n):\n    for r in range(l, n):\n        seg = a[l:r + 1]   # includes both l and r','枚举所有非空连续段的标准两层循环。注意 `r` 从 `l` 开始，切片右端是 `r + 1`。|Standard loop over all nonempty contiguous segments: `r` starts at `l`, and the slice stops at `r + 1`.')),
 S('把每段内部的复制与扫描计入工作量|Account for work done inside each segment',
 '上页虽然只打印了 6 段，但不同长度的切片复制成本不同：`"ABC"` 复制 3 个字符，`"A"` 复制 1 个字符。按左端点分组统计实际复制的字符数：|Even though the loop printed 6 segments, slicing `"ABC"` copies 3 characters while `"A"` copies 1. Grouping by start index shows the true character count:',
 W(['起点|Start','切片|Slices','复制的字符数|Characters copied'],[[0,'A, AB, ABC','1 + 2 + 3 = 6'],[1,'B, BC','1 + 2 = 3'],[2,'C','1']]),
 '6 段共复制了 10 个字符。估算时间复杂度时不能只数外层循环次数，还要把每段内部扫描或切片的工作量乘进去。|Those 6 segments copy 10 characters in total. Always include the work done inside each segment when estimating time complexity.'),
 S('三层工作量的上界：O(n³)|Upper bound for scanning every segment: O(n³)',
 '长度为 `n` 的序列最多有 `n²` 对端点 `(l, r)`，每段长度最多为 `n`。如果每段都做一次切片或遍历，总操作次数上界为 `n² × n = n³`，即 `O(n³)`。|A sequence of length `n` has at most `n²` endpoint pairs `(l, r)`, and each segment has length at most `n`. Slicing or scanning every segment therefore takes at most `n² × n = n³` steps, or `O(n³)`.',
 T(['n','n³'],[[100,'1,000,000'],[10000,'1,000,000,000,000']]),'实际操作数约为 `n³/6`（因为多数段更短），但增长率仍是 `O(n³)`：`n ≤ 100` 很快，`n = 10,000` 必然超时。|The exact count is around `n³/6` because shorter segments cost less, but the growth rate is still `O(n³)`: fast for `n ≤ 100`, far too slow for `n = 10,000`.')
],Q('四个位置中有多少个非空连续段？|How many nonempty segments are there in a row of four?', ['6','10','16'],1,'按左端点分组，有 4 + 3 + 2 + 1 个。|Group by left end to get 4 + 3 + 2 + 1.'),'daisy');

L('2.3','顺序也算一种选择|Try every ordering',[
 S('排列与阶乘 n!|Permutations and factorial n!',
 '把 `A, B, C` 每个字母恰好使用一次并排成一行，不同顺序算不同方案，每一种排法叫做一个**排列（permutation）**。第一位有 3 种选法，第二位剩 2 种，第三位剩 1 种，共 `3 × 2 × 1 = 6` 种。|An ordering that uses each of `A, B, C` exactly once is a **permutation**. There are 3 choices for position 1, 2 for position 2, and 1 for position 3, giving `3 × 2 × 1 = 6` orders.',
 T(['第一位|First','可能的排列|Possible orders'],[['A','ABC, ACB'],['B','BAC, BCA'],['C','CAB, CBA']]),'`n × (n−1) × … × 1` 写作 `n!`（n 的阶乘）。`8! = 40,320` 适合直接枚举，而 `12! = 479,001,600` 已经太大。使用排列枚举前务必先看 `n` 的上限。|We write `n × (n−1) × … × 1` as `n!` (“n factorial”). `8! = 40,320` is easy to enumerate, whereas `12! = 479,001,600` is too large. Always check the maximum `n` first.'),
 S('用 itertools.permutations 生成全部排列|Generate permutations with itertools.permutations',
 'Python 标准库 `itertools` 提供 `permutations(items)`，可以逐个生成所有排列。每轮返回的是一个元组（tuple），可用下标 `row[0]`、`row[1]` 访问各位置。|Python’s standard `itertools` module provides `permutations(items)`, which yields each ordering one by one as a tuple indexed by `row[0]`, `row[1]`, and so on.',
 C('from itertools import permutations\nfor row in permutations("AB"):\n    print(row, row[0])','',"('A', 'B') A\n('B', 'A') B"),
 '把 `"AB"` 改成 `"ABC"` 会依次生成上页表格里的 6 个三元组；中间位置对应下标 `row[1]`。|Changing `"AB"` to `"ABC"` yields all 6 triples from the previous table, with the middle letter at `row[1]`.',
 K('from itertools import permutations\nfor row in permutations(items):\n    ...','逐个枚举 `items` 的全部排列；每轮 `row` 是一个元组。|Iterate through all permutations of `items`; each `row` is a tuple.')),
 S('先生成排列，再按条件筛选|Generate permutations and filter by rules',
 '下面枚举 `"ABC"` 的所有排列，只保留中间字母为 `"B"`（即 `row[1] == "B"`）的方案，并用 `"".join(row)` 把元组拼回字符串输出。|Below, we generate every permutation of `"ABC"`, keep only those with `"B"` in the middle (`row[1] == "B"`), and join each tuple back into a string with `"".join(row)`.',
 C('from itertools import permutations\nfor row in permutations("ABC"):\n    if row[1] == "B":\n        print("".join(row))','','ABC\nCBA'),
 '注意：`permutations` 按位置区分元素。如果输入字符串含重复字母（例如 `"AAB"`），不同位置顺序可能拼出相同的文本。|Note that `permutations` treats positions as distinct, so duplicate input characters (like `"AAB"`) can produce identical strings.',
 K('text = "".join(row)   # tuple of strings -> one string','把字符元组拼接成一个字符串。|Join a tuple of single-character strings into one string.'))
],Q('5 人排队，第一人已定。还要试多少种顺序？|Five people line up. The first person is fixed. How many orders remain?', ['5','24','120'],1,'剩下四人有 4 × 3 × 2 × 1 种排法。|Four people remain, giving 4 × 3 × 2 × 1 orders.'),'lineup');

L('2.4','每一件都可以选或不选|Choose a subset',[
 S('子集数量随物品数翻倍：2ⁿ|Subsets double with each item: 2ⁿ',
 '有重量为 2 和 5 的两只包，每只包都可以选择“拿”或“不拿”，不关心拿起的顺序。这样挑出的一组物品叫做**子集（subset）**。|You have bags of weights 2 and 5. Each bag can be taken or left behind, and order does not matter. Any such selection is a **subset**.',
 W(['选 2？|Take 2?','选 5？|Take 5?','总重|Weight'],[['否|No','否|No',0],['否|No','是|Yes',5],['是|Yes','否|No',2],['是|Yes','是|Yes',7]]),
 '每增加 1 只包，已有方案都分成“不拿”和“拿”两条分支，方案总数翻倍。因此 `n` 件物品共有 `2ⁿ` 个子集。|Each added bag splits every existing choice into two (leave or take), doubling the count. Therefore `n` items have `2ⁿ` subsets.'),
 S('先收集新总重，再合并，避免同一件拿两次|Collect new totals separately so each item is used at most once',
 '处理完重 2 的包后，已有总重 `[0, 2]`。加入重 5 的包时，每个旧总重对应两种后续：保持不变（不拿 5），或加上 5（拿 5）。|After the 2-unit bag, the reachable totals are `[0, 2]`. Adding the 5-unit bag keeps each old total (leave 5) and creates one shifted total (take 5).',
 W(['旧总重|Old','不拿 5|Leave 5','拿 5|Take 5'],[[0,0,'0 + 5 = 5'],[2,2,'2 + 5 = 7']]),
 '不能在遍历 `totals` 的同时直接 `totals.append(old + 5)`，否则循环稍后会读到刚加进去的 `5` 并再加一次 `5` 得到 `10`（把 5 号包拿了两次）。先放进临时列表 `extra`，循环结束再合并。|Do not append `old + 5` directly into `totals` while iterating over it, or the loop will visit that new `5` and add `5` a second time (taking the same bag twice). Collect new totals in `extra` first, then merge.'),
 S('用列表逐步扩展所有子集总重|Extend all subset sums step by step',
 '从空集总重 `totals = [0]` 出发。每读入一件物品 `w`，把所有 `old + w` 收集到 `extra`，再用 `totals.extend(extra)` 合并。|Start from the empty subset `totals = [0]`. For each item `w`, collect `old + w` in `extra`, then merge with `totals.extend(extra)`.',
 C('totals = [0]\nfor w in [2, 5]:\n    extra = []\n    for old in totals:\n        extra.append(old + w)\n    totals.extend(extra)\n    print(totals)','','[0, 2]\n[0, 2, 5, 7]'),
 '`totals.extend(extra)` 把 `extra` 中的所有元素逐个追加到 `totals` 末尾。`n = 20` 时子集数就超过 `10⁶`，因此该方法适用于 `n ≤ 20` 左右的小规模问题。|`totals.extend(extra)` appends every item of `extra` to `totals`. At `n = 20`, `2ⁿ` already exceeds `10⁶`, so subset enumeration fits small `n` (roughly `n ≤ 20`).',
 K('totals = [0]\nfor w in weights:\n    extra = [old + w for old in totals]\n    totals.extend(extra)','子集和扩展模板：先用 `extra` 生成“选当前项”的结果，再合并回 `totals`。|Subset-sum extension pattern: build the “take” results in `extra`, then extend `totals`.'))
],Q('两只不同的包都重 3。总重 3 出现几次？|Two different bags each weigh 3. How often does total 3 occur?', ['1','2','3'],1,'只拿第一只和只拿第二只是不同的子集。|Taking just the first bag and taking just the second are distinct subsets.'),'packs');

L('2.5','用递归拆解问题|Solve smaller subproblems with recursion',[
 S('用递归拆解问题：先做一步，剩下的交给自己|Break work down with recursion: one step plus a smaller call',
 '从 3 倒数到 1，除了写循环，还可以描述为：先打印 `n`，再把“从 `n − 1` 倒数”交给同一个函数。函数在内部调用自身叫做**递归（recursion）**。|Counting down from 3 to 1 can be written as: print `n`, then hand “count down from `n − 1`” to the same function. A function calling itself is **recursion**.',
 C('def down(n):\n    if n == 0:\n        return\n    print(n)\n    down(n - 1)\n\ndown(3)','','3\n2\n1'),
 '每次调用都有自己独立的参数 `n`。开头的 `if n == 0: return` 是**终止条件（base case）**，确保递归不会无限调用下去。|Each call has its own `n`. The opening `if n == 0: return` is the **base case** that stops recursion from running forever.',
 K('def solve(n):\n    if n == 0:        # 1. base case (stop)\n        return\n    # 2. do one step\n    solve(n - 1)      # 3. smaller recursive call','递归函数的三要素：终止条件、当前一步、更小规模的自身调用。|Three parts of a recursive function: base case, current step, and smaller self-call.')),
 S('每次 return 只结束当前这一层调用|Each return ends only the current call',
 '跟踪 `down(2)` 的执行过程：当外层调用内层函数时，外层会暂停等待；内层 `return` 后，控制权回到上一层继续执行。|Trace `down(2)`: when a call invokes a deeper call, it pauses and waits; when the deeper call returns, execution resumes in its caller.',
 W(['执行中|Running','动作|Action','等待中|Waiting'],[['down(2)','打印 2，调用 down(1)|Print 2, call down(1)','—'],['down(1)','打印 1，调用 down(0)|Print 1, call down(0)','down(2)'],['down(0)','触发终止条件，返回|Hit base case, return','down(2), down(1)'],['down(1)','函数结束，返回|End reached, return','down(2)'],['down(2)','函数结束，返回|End reached, return','—']]),
 '每一层调用互不干扰，返回顺序与调用顺序正好相反（后进先出）。|Each call keeps its own state and returns in reverse order of entry (last in, first out).'),
 S('递归调用之后的语句在返回时执行|Code after the recursive call runs on the way back',
 '在 `visit(n - 1)` 后面再加一行 `print("end", n)`，就能看到每一层返回后从哪里恢复执行：先依次打印 `start 2`、`start 1`，等 `visit(0)` 返回后，再依次打印 `end 1`、`end 2`。|Adding `print("end", n)` after `visit(n - 1)` shows where each caller resumes: `start 2` and `start 1` print on the way down, then `end 1` and `end 2` print on the way back up.',
 C('def visit(n):\n    if n == 0:\n        return\n    print("start", n)\n    visit(n - 1)\n    print("end", n)\n\nvisit(2)','','start 2\nstart 1\nend 1\nend 2'),
 '下一课的回溯正是利用这一特性：在递归调用**之前**做出选择，在递归调用**之后**撤销选择。Python 默认递归深度上限约 1000 层，过深会报 `RecursionError`。|Backtracking in the next lesson relies on this exact order: make a choice **before** the recursive call, and undo it **after** the call returns. Python limits recursion depth to roughly 1000 calls (`RecursionError` if exceeded).'),
 S('递归函数向上层返回计算结果|Return values back up the recursion',
 '计算 `1 + 2 + … + n` 时，`total(n)` 可以先把更小的和 `earlier = total(n - 1)` 算出来，再返回 `earlier + n`。当 `n == 0` 时没有数要加，直接返回 `0`。|To compute `1 + 2 + … + n`, `total(n)` asks for `earlier = total(n - 1)` and returns `earlier + n`. At `n == 0`, there are no terms left, so it returns `0`.',
 C('def total(n):\n    if n == 0:\n        return 0\n    earlier = total(n - 1)\n    return earlier + n\n\nprint(total(3))','','6'),
 '逐层回传结果：`total(0)` 返回 `0` → `total(1)` 返回 `1` → `total(2)` 返回 `3` → `total(3)` 返回 `6`。若改为 `total(4)`，最外层的 `earlier` 为 `6`，最终返回 `10`。|Values flow back up: `total(0)` → `0`, `total(1)` → `1`, `total(2)` → `3`, `total(3)` → `6`. For `total(4)`, the outermost `earlier` is `6` and the result is `10`.')
],Q('如果 n 从 3 开始，每次减 2，但只在恰好为 0 时停，会怎样？|Start n at 3 and subtract 2 each time. What if we stop only at exactly 0?', ['正常结束|It finishes','跳过 0，继续调用|It skips zero and keeps calling','只调用一次|Only one call'],1,'3、1、−1、−3……不会等于 0。若任务允许，改成 n ≤ 0 时停。|3, 1, −1, −3… never hits zero. If the task permits it, stop at n ≤ 0.'));

L('2.6','试完一种选择，再试另一种|Backtrack after a choice',[
 S('回溯的核心：选择、继续、撤销|Backtracking: choose, recurse, undo',
 '生成所有由 `A`、`B` 组成的 2 位字符串。用列表 `path` 记录当前已选字母：先放入 `A`，尝试完 `AA` 和 `AB` 后，撤销末位再换成 `B`。这种“做出选择 → 递归深入 → 撤销选择”的搜索叫做**回溯（backtracking）**。|Build all 2-letter strings over `A` and `B` using a list `path`: choose `A`, explore `AA` and `AB`, undo the last letter, then try `B`. Exploring by choosing, recursing, and undoing is **backtracking**.',
 W(['动作|Action','path'],[['写 A|Add A','A'],['再写 A，记录|Add A and record','AA'],['撤销末位|Undo last letter','A'],['改写 B，记录|Add B and record','AB']])),
 S('共享列表不会在函数返回时自动恢复|A shared list stays modified after a function returns',
 '与独立参数 `n` 不同，定义在函数外的列表 `path` 被所有调用共享。函数里 `path.append("B")` 的修改在返回后依然保留，必须显式调用 `path.pop()` 才能还原。|Unlike a local parameter `n`, a list `path` created outside the function is shared across every call. Anything appended stays in `path` after return until you explicitly remove it with `path.pop()`.',
 C('path = ["A"]\ndef add_b():\n    path.append("B")\n    print("".join(path))\n\nadd_b()\nprint("".join(path))\npath.pop()\nprint("".join(path))','','AB\nAB\nA'),
 '规则很简单：哪一层 `append` 了一个元素，就在该层递归返回后立刻 `pop()` 掉这一个元素。|Rule of thumb: every `append` is paired with a matching `pop()` right after the recursive call in the same loop iteration.'),
 S('标准回溯框架|Standard backtracking template',
 '当 `len(path) == 2` 时打印当前字符串并返回；否则依次尝试每个字母：`append` → 递归 `build()` → `pop()` 恢复现场。|When `len(path) == 2`, print the completed string and return. Otherwise, for each letter: `append`, call `build()`, and `pop()` to restore `path`.',
 C('path = []\ndef build():\n    if len(path) == 2:\n        print("".join(path))\n        return\n    for letter in "AB":\n        path.append(letter)\n        build()\n        path.pop()\n\nbuild()','','AA\nAB\nBA\nBB'),
 '',
 K('def build():\n    if len(path) == target:\n        record(path)\n        return\n    for choice in choices:\n        path.append(choice)   # choose\n        build()               # recurse\n        path.pop()            # undo','通用回溯三步模板：做选择、递归、撤销。|Standard three-step backtracking template: choose, recurse, undo.')),
 S('用剪枝提前跳过不可能合法的分支|Prune invalid branches early',
 '现在要求不能出现相邻的两个 `A`。只要某一步会拼出 `AA`，后续无论补什么字母都不可能合法，可以直接用 `continue` 跳过整条分支。提前舍弃无效分支叫做**剪枝（pruning）**。|Now forbid adjacent `A`s. Any branch that would create `AA` can never become valid later, so skip it immediately with `continue`. Dropping impossible branches early is **pruning**.',
 C('path = []\ndef build():\n    if len(path) == 3:\n        print("".join(path))\n        return\n    for letter in "AB":\n        if letter == "A" and path and path[-1] == "A":\n            continue\n        path.append(letter)\n        build()\n        path.pop()\nbuild()','','ABA\nABB\nBAB\nBBA\nBBB'),
 '条件里把 `path` 写在 `path[-1] == "A"` 前面，利用短路求值先确认列表非空，防止空列表下标越界。|Checking `path` before `path[-1] == "A"` relies on short-circuiting so `path[-1]` is never accessed when `path` is empty.',
 K('if violates_rule(path, choice):\n    continue   # prune before appending','剪枝放在 `append` 之前：只要当前选择必定导致非法，立刻 `continue`。|Place pruning checks before `append`: skip any choice that already breaks a rule.')),
 S('把回溯改成计数：累加每条分支的返回值|Count valid solutions by summing branch returns',
 '如果只要求合法字符串的个数（长度 2、不含 `AA`），让 `count()` 返回“从当前 `path` 出发能完成多少个合法词”：写满一个合法词返回 `1`，中间层把所有合法子分支的返回值加进局部变量 `total` 并返回。|When you only need the number of valid strings (length 2, no `AA`), let `count()` return how many valid completions exist from the current `path`: return `1` at a valid full length, and in earlier steps sum all branch returns into a local `total`.',
 W(['已有字母|So far','能写成|Completions','返回值|Return value'],[['AB','AB',1],['A','AB',1],['B','BA, BB','1 + 1 = 2'],['空|Empty','AB, BA, BB','1 + 2 = 3']]),
 '以 `A` 开头和以 `B` 开头的方案互不重叠且覆盖全部可能，因此直接相加即可。每层调用各自维护独立的 `total = 0`，避免互相干扰。|Branches starting with `A` and `B` are disjoint and cover every valid string, so summing them gives the exact count. Keep `total = 0` local inside each call.')
],Q('要求最后至少有一个 B，已写 A，仍有两位。能直接放弃吗？|We need at least one B. We have written A with two places left. Can we prune?', ['可以|Yes','还不能|Not yet'],1,'后面可以补 B。只有所有后续都失败才可剪枝。|A later B can still make it valid. Only prune when all continuations fail.'),'codes');

// 3. Remember only the information the next step needs.
L('3.1','用字典统计频数|Count repeated values with a dictionary',[
 S('记录频数而不只是“是否出现”|Track frequencies, not just presence',
 '你有 2 张 `A` 票和 1 张 `B` 票，依次收到 3 个 `A` 请求，每张票只能用一次。只记录“有没有 A”会错误地答应全部 3 次；必须记录每种票还剩几张。一项的出现次数叫做**频数（frequency）**。|You hold two `A` tickets and one `B` ticket, and three requests ask for `A`. Knowing only whether `A` exists would wrongly approve all three; you must track how many copies remain. An item’s count is its **frequency**.',
 W(['请求|Request','还剩几张 A？|A left','满足的请求数|Filled'],[['开始|Start',2,0],['A',1,1],['A',0,2],['A',0,2]])),
 S('用 dict.get(key, 0) 安全读取频数|Read missing keys safely with dict.get(key, 0)',
 '空字典里还没有 `"A"`，直接写 `stock["A"]` 会报 `KeyError`。用 `stock.get("A", 0)` 读取时，若键不存在则返回默认值 `0`，不会报错。|Reading `stock["A"]` on an empty dictionary raises `KeyError`. Using `stock.get("A", 0)` returns `0` when the key is missing.',
 C('stock = {}\nold = stock.get("A", 0)\nprint(old)\nstock["A"] = old + 1\nprint(stock.get("A", 0))','','0\n1'),
 '注意 `get` 只负责读取，不会把键写入字典；真正把 `"A"` 存入字典的是 `stock["A"] = old + 1` 这一行。|`get` only reads—it does not insert the key. The assignment `stock["A"] = old + 1` is what stores `"A"` in the dictionary.',
 K('freq = {}\nfor x in items:\n    freq[x] = freq.get(x, 0) + 1','字典统计频数的标准模板：不存在时按 0 处理再加 1。|Standard frequency-counting pattern with a dictionary.')),
 S('先建库存频数表，再按请求扣减|Build a frequency map and decrement per request',
 '先遍历 `"AAB"` 统计库存，再遍历请求 `"AAAC"`：只要 `stock.get(c, 0) > 0`，就扣减 1 张库存并把 `filled` 加 1。|Count the tickets in `"AAB"` first, then scan requests `"AAAC"`: whenever `stock.get(c, 0) > 0`, decrement the stock and increment `filled`.',
 C('stock = {}\nfor c in "AAB":\n    stock[c] = stock.get(c, 0) + 1\nprint(stock)\nfilled = 0\nfor c in "AAAC":\n    if stock.get(c, 0) > 0:\n        stock[c] -= 1\n        filled += 1\nprint(filled)', '',"{'A': 2, 'B': 1}\n2"),
 '遇到未入库的 `C` 时，`stock.get("C", 0)` 返回 `0`，自动跳过。|When request `C` arrives, `stock.get("C", 0)` returns `0` and skips it safely.'),
 S('只求总匹配数时，直接对两边频数取 min|Match two frequency tables with min(supply, demand)',
 '如果不需要关心具体满足了哪几个请求，只需统计总匹配数，可以分别统计库存和请求的频数，再对每个字母累加 `min(库存数, 请求数)`。|If you only need the total number of matches, count both supply and demand into two frequency tables and sum `min(supply[c], demand[c])` across each letter.',
 W(['字母|Letter','票|Tickets','请求|Requests','满足|Filled'],[['A',2,3,2],['B',1,0,0],['C',0,1,0]]),
 '每配成一对各消耗 1 张票和 1 个请求，因此单个字母的匹配上限就是较小一侧的次数。如果某些票已被精确匹配提前占用，先扣除那些位置，再对剩余部分做频数取 `min`。|Each match uses one ticket and one request, so the smaller count caps the matches for that letter. If certain items are reserved by exact matches first, exclude them before counting the remaining frequencies.')
],Q('有 4 张 B，只有 2 个请求要 B。可以用掉几张 B？|Four B tickets, two B requests. How many B tickets can be used?', ['2','4','6'],0,'每成功一次，消耗一张票和一个请求。能匹配的对数正好是两边数目中较小的那个。|Each success consumes one ticket and one request. The smaller of the two counts is exactly the number of matches.'),'herdle');

L('3.2','区分“出现过”和“出现几次”|Track what you have seen',[
 S('只查是否出现过时，用集合 set|Use a set when only presence matters',
 '打印机依次收到 `B, R, B, G`，每种标签只印一次。此时不需要知道每个字母出现几次，只需记住“已经印过哪些字母”。**集合（set）**对每个不同元素只保存一份，适合查重。|A printer receives `B, R, B, G` and must print each distinct label once. Counts are unnecessary—you only need to know whether a letter has already been printed. A **set** stores one copy of each distinct value.',
 W(['请求|Request','之前印过的字母|Letters already printed','要印吗？|Print?'],[['B','空集合|Empty set','是|Yes'],['R','B','是|Yes'],['B','B, R','否|No'],['G','B, R','是|Yes']])),
 S('用 set()、in 和 add 去重|Deduplicate with set(), in, and add()',
 '先用 `set()` 创建空集合（注意 `{}` 是空字典，不是空集合）。每次用 `letter not in printed` 检查是否首次出现，若是则打印并调用 `printed.add(letter)` 记录。|Create an empty set with `set()` (note that `{}` creates an empty dictionary, not a set). Check `letter not in printed`, print on first sight, and record it with `printed.add(letter)`.',
 C('printed = set()\nfor letter in "BRBG":\n    if letter not in printed:\n        print(letter)\n        printed.add(letter)','','B\nR\nG'),
 '需要次数用字典 `{}`，只需查重或去重用集合 `set()`。|Use a dictionary `{}` for counts, and a `set()` when you only check membership or deduplicate.',
 K('seen = set()\nfor x in items:\n    if x not in seen:\n        seen.add(x)','集合查重模板：空集合必须写 `set()`，添加元素用 `.add()`。|Set deduplication pattern: initialize with `set()` and insert with `.add()`.')),
 S('集合查找平均 O(1)，列表查找最坏 O(n)|Set lookups average O(1); list lookups take O(n)',
 '如果把见过的数存进列表并用 `x in seen` 查找，每来一个新数都要从头扫到尾；`n` 个不同的数累计比较 `0 + 1 + … + (n−1) = O(n²)` 次。|Storing seen items in a list and checking `x in seen` scans from index 0 every time. Across `n` distinct values, that makes `0 + 1 + … + (n−1) = O(n²)` comparisons.',
 W(['新数|Incoming','之前的列表|List before lookup','比较次数|Checks'],[[8,'[]',0],[4,'[8]',1],[7,'[8, 4]',2],[1,'[8, 4, 7]',3]]),
 '集合和字典通过哈希直接定位元素的存放位置，单次查找平均耗时 `O(1)`，因此 `n` 次查重总体平均只需 `O(n)`。|Sets and dictionaries jump straight to an element’s bucket via hashing, averaging `O(1)` per lookup and `O(n)` total for `n` lookups.')
],Q('`[3, 1, 3, 3]` 里有几个不同的数？|How many distinct values are in `[3, 1, 3, 3]`?', ['1','2','3'],1,'集合只有 1 和 3。|The set contains only 1 and 3.'),'visits');

L('3.3','只改受影响的计数|Update only the affected counts',[
 S('单点修改只影响旧值和新值的频数|A single edit changes only two counts',
 '三个盒子的标签是 `A, A, B`。把第 2 个盒子改成 `C` 时，只有 `A` 减 1、`C` 加 1，其他所有标签的计数都不变。即使修改十万次，每次也只需更新这两项。|Three boxes hold `A, A, B`. Changing box 2 to `C` decreases `A` by 1 and increases `C` by 1; every other label is untouched. Even with 100,000 edits, each edit updates only two counts.',
 W(['标签|Labels','A','B','C','不同种数|Distinct'],[['AAB',2,1,0,2],['ACB',1,1,1,3],['CCB',0,1,2,2]])),
 S('只在频数跨过 0 时增减种类数|Update the distinct count only when a frequency crosses 0',
 '不同种类数 `kinds` 只有在两种瞬间变化：某标签的频数从 `1` 降到 `0`（减少 1 种），或从 `0` 升到 `1`（增加 1 种）。|The distinct type count `kinds` changes in only two moments: when an old label’s count drops from `1` to `0` (`kinds -= 1`), or when a new label’s count rises from `0` to `1` (`kinds += 1`).',
 C('boxes = list("AAB")\nfreq = {"A": 2, "B": 1, "C": 0}\nkinds = 2\nfor i, new in [(1, "C"), (0, "C")]:\n    old = boxes[i]\n    freq[old] -= 1\n    if freq[old] == 0:\n        kinds -= 1\n    if freq[new] == 0:\n        kinds += 1\n    freq[new] += 1\n    boxes[i] = new\n    print(kinds)','','3\n2'),
 '最后别忘了写回 `boxes[i] = new`，否则下次修改同一位置时会减错旧标签。即使 `new == old`，先减 1 再加 1 也能保持 `kinds` 正确。|Always write back `boxes[i] = new` so later edits at the same index subtract the right label. Even when `new == old`, decrementing then incrementing keeps `kinds` exact.'),
 S('频数归零时用 del 删除键，直接用 len(freq) 查种类数|Delete zero-count keys with del so len(freq) stays exact',
 '把字典某个键的值减到 `0` 时，这个键仍然留在字典里，`len(freq)` 不会减少。在计数归零时调用 `del freq[key]` 把它删掉，就能始终用 `len(freq)` 直接读出当前种类数。|Decrementing a dictionary value to `0` leaves the key inside `freq`, so `len(freq)` does not shrink. Call `del freq[key]` whenever a count hits `0` so `len(freq)` always equals the number of active types.',
 C('freq = {"A": 1, "B": 3}\nfreq["A"] -= 1\nprint(len(freq), freq)\ndel freq["A"]\nprint(len(freq), freq)', '',"2 {'A': 0, 'B': 3}\n1 {'B': 3}"),
 '删掉键之后，将来如果再次加入同一种字母，用 `freq[new] = freq.get(new, 0) + 1` 就能安全重建该键。|After deleting a key, `freq[new] = freq.get(new, 0) + 1` safely recreates it if that label appears again later.',
 K('freq[old] -= 1\nif freq[old] == 0:\n    del freq[old]\nfreq[new] = freq.get(new, 0) + 1\ndistinct = len(freq)','增量维护不同元素种数：归零即 `del`，直接用 `len(freq)` 取答案。|Maintain distinct count incrementally: `del` keys at 0, then read `len(freq)`.'))
],Q('A 只剩一个，B 已有两个。把 A 换成 B，种数怎样变？|One A and two B remain. Change the A to B. What happens to the type count?', ['增加 1|Up one','不变|Unchanged','减少 1|Down one'],2,'A 消失，B 本来就有。|A disappears. B was already present.'),'badges');

L('3.4','沿着指向关系前进|Follow a chain of links',[
 S('用数组表示每个点的唯一指向|Store each node’s single outgoing link in a list',
 '4 名队员按固定规则传球：1 → 3、2 → 4、3 → 2、4 → 3。由对象（**点 / vertex**）和连接（**边 / edge**）组成的结构叫做**图（graph）**。这里每条边有方向，且每个点恰好只有一条出边。|Four players pass according to fixed links: 1 → 3, 2 → 4, 3 → 2, 4 → 3. Objects (**vertices**) connected by links (**edges**) form a **graph**. Here edges are directed and every vertex has exactly one outgoing edge.',
 T(['现在持球|Player','下一位|Next'],[[1,3],[2,4],[3,2],[4,3]]),
 '把接球人编号存进列表 `to`，并在开头空出下标 `0`（例如 `to = [0, 3, 4, 2, 3]`），就能直接用 1 起始的队员编号 `to[p]` 读取下一位。|Store each recipient in a list `to` with a dummy entry at index `0` (e.g., `to = [0, 3, 4, 2, 3]`) so 1-based player IDs index directly via `to[p]`.'),
 S('第一次重复访问即进入环，可以立即停止|Stop as soon as a vertex repeats (entering a cycle)',
 '从 1 出发，路径是 `1 → 3 → 2 → 4 → 3`。第二次到达 3 之后，因为传球规则固定，后面只会无限重复 `3 → 2 → 4`。这段重复路径叫做**环（cycle）**。用集合 `seen` 记录走过的点，遇到重复立刻退出循环。|Starting from 1 gives `1 → 3 → 2 → 4 → 3`. On the second visit to 3, fixed rules force `3 → 2 → 4` to repeat forever—a **cycle**. Record visited players in a set `seen` and stop as soon as `p in seen`.',
 C('to = [0, 3, 4, 2, 3]\nseen = set()\np = 1\nwhile p not in seen:\n    seen.add(p)\n    p = to[p]\nprint(p, len(seen))','','3 4'),
 '有 `n` 名队员时，最多访问 `n` 个新编号就会遇到重复，因此循环最多执行 `n` 步（`O(n)` 时间和空间）。注意：只有下一步完全由当前点 `p` 决定时，重访同一点才意味着进入死循环。|With `n` players, at most `n` steps can happen before a repeat (`O(n)` time and space). This stopping rule holds whenever the next step depends only on the current node `p`.',
 K('seen = set()\nwhile p not in seen:\n    seen.add(p)\n    p = to[p]','沿单向指针前进并检测入环的标准循环。|Standard loop to follow single outgoing links and stop on the first repeat.'))
],Q('从 1 出发，按 1 → 2，2 → 2 移动。第一次重复的编号是几？|Start at 1 and follow 1 → 2 and 2 → 2. Which number repeats first?', ['1','2','没有|None'],1,'路径是 1、2、2。环可以只有一个点。|The visits are 1, 2, 2. A cycle can have one vertex.'),'relay');
