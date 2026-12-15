import {L,S,Q,C,T,W} from './model.js';

// 7. Coordinates, grids and geometry
L('7.1','用一对数记录位置|Represent a position with two numbers',[
 S('第二行的第三个字符在哪里？|Where is the third character of row two?',
 '把两行字符串 `ABC`、`DEF` 放进列表 `grid`。先写 `grid[1]` 取出第二行 `DEF`，再写 `[2]` 取出其中第三个字符 F。这样就可以用一对数 `(行, 列)` 表示位置。这些描述位置的数叫**坐标**。|Store the strings `ABC` and `DEF` as rows of a list called `grid`. First take `grid[1]` to get the second row `DEF`. Then use `[2]` to take its third character F. We can now describe a location by a pair `(row, column)`. These numbers are **coordinates**.',
 T(['行 / 列|Row / column',0,1,2],[[0,'A','B','C'],[1,'D','E','F']]),
 '沿这张表向下走一格，行号加一；向右走一格，列号加一。数学坐标里 y 往往向上增加。先看题目约定，再决定加减。|Moving down this table adds one to the row. Moving right adds one to the column. In a mathematical coordinate system y often increases upward. Check the convention first.'),
 S('坐标也能当字典的键|Use a position as a dictionary key',
 '同一个格子可能经过多次。用 `(r, c)` 把两个数合成一个元组，作为字典的键。`(1, 2)` 和 `(2, 1)` 是不同的键。|We might visit a cell several times. Use `(r, c)` to make a tuple from two numbers and use that tuple as one dictionary key. `(1, 2)` and `(2, 1)` are different keys.',
 C('grid = ["ABC", "DEF"]\nvisits = {}\nfor r, c in [(0, 2), (1, 2), (0, 2)]:\n    key = (r, c)\n    visits[key] = visits.get(key, 0) + 1\n    print(grid[r][c], visits[key])','','C 1\nF 1\nC 2'),
 '这里 `C` 所在的格子访问了两次，`F` 所在的格子只访问了一次。如果把 `(1, 2)` 写成 `(2, 1)`，行号 2 已经越界。|We visit the cell containing `C` twice and the cell containing `F` once. Swapping `(1, 2)` to `(2, 1)` would ask for a third row that does not exist.'),
 S('再加一个方向|Add a third direction',
 '想象同样大小的方格纸一层层叠起来。一对数只够在一张纸上选格子。再添一个数指明层号，就能选定唯一的格子。把这三个数依次记为 x、y、z。|Stack several equal grids. A pair of numbers identifies a cell within one layer. Add a third number to select the layer. Call the three numbers x, y and z.',
 W(['x','y','z','位置|Position'],[[1,2,0,'底层|Bottom'],[1,2,1,'正上方一层|One layer higher'],[1,2,2,'再上一层|Another layer higher']]),
 '这三个格子在同一条竖线上。因为只改变 z，单凭固定的 x 和 y 就能说明是哪条竖线。如果只改变 x，需要记住哪两个数？|These cells form a vertical line. Only z changes, so x and y alone identify the line. If only x changed, which two numbers would identify the line?')
],Q('第一行是 `ABC`，第二行是 `DEF`。从 B 先向下走一格，再向右走一格，到了哪里？|The top row is `ABC` and the bottom row is `DEF`. From B, move down one cell, then right one. Where are you?', ['C','E','F'],2,'B 是 (0,1)，下移到 (1,1)，右移到 (1,2)。|B is (0,1), then (1,1), then (1,2).'));

L('7.2','检查上下左右四个格子|Check the four neighboring cells',[
 S('角落里有几位邻居？|How many neighbors does a corner have?',
 '每次只能向上、下、左、右走一格。把一步对行、列造成的改变量记为 `(dr, dc)`。例如向上一步行号减 1，列号不变，写作 (−1, 0)。|Each step goes up, down, left or right by one cell. Use `(dr, dc)` for the changes in row and column. A step up subtracts 1 from the row and keeps the column, giving (−1, 0).',
 T(['从 (0,0) 出发|From (0,0)','新位置|New position','在 2 × 3 表内？|Inside 2 × 3?'],[['上|Up','(−1,0)','否|No'],['下|Down','(1,0)','是|Yes'],['左|Left','(0,−1)','否|No'],['右|Right','(0,1)','是|Yes']])),
 S('先查边界，再读格子|Check the bounds before reading',
 'h 行的合法行号是 0 到 h−1，w 列同理。Python 会把 −1 当成最后一项，所以要主动挡住负数。只在两个坐标都合法时才访问格子。|With h rows the valid row numbers run from 0 through h−1, and likewise for w columns. Python interprets −1 as the last element. Reject negative coordinates explicitly and read the cell only when both coordinates are valid.',
 C('grid = ["ABC", "DEF"]\nh = len(grid)\nw = len(grid[0])\nr, c = 0, 0\nfor dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:\n    nr, nc = r + dr, c + dc\n    if 0 <= nr < h and 0 <= nc < w:\n        print(grid[nr][nc])','','D\nB'),
 '每个格子最多向四个方向查一次。遍历这张有 h 行、w 列的表，总检查次数最多为 4hw，复杂度 O(hw)。|Each cell has at most four checks. Scanning the whole h by w grid makes at most 4hw checks, or O(hw).')
],Q('只有一行五列。中间一格有几个上下左右邻居？|One row, five columns. How many neighbors does the middle cell have?', ['2','3','4'],0,'只有左边和右边。|Only left and right.'),'islands');

