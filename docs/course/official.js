// Original restatements, examples and solutions. `official` points to the USACO statement/judge.
import {P} from './model.js';

P('herdle','Herdle',
 '有两张 3 × 3 的大写字母表，分别是答案和猜测。\n\n先标记**绿色**：位置和字母都相同的格子直接配对为绿色。再标记**黄色**：在剩余未配对的格子中，把猜测和答案里相同的字母尽量多地两两配对为黄色。每个格子至多参与一次配对。求绿色和黄色的总数。|Compare a guess to a target, each a 3 × 3 grid of uppercase letters.\n\nFirst mark **green**: every cell with the same letter in the same position. Next mark **yellow**: among the remaining cells, pair as many equal letters as possible between the guess and the target. Each cell can be used at most once. Report both counts.',
 '- 输入：前 3 行是答案表，后 3 行是猜测表；每行 3 个无空格的大写字母\n- 范围：固定为两张 3 × 3 大写字母表\n- 输出：第 1 行输出绿色格数，第 2 行输出黄色格数|- Input: 3 rows for the target grid, then 3 rows for the guess grid (3 uppercase letters per row, no spaces)\n- Constraints: fixed 3 × 3 uppercase grids\n- Output: green count on line 1, yellow count on line 2',
 [['ABC\nDEF\nGHI\nBAC\nAAZ\nZZZ','1\n2'],['ABB\nCCD\nEEE\nABB\nCCD\nEEE','9\n0'],['AAA\nAAA\nAAA\nBBB\nBBB\nBBB','0\n0'],['AAB\nBBB\nCCC\nAXX\nAAA\nAAA','1\n1'],['AAA\nBBB\nCCC\nBBB\nCCC\nAAA','0\n9'],['ABC\nAAA\nAAA\nAAA\nAAA\nAAA','7\n0']],
 ['同位置且字母相同的绿色匹配优先级最高，必须先全部扣除；剩余未匹配格子的位置不再重要，只需分别统计答案和猜测中每种字母剩余的次数。|Exact position matches (green) take top priority and must be removed first; for all remaining cells, positions no longer matter—just count remaining copies of each letter in target and guess.', '把三行拼成长度为 9 的字符串后逐格比较：相等就让 `green += 1`，不等就把两边的字母分别记入两个频数字典 `left` 和 `right`；最后对每个字母累加 `min(left[c], right.get(c, 0))` 得到黄色数。|Concatenate each grid into a length-9 string and compare index by index: increment `green` on exact matches, otherwise tally the two letters into separate dicts `left` and `right`, then sum `min(left[c], right.get(c, 0))` for `yellow`.'],
 '两张表按同样顺序拼成两个长为 9 的字符串。同一下标仍是同一格。逐格比较，相同就只加绿色数；不同才把两个字母分别放入两本频数表。\n\n样例中 C 是绿色。剩下的 B 和 A 可以交换位置配成黄色，多猜的 A 没有对象可配。\n\n对于任意字母，假设两边还剩 a、b 个，最多配 min(a,b) 对。把较少一侧用完就能达到这个上限。不同字母不争用同一格，因此把这些最小值相加就是答案。|Concatenate the rows in the same order on both sides. Equal indices still represent the same cell. An exact match adds one green and goes no further. Otherwise record the two letters in separate frequency tables.\n\nIn the sample C is green. A and B can exchange positions for two yellows. The extra guesses of A have nothing left to match.\n\nFor a letter with a and b remaining copies we can form at most min(a,b) pairs, and using every copy on the smaller side achieves this. Different letters never compete for the same cell. Add these minima.',
 `target = input() + input() + input()
guess = input() + input() + input()
left = {}
right = {}
green = 0
for i in range(9):
    a, b = target[i], guess[i]
    if a == b:
        green += 1
    else:
        left[a] = left.get(a, 0) + 1
        right[b] = right.get(b, 0) + 1
yellow = 0
for c in left:
    yellow += min(left[c], right.get(c, 0))
print(green)
print(yellow)`,{official:1179,season:'2022 年 1 月|January 2022',sample:'第一行的 C 位置正确，A 和 B 位置对调。答案里只有一个 A，第二行多猜的两个 A 都不能再计分。|In the first row C is in place, while A and B have traded places. There is only one A in the target, so neither extra A in row two can score.'});

