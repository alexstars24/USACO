import {L,S,Q,C,T,W,K} from './model.js';

// 7. Coordinates, grids and geometry
L('7.1','用一对数记录位置|Represent a position with two numbers',[
 S('用 (行, 列) 坐标访问二维网格|Index a 2D grid with (row, column) coordinates',
 '把两行字符串 `ABC`、`DEF` 放进列表 `grid`。先用 `grid[1]` 取出第 2 行 `"DEF"`，再用 `[2]` 取出其中第 3 个字符 `"F"`。这对描述位置的数字 `(r, c)` 叫做**坐标（coordinates）**。|Store `"ABC"` and `"DEF"` as rows of `grid`. `grid[1]` selects row 1 (`"DEF"`), and `[2]` selects column 2 (`"F"`). The pair `(r, c)` is the cell’s **coordinates**.',
 T(['行 / 列|Row / column',0,1,2],[[0,'A','B','C'],[1,'D','E','F']]),
 '在网格中，向下移动一行 `r` 加 1，向右移动一列 `c` 加 1。这与数学平面直角坐标系（`y` 向上增大）不同，做题前先确认题面的坐标方向。|In a grid, moving down increases `r` and moving right increases `c`. Mathematical `(x, y)` axes usually increase `y` upward, so check each problem’s convention first.',
 K('grid = [input() for _ in range(h)]\ncell = grid[r][c]   # row r, column c (0-based)','读入 `h` 行字符串网格，用 `grid[r][c]` 读取第 `r` 行第 `c` 列。|Read an `h`-row string grid and access cell `(r, c)` with `grid[r][c]`.')),
 S('用元组 (r, c) 作为字典的键|Use a tuple (r, c) as a dictionary key',
 '要统计每个格子被访问的次数时，可以把 `(r, c)` 组成不可变元组作为字典的键。注意顺序不同代表不同格子：`(1, 2)` 和 `(2, 1)` 是两个不同的键。|To count visits per cell, store the tuple `(r, c)` as a dictionary key. Order matters: `(1, 2)` and `(2, 1)` are distinct keys.',
 C('grid = ["ABC", "DEF"]\nvisits = {}\nfor r, c in [(0, 2), (1, 2), (0, 2)]:\n    key = (r, c)\n    visits[key] = visits.get(key, 0) + 1\n    print(grid[r][c], visits[key])','','C 1\nF 1\nC 2'),
 '把 `(1, 2)` 写反成 `(2, 1)` 会越界，因为这张表只有 2 行（行号 `0` 和 `1`）。|Swapping `(1, 2)` to `(2, 1)` goes out of bounds because this grid only has rows `0` and `1`.'),
 S('三维坐标 (x, y, z) 与沿某轴的直线|3D coordinates (x, y, z) and lines along one axis',
 '把同样大小的方格纸叠成多层，就需要三个坐标 `(x, y, z)` 定位一个单位方块。如果只改变 `z` 而固定 `x` 和 `y`，所有这些方块就构成一条沿 `z` 轴的直线。|Stacking identical grids adds a third coordinate, giving `(x, y, z)`. Fixing `(x, y)` while varying `z` describes one line along the z-axis.',
 W(['x','y','z','位置|Position'],[[1,2,0,'底层|Bottom'],[1,2,1,'正上方一层|One layer higher'],[1,2,2,'再上一层|Another layer higher']]),
 '因此沿 `z` 轴的整条直线可以由 `(x, y)` 唯一标识；同理，沿 `x` 轴的直线由 `(y, z)` 标识，沿 `y` 轴的直线由 `(x, z)` 标识。|Thus a z-axis line is identified by `(x, y)`, an x-axis line by `(y, z)`, and a y-axis line by `(x, z)`.')
],Q('第一行是 `ABC`，第二行是 `DEF`。从 B 先向下走一格，再向右走一格，到了哪里？|The top row is `ABC` and the bottom row is `DEF`. From B, move down one cell, then right one. Where are you?', ['C','E','F'],2,'B 是 (0,1)，下移到 (1,1)，右移到 (1,2)。|B is (0,1), then (1,1), then (1,2).'));

L('7.2','检查上下左右四个格子|Check the four neighboring cells',[
 S('用方向偏移量 (dr, dc) 表示四邻|Represent four directions with offsets (dr, dc)',
 '上下左右四个方向对应四组坐标增量 `(dr, dc)`：`(-1, 0)` 上、`(1, 0)` 下、`(0, -1)` 左、`(0, 1)` 右。位于边缘或角落的格子，部分邻居会落在网格外面。|The four cardinal moves use offsets `(dr, dc)`: `(-1, 0)` up, `(1, 0)` down, `(0, -1)` left, and `(0, 1)` right. Edge and corner cells have some neighbors outside the grid.',
 T(['从 (0,0) 出发|From (0,0)','新位置|New position','在 2 × 3 表内？|Inside 2 × 3?'],[['上|Up','(−1,0)','否|No'],['下|Down','(1,0)','是|Yes'],['左|Left','(0,−1)','否|No'],['右|Right','(0,1)','是|Yes']])),
 S('先检查越界，再读取相邻格子|Check bounds before indexing a neighbor',
 '对 `h` 行 `w` 列的网格，合法范围是 `0 <= nr < h` 且 `0 <= nc < w`。必须显式挡住负数，否则 Python 会把 `-1` 当成末尾元素静默回绕。|For an `h × w` grid, require `0 <= nr < h and 0 <= nc < w`. Checking `>= 0` explicitly prevents Python from silently wrapping `-1` to the last row or column.',
 C('grid = ["ABC", "DEF"]\nh = len(grid)\nw = len(grid[0])\nr, c = 0, 0\nfor dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:\n    nr, nc = r + dr, c + dc\n    if 0 <= nr < h and 0 <= nc < w:\n        print(grid[nr][nc])','','D\nB'),
 '每个格子最多检查 4 个方向，扫描整张网格最多做 `4hw` 次检查，时间复杂度 `O(hw)`。|Checking at most 4 neighbors per cell scans the entire grid in `O(hw)` time.',
 K('for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:\n    nr, nc = r + dr, c + dc\n    if 0 <= nr < h and 0 <= nc < w:\n        # grid[nr][nc] is safe to read','四方向网格遍历与越界判断模板。|Standard 4-direction neighbor loop with bounds check.'))
],Q('只有一行五列。中间一格有几个上下左右邻居？|One row, five columns. How many neighbors does the middle cell have?', ['2','3','4'],0,'只有左边和右边。|Only left and right.'),'islands');