L('7.3','沿网格走最短路|Count the fewest grid steps',[
 S('横向和纵向各走几步？|How many steps in each direction?',
 '从 (1,4) 到 (5,2)，横向至少走 4 步，纵向至少走 2 步。每一步只能改变一个坐标，因此至少需要 6 步。\n\n没有障碍物时，先走完横向再走纵向正好 6 步。这说明 6 既不能再小，又真的能做到。|From (1,4) to (5,2) you must move at least four steps horizontally and two vertically. One step can change only one coordinate, so you need at least six steps.\n\nWithout obstacles you can take four horizontal and then two vertical steps. That proves both that six is necessary and that six is attainable.',
 C('x1, y1 = 1, 4\nx2, y2 = 5, 2\ndistance = abs(x2 - x1) + abs(y2 - y1)\nprint(distance)','','6'),
 '`abs` 给出绝对值，去掉方向只留下步数。两个坐标差的绝对值相加，叫**曼哈顿距离**。|`abs` gives the absolute value, so direction drops out and only the number of steps remains. The sum of the two absolute differences is called **Manhattan distance**.'),
 S('多走一步，能回到同一个终点吗？|Can one extra step reach the same end?',
 '一次只能改一个坐标，加一或减一。这样一来，`x + y` 的奇偶性会怎么变？从 (1, 4) 出发，试着先向右走一步，再走回来。|Each move changes just one coordinate by 1 or −1. What happens to the parity of `x + y`? Start at (1, 4). Move one step right and then step back.',
 W(['步数|Steps','位置|Position','x + y','奇偶性|Parity'],[[0,'(1, 4)',5,'奇|Odd'],[1,'(2, 4)',6,'偶|Even'],[2,'(1, 4)',5,'奇|Odd']]),
 '加一和减一都会让奇偶性翻转。每两步翻转两次，就回到原来的奇偶性。终点 (5, 2) 的坐标和是 7，和起点一样是奇数。六步可以到达，七步呢？|Adding or subtracting one always switches parity. Two switches restore the original parity. At the target (5, 2) the sum is 7, odd like the starting sum. Six moves work. Could seven?'),
 S('有多余的步数怎么办？|What about extra steps?',
 '若要求在无边界的网格上恰好走 8 步，可以额外往返一次。7 步却不行：每一步都会把横纵坐标之和的奇偶性翻转一次。起点和终点的和都是奇数，必须翻转偶数次。|For exactly eight steps on an unbounded grid, add a trip out and back. Seven steps cannot work: every step flips the parity of the sum of the coordinates. Both endpoints have odd sums, so the number of flips must be even.',
 T(['步数|Steps','能否到达|Reachable?'],[[5,'不够|Too few'],[6,'能|Yes'],[7,'多 1 步|One extra'],[8,'可以多走一来一回|Add a round trip']]),
 '如果允许原地等待，或者允许走对角线，结论会变。推理时要用准移动规则。|Waiting in place or allowing diagonal moves would change the argument. Check the movement rules.')
],Q('无障碍，每步水平或竖直走一格。从 (0,0) 到 (2,1) 能恰好走 4 步吗？|With unit horizontal or vertical moves, can you reach (2,1) from (0,0) in exactly four steps?', ['能|Yes','不能|No'],1,'最短距离 3，多出的 1 步改变奇偶性。|Distance 3 leaves one extra step, changing parity.'),'route');

L('7.4','求两个矩形重叠的面积|Find a rectangular overlap',[
 S('两段长度重叠多少？|How much do two intervals overlap?',
 '在一条数轴上，一段从 1 到 7，另一段从 4 到 9。两段共有的部分从较晚的起点 4 开始，到较早的终点 7 结束。长度为 7 − 4 = 3。这里量的是长度，所以不加一。|On a number line one interval runs from 1 to 7 and another from 4 to 9. Their shared part starts at the later start, 4, and ends at the earlier end, 7. Its length is 7 − 4 = 3. We are measuring length, so there is no extra one.',
 T(['两段|Intervals','右端减左端|End minus start','重叠长度|Overlap'],[['1–7, 4–9','7 − 4',3],['1–3, 3–5','3 − 3',0],['1–2, 4–5','2 − 4',0]]),
 '若相离，算出来会是负数。长度最小是 0，所以取它和 0 中较大的数。|Separated intervals give a negative difference. Take the maximum with zero, the least possible length.'),
 S('横向和纵向各做一次|Do it once for each axis',
 '矩形边和坐标轴平行时，重叠部分也这样。沿 x 轴算出宽，再沿 y 轴算出高。只要一个为 0，面积就是 0。|For rectangles parallel to the axes, the shared part also has sides parallel to the axes. Find its width along x and its height along y. If either is zero, the area is zero.',
 C('def overlap(a, b, c, d):\n    start = max(a, c)\n    end = min(b, d)\n    return max(0, end - start)\n\nw = overlap(1, 7, 4, 9)\nh = overlap(2, 5, 1, 4)\nprint(w * h)','','6'),
 '如果问两块板子共盖住多少面积，直接相加会把重叠处算两遍。减掉一次重叠面积即可。|To find how much two boards cover together, adding their areas counts the shared region twice. Subtract the overlap once.')
],Q('两矩形只共用一条边，重叠面积是多少？|Two rectangles share only an edge. What is the overlap area?', ['0','1','边长|Length of the edge'],0,'垂直于那条边的宽度为 0。|The width perpendicular to that edge is zero.'),'boards');

L('7.5','把镜像位置放在一起|Group reflected positions',[
 S('哪两列互为镜像？|Which columns are reflections?',
 '一行宽度为 6，下标从 0 到 5。沿中间左右翻转，0 和 5 互换，1 和 4 互换。两列之和总是 5。于是宽度为 w 时，列 c 的镜像是 w−1−c。|In a row of width 6 the indices run from 0 to 5. A left-right reflection swaps 0 with 5 and 1 with 4. The two indices always sum to 5. For width w, column c reflects to w−1−c.',
 T(['c',0,1,2,3,4,5],[['镜像|Reflection',5,4,3,2,1,0]])),
 S('每一对只比较一次|Compare each pair once',
 '要使一行左右对称，每对字符必须相同。不同的一对至少要改一次，改任意一端也就够了。每对只从左半边取一个代表。宽度为奇数时，中间的字符和自己相同。|To make a row symmetric, each reflected pair must match. A mismatched pair needs at least one change, and changing either end suffices. Pick one representative from the left half of each pair. In odd widths, the middle already matches itself.',
 C('row = "ABBAC"\nw = len(row)\nchanges = 0\nfor c in range(w // 2):\n    if row[c] != row[w - 1 - c]:\n        changes += 1\nprint(changes)','','2'),
 '如果还要求上下对称，同样把行号换成 h−1−r。对一个格子分别做左右、上下和两种翻转，就能找出需要一起变成相同颜色的整组格子。|For top-bottom symmetry also replace r by h−1−r. Reflect a cell horizontally, vertically and both ways to find all cells that must have the same color.')
],Q('一行的下标从 0 到 6。左右翻转后，原来下标为 2 的格子到了哪个下标？|A row has indices 0 through 6. If you reverse it, where does the cell at index 2 go?', ['3','4','5'],1,'7 − 1 − 2 = 4。|7 − 1 − 2 = 4.'));