P('daisy','Daisy Chains',
 '一排花各自有一定数量的花瓣。每个非空连续段都会拍一张照片。若照片中有一朵花的花瓣数恰好等于这张照片里所有花的平均花瓣数，就保留这张照片。求保留的照片总数。|Take one photograph of every nonempty consecutive stretch of flowers. Keep a photograph if at least one flower in it has exactly the average petal count of the flowers in that photograph. Count the photographs kept.',
 '- 输入：第 1 行 `n`；第 2 行 `n` 个花瓣数\n- 范围：1 ≤ n ≤ 100，每朵花有 1 到 1000 片花瓣\n- 输出：一个整数，表示保留的照片总数|- Input: line 1 has `n`; line 2 has `n` petal counts\n- Constraints: 1 ≤ n ≤ 100, each petal count is 1 to 1000\n- Output: one integer, the number of kept photographs',
 [['4\n2 4 6 8',6],['1\n999',1],['4\n6 6 6 6',10],['2\n1 3',2],['2\n2 3',2],['4\n1 1 3 3',6],['5\n1 2 3 4 5',9]],
 ['单朵花的区间平均值就是它自己，必然保留；同一张照片里即使有多朵花恰好等于平均值，这张照片也只计一次。|Every single-flower stretch equals its own average and counts; if multiple flowers in one photo match its average, still count that photo only once.', '枚举所有区间 `[l, r]`（`0 <= l <= r < n`），用整数乘法 `x * len(section) == total` 判断平均值避免浮点误差，找到第一朵符合的花就计数并立刻 `break`。|Enumerate every stretch `[l, r]` (`0 <= l <= r < n`), test `x * len(section) == total` with integer multiplication to avoid rounding error, and increment once then `break` on the first match.'],
 '一张照片由第一朵和最后一朵花确定。下标从 l 到 r，包括 r，所以照片里的花是 `a[l:r + 1]`。允许 l 和 r 相等，就能包括单朵花的照片。\n\n**用整数乘法比较平均数** 例如 `2, 4, 6` 的和是 12。要检查 4 是不是平均数，只需验证 `4 × 3 == 12`。一般地，m 朵花的总数是 s，把 `x = s / m` 两边同乘 m 得到 `x × m = s`，全程只用整数。\n\n**避免重复计数同一张照片** 若照片中是 `4, 4`，两朵花都符合，但只有一张照片。找到第一朵符合的花就加一，用 `break` 结束对这张照片的检查。\n\n至多有 n² 对端点。每张照片先复制、再求和、再寻找，共至多 `n + n + n` 步。总时间为 O(n³)。n 最多为 100，这个方法可以直接试。|The first and last flowers determine a photo. Both endpoints count, so indices l through r give `a[l:r + 1]`. Allowing l and r to be equal includes photos of a single flower.\n\n**Exact average check with integer multiplication** The numbers `2, 4, 6` sum to 12. To check whether 4 is the average, verify `4 × 3 == 12`. In general, let m flowers have a total of s petals. Multiply both sides of `x = s / m` by m to get `x × m = s`, using only integers.\n\n**Counting each photo once** In `4, 4`, both flowers match, but this is one photo. Add one at the first match, then use `break` to stop checking this photo.\n\nAt most n² endpoint pairs are possible. Copying, summing and searching a photo happen in sequence, taking at most `n + n + n` steps. Total time is O(n³). Here n is at most 100, so this direct approach is practical.',
 `n = int(input())
a = list(map(int, input().split()))
photos = 0
for l in range(n):
    for r in range(l, n):
        section = a[l:r + 1]
        total = sum(section)
        for x in section:
            if x * len(section) == total:
                photos += 1
                break
print(photos)`,{official:1060,season:'2020 年 12 月|December 2020',sample:'四张单朵花的照片都保留。`2, 4, 6` 和 `4, 6, 8` 的平均数分别是 4、6，各在照片中出现，所以再加两张。|All four single-flower photos count. The averages of `2, 4, 6` and `4, 6, 8` are 4 and 6. Each appears in its photo, giving two more.'});

P('college','Cow College',
 '每位申请人给出了愿意支付的最高学费。学校统一定一个价格。只要定价不超过自己的上限，申请人就会入学并支付这个价格。求最大总收入和对应学费。若有多种最高收入方案，选择最低学费。|Each applicant has a tuition limit. Set one tuition for everyone. Every applicant whose limit covers that tuition enrolls and pays that price. Maximize total revenue. If prices tie for best revenue, report the lowest such tuition.',
 '- 输入：第 1 行 `n`；第 2 行 `n` 个申请人的学费上限\n- 范围：1 ≤ n ≤ 100000，每个上限在 1 到 10⁶ 之间\n- 输出：两个空格隔开的整数，依次为最大总收入和对应最低学费|- Input: line 1 has `n`; line 2 has `n` tuition limits\n- Constraints: 1 ≤ n ≤ 100000, each limit is 1 to 10⁶\n- Output: two space-separated integers, maximum revenue and lowest optimal tuition',
 [['5\n8 1 6 6 2','18 6'],['4\n2 2 4 4','8 2'],['1\n97','97 97'],['5\n5 5 5 5 5','25 5'],['4\n1 2 3 100','100 100'],['3\n3 2 1','4 2'],['3\n1 1 2','3 1']],
 ['最优学费一定等于某位申请人的上限：如果定价低于所有入学者中的最低上限，把定价提高到该上限不会流失学生且总收入更高。|An optimal tuition always equals some applicant’s limit: raising a price to the lowest limit among enrolled applicants loses no students and increases revenue.', '将上限升序排序后扫描：当价格 `a[i]` 首次出现时，从下标 `i` 到末尾共 `n - i` 人愿意支付，收入为 `a[i] * (n - i)`；只在收入严格大于 `best` 时更新，即可在并列时保留最低学费。|Sort limits ascending: at the first occurrence of `a[i]`, exactly `n - i` applicants enroll for revenue `a[i] * (n - i)`. Update only on strictly greater revenue to keep the lowest tuition on ties.'],
 '先想至少有一人的方案。把价格抬到入学者中最低的上限，入学者不变，收入不会下降。无人入学得 0，显然不如收费 1。故只需检查给出的上限。\n\n把上限升序排列。学费 p 第一次出现在下标 i，则前面 i 人付不起，其余 n−i 人都来。样例定价 6，能招 3 人，收入 18。\n\n相同价格只检查第一次。按升序检查，只有收入严格变大时更新，就能保留同分时最便宜的价格。一次排序加一次遍历，时间 O(n log n)。|First consider a price that attracts someone. Raise it to the smallest limit among those enrolling. Nobody leaves, and revenue cannot decrease. Zero enrollment earns less than charging one, so checking listed limits suffices.\n\nSort the limits. If price p first occurs at index i, the i earlier applicants cannot pay. All n−i remaining applicants can. At price 6 in the sample, three pay, earning 18.\n\nSkip later copies of a price. Scan upward and update only for a strictly higher revenue to preserve the cheapest tie. Sorting plus one pass takes O(n log n).',
 `n = int(input())
a = sorted(map(int, input().split()))
best = 0
price = 0
for i in range(n):
    if i > 0 and a[i] == a[i - 1]:
        continue
    revenue = a[i] * (n - i)
    if revenue > best:
        best = revenue
        price = a[i]
print(best, price)`,{official:1251,season:'2022 年 12 月|December 2022',sample:'学费为 6 时，上限为 8、6、6 的三人会入学。总收入为 18，所以依次输出 `18 6`。|At tuition 6, the applicants with limits 8, 6 and 6 enroll. Revenue is 18, so the output is `18 6`, in that order.'});