L('7.3','沿网格走最短路|Count the fewest grid steps',[
 S('曼哈顿距离：无障碍时的最少网格步数|Manhattan distance: fewest grid steps without obstacles',
 '每步只能沿水平或竖直走 1 格，即每次只改变 `x` 或 `y` 其中一个坐标 1 单位。从 `(1, 4)` 到 `(5, 2)` 至少需横向 4 步、纵向 2 步，合起来最少 `abs(5 - 1) + abs(2 - 4) = 6` 步。|Each unit grid step changes either `x` or `y` by 1. From `(1, 4)` to `(5, 2)` takes at least 4 horizontal steps and 2 vertical steps, so the minimum is `abs(5 - 1) + abs(2 - 4) = 6`.',
 C('x1, y1 = 1, 4\nx2, y2 = 5, 2\ndistance = abs(x2 - x1) + abs(y2 - y1)\nprint(distance)','','6'),
 '`abs(x2 - x1) + abs(y2 - y1)` 叫做两点之间的**曼哈顿距离（Manhattan distance）**。没有障碍物时，先走完横向再走纵向就正好达到这个步数。|`abs(x2 - x1) + abs(y2 - y1)` is the **Manhattan distance**. Without obstacles, walking all horizontal steps then all vertical steps achieves this exact count.',
 K('dist = abs(x2 - x1) + abs(y2 - y1)','网格两点间的曼哈顿距离（最短步数）。|Manhattan distance (shortest grid path) between two points.')),
 S('每走一步，x + y 的奇偶性必定翻转|Every unit step flips the parity of x + y',
 '因为每步把 `x` 或 `y` 加 1 或减 1，`x + y` 的奇偶性每走 1 步必然翻转一次；每走 2 步（例如向右再退回）奇偶性还原。|Because each step changes `x` or `y` by `±1`, the parity of `x + y` flips on every single step and returns to its original parity every 2 steps.',
 W(['步数|Steps','位置|Position','x + y','奇偶性|Parity'],[[0,'(1, 4)',5,'奇|Odd'],[1,'(2, 4)',6,'偶|Even'],[2,'(1, 4)',5,'奇|Odd']]),
 '起点 `(1, 4)` 的和为 5（奇），终点 `(5, 2)` 的和为 7（奇），因此总步数必须是偶数——6 步可行，7 步不可能到达。|Both start `(1, 4)` (sum 5) and end `(5, 2)` (sum 7) are odd, so any valid path needs an even number of steps: 6 works, 7 is impossible.'),
 S('恰好走 k 步可达的充要条件|Exact condition for reaching in k steps',
 '在无障碍的网格上，从起点恰好走 `k` 步到达终点，需要同时满足两个条件：\n- 步数够多：`k >= dist`。\n- 多余步数是偶数：`(k - dist) % 2 == 0`（每多 2 步可走一次往返抵消）。|On an open grid, reaching the target in exactly `k` steps requires two conditions:\n- `k >= dist` (enough steps).\n- `(k - dist) % 2 == 0` (extra steps cancel in 2-step round trips).',
 T(['步数 k|Steps k','能否恰好到达|Reachable?'],[[5,'否：少于最短步数 6|No: fewer than dist = 6'],[6,'能：正好最短路|Yes: shortest path'],[7,'否：多出 1 步（奇数）|No: 1 extra step (odd)'],[8,'能：多走 1 次往返|Yes: add one 2-step detour']]),
 '注意：若题目允许原地停留或斜向移动，奇偶限制会改变，需重新按当题移动规则判断。|Note that waiting in place or moving diagonally changes the parity rule, so always verify the problem’s allowed moves.')
],Q('无障碍，每步水平或竖直走一格。从 (0,0) 到 (2,1) 能恰好走 4 步吗？|With unit horizontal or vertical moves, can you reach (2,1) from (0,0) in exactly four steps?', ['能|Yes','不能|No'],1,'最短距离 3，多出的 1 步改变奇偶性。|Distance 3 leaves one extra step, changing parity.'),'route');

L('7.4','求两个矩形重叠的面积|Find a rectangular overlap',[
 S('一维区间的重叠长度公式|Overlap length of two 1D intervals',
 '数轴上两段区间 `[a, b]` 和 `[c, d]` 的重叠部分，左端是两者中**较晚的起点** `max(a, c)`，右端是**较早的终点** `min(b, d)`。两段相离时差值为负，因此和 `0` 取最大值：`max(0, min(b, d) - max(a, c))`。|For intervals `[a, b]` and `[c, d]`, the overlap runs from the later start `max(a, c)` to the earlier end `min(b, d)`. Clamp negative results to `0`: `max(0, min(b, d) - max(a, c))`.',
 T(['两段|Intervals','右端减左端|End minus start','重叠长度|Overlap'],[['1–7, 4–9','7 − 4',3],['1–3, 3–5','3 − 3',0],['1–2, 4–5','2 − 4 → 0',0]]),
 '这里求的是连续长度而不是离散整数点个数，因此相减后不加 1。|We measure continuous length rather than integer point counts, so there is no `+ 1`.'),
 S('把矩形拆成 x 轴与 y 轴分别求重叠|Split 2D rectangle overlap into x and y axes',
 '边与坐标轴平行的两个矩形，重叠部分仍是矩形：先用一维公式算出 x 轴重叠宽 `w` 和 y 轴重叠高 `h`，面积就是 `w * h`。任意一轴不重叠时面积自动为 `0`。|For axis-aligned rectangles, compute the x-overlap width `w` and y-overlap height `h` independently; their product `w * h` is the overlap area (automatically `0` if either axis does not overlap).',
 C('def overlap(a, b, c, d):\n    start = max(a, c)\n    end = min(b, d)\n    return max(0, end - start)\n\nw = overlap(1, 7, 4, 9)\nh = overlap(2, 5, 1, 4)\nprint(w * h)','','6'),
 '求两块矩形覆盖的总并集面积时，套用容斥原理：`area1 + area2 - overlap_area`。|To get the total union area of two rectangles, subtract the double-counted overlap once: `area1 + area2 - overlap_area`.',
 K('def overlap(a, b, c, d):\n    return max(0, min(b, d) - max(a, c))\narea = overlap(x1, x2, x3, x4) * overlap(y1, y2, y3, y4)','二维轴对齐矩形重叠面积模板。|2D axis-aligned rectangle overlap area pattern.'))
],Q('两矩形只共用一条边，重叠面积是多少？|Two rectangles share only an edge. What is the overlap area?', ['0','1','边长|Length of the edge'],0,'垂直于那条边的宽度为 0。|The width perpendicular to that edge is zero.'),'boards');