// 8. Construction
L('8.1','怎样判断一份方案合法？|Check a proposed answer',[
 S('两个答案可以都对吗？|Can two different outputs both be right?',
 '写一个长度为 5 的字符串，只能用 A 和 B，恰好有两个 A，且两个 A 不能相邻。`ABABB` 和 `BABAB` 都符合。题目让你交出任意一种符合规则的方案，叫**构造题**。|Write a length-five string made of A and B with exactly two A’s, never adjacent. Both `ABABB` and `BABAB` work. A task asking you to produce any valid example is a **construction problem**.',
 T(['输出|Output','判定|Verdict'],[['ABABB','合法|Valid'],['BAABB','两个 A 相邻|Adjacent A’s'],['ABCAB','出现了 C|Contains C'],['ABAB','长度不够|Too short']])),
 S('先写出检查方法|Write the checks first',
 '把每一条要求改写成一个能回答“是”或“否”的问题。任何一条失败，就提前返回 `False`。确认方案合法和想出方案是两件不同的事。|Turn each requirement into a yes-or-no question. Return `False` as soon as one fails. Checking a proposal and finding a proposal are separate jobs.',
 C('def valid(s):\n    if len(s) != 5 or s.count("A") != 2:\n        return False\n    for c in s:\n        if c not in "AB":\n            return False\n    return "AA" not in s\n\nprint(valid("ABABB"))\nprint(valid("BAABB"))','','True\nFalse'),
 '本站的多解题也会按条件检查。样例给了一种写法，你可以输出另一种。|For tasks with multiple answers this site checks the conditions too. Your answer can differ from the sample.')
],Q('另一份输出通过了全部条件，但与样例不同。题目说任意合法方案均可。怎么判？|Your output meets all conditions but differs from the sample. The task accepts any valid answer. Verdict?', ['合法|Valid','错误|Incorrect'],0,'样例只说明存在一种答案。|The sample demonstrates one valid answer.'));

L('8.2','从限制最强的部分开始构造|Build around the tightest rule',[
 S('先把不能相邻的字母放好|Separate the restricted letters first',
 '有 3 个 A，不能相邻。把它们写成 `A _ A _ A`。每个间隔至少需要一个 B，所以总长度至少是 3 + 2 = 5。\n\n一般地，k 个 A 需要 k−1 个间隔。k ≥ 1 时，最少需要 2k−1 个位置。能放下的情况下，先用刚好够的 B 隔开，再把多余的 B 放到末尾。|Three A’s cannot touch. Write `A _ A _ A`. Each gap needs at least one B, so the length must be at least 3 + 2 = 5.\n\nIn general k A’s need k−1 gaps. For k ≥ 1 the minimum length is 2k−1. When there is enough room, put one B in each gap and add spare B’s at the end.',
 T(['n','k','结果|Result'],[[4,3,'放不下|Impossible'],[5,3,'ABABA'],[7,3,'ABABABB']])),
 S('另一种写法：挑位置|Another way: select positions',
 '下标 0、2、4 彼此都不相邻。先把所有位置写成 B，再把选中的位置改成 A。`["B"] * 7` 创建含有七个 B 的列表。最后把列表接成字符串。|Indices 0, 2 and 4 are separated. Fill the row with B, then replace selected positions with A. `["B"] * 7` makes a list of seven B’s. Join the list into a string at the end.',
 C('row = ["B"] * 7\nfor position in [0, 2, 4]:\n    row[position] = "A"\nprint("".join(row))','','ABABABB'),
 '还要检查特殊情况 k = 0：不需要间隔，全放 B 即可。|For k = 0 there are no gaps to fill. All B’s works.')
],Q('6 个位置最多能放几个不相邻的 A？|How many non-adjacent A’s fit in six positions?', ['2','3','4'],1,'放 3 个只需 5 位。4 个至少要 7 位。|Three require five positions. Four need at least seven.'),'colors');

L('8.3','分别构造，再检查接缝|Join two valid parts',[
 S('两段都合法，拼起来呢？|Can two valid parts clash?',
 '想让相邻整数的差的绝对值都不等于 1。先试 `1 3 5` 和 `2 4 6`。每段内部相邻两项都差 2。拼接时还多出一对：5 和 2。它们差 3，成功。\n\n把规模改成 5，试着交换两段的顺序。接缝处是哪两个数？|We want adjacent numbers never to differ by exactly one. Try `1 3 5` and `2 4 6`. Each neighboring pair within a part differs by two. Joining creates one more pair: 5 and 2. Their difference is three, so it works.\n\nNow try size five and reverse the order of the two parts. Which two numbers touch at the join?',
 T(['第一段|First part','第二段|Second part','接缝差|Gap at join'],[['1 3','2 4',1],['2 4','1 3',3],['2 4','1 3 5',3]])),
 S('把接缝也写进证明|Include the join in the proof',
 '先放偶数、再放奇数，两组都从小到大。只要 n ≥ 4，最后一个偶数至少是 4，第一个奇数是 1。因此接缝差至少是 3。\n\n每个 1 到 n 的数恰好属于一组，段内和段间也都检查过了。现在才知道这个方法对所有允许的 n 成立。|Place evens first, then odds, each increasing. For n ≥ 4, the last even is at least 4 and the first odd is 1. The join has a gap of at least three.\n\nEvery number from 1 to n belongs to exactly one part. We checked within and between parts, so the method works for the full allowed range.',
 C('numbers = [4, 1, 3]\nprint(" ".join(map(str, numbers)))','','4 1 3'),
 '`join` 要求每一项都是字符串。`map(str, numbers)` 依次把整数变成字符串，再用一个空格连接。|`join` expects strings. `map(str, numbers)` converts each integer to text, then we join with one space.')
],Q('相邻数的差不能是 1。把 1 到 4 中的奇数从小到大排在偶数前面，为什么会失败？|Neighbors must not differ by 1. Why does listing the increasing odds before the increasing evens fail for 1 through 4?', ['3 和 2 相邻|3 touches 2','漏掉 4|It omits 4','1 和 3 相邻|1 touches 3'],0,'`1 3 2 4` 中间相差 1。|The middle pair in `1 3 2 4` differs by one.'),'arrange');