P('cheese',"Farmer John’s Cheese Block",
 '边长 n 的实心奶酪立方体由 n³ 个小方块组成。每次挖掉指定的一个小方块，它此前一定还在。其余方块不会移动。每次挖完后，求一根 1 × 1 × n 的长条能完整放入已挖空部分的摆放方式数。\n\n长条沿三个坐标轴之一摆放，必须在原立方体内，顶点坐标都是整数。占用相同一组格子的摆法只算一次。|A solid cube has n unit cells along each side. Remove one specified cell at a time, never twice. Other cells stay put. After each removal, count placements of a 1 × 1 × n bar lying entirely in empty cells inside the original cube.\n\nThe bar follows a coordinate axis and uses integer corners. Two placements occupying the same cells count once.',
 '- 输入：第 1 行 `n q`；接下来 `q` 行每行三个整数 `x y z`，表示挖掉的小方块坐标\n- 范围：2 ≤ n ≤ 1000，1 ≤ q ≤ 200000，0 ≤ x, y, z ≤ n − 1，每次挖掉的格子互不重复\n- 输出：`q` 行，每行一个整数，表示该次挖完后的总摆法数|- Input: line 1 has `n q`; each of the next `q` lines has `x y z` for a removed cell\n- Constraints: 2 ≤ n ≤ 1000, 1 ≤ q ≤ 200000, 0 ≤ x, y, z ≤ n − 1, all removals distinct\n- Output: `q` lines, each giving the total valid bar placements after that removal',
 [['2 4\n0 0 0\n1 0 0\n0 1 0\n1 1 0','0\n1\n2\n4'],['2 1\n1 1 1',0],['3 4\n1 2 1\n1 2 0\n1 1 2\n1 2 2','0\n0\n0\n1'],['2 4\n0 0 1\n0 1 0\n1 0 0\n0 0 0','0\n0\n0\n3'],['2 8\n0 0 0\n0 0 1\n0 1 0\n0 1 1\n1 0 0\n1 0 1\n1 1 0\n1 1 1','0\n1\n2\n4\n5\n7\n9\n12']],
 ['长度 n 的长条必须贯穿整条坐标轴，因此沿 x 轴的长条位置由 `(y, z)` 唯一确定，沿 y 轴由 `(x, z)` 确定，沿 z 轴由 `(x, y)` 确定。|A length-n bar spans the whole cube, so an x-axis placement is uniquely identified by `(y, z)` (and `(x, z)` along y, `(x, y)` along z).', '用三个独立字典分别记录三个方向上每条直线已被挖掉的格数；每次挖掉 `(x, y, z)` 只更新穿过它的三条直线，哪条计数刚好达到 `n` 就将答案加 1。|Maintain three separate dictionaries counting removed cells on each axis-aligned line; removing `(x, y, z)` increments only its three lines, adding 1 to the answer whenever a line’s count reaches `n`.'],
 '沿 x 轴的长条一定贯穿 x 从 0 到 n−1 的全部格子。固定 y 和 z 就确定一条这样的线。比如 n = 2，挖掉 (0,0,0) 和 (1,0,0)，就打通了 y=0、z=0 的一条线。\n\n每个格子恰好属于三条线。分别用三个字典记录它们已被挖掉的格数。必须把方向分开，因为不同方向上的 (0,0) 指不同的线。\n\n一次删除只可能让这三条线变空。每条线的计数只增不减，第一次达到 n 时给答案加 1，以后都保留。每次操作只做三次更新，字典平均 O(1) 一次，总时间平均 O(q)。|An x-directed bar spans every x from 0 through n−1. Fixing y and z identifies the line. At n = 2, removing (0,0,0) and (1,0,0) clears the line y=0, z=0.\n\nEvery cell lies on three lines. Use a separate dictionary per direction to count removed cells. The same pair (0,0) names different lines in different directions.\n\nOnly those three lines can become empty on this update. Counts never decrease, so add one when a count reaches n. The line remains available forever. Each removal needs three updates, taking O(q) expected time in total.',
 `n, q = map(int, input().split())
along_x = {}
along_y = {}
along_z = {}
answer = 0
for step in range(q):
    x, y, z = map(int, input().split())
    lines = [(along_x, (y, z)), (along_y, (x, z)), (along_z, (x, y))]
    for counts, key in lines:
        counts[key] = counts.get(key, 0) + 1
        if counts[key] == n:
            answer += 1
    print(answer)`,{official:1444,season:'2024 年 12 月|December 2024',sample:'第四次移除后，底层四格全空。可以横放在任一行，也能竖着放在任一列，共四种放法。|After the fourth removal the entire bottom layer is empty. The bar fits in either of its two rows or either of its two columns, giving four placements.'});