L('7.5','把镜像位置放在一起|Group reflected positions',[
 S('对称镜像的下标公式：w − 1 − c|Mirror index formula: w − 1 − c',
 '宽度为 `w = 6` 的一行，下标是 `0..5`。左右翻转时，`0` 对 `5`、`1` 对 `4`、`2` 对 `3`，每对下标之和都等于 `w − 1 = 5`。因此列 `c` 的镜像下标是 `w - 1 - c`。|In a row of width `w = 6` (indices `0..5`), left-right reflection pairs `0↔5`, `1↔4`, `2↔3`. Every pair sums to `w − 1`, so column `c` reflects to `w - 1 - c`.',
 T(['c',0,1,2,3,4,5],[['镜像|Reflection',5,4,3,2,1,0]])),
 S('只遍历左半边，每对镜像只比较一次|Scan only the left half so each mirror pair is checked once',
 '要使一行左右对称，只需遍历 `c` 从 `0` 到 `w // 2 - 1`，比较 `row[c]` 与 `row[w - 1 - c]`。若宽度为奇数，正中间一格和自己重合，永远满足对称。|To make a row symmetric, loop `c` in `range(w // 2)` and compare `row[c]` with `row[w - 1 - c]`. For odd widths, the center cell mirrors itself and never needs a change.',
 C('row = "ABBAC"\nw = len(row)\nchanges = 0\nfor c in range(w // 2):\n    if row[c] != row[w - 1 - c]:\n        changes += 1\nprint(changes)','','2'),
 '若同时要求上下对称与左右对称，就把每个象限的格子 `(r, c)` 与它的三个镜像 `(r, w-1-c)`、`(h-1-r, c)`、`(h-1-r, w-1-c)` 归为一组统一处理。|For both horizontal and vertical symmetry, group each quadrant cell `(r, c)` with `(r, w-1-c)`, `(h-1-r, c)`, and `(h-1-r, w-1-c)`.',
 K('for c in range(w // 2):\n    mirror = w - 1 - c\n    if row[c] != row[mirror]:\n        changes += 1','左右对称配对检查模板：遍历前 `w // 2` 列避免重复计次。|Left-right symmetry check: loop over `w // 2` to inspect each pair once.'))
],Q('一行的下标从 0 到 6。左右翻转后，原来下标为 2 的格子到了哪个下标？|A row has indices 0 through 6. If you reverse it, where does the cell at index 2 go?', ['3','4','5'],1,'7 − 1 − 2 = 4。|7 − 1 − 2 = 4.'));

// 8. Construction
L('8.1','先写检查规则再构造方案|Check a proposed answer',[
 S('构造题接受任意合法输出|Construction problems accept any valid answer',
 '例如要求输出一个长 5、只含 `A` 和 `B`、恰好有 2 个不相邻 `A` 的字符串。`ABABB` 和 `BABAB` 都满足条件。允许输出任意一种合法方案的题目叫做**构造题（construction problem）**。|Suppose a task asks for a length-5 string of `A` and `B` with two non-adjacent `A`s. Both `ABABB` and `BABAB` are correct. A task accepting any valid answer is a **construction problem**.',
 T(['输出|Output','判定|Verdict'],[['ABABB','合法|Valid'],['BAABB','两个 A 相邻|Adjacent A’s'],['ABCAB','出现了 C|Contains C'],['ABAB','长度不够|Too short']])),
 S('先写验证函数，再设计构造规则|Write a validator before designing the construction',
 '把题面的每条约束翻译成一条 `if` 检查，任意一条不满足就返回 `False`。先明确“什么叫合法”，能防止你在构造时漏掉边界条件。|Translate every problem requirement into an `if` check that returns `False` on violation. Writing the check clarifies every rule before you build a solution.',
 C('def valid(s):\n    if len(s) != 5 or s.count("A") != 2:\n        return False\n    for c in s:\n        if c not in "AB":\n            return False\n    return "AA" not in s\n\nprint(valid("ABABB"))\nprint(valid("BAABB"))','','True\nFalse'),
 '对于多解题，评测程序也会运行类似的验证器（validator），因此你的输出不必与样例字面完全相同，只要满足所有规则即可。|For multi-answer problems, the judge runs a validator too, so your output only needs to satisfy every rule—not match the sample verbatim.')
],Q('另一份输出通过了全部条件，但与样例不同。题目说任意合法方案均可。怎么判？|Your output meets all conditions but differs from the sample. The task accepts any valid answer. Verdict?', ['合法|Valid','错误|Incorrect'],0,'样例只说明存在一种答案。|The sample demonstrates one valid answer.'));

L('8.2','从限制最强的部分开始构造|Build around the tightest rule',[
 S('先处理最严格的限制，算出可行边界|Place the most constrained items first to find the exact threshold',
 '要在长 `n` 的字符串中放 `k` 个互不相邻的 `A`（其余放 `B`）。`k` 个 `A` 之间有 `k − 1` 个间隔，每个间隔至少放 1 个 `B`，因此 `k ≥ 1` 时总长度至少要 `2k − 1`。超过下限时，先把 `A` 隔一位放好，多余的 `B` 全部补在末尾。|To place `k` non-adjacent `A`s in length `n`, the `k − 1` gaps between them each require at least one `B`, so `k ≥ 1` needs `n ≥ 2k − 1`. Whenever `n` is large enough, alternate `A` and `B` first, then pad the end with leftover `B`s.',
 T(['n','k','结果|Result'],[[4,3,'放不下（2×3−1 = 5 > 4）|Impossible (2×3−1 = 5 > 4)'],[5,3,'ABABA'],[7,3,'ABABABB']])),
 S('先填默认值，再按偶数下标覆写|Fill with the default character, then overwrite chosen positions',
 '用 `["B"] * n` 一次性建好全 `B` 列表，再把下标 `0, 2, 4, ...` 改成 `"A"`，最后用 `"".join(row)` 拼成字符串。|Create `["B"] * n`, overwrite indices `0, 2, 4, ...` with `"A"`, and join the list into a string at the end.',
 C('row = ["B"] * 7\nfor position in [0, 2, 4]:\n    row[position] = "A"\nprint("".join(row))','','ABABABB'),
 '别忘了检查特例 `k = 0`：不需要放置任何 `A`，直接输出全 `B` 即可。|Always check the edge case `k = 0`: no `A`s are placed, so all `B`s works.')
],Q('6 个位置最多能放几个不相邻的 A？|How many non-adjacent A’s fit in six positions?', ['2','3','4'],1,'放 3 个只需 5 位。4 个至少要 7 位。|Three require five positions. Four need at least seven.'),'colors');