L('8.4','保持原顺序挑选字符|Keep relative order when choosing letters',[
 S('允许跳过，但能调换吗？|Can you skip or reorder?',
 '从 `ABAC` 中取第 1、3、4 个字符，得到 `AAC`。可以跳过字符，但保留下来的字符顺序不变，这叫**子序列**。连续的子串是它的一种特殊情况。|Take the first, third and fourth characters of `ABAC` to get `AAC`. A **subsequence** lets you skip characters while keeping the chosen ones in their original order. A substring is the special case with no gaps.',
 T(['原串|Source','目标|Target','能得到吗？|Possible?'],[['ABAC','AAC','能|Yes'],['ABAC','CA','不能，C 后面没有 A|No A follows C']]),
 '如果要分组，可以给原串的每个位置写一个组号。按原来的顺序读取同一组，正好得到一个子序列。|To divide a string into groups, label each original position with its group number. Reading one group in order gives a subsequence.'),
 S('把分组结果还原出来|Reconstruct the groups',
 '在 `ABABAB` 中，标签 `1 2 1 2 1 2` 表示第 1、3、5 位属于第一组。按标签逐个追加即可。|For `ABABAB`, labels `1 2 1 2 1 2` put positions 1, 3 and 5 in group one. Append each letter according to its label.',
 C('s = "ABABAB"\nlabels = [1, 2, 1, 2, 1, 2]\nfor group in [1, 2]:\n    letters = []\n    for i in range(len(s)):\n        if labels[i] == group:\n            letters.append(s[i])\n    print("".join(letters))','','AAA\nBBB'),
 '这里得到两组 `AAA` 和 `BBB`。读一组时只看这一组的标签，其他位置跳过。|Here the groups read `AAA` and `BBB`. For each group we keep only the positions with its label.'),
 S('先检查一份方案|Check a plan before building one',
 '下一题要求每组都由相同的两半组成。`XYXY` 能分成 `XY` 和 `XY`，符合。`XYYX` 的两半是 `XY` 和 `YX`，顺序不同。\n\n先看一个与真题不同的例子。`ABACBC` 配标签 `1 2 1 2 2 2`，两个组都合格吗？|The next problem requires two identical halves in every group. `XYXY` splits into `XY` and `XY`. In `XYYX` the halves `XY` and `YX` have different orders.\n\nTry a separate example: label `ABACBC` with `1 2 1 2 2 2`. Do both groups pass?',
 W(['标签|Label','读出的字符|Letters','两半|Halves'],[[1,'AA','A / A'],[2,'BCBC','BC / BC']]),
 '每组都符合。另一个要求是组数不能超过允许的上限。把“每组合法吗”和“组数够少吗”分开考虑。|Both pass. There is a separate limit on the number of groups. Check the letters in each group and the total number of groups separately.'),
 S('怎样检查“最多多用一次”？|What does “one extra move” allow?',
 '假设一种操作要清空一行方块。最少需要 m 步，题目允许最多 m+1 步。你找到一个四步方案。要证明它合格，必须先算出 m 的准确值吗？|Suppose we need to clear a row of tiles. The minimum is m moves, and the problem allows up to m+1. You have a four-move plan. Do you need the exact minimum to prove that your plan qualifies?',
 W(['最少步数 m|Minimum m','最多允许|Allowed','四步合格？|Four accepted?'],[[2,3,'否|No'],[3,4,'是|Yes'],[4,5,'是|Yes']]),
 '只要能排除一步和两步，就知道 m 至少为 3。这个可以保证的最小值叫**下界**。于是 m+1 至少为 4，四步方案就合格了。注意，找到了四步方案本身只说明 m 至多为 4。|If we can rule out one and two moves, then m is at least 3. We call 3 a **lower bound** on m. That gives m+1 ≥ 4, so four moves qualify. Finding a four-move plan alone only proves that m is at most 4.')
],Q('`ABCABC` 配标签 `1 2 2 1 2 2`，第二组是什么？|For `ABCABC` labeled `1 2 2 1 2 2`, what is group two?', ['BBCC','BCBC','BCA'],1,'选第 2、3、5、6 位，顺序照旧。|Take positions 2, 3, 5 and 6 in order.'),'splits');