P('splits','COW Splits · k = 1',
 '字符串 s 由 n 块拼成，每块都是 `COW`、`OWC`、`WCO` 之一。一次操作可以挑出一个非空子序列并删除它，要求挑出的字符正好是同一串重复两遍，例如 `COCO` 或 `WW`。保留字符的先后次序不变，可以跳过中间的字符。\n\n要删空字符串。不能做到时输出 −1。能做到时，给出一份删除方案，操作次数最多比最少次数多一次。|The string s consists of n blocks, each `COW`, `OWC` or `WCO`. A move deletes a nonempty subsequence made of two identical halves, such as `COCO` or `WW`. You may skip characters but must preserve their original order.\n\nDelete everything, or report −1 if impossible. If possible, give a plan using at most one move more than the minimum.',
 '- 输入：第 1 行 `T k`（本题固定 `k = 1`）；每组两行，第 1 行 `n`，第 2 行长度 `3n` 的字符串 `s`\n- 范围：1 ≤ T ≤ 10000，n ≥ 1，所有组的 n 之和 ≤ 100000\n- 输出：无解输出 `-1`；有解先输出操作次数 `m`，下一行输出 `3n` 个空格隔开的 `1..m` 编号表示每个字符被删除的次序|- Input: line 1 has `T k` (`k = 1` fixed here); each case has `n` on line 1 and length-`3n` string `s` on line 2\n- Constraints: 1 ≤ T ≤ 10000, n ≥ 1, sum of n across cases ≤ 100000\n- Output: `-1` if impossible; otherwise move count `m` on line 1, then `3n` space-separated move numbers in `1..m` on line 2',
 [['2 1\n1\nWCO\n2\nCOWOWC','-1\n3\n1 2 3 2 3 1'],['1 1\n2\nWCOWCO','1\n1 1 1 1 1 1'],['1 1\n4\nCOWCOWOWCWCO','3\n1 2 3 1 2 3 2 3 1 3 1 2'],['1 1\n4\nCOWOWCCOWOWC','1\n1 1 1 1 1 1 1 1 1 1 1 1'],['2 1\n3\nWCOOWCCOW\n1\nOWC','-1\n-1']],
 ['每次删除的子序列由相同两半拼成，每种字母必删偶数个；每块含 C、O、W 各一个，因此 `n` 为奇数时必定无解。|Every move deletes a doubled subsequence containing an even number of C’s, O’s, and W’s. Each block contributes one of each letter, so odd `n` is always impossible.', '当 `n` 为偶数时，若整串前后两半相同则 1 次删完；否则最优至少 2 次，而 `k = 1` 允许用 3 次——直接按字母分成三组（C 标 1、O 标 2、W 标 3）即可合法删空。|For even `n`, equal halves take 1 move; otherwise the optimum is at least 2, so `k = 1` allows 3 moves—simply label all C’s as 1, all O’s as 2, and all W’s as 3.'],
 '一次删掉的子序列有相同的两半，其中每种字母的个数都是偶数。每个三字符块恰好含一个 C、一个 O、一个 W。若 n 是奇数，三种字母各有奇数个，永远删不空。\n\nn 为偶数时先检查原串的两半。若相同，一次就够，所有字符标 1。若不同，一次绝不够，所以最优至少为 2；k = 1 允许我们用 3 次。\n\n把所有 C 放在第一组，O 放第二组，W 放第三组。每组由偶数个相同的字母组成，的确有相同的两半。按原始次序打印每个字符的组号。这证明可行且符合次数限制，不需要知道究竟怎样做到两次。|A repeated half contains an even number of each letter. Each input block contributes one C, one O and one W. Odd n leaves each total odd, so clearing everything is impossible.\n\nFor even n, first compare the two halves of the whole string. If equal, label everything 1. Otherwise a single deletion cannot work. The minimum is at least two, so three moves are within the k = 1 allowance.\n\nGive all C’s label 1, O’s label 2 and W’s label 3. Each group has an even number of identical letters and therefore two equal halves. Print labels in original order. This both proves feasibility and meets the bound without needing to discover a two-move solution.',
 `tests, k = map(int, input().split())
for case in range(tests):
    n = int(input())
    s = input()
    half = len(s) // 2
    if n % 2 == 1:
        print(-1)
    elif s[:half] == s[half:]:
        print(1)
        print(" ".join(["1"] * len(s)))
    else:
        labels = {"C": "1", "O": "2", "W": "3"}
        answer = []
        for c in s:
            answer.append(labels[c])
        print(3)
        print(" ".join(answer))`,{subtask:1540,season:'2026 年第一场|2026 First Contest',scope:'这一题只练 k = 1 的子任务。下一课再挑战完整要求。|Practice the k = 1 subtask here. The next lesson covers the full problem.',validator:'splits',sample:'第二组的六个编号表示：第 1 步删掉两个 C，第 2 步删掉两个 O，第 3 步删掉两个 W。|In the second case, the six labels say to delete both C’s on move 1, both O’s on move 2 and both W’s on move 3.'});