L('8.3','分别构造，再检查接缝|Join two valid parts',[
 S('分块构造时，重点检查两段交界处|When joining two valid halves, check the boundary between them',
 '要求排列 `1..n` 使得任意相邻两数之差不等于 1。把奇数和偶数分别升序排好后，每段内部相邻都差 2；但拼接两段时必须检查**接缝处**——例如 `n = 4` 时，`[1, 3]` 接 `[2, 4]` 在接缝 `3, 2` 差 1（失败），而把偶数放前面 `[2, 4]` 接 `[1, 3]` 在接缝 `4, 1` 差 3（成功）。|To arrange `1..n` with no adjacent difference of 1, grouping evens and odds separately guarantees gaps of 2 inside each part. Check the **seam** where they meet: for `n = 4`, `[1, 3] + [2, 4]` fails at `3, 2` (diff 1), whereas `[2, 4] + [1, 3]` has seam `4, 1` (diff 3).',
 T(['第一段|First part','第二段|Second part','接缝差|Gap at join'],[['1 3','2 4','1（失败|fails）'],['2 4','1 3','3（成功|works）'],['2 4','1 3 5','3（成功|works）']])),
 S('把接缝检验写进一般性证明，并格式化输出|Prove the seam works for all n ≥ 4 and format output',
 '先排升序偶数、再排升序奇数：只要 `n ≥ 4`，最后一个偶数至少为 `4`，第一个奇数恒为 `1`，接缝差至少为 `3`，且 `1..n` 每个数恰好出现一次。输出整数列表时用 `" ".join(map(str, numbers))`。|Placing increasing evens before increasing odds guarantees for all `n ≥ 4` that the last even is at least `4` and the first odd is `1`, so the seam gap is at least `3`. Print integer lists with `" ".join(map(str, numbers))`.',
 C('numbers = [4, 1, 3]\nprint(" ".join(map(str, numbers)))','','4 1 3'),
 '`join` 只能拼接字符串，因此先用 `map(str, numbers)` 把整数转成字符串，再用空格连接。|`join` requires strings, so wrap integer lists in `map(str, numbers)` first.',
 K('print(" ".join(map(str, numbers)))','一行输出空格分隔的整数列表。|Print a list of integers separated by single spaces.'))
],Q('相邻数的差不能是 1。把 1 到 4 中的奇数从小到大排在偶数前面，为什么会失败？|Neighbors must not differ by 1. Why does listing the increasing odds before the increasing evens fail for 1 through 4?', ['3 和 2 相邻|3 touches 2','漏掉 4|It omits 4','1 和 3 相邻|1 touches 3'],0,'`1 3 2 4` 中间相差 1。|The middle pair in `1 3 2 4` differs by one.'),'arrange');

L('8.4','保持原顺序挑选字符|Keep relative order when choosing letters',[
 S('子序列允许跳过字符，但保留原有先后顺序|Subsequences may skip letters while keeping original order',
 '从 `ABAC` 选第 1、3、4 个字符得到 `AAC`。允许跳过中间字符但**不改变先后顺序**选出的串叫做**子序列（subsequence）**；连续的子串只是它的特例。|Picking characters 1, 3, and 4 of `ABAC` gives `AAC`. A **subsequence** may skip characters while keeping their original left-to-right order; a contiguous substring is a special case.',
 T(['原串|Source','目标|Target','是否为子序列|Subsequence?'],[['ABAC','AAC','是|Yes'],['ABAC','CA','否（C 后没有 A）|No (no A after C)']]),
 '把原串划分为若干组子序列时，只需给每个位置分配一个组号；按原顺序收集同一组号的字符，就自动得到一个合法子序列。|To partition a string into subsequences, assign each index a group number; reading one group left to right automatically yields a subsequence.'),
 S('按组号还原各组子序列|Reconstruct each group from its labels',
 '给定原串 `s` 与每个位置的组号 `labels`，按组号过滤并保持原顺序追加字符，就能还原出每一组的子序列。|Given `s` and per-position `labels`, filter indices matching each group number in order to reconstruct its subsequence.',
 C('s = "ABABAB"\nlabels = [1, 2, 1, 2, 1, 2]\nfor group in [1, 2]:\n    letters = []\n    for i in range(len(s)):\n        if labels[i] == group:\n            letters.append(s[i])\n    print("".join(letters))','','AAA\nBBB'),
 '每轮只收集当前组号对应的字符，跳过其他位置，得到两组 `AAA` 和 `BBB`。|Each pass collects only the characters with the current group label, producing `AAA` and `BBB`.',
 K('def is_subseq(target, s):\n    j = 0\n    for ch in s:\n        if j < len(target) and ch == target[j]:\n            j += 1\n    return j == len(target)','双指针按原顺序贪心匹配：每遇到下一个目标字符就推进 `j`，O(len(s)) 判定子序列。|Greedy two-pointer subsequence check in O(len(s)): advance `j` on each matching character.')),
 S('分开验证“每组合法”与“组数不超限”|Check group validity and group count separately',
 '在接下来的真题中，要求每一组子序列都由**完全相同的两半**拼成（例如 `XYXY` 合法，而 `XYYX` 两半顺序不同不合法）。看例子 `ABACBC` 配标签 `1 2 1 2 2 2`：|In the next problem, every group must consist of **two identical halves** (`XYXY` works; `XYYX` does not). Check `ABACBC` labeled `1 2 1 2 2 2`:',
 W(['标签|Label','读出的字符|Letters','两半|Halves'],[[1,'AA','A / A（合法|valid）'],[2,'BCBC','BC / BC（合法|valid）']]),
 '验证这类构造时把两件事拆开检查：第一，每一组是不是重复串；第二，总组数有没有超过题目允许的上限。|Check the two conditions independently: first, does every group consist of two equal halves; second, is the total number of groups within the allowed limit.'),
 S('用下界证明“最多多用一步”已经合格|Use a lower bound to satisfy a “minimum + 1” limit',
 '如果题目要求步数不超过 `m + 1`（`m` 是最少步数），你不必先算出 `m` 的精确值。只要能证明 1 步和 2 步都绝对不可能，就确定了**下界（lower bound）** `m ≥ 3`，从而 `m + 1 ≥ 4`，因此任何 4 步方案都必然合格。|When a problem allows up to `m + 1` moves (where `m` is the minimum), you do not need the exact value of `m`. Proving 1 and 2 moves are impossible establishes the **lower bound** `m ≥ 3`, so `m + 1 ≥ 4` and any 4-move plan is guaranteed valid.',
 W(['最少步数 m|Minimum m','最多允许 m+1|Allowed m+1','4 步方案合格？|4 moves valid?'],[[2,3,'否|No'],[3,4,'是|Yes'],[4,5,'是|Yes']]),
 '注意区分方向：给出一个 4 步方案只证明了 `m ≤ 4`（上界）；必须排除所有更小步数，才能得到 `m ≥ 3`（下界）。|Keep the directions distinct: constructing a 4-move plan only proves `m ≤ 4` (upper bound); ruling out smaller counts proves `m ≥ 3` (lower bound).')
],Q('`ABCABC` 配标签 `1 2 2 1 2 2`，第二组是什么？|For `ABCABC` labeled `1 2 2 1 2 2`, what is group two?', ['BBCC','BCBC','BCA'],1,'选第 2、3、5、6 位，顺序照旧。|Take positions 2, 3, 5 and 6 in order.'),'splits');