L('8.5','进阶：从可行做到最优|Challenge: from a valid plan to an optimal one',[
 S('什么时候需要继续改进？|When does the solution need more work?',
 '上一题允许比最优次数多用一次。有些正式测试要求正好最优。先用手算试试能不能把 `COWOWC` 分成两个重复串。\n\n这是一道加深练习。如果你已经理解了上一题的部分分策略，可以先去 9.1，做过一套 Bronze 模拟后再回来。|The previous problem allowed one extra move. Some official tests require the exact minimum. Try by hand to split `COWOWC` into two repeated strings.\n\nThis is a challenge. Once you understand the partial solution, you can continue to 9.1 and return after your first Bronze mock.'),
 S('为什么两个子序列可以分别检查？|Can we check the two groups separately?',
 '看四个块 `ABC BCA CAB ABC`。前两个块构成左半边，后两个构成右半边。若第一组在两边都按顺序取到 `CB`，它就读作 `CBCB`。试着只看第一组，判断它是否合格。|Take four blocks: `ABC BCA CAB ABC`. The first two form the left half and the last two form the right half. Suppose group one takes `CB` in order from each half. It reads `CBCB`. Does that group qualify?',
 T(['部分|Half','原文|Text','第一组|Group one','其余字母|Remaining'],[['左|Left','ABC BCA','CB','AB CA'],['右|Right','CAB ABC','CB','AB AC']]),
 '第一组合格，第二组却读作 `ABCAABAC`，两半不一样。只检查拿出来的字母还不够。下一步试着让留下来的字母也按相同顺序出现。|The first group works. The second reads `ABCAABAC`, whose halves differ. Checking only the letters we take is not enough. Can we also keep the leftover letters in matching order?'),
 S('找两个顺序相同的字母|Look for two letters in the same order',
 '取两个不同的三字符块。试着从每块各拿走一个相同的字母，看剩下的两个字母能不能顺序一致。先在另一套字母上试一次。|Take two different blocks of three letters. Remove the same letter from each and check whether the other two are in the same order. Try it on a different alphabet first.',
 W(['原来的块|Blocks','拿走|Remove','剩下|Left'],[['ABC, BCA','B','AC, CA'],['ABC, BCA','A','BC, BC']]),
 '两块中选出的字母相同，剩下的顺序也相同。再想一想，若左右两半各有很多块，应该把哪两块放在一起比较？|Both removed letters agree and so do the remaining pairs. When each half contains several blocks, which blocks should you compare?')
],Q('左右两半各选出 `ABB`。按顺序合起来，能得到两个完全相同的半串吗？|Each half contributes `ABB`. Does the resulting string consist of two identical halves?', ['符合|Yes','不符合|No'],0,'连接起来是 `ABBABB`，前后完全相同。|Their concatenation is `ABBABB`, two identical halves.'),'splits-full');


// 9. Find and remove repeated work.
L('9.1','更新一项后，哪些结果会变？|Reuse the result after an edit',[
 S('改一天的气温，影响几个比较？|Which comparisons can one edit change?',
 '气温依次为 4、7、6、8。若某天比前一天暖，就算一次升温。现在把第二天从 7 改成 5。原来算出的结果有多少还能用？\n\n一次比较只读取相邻两天。只有读过第二天的比较才可能改变。|Temperatures are 4, 7, 6 and 8. Count a rise whenever one day is warmer than the day before it. Correct day two from 7 to 5. Which parts of the old count can we keep?\n\nOne comparison reads two adjacent days. Only a comparison that read day two can change.',
 T(['天|Days','修改前|Before','修改后|After'],[['1 → 2','4 < 7 ✓','4 < 5 ✓'],['2 → 3','7 < 6 ×','5 < 6 ✓'],['3 → 4','6 < 8 ✓','6 < 8 ✓']]),
 '最后一对不用再看。前两对原来贡献 1，改后贡献 2。旧总数 2 减 1 加 2，得到 3。|Leave the last pair alone. The first two pairs contributed one before and two afterward. Update the old total: 2 − 1 + 2 = 3.'),
 S('从改动位置找到受影响的比较|Which pair starts should we check?',
 '用每对中左边的下标代表这次比较。比如下标 1 代表比较 `a[1]` 和 `a[2]`。如果改的是 `a[1]`，它可能是某对的左边，也可能是另一对的右边。先找出这两对。|Name each comparison by its left index. For example, index 1 represents comparing `a[1]` with `a[2]`. An edited value `a[1]` could be the left member of one pair and the right member of another. Which pairs are those?',
 W(['改动下标|Edited index','作为右项|As right member','作为左项|As left member'],[[1,'(0, 1)','(1, 2)'],[0,'无|None','(0, 1)'],[3,'(2, 3)','无|None']]),
 '改下标 i 时，两对的起点分别是 i−1 和 i。若起点是 −1 或最后一项，就没有这对。下一页让函数 `rise` 给不存在的比较返回 0，这样在两端也能用同一条算式。|For an edit at i, the starts are i−1 and i. A pair cannot start at −1 or at the last item. On the next page `rise` returns 0 for a missing pair so we can use the same calculation at the ends.'),
 S('先去掉旧贡献，再写入新贡献|Remove the old contribution first',
 '把每一对用左端下标 j 表示。若改的是下标 i，可能变化的两对从 i−1 和 i 开始。数组首尾只有一对，所以函数先检查下标。|Identify each pair by its left index j. Editing index i may change the pairs starting at i−1 and i. At an end only one pair exists, so check the index first.',
 C('a = [4, 7, 6, 8]\ndef rise(j):\n    if 0 <= j < len(a) - 1 and a[j] < a[j + 1]:\n        return 1\n    return 0\n\ntotal = 0\nfor j in range(len(a) - 1):\n    total += rise(j)\ni = 1\ntotal -= rise(i - 1) + rise(i)\na[i] = 5\ntotal += rise(i - 1) + rise(i)\nprint(total)','','3'),
 '`and` 先检查左边，左边为假时不再读右边。开始扫一遍是 O(n)，此后每次修改只需固定次数的检查。q 次修改总共 O(n+q)，而每次重扫要 O(nq)。|`and` tests the left side first and skips the right if the left is false. One initial scan costs O(n). Each edit takes a fixed number of checks. For q edits that is O(n+q), compared with O(nq) for rescanning.')
],Q('若统计连续三个字符组成的片段，修改下标 i，可能受影响的起点是？|For groups of three consecutive characters, which starts can an edit at i affect?', ['i','i−1, i','i−2, i−1, i'],2,'i 可能在三字符的末位、中间或首位。只保留合法起点。|The edited character can be last, middle or first. Keep only valid starts.'),'cheese');