P('palin','Palindrome Game',
 'Bessie 先手，与 Elsie 轮流从同一堆石子中取石子。每次必须取走一个正整数颗石子（不超过剩余数量），且该数的十进制写法是**回文数**（正反读相同且无前导零，如 7、44、303）。\n\n轮到某人时若石子已为空，该人落败。双方都采用最优策略，判断最终胜者。|Bessie moves first, alternating turns with Elsie on a single pile of stones. On each turn, remove a positive integer number of stones (at most the remaining pile) whose decimal representation is a **palindrome**—reads the same forward and backward with no leading zeros, such as 7, 44, or 303.\n\nWhoever faces an empty pile loses. Determine the winner under optimal play.',
 '- 输入：第 1 行 `T`；接下来 `T` 行每行一个正整数（石子数）\n- 范围：1 ≤ T ≤ 10，每个石子数最多有 100000 位\n- 输出：`T` 行，每行输出 `B`（Bessie 胜）或 `E`（Elsie 胜）|- Input: line 1 has `T`; each of the next `T` lines has a positive integer pile size\n- Constraints: 1 ≤ T ≤ 10, each pile size has up to 100000 digits\n- Output: `T` lines, each `B` (Bessie wins) or `E` (Elsie wins)',
 [['4\n1\n20\n23\n100','B\nE\nB\nE'],['1\n101','B'],['2\n50\n55','E\nB'],['3\n2000\n2001\n1331','E\nB\nB'],['1\n7'+'0'.repeat(4800),'E']],
 ['检查 1 到 20 的小例子即可发现不变量：10 的倍数（10、20、…）全是先手必败态，其余数全是先手必胜态。|Checking small piles 1 through 20 reveals the invariant: every multiple of 10 is a losing state for the player to move, and every non-multiple is a winning state.', '正回文数不能以 0 开头，所以也不能以 0 结尾：从整十数无论怎么取都会留下非整十数，而从非整十数取走个位（1 到 9 都是回文数）总能把整十数留给对手；直接检查字符串末位是否为 `"0"` 即可，不必转整数。|A positive palindrome cannot end in 0: any move from a multiple of 10 leaves a non-multiple, while taking the last digit (1–9, a palindrome) from a non-multiple leaves a multiple of 10. Just check whether the last character is `"0"` without converting the huge integer.'],
 '先从 0 开始：轮到谁谁就输。1 到 9 可以一次拿光。10 不能一次拿光，每次取走 1 到 9 都会让对手获胜。再试 11 到 19，都能取掉个位留下 10。\n\n把这个现象推广。正回文数不能以 0 开头，所以也不能以 0 结尾。从整十数出发，任意合法操作都会留下非整十数。反过来，从非整十数取掉个位的量（1 到 9，本身就是回文数），一定留下整十数，包括 0。\n\n每步都减少石子，所以比赛一定结束。能把整十数留给对手的人每次都能重复这个策略，最终留下 0。只需检查最后一个字符，长整数也不用转换。|Start with zero: the player to move loses. Piles 1 through 9 can be taken at once. From 10, every move gives the opponent a win. From 11 through 19, take the last digit’s worth to leave 10.\n\nA positive palindrome cannot start with zero, so it cannot end with zero. From a multiple of ten, any legal move therefore leaves a nonmultiple. From a nonmultiple, removing the last digit’s worth (1 to 9, already a palindrome) leaves a multiple of ten, possibly zero.\n\nThe pile strictly decreases. A player who leaves multiples of ten can maintain this strategy until leaving zero. Inspect only the last character, avoiding conversion of the huge integer.',
 `tests = int(input())
for case in range(tests):
    s = input()
    if s[-1] == "0":
        print("E")
    else:
        print("B")`,{official:1395,season:'2024 年 2 月|February 2024',sample:'第一组只有一颗石子，Bessie 可以一次拿完。23 这一组，Bessie 可以先拿 3 颗，让 Elsie 面对 20 颗。|With one stone, Bessie can take it and win immediately. With 23 stones, she can take 3 and leave Elsie the pile of 20 from the previous case.'});