L('8.5','进阶：从可行做到最优|Challenge: from a valid plan to an optimal one',[
 S('从部分分进阶到严格最优|Moving from partial credit to exact optimality',
 '上一题允许 `m + 1` 次操作；完整版在 `k = 0` 时要求达到**精确的最少次数 `m`**。这是一道进阶挑战——如果你已掌握 8.4 的部分分做法，也可以先继续学 9.1，等做完第一套 Bronze 模拟后再回头攻克。|The previous problem allowed `m + 1` moves; the full version with `k = 0` demands the **exact minimum `m`**. This is a challenge lesson—once you grasp 8.4, you may proceed to 9.1 and revisit this after your first Bronze mock.'),
 S('同时保证取出组与剩余组都前后对称|Ensure both the chosen group and the leftover group match across halves',
 '把四个三字符块分成左右两半：`ABC BCA` 与 `CAB ABC`。如果只让第一组在左右各取 `CB`（拼成合法的 `CBCB`），还必须检查剩下的第二组是否同样前后一致：|Split four 3-letter blocks into halves: `ABC BCA` and `CAB ABC`. Taking `CB` from each half makes group 1 valid (`CBCB`), but you must also check the leftover group 2:',
 T(['部分|Half','原文|Text','第一组|Group one','其余字母|Remaining'],[['左|Left','ABC BCA','CB','AB CA'],['右|Right','CAB ABC','CB','AB AC']]),
 '这里剩余部分读作 `ABCA` 和 `ABAC`，两半不一致，方案失败。因此分组时必须让每一对块取走之后，剩下的字母顺序也完全相同。|The leftovers read `ABCA` vs `ABAC`—not equal, so this split fails. Both the removed letters and the remaining letters must match in order across halves.'),
 S('逐对配对左右两半的对应块|Match corresponding blocks pair by pair',
 '把左半第 `i` 个三字符块和右半第 `i` 个三字符块配成一对。只要从两块中挑出**同一个字母**分给第 1 组，使得两块各自剩下的两个字母**顺序相同**，整串就能在 2 步内清空。|Pair block `i` of the left half with block `i` of the right half. Pick **one shared letter** for group 1 from both blocks so the two remaining letters stay in the **same order** in both blocks:',
 W(['配对的块|Block pair','分给第 1 组|Remove to group 1','剩下给第 2 组|Left for group 2'],[['ABC, BCA','B','AC vs CA（不同|mismatch）'],['ABC, BCA','A','BC vs BC（相同|match）']]),
 '两块里取出的都是 `A`（第 1 组两侧相同），剩下的都是 `BC`（第 2 组两侧也相同）。按此规则逐对处理左右两半的所有对应块，两组都会拼出完美重复串。|Both blocks give `A` to group 1 and leave `BC` for group 2. Repeating this block by block across both halves makes both groups valid repeated strings.')
],Q('左右两半各选出 `ABB`。按顺序合起来，能得到两个完全相同的半串吗？|Each half contributes `ABB`. Does the resulting string consist of two identical halves?', ['符合|Yes','不符合|No'],0,'连接起来是 `ABBABB`，前后完全相同。|Their concatenation is `ABBABB`, two identical halves.'),'splits-full');


// 9. Find and remove repeated work.
L('9.1','单点修改后增量更新结果|Reuse the result after an edit',[
 S('单点修改只影响包含该位置的相邻比较|One edit affects only comparisons that read that index',
 '气温依次为 `4, 7, 6, 8`，统计“比前一天暖”的次数。把第 2 天从 `7` 改成 `5` 时，只有读取了第 2 天的两次比较可能变化，其余比较结果全部可以复用。|Temperatures are `4, 7, 6, 8`, and we count days warmer than the previous day. Changing day 2 from `7` to `5` can only affect comparisons that read day 2; every other pair stays unchanged.',
 T(['相邻两天|Days','修改前|Before','修改后|After'],[['1 → 2','4 < 7 ✓','4 < 5 ✓'],['2 → 3','7 < 6 ×','5 < 6 ✓'],['3 → 4','6 < 8 ✓','6 < 8 ✓']]),
 '前两对修改前贡献 `1`，修改后贡献 `2`，直接用旧总数增量更新：`2 − 1 + 2 = 3`，无需重扫整段数组。|The two affected pairs contributed `1` before and `2` after, so update incrementally: `2 − 1 + 2 = 3` without rescanning.'),
 S('列出修改下标 i 影响到的所有比较起点|Identify all pair starts affected by editing index i',
 '用左端下标 `j` 代表比较 `(a[j], a[j + 1])`。修改 `a[i]` 时，它只可能作为右项出现在 `(i - 1, i)`，或作为左项出现在 `(i, i + 1)`。|Name each comparison `(a[j], a[j + 1])` by its left index `j`. Editing `a[i]` can only change the pairs starting at `i - 1` and `i`.',
 W(['改动下标 i|Edited index i','作为右项的起点|Start as right item','作为左项的起点|Start as left item'],[[1,'0 → (0, 1)','1 → (1, 2)'],[0,'无（越界）|None (out of bounds)','0 → (0, 1)'],[3,'2 → (2, 3)','无（越界）|None (out of bounds)']]),
 '把边界检查写进辅助函数 `rise(j)`（下标越界返回 `0`），就能在数组首尾也用同一套公式更新。|Putting the bounds check inside a helper `rise(j)` (returning `0` out of bounds) lets endpoints use the exact same update code.'),
 S('先减旧贡献、再改值、再加新贡献|Subtract old contribution, edit, then add new contribution',
 '增量更新固定分三步：1. 从总数减去受影响位置的旧贡献；2. 修改 `a[i]`；3. 把受影响位置的新贡献加回总数。|Incremental updates always follow three steps: (1) subtract old contributions at affected starts, (2) update `a[i]`, (3) add back the new contributions.',
 C('a = [4, 7, 6, 8]\ndef rise(j):\n    if 0 <= j < len(a) - 1 and a[j] < a[j + 1]:\n        return 1\n    return 0\n\ntotal = 0\nfor j in range(len(a) - 1):\n    total += rise(j)\ni = 1\ntotal -= rise(i - 1) + rise(i)\na[i] = 5\ntotal += rise(i - 1) + rise(i)\nprint(total)','','3'),
 '初始扫描 `O(n)`，之后每次修改只做常数次检查 `O(1)`，`q` 次修改总计 `O(n + q)`（相比每次重扫的 `O(nq)` 大幅提速）。|Initial scan is `O(n)` and each edit is `O(1)`, reducing `q` edits from `O(nq)` to `O(n + q)`.',
 K('total -= contrib(i - 1) + contrib(i)   # 1. remove old\na[i] = new_val                         # 2. apply edit\ntotal += contrib(i - 1) + contrib(i)   # 3. add new','单点修改增量维护模板：先减旧贡献，再改数组，最后加新贡献。|Incremental point-update pattern: remove old, mutate, add new.'))
],Q('若统计连续三个字符组成的片段，修改下标 i，可能受影响的起点是？|For groups of three consecutive characters, which starts can an edit at i affect?', ['i','i−1, i','i−2, i−1, i'],2,'i 可能在三字符的末位、中间或首位。只保留合法起点。|The edited character can be last, middle or first. Keep only valid starts.'),'cheese');