L('9.2','用已经见过的数代替内层循环|Replace a repeated search with a lookup',[
 S('已知一个数，另一个是多少？|If you know one value, what is missing?',
 '有 2、2、5、5，求和为 7 的位置对个数。第一个 5 到来时，它能和前面的两个 2 配对。第二个 5 到来时，也能与这两个 2 配对。\n\n每次只问“之前的数里，7 减去当前值出现了几次？”保存之前的频数就能直接回答。|Count index pairs summing to 7 in 2, 2, 5, 5. The first 5 pairs with both earlier 2’s. The second 5 also pairs with both 2’s.\n\nEach time, ask “How often have I already seen 7 minus this value?” Store earlier frequencies to answer directly.',
 W(['读到|Value','要找|Needed','已有几次？|Earlier count','累计|Pairs so far'],[[2,5,0,0],[2,5,0,0],[5,2,2,2],[5,2,2,4]])),
 S('为什么每对恰好数一次？|Why is each pair counted once?',
 '每对位置都有一个更晚出现的位置。走到这个位置时，较早的数已经在字典里。先查，再把当前数加入，就不会跟自己配对。|Each pair has a later index. When we reach it, the earlier value is in the dictionary. Look up matches before adding the current value so an item cannot pair with itself.',
 C('seen = {}\npairs = 0\nfor x in [2, 2, 5, 5]:\n    pairs += seen.get(7 - x, 0)\n    seen[x] = seen.get(x, 0) + 1\nprint(pairs)','','4'),
 '每次只做固定次数字典操作，平均用时 O(n)。最多需要记 n 种数。我们用这部分额外空间替代了逐对检查。|Each step does a fixed number of dictionary operations. Time is O(n) on average. We store at most n different values, trading that extra space for fewer comparisons.')
],Q('目标和为 8，必须选两个不同位置。列表只有一个 4。先把它存入再找配对，会多算几对？|The target is 8 and positions must differ. The list is `[4]`. How many false pairs do you count if you store the 4 before looking for its partner?', ['0','1','2'],1,'刚存进去的 4 会和自己配上。|The newly stored 4 would match itself.'),'largepairs');

L('9.3','把快程序和简单程序对照|Compare a fast method with a simple one',[
 S('怎么知道改快时没改错？|Did the shortcut change the answer?',
 '现在有两种数位置对的方法。逐对检查比较慢，优点是它的每一步都直接对应题目。把它保留给小输入，就能用它来检验更快的方法。\n\n试一份故意写错的版本：它只记住某个值是否出现过。运行前想想，什么输入能让它少算？|We now have two ways to count pairs. Checking every pair is slow, but each step follows the statement directly. Keep it for small inputs to check the faster version.\n\nTry a deliberately faulty shortcut that remembers only whether a value appeared. Before running it, find an input where it undercounts.',
 C('def slow(a):\n    total = 0\n    for i in range(len(a)):\n        for j in range(i):\n            if a[i] + a[j] == 7:\n                total += 1\n    return total\n\ndef trial(a):\n    seen = set()\n    total = 0\n    for x in a:\n        if 7 - x in seen:\n            total += 1\n        seen.add(x)\n    return total\n\nfor a in [[2], [2, 5], [2, 2, 5]]:\n    if slow(a) != trial(a):\n        print(a, slow(a), trial(a))\n        break','','[2, 2, 5] 2 1')),
 S('让第一个失败例子告诉你改哪里|Use the first disagreement',
 '手算最后一步。5 前面有两个 2。集合只能告诉你“有”，程序因此只加 1。这里要换成频数字典。\n\n在上一步点击**试一试**，只改 `trial`，让两种方法得到相同结果。然后自己添加几个列表。两者相同只能说明这些例子没发现错误，仍需解释为什么对所有输入都对。|Trace the last step. Two 2’s precede 5. A set answers only “present,” so the program adds one. We need a frequency dictionary here.\n\nClick **Try** on the previous page and edit only `trial` until the methods agree. Add a few lists of your own. Agreement means those tests exposed no error. You still need a reason covering all inputs.',
 T(['测试|Test','目的|Purpose'],[['[2, 5, 2]','重复项出现在两边|Duplicates on both sides'],['[7, 0]','补数是 0|Missing value is zero'],['[1]','没有合法位置对|No possible pair']]))
],Q('两程序不同，能直接断定快的错了吗？|If the programs differ, must the fast one be wrong?', ['能|Yes','不能|No'],1,'先手算核实。简单程序也可能把题意理解错。|Check by hand first. Even the simple method could misread the task.'));