P('dice','Non-Transitive Dice',
 '两枚四面骰子各掷一次，每个面等可能，点数大的获胜。点数相同则双方都不赢。如果 X 赢的概率大于 Y 赢的概率，就说 X 胜 Y。\n\n已知骰子 A 和 B。能否设计第三枚四面骰子 C，让三枚骰子各胜一枚，也各负一枚？所有面上的数都在 1 到 10 之间，可以重复。|Roll two fair four-sided dice. The higher roll wins. On a tie neither die wins. Say X beats Y when X wins more often than Y.\n\nGiven dice A and B, can you design a four-sided die C so that each die beats one other die and loses to the remaining die? All face values are integers from 1 to 10 and repetitions are allowed.',
 '- 输入：第 1 行 `T`；接下来 `T` 行每行 8 个整数，前 4 个是骰子 A 的面，后 4 个是骰子 B 的面\n- 范围：1 ≤ T ≤ 10，所有面值为 1 到 10 的整数\n- 输出：`T` 行，每行输出小写 `yes` 或 `no`|- Input: line 1 has `T`; each of the next `T` lines has 8 integers (4 faces of A, then 4 faces of B)\n- Constraints: 1 ≤ T ≤ 10, all face values are integers from 1 to 10\n- Output: `T` lines, each lowercase `yes` or `no`',
 [['2\n2 3 6 9 3 3 4 5\n5 5 5 5 5 5 5 5','yes\nno'],['1\n1 2 3 4 2 3 4 5','no'],['1\n5 4 3 3 6 2 9 3','yes'],['1\n1 2 6 9 3 3 3 8','yes'],['2\n1 1 3 3 2 2 2 2\n10 10 10 10 1 1 1 1','no\nno']],
 ['两枚骰子对决有 16 种等可能组合：写辅助函数 `beats(x, y)` 比较严格胜场（`a > b`）与严格负场（`a < b`），前者更大即 `x` 胜 `y`；若 A 与 B 打平则无法成环。|Two dice give 16 equally likely face pairs: write `beats(x, y)` to check whether strict wins (`a > b`) exceed strict losses (`a < b`); if A and B tie, no cycle exists.', '先确保 `beats(a, b)`（若 `b` 胜 `a` 就交换两者），再枚举 C 的四个面；面顺序不影响概率，只枚举非递减四元组 `1 <= i <= j <= k <= l <= 10`，检查 `beats(b, c) and beats(c, a)`。|Ensure `beats(a, b)` (swapping `a` and `b` if needed), then enumerate C’s four faces in nondecreasing order `1 <= i <= j <= k <= l <= 10` (since face order does not matter) and test `beats(b, c) and beats(c, a)`.'],
 '每对骰子比较 16 次。平局不计入任何一方的获胜次数，所以只比较严格胜与严格负的组合数。相等就没有严格胜者，无法三者成环。\n\n假如 A 胜 B，那么还需要 B 胜 C、C 胜 A。若 B 胜 A 就把名字对换。样例第一组可以选择 3、3、3、10。\n\n掷骰时面顺序没有影响。让 C 的四个数从小到大，允许相等。四层循环中每个数都从上一个值开始，保留了每种可能的骰子且不重复试顺序。找到一个就够了。|Compare all 16 face pairs. Ties give neither die a win. Compare the number of strict wins with the number of strict losses. Equal totals mean no strict winner, making a cycle impossible.\n\nIf A beats B, we need B to beat C and C to beat A. Swap names for the opposite direction. In the first sample case, 3, 3, 3, 10 works.\n\nFace order is irrelevant. Generate C in nondecreasing order, allowing repeats. Start each nested loop at the previous value. This keeps a representative of every die without retrying permutations. Stop after one success.',
 `def beats(x, y):
    score = 0
    for a in x:
        for b in y:
            if a > b:
                score += 1
            elif a < b:
                score -= 1
    return score > 0

def possible(a, b):
    if beats(b, a):
        a, b = b, a
    if not beats(a, b):
        return False
    for i in range(1, 11):
        for j in range(i, 11):
            for k in range(j, 11):
                for l in range(k, 11):
                    c = [i, j, k, l]
                    if beats(b, c) and beats(c, a):
                        return True
    return False

for case in range(int(input())):
    faces = list(map(int, input().split()))
    if possible(faces[:4], faces[4:]):
        print("yes")
    else:
        print("no")`,{official:1180,season:'2022 年 1 月|January 2022',sample:'第一组可以选 `3 3 3 10`。忽略平局，A 对 B 以 8 比 6 胜出，B 对 C 是 6 比 4，C 对 A 是 7 比 6。|In the first case one choice for C is `3 3 3 10`. Ignoring ties, A beats B 8 to 6, B beats C 6 to 4, and C beats A 7 to 6.'});