L('9.2','用已经见过的数代替内层循环|Replace a repeated search with a lookup',[
 S('已知当前数 x，直接查补数 target − x 出现过几次|Look up how often target − x appeared earlier',
 '在 `2, 2, 5, 5` 中统计和为 `7` 的位置对。读到第一个 `5` 时，不需要回头扫一遍列表，只要查“前面出现过几个 `7 − 5 = 2`”即可——答案是 `2`，直接加上去。|To count pairs summing to `7` in `2, 2, 5, 5`, when you reach `5`, you only need how many times `7 − 5 = 2` appeared earlier—2 times—without scanning backward.',
 W(['读到 x|Value x','需要的补数 7−x|Need 7−x','前面已有次数|Earlier count','累计对数|Pairs so far'],[[2,5,0,0],[2,5,0,0],[5,2,2,2],[5,2,2,4]])),
 S('先查字典、再存当前数，避免自配且每对只算一次|Look up first, then insert, so every pair is counted once',
 '每对 `(i, j)`（`i < j`）都在遍历到较晚位置 `j` 时被统计一次。循环里**先查询 `seen.get(target - x, 0)`，再把 `x` 记入 `seen`**，保证不会把自己和自己配成一对。|Each pair `(i, j)` with `i < j` is counted once when reaching `j`. **Query `seen.get(target - x, 0)` before inserting `x`** so an element never pairs with itself.',
 C('seen = {}\npairs = 0\nfor x in [2, 2, 5, 5]:\n    pairs += seen.get(7 - x, 0)\n    seen[x] = seen.get(x, 0) + 1\nprint(pairs)','','4'),
 '每次只做常数次字典操作，总时间从 `O(n²)` 降到平均 `O(n)`，以 `O(n)` 空间换取时间。|Dictionary lookups cut time from `O(n²)` down to `O(n)` on average, trading `O(n)` extra space for speed.',
 K('seen = {}\npairs = 0\nfor x in a:\n    pairs += seen.get(target - x, 0)\n    seen[x] = seen.get(x, 0) + 1','两数之和计数模板：先查补数频数，再记录当前数。|Two-sum pair-counting pattern: query complement first, then record `x`.'))
],Q('目标和为 8，必须选两个不同位置。列表只有一个 4。先把它存入再找配对，会多算几对？|The target is 8 and positions must differ. The list is `[4]`. How many false pairs do you count if you store the 4 before looking for its partner?', ['0','1','2'],1,'刚存进去的 4 会和自己配上。|The newly stored 4 would match itself.'),'largepairs');

L('9.3','把快程序和简单程序对照|Compare a fast method with a simple one',[
 S('用慢速暴力法对拍，快速抓出优化漏洞|Stress-test a fast algorithm against a simple brute-force version',
 '逐对枚举的 `slow(a)` 虽然大数据会超时，但逻辑直接对应题面、极难写错。把它保留下来，与优化版 `trial(a)` 在一批小测试上对比输出（对拍），就能立刻发现隐藏错误。下面故意写错的 `trial` 用集合代替频数字典，在 `[2, 2, 5]` 上立刻露馅：|A brute-force `slow(a)` is slow on huge inputs, yet simple enough to trust. Running it alongside a faster `trial(a)` on small tests catches bugs immediately. Below, `trial` wrongly uses a set instead of counts and fails on `[2, 2, 5]`:',
 C('def slow(a):\n    total = 0\n    for i in range(len(a)):\n        for j in range(i):\n            if a[i] + a[j] == 7:\n                total += 1\n    return total\n\ndef trial(a):\n    seen = set()\n    total = 0\n    for x in a:\n        if 7 - x in seen:\n            total += 1\n        seen.add(x)\n    return total\n\nfor a in [[2], [2, 5], [2, 2, 5]]:\n    if slow(a) != trial(a):\n        print(a, slow(a), trial(a))\n        break','','[2, 2, 5] 2 1')),
 S('根据首个反例定位并修复，再补全边界测试|Fix from the first counterexample and add edge tests',
 '在 `[2, 2, 5]` 上，5 前面有两个 2，但集合只能记“存在”，导致 `trial` 少算了 1 对；换成频数字典即可修复。修复后再补充关键边界用例继续核对：|On `[2, 2, 5]`, two 2s precede 5, but a set only tracks presence and undercounts by 1; switching to a frequency dictionary fixes it. Always add targeted edge tests afterward:',
 T(['测试|Test','检验的边界|Edge case checked'],[['[2, 5, 2]','重复值分布在两侧|Duplicates on both sides'],['[7, 0]','包含 0 的配对|Zero complement'],['[1]','无解/单元素输入|No valid pair / single item']]),'',
 K('for tc in small_tests:\n    if slow(tc) != fast(tc):\n        print("Mismatch:", tc, slow(tc), fast(tc))\n        break','对拍模板：用易验证的暴力解 `slow` 批量检验优化解 `fast`，发现首个反例立刻停止排查。|Stress-test template: compare a simple `slow` reference against `fast` on small cases and stop at the first mismatch.'))
],Q('两程序不同，能直接断定快的错了吗？|If the programs differ, must the fast one be wrong?', ['能|Yes','不能|No'],1,'先手算核实。简单程序也可能把题意理解错。|Check by hand first. Even the simple method could misread the task.'));