L('9.4','换一个顺序做加法|Count each item’s contribution',[
 S('一个数被加了几遍？|How often is one number added?',
 '求 `[2, 5, 3]` 所有非空连续段的和，再把这些和相加。可以按段列出 2、5、3、7、8、10，共 35。也可以问：中间那个 5 被加了几遍？|Take every nonempty segment of `[2, 5, 3]` and add all their sums. One approach lists segment sums 2, 5, 3, 7, 8 and 10 for a total of 35. Instead ask: how often was the middle 5 added?',
 T(['含 5 的段|Contains 5','左端下标|Left','右端下标|Right'],[['[5]',1,1],['[2, 5]',0,1],['[5, 3]',1,2],['[2, 5, 3]',0,2]]),
 '左端有两个选择，每一个都能接两个右端，所以 5 出现 4 次，贡献 20。|Two possible left ends each pair with two right ends. So 5 appears four times and contributes 20.'),
 S('换个顺序加，为什么总数没变？|Why can we rearrange the sum?',
 '刚才找到了四个包含 5 的区间。现在把每一项都分开写。表格中每一行代表一个区间，空位表示这个位置没有被选中。先横着加，再竖着加。|We found four segments containing 5. Now separate every term in the sum. Each row represents one segment. A dash means that position was left out. Add across the rows first, then down the columns.',
 T(['区间|Segment','i = 0','i = 1','i = 2','和|Sum'],[['[2]',2,'—','—',2],['[5]','—',5,'—',5],['[3]','—','—',3,3],['[2, 5]',2,5,'—',7],['[5, 3]','—',5,3,8],['[2, 5, 3]',2,5,3,10]]),
 '竖着看，2 出现三次，5 出现四次，3 出现三次。`3 × 2 + 4 × 5 + 3 × 3 = 35`。每个格子仍只加了一次。能否不写出这张表就算出每列有几个数？|The columns contain three 2s, four 5s and three 3s. So `3 × 2 + 4 × 5 + 3 × 3 = 35`. We still added each occupied cell exactly once. Can we count the entries in each column without building the table?'),
 S('把观察写成对任意位置都成立的式子|Count choices at any position',
 '要让下标 i 在段里，左端可以从 0 选到 i，共 i+1 种。右端从 i 选到 n−1，共 n−i 种。任意左右端搭配都是一个合法段，且每个段只对应一对端点。|To include index i, choose the left end from 0 through i, giving i+1 options. Choose the right from i through n−1, giving n−i options. Every combination is valid and describes exactly one segment.',
 C('a = [2, 5, 3]\nn = len(a)\ntotal = 0\nfor i in range(n):\n    times = (i + 1) * (n - i)\n    total += a[i] * times\nprint(total)','','35'),
 '把加法换个顺序，原本按段加的每一项仍恰好被加一次。现在只用一轮循环。|Reordering additions keeps every occurrence in the original sum exactly once. A single pass now suffices.')
],Q('五项列表中第一项出现在多少段里？|In a list of five, how many segments contain the first item?', ['1','5','10'],1,'左端只能是 0，右端有五种。|Only index 0 can start the segment. Five ends are possible.'),'total');

// 10. No technique labels on the independent problems.
L('10.1','独立读一道陌生题|Read an unfamiliar problem',[
 S('合上提示，你能复述问题吗？|Can you restate the problem without help?',
 '从这里开始，题目不再告诉你该用哪种方法。先试一次：有一排整数，可以删掉恰好一项。剩下的数能否全部相等？\n\n先读“恰好”，再读“能否”。它们分别限定你必须做的事和需要输出的结果。先给自己写一个肯定的例子和一个否定的例子。|From here on, the next problem comes without a suggested method. Try this: given a row of integers, delete exactly one entry. Can all remaining values be equal?\n\nRead “exactly” and “can.” One specifies the action and the other the result. Write one yes example and one no example yourself.',
 T(['输入|Input','结论|Conclusion'],[['4 4 6','能，删 6|Yes: remove 6'],['4 5 6','不能，任何两项都不同|No: every pair differs'],['4 4 4','能，删任意一项|Yes: remove any one']])),
 S('写代码前留一句判断|Write down one claim before coding',
 '例如，上题剩下的 n−1 项要相同，所以某个值必须至少出现 n−1 次。反过来，若确实有这样的值，删掉那个例外即可。全都相同就随便删一项。\n\n进入真题后，先把自己的判断写进 **我的思路**。遇到卡点，写下你还不能解释的是哪一步。先自己找反例，再决定是否需要一条提示。|In this example, the remaining n−1 items must agree. Some value must therefore occur at least n−1 times. Conversely, if one does, remove the exception, or any item if all agree.\n\nIn the next problem write your own claim under **My notes**. If stuck, identify the exact step you cannot explain. Try to break your claim before opening a hint.')
],Q('题目要求“恰好删一项”。原来已经全部相同，且至少两项。需要怎么办？|Exactly one deletion is required. At least two items are present and all agree. What works?', ['什么都不做|Delete nothing','任意删一项|Delete any one','无解|Impossible'],1,'删掉任意一项后仍然全部相同。|Deleting any one keeps the others equal.'),'palin');

L('10.2','独立验证你的判断|Try to disprove your plan',[
 S('什么证据会让你改变主意？|What would change your mind?',
 '有人说：“一串数的平均值是整数，就一定有一项等于平均值。”先找最短的反例。只有一个数时，结论总成立。两个数呢？|A claim: “If a list has an integer average, some entry must equal that average.” Try to find the shortest counterexample. With one number it always holds. What about two?',
 W(['列表|List','平均值|Mean','出现了吗？|Present?'],[['2, 2',2,'是|Yes'],['2, 4',3,'否|No']])),
 S('留下能分辨两种做法的测试|Keep a test that separates two plans',
 '反例可以直接变成测试。对 `2, 4`，只检查整除的程序会答“有”，真正检查成员的程序会答“没有”。在改完代码后保留这个输入，以后再次修改还能检查同一个错误。\n\n下一题中，先试一个两个判断会得出不同答案的输入。用手算决定相信哪一个。|The counterexample gives you a test. On `2, 4`, a program checking only divisibility says yes. A program checking membership says no. Keep this case after fixing the code to catch the same mistake in future edits.\n\nFor the next problem try an input on which two plausible plans disagree. Decide by hand which one to trust.')
],Q('一个合法反例能说明什么？|What does one valid counterexample establish?', ['原结论并非总成立|The claim is not always true','相反的结论总成立|The opposite is always true','所有测试都会失败|Every test fails'],0,'反例只需要推翻“对所有输入都成立”。|One case is enough to refute a universal claim.'),'dice');