P('chips','Chip Exchange',
 '你有 A 枚甲筹码和 B 枚乙筹码。每次可以用 b 枚乙换 a 枚甲，次数不限。目标是至少有 f 枚甲。有人还会给你 x 枚筹码，每枚可能是甲也可能是乙。求最小的非负整数 x，使得无论收到哪种组合，都能通过兑换达到目标。|You have A chips of type A and B of type B. Each trade spends b type-B chips to obtain a type-A chips. Trade any number of times. Your goal is at least f type-A chips. You receive x extra chips, each of either type. Find the smallest nonnegative x that guarantees success for every possible mix.',
 '- 输入：第 1 行 `T`；接下来 `T` 行每行五个整数 `A B a b f`\n- 范围：1 ≤ T ≤ 10000，0 ≤ A, B, f ≤ 10⁹，1 ≤ a, b ≤ 10⁹\n- 输出：`T` 行，每行输出保证达标的最小非负整数 `x`|- Input: line 1 has `T`; each of the next `T` lines has five integers `A B a b f`\n- Constraints: 1 ≤ T ≤ 10000, 0 ≤ A, B, f ≤ 10⁹, 1 ≤ a, b ≤ 10⁹\n- Output: `T` lines, each the smallest nonnegative `x` that guarantees reaching `f` type-A chips',
 [['2\n1 2 3 4 6\n5 0 1 1 4','7\n0'],['2\n3 9 1 4 7\n0 0 7 2 5','7\n6'],['1\n2 2 1 3 5',7],['3\n0 3 6 5 7\n0 0 2 2 8\n2 0 3 1 9','8\n9\n7'],['1\n0 0 1 999999999 1000000000','999999999000000000'],['1\n0 0 6 8 0',0]],
 ['先把已有的乙筹码尽量换成甲，算出剩余乙 `r = B % b` 和还缺的甲 `d = f - A - (B // b) * a`（若 `d <= 0` 直接输出 0）；然后反向思考：求“仍会失败的最大礼物枚数”，再加 1 即为答案。|Trade all existing complete groups of B into A first to get leftover `r = B % b` and shortage `d = f - A - (B // b) * a` (answer 0 if `d <= 0`). Then flip the problem: find the largest gift that can still fail, and add 1.', '固定礼物触发的额外兑换次数 `k`：失败时最多收到 `d - 1 - k * a` 枚甲和 `(k + 1) * b - 1 - r` 枚乙，总数随 `k` 每增 1 线性变化 `b - a`，故 `b <= a` 时取 `k = 0`，`b > a` 时取最大可行 `k = (d - 1) // a`。|For `k` extra trades, a failing gift has at most `d - 1 - k * a` A-chips and `(k + 1) * b - 1 - r` B-chips. Because the sum changes linearly by `b - a` with `k`, pick `k = 0` if `b <= a` and `k = (d - 1) // a` if `b > a`.'],
 '先把已有的乙筹码尽量换成甲。目标只看甲，兑换又不会损失甲，所以早点换不会吃亏。记剩下的乙为 `r = B % b`，还缺的甲为 `d = f - A - (B // b) * a`。若 d ≤ 0，已经成功，答案是 0。\n\n**六枚为什么不够** 样例第一组还缺 5 甲，有 2 乙，4 乙可换 3 甲。再给 1 甲和 5 乙，总共 7 乙只能换一次。新增的甲只有 1 + 3 = 4。只要存在这一种失败的分法，六枚就无法保证成功。\n\n**失败礼物的最大枚数** 按能多换几次来分类。若一次也没多换，最多收 1 乙，否则加上原有的 2 乙就够换了；最多收 4 甲，否则已经成功。共 5 枚。\n\n若能多换一次，最多收 5 乙，否则够换两次。兑换已得到 3 甲，所以最多再收 1 甲仍会失败，共 6 枚。能多换两次就能得到 6 甲，必然成功。因此最多 6 枚会失败，7 枚一定够。\n\n**换成一般的数字** 设礼物中的甲、乙分别有 u、v 枚，凑出 k 次额外兑换。失败意味着 `u + k × a ≤ d − 1`，因此 u 最多为 `d − 1 − k × a`。\n\n恰好能换 k 次，说明 `k × b ≤ r + v < (k + 1) × b`。乙筹码是整数，所以 v 最多为 `(k + 1) × b − 1 − r`。这个取值恰好差一枚才够再换一次。两种上限可以同时取到。\n\n**直接确定最优的 k** k 每增加 1，甲的上限减少 a，乙的上限增加 b，总数改变 b−a。若 b ≤ a，取 0 次就能达到最大值。若 b > a，取最大的可行 k。因为 u 至少为 0，必须有 `k × a ≤ d − 1`，故最大 k 是 `(d - 1) // a`。\n\n比最大失败总数多给一枚，所有分法都成功。给得更少时，只需从那份失败的礼物里拿走一些筹码，甲和可兑换次数都不会增加，仍会失败。这就证明了最小性。每组只需固定次数的算术运算。|Trade the complete groups of B you already have. Only A counts toward the goal, and trading never costs A, so doing it early is safe. This leaves `r = B % b` chips of B and a shortage of `d = f - A - (B // b) * a` chips of A. If d ≤ 0, we need no gift.\n\n**Why six chips can fail** In the first example we need 5 more A and have 2 B. Each 4 B buys 3 A. Give 1 A and 5 B. The resulting 7 B buy just one trade. We gain only 1 + 3 = 4 A. This single failing split disproves a guarantee of success with six.\n\n**Maximum size of a failing gift** Group gifts by the number of extra trades they allow. With no extra trades, we can receive at most 1 B: one more would bring the 2 we have up to 4. We can receive at most 4 A before succeeding. That makes five chips.\n\nWith one extra trade we can receive at most 5 B before a second trade becomes possible. The first trade already gives 3 A, so we can receive only 1 more A and still fail. That makes six chips. Two trades give 6 A, enough by themselves. Six is the largest failing gift, so seven always works.\n\n**Using variables** Let the gift contain u chips of A and v of B, allowing k extra trades. Failure means `u + k × a ≤ d − 1`. The most A we can receive is `d − 1 − k × a`.\n\nExactly k trades means `k × b ≤ r + v < (k + 1) × b`. Chip counts are integers, so the largest v is `(k + 1) × b − 1 − r`. This leaves us one chip short of another trade. We can take both maxima together.\n\n**Finding the optimal k directly** Raising k by one lowers the A maximum by a and raises the B maximum by b. The total changes by b−a. If b ≤ a, zero trades maximizes the total. If b > a, choose the largest feasible k. Since u cannot be negative, `k × a ≤ d − 1`, giving a largest k of `(d - 1) // a`.\n\nOne more than the largest failing total guarantees success. For any smaller gift size, remove chips from that failing gift. Neither the A count nor the possible trades can increase, so this smaller gift still fails. This proves minimality. Each case uses a fixed number of arithmetic operations.',
 `tests = int(input())
for case in range(tests):
    A, B, a, b, f = map(int, input().split())
    d = f - A - (B // b) * a
    r = B % b
    if d <= 0:
        print(0)
        continue
    k = 0
    if b > a:
        k = (d - 1) // a
    most_A = d - 1 - k * a
    most_B = (k + 1) * b - 1 - r
    print(most_A + most_B + 1)`,{official:1539,season:'2026 年第一场|2026 First Contest',sample:'第一组多给 6 枚仍可能失败。若收到 1 甲 5 乙，手上有 2 甲 7 乙。只能换一次，最终仅有 5 甲。第二组一开始就达标了。|In case one, six extra chips can still fail. Receiving 1 A and 5 B leaves 2 A and 7 B. One trade gives just 5 A in total. In case two the goal is already met.'});