L('9.4','换一个顺序做加法|Count each item’s contribution',[
 S('贡献法：改为统计每个元素被加了多少次|Contribution technique: count how many times each item is added',
 '要求 `[2, 5, 3]` 所有非空连续段的和之总和。直接按段相加是 `2 + 5 + 3 + 7 + 8 + 10 = 35`。换个视角：直接数中间的 `5` 出现在多少个连续段里。|To sum every nonempty segment of `[2, 5, 3]`, listing all segments gives `2 + 5 + 3 + 7 + 8 + 10 = 35`. Instead, count how many segments contain the middle `5`:',
 T(['含 5 的段|Contains 5','左端下标|Left','右端下标|Right'],[['[5]',1,1],['[2, 5]',0,1],['[5, 3]',1,2],['[2, 5, 3]',0,2]]),
 '左端可选 0 或 1（2 种），右端可选 1 或 2（2 种），搭配出 `2 × 2 = 4` 个段，因此 `5` 对总和贡献了 `4 × 5 = 20`。|Two left endpoints pair with two right endpoints for `2 × 2 = 4` segments, so `5` contributes `4 × 5 = 20`.'),
 S('按列求和与按行求和总和完全相同|Summing by column gives the same total as summing by row',
 '把每个段展开成一行，每一列对应一个下标。按行求和是逐段加，按列求和是把每个元素的总贡献加起来——加的是完全相同的格子，所以总和必然相等。|Laying out each segment as a row shows that summing by rows (per segment) and summing by columns (per element) add the exact same cells.',
 T(['区间|Segment','i = 0','i = 1','i = 2','和|Sum'],[['[2]',2,'—','—',2],['[5]','—',5,'—',5],['[3]','—','—',3,3],['[2, 5]',2,5,'—',7],['[5, 3]','—',5,3,8],['[2, 5, 3]',2,5,3,10]]),
 '按列直接计算：`3 × 2 + 4 × 5 + 3 × 3 = 35`。下一页用公式直接算出每列的出现次数，无需建表。|Summing columns gives `3 × 2 + 4 × 5 + 3 × 3 = 35`. Next, we compute each column’s count by formula in `O(1)`.'),
 S('单层循环公式：(i + 1) × (n − i)|Single-pass formula: (i + 1) * (n - i)',
 '要包含下标 `i`，左端点可取 `0..i` 共 `i + 1` 种，右端点可取 `i..n−1` 共 `n − i` 种，共有 `(i + 1) * (n - i)` 个连续段包含 `a[i]`。|To cover index `i`, pick a left end in `0..i` (`i + 1` choices) and a right end in `i..n−1` (`n − i` choices), giving `(i + 1) * (n - i)` segments.',
 C('a = [2, 5, 3]\nn = len(a)\ntotal = 0\nfor i in range(n):\n    times = (i + 1) * (n - i)\n    total += a[i] * times\nprint(total)','','35'),
 '原本需要 `O(n²)` 或 `O(n³)` 枚举所有区间的问题，改用贡献法后只需单层循环 `O(n)`。|Counting per-element contributions turns an `O(n²)` or `O(n³)` enumeration into one `O(n)` pass.',
 K('for i in range(n):\n    total += a[i] * (i + 1) * (n - i)','下标 `i` 在长度为 `n` 的序列中被 `(i + 1) * (n - i)` 个连续段包含。|Index `i` belongs to `(i + 1) * (n - i)` contiguous segments in a length-`n` array.'))
],Q('五项列表中第一项出现在多少段里？|In a list of five, how many segments contain the first item?', ['1','5','10'],1,'左端只能是 0，右端有五种。|Only index 0 can start the segment. Five ends are possible.'),'total');

// 10. No technique labels on the independent problems.
L('10.1','独立读一道陌生题|Read an unfamiliar problem',[
 S('不依赖章节提示，直接拆解关键词|Break down an unlabeled problem from its key words',
 '从本章起不再给出解法标签。例如：“给出一排整数，**恰好**删掉 1 项，剩下的数**能否**全部相等？”先拆出动作限制（恰好删 1 项）和输出目标（判断能否），再自己写一组 YES 和一组 NO 样例确认题意。|From here on, problems carry no technique label. Example: “Given a row of integers, delete **exactly** one item. **Can** all remaining values be equal?” Separate the exact action from the required output, then write one YES and one NO example.',
 T(['输入|Input','结论|Conclusion'],[['4 4 6','能：删掉 6|Yes: delete 6'],['4 5 6','不能：删任意一项都剩两个不同的数|No: any two left still differ'],['4 4 4','能：任意删掉一个 4|Yes: delete any 4']])),
 S('写代码前先写下一句核心结论|Write one clear claim before coding',
 '上例的核心结论：剩下的 `n − 1` 项必须相同，当且仅当某个值在原数组里至少出现 `n − 1` 次（全相等时删任意一项即可）。\n\n进入本课真题后，先在 **我的思路** 里写下你的核心判断，再尝试自己找反例验证，最后才编码。|Core claim here: the remaining `n − 1` values can match if and only if some value appears at least `n − 1` times. Before coding the next problem, write your claim in **My notes** and try to break it with a counterexample.')
],Q('题目要求“恰好删一项”。原来已经全部相同，且至少两项。需要怎么办？|Exactly one deletion is required. At least two items are present and all agree. What works?', ['什么都不做|Delete nothing','任意删一项|Delete any one','无解|Impossible'],1,'删掉任意一项后仍然全部相同。|Deleting any one keeps the others equal.'),'palin');

L('10.2','独立验证你的判断|Try to disprove your plan',[
 S('主动寻找最短反例检验猜想|Actively hunt for the shortest counterexample',
 '检验猜想：“如果一串数的平均值是整数，那么列表里一定有一项等于这个平均值。”从最短输入试起：1 个数成立，2 个数 `[2, 4]` 平均值为 3 却不在列表里，立刻证伪。|Test the claim: “If a list’s average is an integer, that average appears in the list.” Check length 1 (holds), then length 2: `[2, 4]` has mean 3, which is absent—disproved immediately.',
 W(['列表|List','平均值|Mean','是否在列表中|Present?'],[['2, 2',2,'是|Yes'],['2, 4',3,'否|No']])),
 S('把反例留作回归测试|Save counterexamples as permanent tests',
 '像 `[2, 4]` 这样能区分正确做法和错误做法的小输入，改完代码后继续保留用来复测，防止后续修改把老错误改回来。|Keep small discriminating inputs like `[2, 4]` after fixing your code so later edits never reintroduce the bug.')
],Q('一个合法反例能说明什么？|What does one valid counterexample establish?', ['原结论并非总成立|The claim is not always true','相反的结论总成立|The opposite is always true','所有测试都会失败|Every test fails'],0,'反例只需要推翻“对所有输入都成立”。|One case is enough to refute a universal claim.'),'dice');