L('10.3','争取有把握的测试点|Secure the cases you can solve',[
 S('先写哪个版本？|Which version should you implement first?',
 '设有一题共 10 个等分测试点，前 4 个的 n 不超过 60，剩下的 n 可以到 100,000。你有一个能解释清楚的 O(n²) 做法，却还没想出怎样改快。\n\n如果剩余时间有限，先写出这个版本并检查输入输出。它能解出规定的小范围，之后还可以用来核对更快的版本。|Imagine ten equally weighted tests. Four have n at most 60; the rest allow 100,000. You can justify an O(n²) method but have no faster plan yet.\n\nIf time is limited, implement that version and check its input and output. It solves the smaller range and can later check a faster version.',
 T(['范围|Range','n² 上界|Maximum n²'],[['n ≤ 60','3,600'],['n ≤ 100,000','10,000,000,000']])),
 S('阅读真题的评分说明|Read the scoring section',
 '先在官方原题中找到 **Scoring**，把每一组额外条件单独读一遍。有时更小的是答案，有时固定了某些参数。问自己：“加上这一条限制，我能保证解对吗？”\n\n保存能工作的版本，再尝试改进。若不同方法只适用于不同输入，要让最终程序能根据输入自己选择。本站本地测试的比例不能换算成官方分数。|Read **Scoring** on the official page. Inspect each extra promise separately. Sometimes the answer is smaller; sometimes certain parameters are fixed. Ask what you can guarantee under that promise.\n\nSave working code before improving it. If different methods apply to different inputs, the final program must choose based on the input. Local test counts do not translate to official points.')
],Q('一个子任务保证答案不超过 10。也能认定输入数值不超过 10 吗？|A subtask guarantees the answer is at most 10. Can we assume input values are at most 10?', ['能|Yes','不能|No'],1,'保证的是输出。要逐字确认哪一个量被限制。|The promise concerns the output. Check exactly which quantity is bounded.'),'chips');

L('10.4','独立完成一套往届比赛|Take a full past contest',[
 S('先练习提交自己的 Python 文件|Practice submitting a Python file',
 '先回到一道已经独立做过的真题，例如 2.2 的 Daisy Chains。在编辑器上方点 **main.py**，选择 **下载 main.py**。这是你的源文件，里面应该只有代码。样例输入由评测程序提供。|Return to a past problem you solved independently, such as Daisy Chains in 2.2. Click **main.py** above the editor, then **Download main.py**. That file should contain only your code. The judge supplies the input.',
 T(['操作|Action','检查|Check'],[['点题目下的「官方原题」|Click Official problem','确认题名和输入输出格式|Check the title and input and output format'],['登录官方题库|Sign in on USACO','选择 Python 3 和刚下载的文件|Select Python 3 and the file you downloaded'],['提交并查看结果|Submit and read the result','是算错、运行出错，还是超时？|Wrong answer, runtime error or time limit?']]),
 '本站的 **检查** 只用本站的测试。把同一份代码交到官方题库，再把结果记在 **我的思路** 下面的 **官方评测结果** 里。|**Check** only uses this workbook’s tests. Submit the same file on USACO. Record how it went under **My notes** → **USACO practice result**.'),
 S('怎样读懂官方评测结果？|What does the judge’s result mean?',
 '假设样例通过了，后来有一个红格。先读里面的符号。如果程序在规定时间内没算完，换一个输出格式并不能解决这个问题。|Suppose the sample passed, but you see a red box for a later input. Read its symbol first. If the program ran out of time, changing the output format will not solve that problem.',
 T(['符号|Symbol','含义|Meaning','先检查什么？|What to check first'],[
  ['X','答案错误|Wrong answer','找一个能让程序算错的小输入。|Find a small input that gives a wrong answer.'],
  ['T','运行超时|Time limit exceeded','代入最大的 n，估算最内层操作的次数。|Count the innermost operations for the largest n.'],
  ['!','运行出错或内存超限|Runtime error or memory limit','检查下标、除数、列表大小。|Check indices, divisors and list sizes.'],
  ['E','输出为空|Empty output','程序能否执行到打印语句？|Can the program reach the print statement?'],
  ['M','找不到输出文件|Missing output file','旧题要求的文件名是什么？|Check the required filename on older problems.']]),
 '例如，n 可以到 100000 时，双重循环可能执行 100 亿次。看到 T，就先找这两层循环里重复最多的工作。|For example, at n = 100,000 two nested loops may take ten billion steps. If you see T, look for the work those loops repeat most often.'),
 S('准备一套没看过的题|Choose a paper you have not seen',
 '选一套没有看过题目或题解的 **Bronze** 整卷。留出连续四小时。计时开始后，在上方切换三题，编辑器分别保存。**运行**只用当前输入；**提交**会检查当前题的本站测试。刷新不会暂停倒计时。\n\n先读完三题。展开样例下的 **原题评分条件**，记下自己能做的范围，再决定顺序。模拟期间独立完成，不看题解。为了解实际通过情况，结束后还要把自己的版本交给官方练习评测。|Choose a **Bronze** paper whose problems and solutions you have not seen. Reserve four uninterrupted hours. Switch among the three problems at the top. Each editor is saved separately. **Run** uses your input; **Submit** checks local tests for that problem. Reloading does not pause the clock.\n\nRead all three problems. Open **Scoring** below each sample and note which cases you can solve before choosing an order. Work independently, without solutions. Afterward submit your versions to the official practice judge for a full check.'),
 S('复盘只选一个最值得改的问题|Pick one problem to repair',
 '先找到最接近解出的那一题。记录第一次判断和让它失效的输入。关掉原代码，从空白重新做，再找一道没见过的题检验能否自己想到方法。|Choose the closest miss. Record your first claim and an input that breaks it. Close the original code and start over from a blank editor. Test the same skill later on an unfamiliar problem.',
 T(['最先卡住的地方|First difficulty','下一步|Next step'],[['读错条件|Misread condition','用自己的例子改写条件|Restate the rule with an example'],['代码和手算不同|Code differs from hand work','找到第一次不同的变量值|Locate the first differing value'],['正确但太慢|Correct but too slow','找出重复最多的操作|Locate the most repeated step']]),
 '正式比赛前阅读当场规则，检查账号和编程环境。正式比赛时关闭本站和 AI 工具。晋级依据官方评测和该场公布的分数线。|Before a live contest check the current rules, account and programming setup. Close this site and AI tools for the contest. Promotion depends on official judging and that contest’s cutoff.')
],Q('某题在本站全过，下一步怎样核实？|A problem passes every local check. How do you verify it?', ['直接当成官方满分|Assume a perfect score','在官方练习评测提交|Submit to the official practice judge','再跑一次样例|Rerun the sample'],1,'自编测试不覆盖全部官方数据和时间限制。|Local tests do not reproduce the full official inputs or time limits.'));