P('splits-full','COW Splits',
 '字符串 s 由 n 块拼成，每块是 `COW`、`OWC`、`WCO` 之一。一次可选出一个非空子序列并删除，要求它的前后两半完全相同。选出的字符保持原先的顺序，中间可以跳过一些字符。\n\n目标是删空 s。若不可能则输出 −1。否则，设最少操作次数为 m，要求用至多 m+k 次给出一个方案。k=0 时必须最优。|The string s consists of n blocks, each `COW`, `OWC` or `WCO`. One move deletes a nonempty subsequence made of two identical halves. Keep the original order of chosen letters; skipping letters is allowed.\n\nClear the string, or report −1 if impossible. If the minimum is m moves, give a plan with at most m+k moves. When k=0 it must be optimal.',
 '- 输入：第 1 行 `T k`；每组两行，第 1 行 `n`，第 2 行长度 `3n` 的字符串 `s`\n- 范围：1 ≤ T ≤ 10000，`k` 为 `0` 或 `1`，`n ≥ 1`，所有组的 n 之和 ≤ 100000\n- 输出：无解输出 `-1`；有解先输出操作次数，下一行输出 `3n` 个空格隔开的删除次序编号（从 1 开始）|- Input: line 1 has `T k`; each case has `n` on line 1 and length-`3n` string `s` on line 2\n- Constraints: 1 ≤ T ≤ 10000, `k` is `0` or `1`, `n ≥ 1`, total n ≤ 100000\n- Output: `-1` if impossible; otherwise move count on line 1, then `3n` space-separated 1-based move numbers on line 2',
 [['2 0\n2\nCOWOWC\n1\nWCO','2\n1 2 2 2 2 1\n-1'],['1 0\n2\nCOWCOW','1\n1 1 1 1 1 1'],['1 0\n4\nCOWOWCOWCWCO','2\n1 2 2 1 2 2 2 2 1 2 2 1'],['1 0\n4\nWCOCOWWCOWCO','2\n1 2 2 2 2 1 1 2 2 1 2 2'],['1 1\n2\nWCOWCO','2\n1 2 2 1 2 2'],['1 1\n2\nWCOOWC','3\n3 1 2 2 3 1']],
 ['先排除两个边界：`n` 为奇数必无解，前后两半相同则 1 次最优；其余情况最少需要 2 次，而实际上总能在恰好 2 次内删完（同时满足 `k = 0` 和 `k = 1`）。|Settle the two easy cases first: odd `n` is impossible, and equal halves take 1 move. Every remaining case needs at least 2 moves, and 2 moves always suffice (solving both `k = 0` and `k = 1`).', '将左半第 `i` 块与右半第 `i` 块配对：因为两块都是 `COW` 的循环移位，必存在某个字母 `c` 使得两块删掉 `c` 后余下的两字符完全一致；把这对 `c` 标为 1、其余标为 2 即可。|Pair block `i` of the left half with block `i` of the right half: since both are rotations of `COW`, some letter `c` always leaves the exact same two-letter order when removed from both blocks. Label both copies of `c` as 1 and the remaining letters as 2.'],
 '每次删掉每种字母的数量都是偶数。每个块中各字母都有一个，所以 n 为奇数就无解。若原串的两半相同，删一次已经最优。其他情况至少两次。\n\n把左右两半中的对应块配成对。若两块相同，任选一个字母给第一组。若不同，后一个是前一个循环移位一次或两次。以 `ABC` 为例，遇到 `BCA` 就抽出 A，遇到 `CAB` 就抽出 C。余下两个字母的顺序一定相同。\n\n代码依次试 C、O、W。`replace(c, "")` 删除这个块里唯一的 c。如果两个剩余串相同，就让两个 c 都属于第一组，其余属于第二组。注意要先写完原串左半，再写右半。\n\n因此第一组在两半选出的串相同，第二组也一样。两次必定够，且已经证明一次不够，所以对 k 的两个取值都正确。每对只比较至多三个长度为 3 的块对，时间 O(n)。|Every move removes an even number of each letter. Each block has one of each, so odd n is impossible. If the halves already agree, one move is optimal. Otherwise at least two moves are needed.\n\nPair corresponding blocks of the two halves. If identical, give any one letter to group 1. Otherwise the two blocks are rotations. For `ABC` and `BCA` take out A; for `ABC` and `CAB` take out C. The two remaining letters agree in order.\n\nTry C, O and W. `replace(c, "")` removes the block’s only copy of c. If both remainders agree, assign the two copies of c to group 1 and the other letters to group 2. Preserve the original order by filling the left and right positions separately.\n\nEach group gets the same sequence in both halves. Two moves suffice and one was impossible. The construction works for both values of k. At most three constant-size comparisons per block pair give O(n) time.',
 `tests, k = map(int, input().split())
for case in range(tests):
    n = int(input())
    s = input()
    h = len(s) // 2
    if n % 2:
        print(-1)
    elif s[:h] == s[h:]:
        print(1)
        print(" ".join(["1"] * len(s)))
    else:
        label = ["2"] * len(s)
        for i in range(0, h, 3):
            a = s[i:i+3]
            b = s[i+h:i+h+3]
            for c in "COW":
                if a.replace(c, "") == b.replace(c, ""):
                    label[i + a.index(c)] = "1"
                    label[i + h + b.index(c)] = "1"
                    break
        print(2)
        print(" ".join(label))`,{official:1540,season:'2026 年第一场|2026 First Contest',validator:'splits',sample:'第一组删掉 `CC`，再删 `OWOW`。|In the first case, remove `CC` and then `OWOW`.'});