L('10.3','争取有把握的测试点|Secure the cases you can solve',[
 S('时间紧张时，先稳拿小数据部分分|Implement the safe small-range solution first when time is tight',
 '假设一题 10 个等分测试点，前 4 个满足 `n ≤ 60`，其余到 `100,000`。如果你已有稳妥的 `O(n²)` 做法但还没想出 `O(n)` 优化，先实现并验证 `O(n²)` 版本拿下 40% 部分分，再拿它当对拍标准去优化。|Suppose 4 of 10 tests have `n ≤ 60` and the rest reach `100,000`. If you have a solid `O(n²)` plan, implement and verify it first to lock in 40% credit and build a reference for stress-testing a faster version.',
 T(['范围|Range','n² 上界|Maximum n²'],[['n ≤ 60','3,600'],['n ≤ 100,000','10,000,000,000']])),
 S('逐条读清官方 Scoring 分组条件|Read every group in the official Scoring section',
 '打开官方原题的 **Scoring**，逐行核对每组额外保证（有时限制 `n`，有时限制答案大小或某些参数固定）。保存能通过部分分的版本后再继续优化；注意本站本地测试通过率不等同于官方得分。|Inspect each extra promise in **Scoring** (it may bound `n`, the answer, or a parameter). Keep your working partial solution saved before optimizing, and remember local test counts do not map directly to official points.')
],Q('一个子任务保证答案不超过 10。也能认定输入数值不超过 10 吗？|A subtask guarantees the answer is at most 10. Can we assume input values are at most 10?', ['能|Yes','不能|No'],1,'保证的是输出。要逐字确认哪一个量被限制。|The promise concerns the output. Check exactly which quantity is bounded.'),'chips');

L('10.4','独立完成一套往届比赛|Take a full past contest',[
 S('演练下载并提交 Python 源文件|Practice downloading and submitting main.py',
 '回到一道已独立通过的真题（例如 2.2 的 Daisy Chains），点击编辑器上方的 **main.py → 下载 main.py**。提交文件只含代码，不含样例输入。|Reopen a solved past problem (such as Daisy Chains in 2.2) and click **main.py → Download main.py**. Submit only your source code; the judge supplies the input.',
 T(['步骤|Step','核对|Check'],[['点击「官方原题」|Open Official problem','核对题名与输入输出格式|Verify title and I/O format'],['登录 USACO 提交|Submit on USACO','语言选 Python 3 并上传 `main.py`|Choose Python 3 and upload `main.py`'],['记录结果|Log result','记到「我的思路 → 官方评测结果」|Save under My notes → USACO practice result']]),
 '本站的 **检查** 只覆盖本地测试；做完往届真题务必到 USACO 官方练习评测确认全部测试点和时限。|Local **Check** only tests this site’s cases; submit past problems on USACO to verify full test data and time limits.'),
 S('对照官方评测符号快速定位错因|Diagnose USACO judge verdict symbols',
 '官方评测出现红格时，先看格内字母再对症排查——例如看到 `T`（超时）说明需要降复杂度，改输出格式没有用。|When a test box turns red on USACO, read its letter first so you fix the right kind of bug:',
 T(['符号|Symbol','含义|Meaning','排查起点|First step'],[
  ['X','答案错误|Wrong answer','构造一个让程序算错的最短小输入|Build a small input where output disagrees with hand work'],
  ['T','运行超时|Time limit exceeded','代入最大 n，找出最内层的重复计算|Plug in max n and find the bottleneck loop'],
  ['!','运行出错或内存超限|Runtime error or memory limit','检查数组下标、除数为 0、递归深度或超大列表|Check indices, division by zero, recursion depth, or memory'],
  ['E','输出为空|Empty output','检查是否提前退出或未执行 print|Check whether print was reached'],
  ['M','找不到输出文件|Missing output file','仅老题适用：核对题面要求的文件名|Old problems only: verify required filename']]),
 '例如 `n = 100,000` 时两层循环达 `10¹⁰` 次必然报 `T`，此时优先消除内层扫描。|For `n = 100,000`, nested loops reach `10¹⁰` steps and always return `T`; eliminate the inner scan first.'),
 S('按真实 4 小时节奏完成一套 Bronze 模拟|Run a 4-hour timed Bronze mock',
 '选一套未见过的 **Bronze** 卷，留出连续 4 小时。开考后先通读三题并展开 **原题评分条件**，按把握程度排序动手。模拟期间独立作答不看提示；交卷后把代码提交到官方练习评测核对真实得分。|Pick an unseen **Bronze** paper and reserve 4 uninterrupted hours. Read all three problems and their **Scoring** tables first, then solve in order of confidence. Work without hints, and submit your solutions to USACO afterward for official judging.'),
 S('赛后复盘：优先修补最接近通过的一题|Post-mock review: repair your closest miss first',
 '先选最接近做出的那一题：记录当时卡住的第一步和失败反例，合上旧代码从空白独立重写，并在几天后找一道新题检验是否真正掌握。|Pick your closest miss first. Note the first flaw and failing input, close your old code, re-solve from blank, and test the same skill on a fresh problem later.',
 T(['首个卡点|First blocker','对应改进|Fix'],[['读错条件|Misread condition','用小样例逐条改写题目规则|Restate each rule on a small example'],['代码与手算不符|Code differs from hand trace','单步定位变量首次偏离的行|Step through to the first wrong variable value'],['正确但超时|Correct but too slow','定位最内层重复计算并替换数据结构或公式|Eliminate the innermost repeated work']]),
 '正式比赛前提前检查账号、本地编辑器与当季规则；比赛期间关闭本站和 AI 工具。|Before a live contest, check your account, editor, and current rules, and close this site and AI tools during the contest.')
],Q('某题在本站全过，下一步怎样核实？|A problem passes every local check. How do you verify it?', ['直接当成官方满分|Assume a perfect score','在官方练习评测提交|Submit to the official practice judge','再跑一次样例|Rerun the sample'],1,'自编测试不覆盖全部官方数据和时间限制。|Local tests do not reproduce the full official inputs or time limits.'));
