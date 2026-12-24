// Complete Bronze papers. These restatements, worked examples and tests are independent of the official judge.
import {P} from './model.js';

const jan25='2024–25 赛季 · 第 2 场|2024–25 season · Contest 2';
const second26='2025–26 赛季 · 第 2 场|2025–26 season · Contest 2';
export const papers=[
  {id:'jan25',division:'Bronze',name:jan25,ids:['stars','moos','checkups']},
  {id:'second26',division:'Bronze',name:second26,ids:['typing','hunt','milk']}
];

P('stars','Astral Superposition',
 '两张 n × n 的照片记录同一片星空，每个像素至多一颗星。拍第一张后，每颗星要么消失，要么向右移动 a 格、向下移动 b 格。移出画面的星不再可见。没有新星进入画面。\n\n把两张照片叠在一起。某格显示 W 表示两次都空，G 表示恰好一次有星，B 表示两次都有星。已知叠加结果，第一张照片最少有几颗星？如果不可能得到这张图，回答 −1。|Two n × n photographs show the same night sky. Each pixel contains at most one star. After the first photo, each star either disappears or shifts a pixels right and b pixels down. Stars that leave the frame are lost. None enter from outside.\n\nYou have the combined image. W means a pixel was empty twice, G means it held a star exactly once, and B means it held a star both times. What is the fewest stars the first photo could have contained? Answer −1 if the image is impossible.',
 '- 输入：第 1 行组数 `T`；每组第 1 行 `n a b`，随后 `n` 行每行 `n` 个字符（`W`、`G`、`B`）\n- 范围：1 ≤ T ≤ 1000，1 ≤ n ≤ 1000，0 ≤ a, b ≤ n，各组 n² 之和 ≤ 10⁷\n- 输出：`T` 行，每行输出第一张照片的最少星星数，无解输出 −1|- Input: line 1 has `T`; each case has `n a b`, followed by `n` rows of `n` letters (`W`, `G`, `B`)\n- Constraints: 1 ≤ T ≤ 1000, 1 ≤ n ≤ 1000, 0 ≤ a, b ≤ n, sum of n² ≤ 10⁷\n- Output: `T` lines, each the minimum first-photo stars or −1 if impossible',
 [['1\n2 1 0\nGG\nWG',2],['3\n1 0 0\nB\n1 0 0\nG\n1 0 0\nW','1\n1\n0'],['1\n2 1 0\nWB\nGG',-1],['1\n3 1 0\nGGB\nGBG\nGGG',7],['1\n3 1 1\nGWW\nWBW\nWWG',2],['1\n2 0 1\nGB\nBW',-1],['1\n3 0 1\nGGW\nBBW\nGBG',6],['2\n2 2 0\nGW\nGG\n2 1 1\nWG\nWB','3\n-1'],['1\n4 2 0\nGGGG\nGBWW\nWWGG\nWWWW',-1]],
 ['第二张照片中位于 `(r, c)` 的星只能从第一张的 `(r - b, c - a)` 移来；因此每个 `B` 格（两次都有星）都强制 `(r, c)` 与 `(r - b, c - a)` 在第一张必有星，若来源越界或是 `W` 格则无解。|Any star at `(r, c)` in the second photo must have shifted from `(r - b, c - a)` in the first; every `B` cell therefore forces first-photo stars at both `(r, c)` and `(r - b, c - a)`, and an out-of-bounds or `W` source is impossible.', '特判 `a == 0 and b == 0`（统计所有非 `W` 格）；其余情况先标出所有 `B` 强制的第一张星，再从上到下、从左到右扫描未标记的 `G` 格：若来源 `(r - b, c - a)` 已有第一张星就直接移过来，否则在本格放一颗新星。|When `a == 0 and b == 0`, count all non-`W` cells; otherwise mark every `B`-forced first-photo star first, then scan unmarked `G` cells top-to-bottom, left-to-right: reuse an incoming star from `(r - b, c - a)` if present, else place a new star here.'],
 '**从一行开始** 向右移一格时，样例第一行的两个 G 可以是同一颗星的起点和终点。第二行的 G 还需要一颗星。至少要两颗，两颗也确实够。\n\n**倒着看黑格** 黑格在两张照片里都有星。因此它本身和它左边 a 格、上边 b 格的位置，在第一张里都要有星。把这两个位置标出。如果来源越界或是白格，就无解。先处理所有黑格，否则可能用错一颗必需的星。\n\n**再看灰格** 已标出的灰格只在第一张里有星。对其余灰格，从上到下、从左到右检查。若它的来源在第一张里有星，就让那颗星移过来。否则，在本格放一颗起始星。没有被用来移动的星可以消失。\n\n**贪心复用移入星的最优性** 同一颗星只有一个可能的去处。让它移入一个尚未标记的灰格，可以省下本格的一颗起始星。就算原本想用本格的星去照亮下一格，也可以改为在下一格放一颗起始星，最多补回一颗。若下一格是黑格，本格早已标记。因此这个选择不会更差。\n\n如果 a 和 b 都为 0，星只能原地不动或消失，所以数全部非白格。其余情况扫描两次，时间和额外空间都是 O(n²)。|**Start with one row** In the sample a single star can explain both G pixels in the top row: it moves one step right. The lower row needs its own star. Two are necessary, and two suffice.\n\n**Work back from black** B requires a star in each photo. Mark both the cell and its only possible source, b rows up and a columns left, as first-photo stars. A source outside the image or in a W cell is impossible. Mark every B before making any choices.\n\n**Fill in gray** A marked G is occupied only in the first photo. Visit the other G cells in row order, left to right. If a first-photo star exists at the source, move it here. Otherwise place a first-photo star here. Any star we do not move can disappear.\n\n**Why reusing an incoming star is optimal** It has only one possible destination. Moving it here saves one initial star. Even if we needed the saved star to reach the next gray pixel, we can start a star at that next pixel instead. That costs at most one. A black successor would already have forced this pixel to be marked. So the choice cannot cost more.\n\nWith no shift, every nonwhite pixel requires its own initial star. Otherwise two scans take O(n²) time and the marks use O(n²) space.',
 `def fewest(grid, a, b):
    n = len(grid)
    if a == 0 and b == 0:
        return sum(n - row.count("W") for row in grid)

    first = [[False] * n for _ in range(n)]
    for r in range(n):
        for c in range(n):
            if grid[r][c] == "B":
                if r < b or c < a or grid[r-b][c-a] == "W":
                    return -1
                first[r][c] = True
                first[r-b][c-a] = True

    for r in range(n):
        for c in range(n):
            if grid[r][c] == "G" and not first[r][c]:
                incoming = r >= b and c >= a and first[r-b][c-a]
                if not incoming:
                    first[r][c] = True
    return sum(sum(row) for row in first)

for case in range(int(input())):
    n, a, b = map(int, input().split())
    grid = [input() for _ in range(n)]
    print(fewest(grid, a, b))`,
 {exam:true,official:1467,season:jan25, sample:'一个可行的第一张照片是第一行左格、第二行右格各有一颗星。|One possible first photo has a star at top left and another at bottom right.'});

P('moos',"It's Mooin’ Time II",
 '从一排整数里保留三个数，原先的顺序不能改变，位置可以不相邻。若保留的数依次为 x、y、y 且 x ≠ y，就得到一种叫声。求不同叫声的数量。位置不同但三个数依次相同，只算一种。|Keep three integers from a list, in their original order. They need not be neighbors. A moo is a triple x, y, y with x ≠ y. Count the different moos you can obtain. Identical triples count once even when selected from different positions.',
 '- 输入：第 1 行 `n`；第 2 行 `n` 个整数\n- 范围：1 ≤ n ≤ 10⁶，每个整数在 1 到 n 之间\n- 输出：一个整数，表示不同叫声 `(x, y, y)`（`x ≠ y`）的数量|- Input: line 1 has `n`; line 2 has `n` integers\n- Constraints: 1 ≤ n ≤ 10⁶, each integer in 1..n\n- Output: one integer, the count of distinct moos `(x, y, y)` with `x ≠ y`',
 [['6\n3 1 1 2 3 3',3],['1\n1',0],['4\n2 2 2 2',0],['5\n1 2 3 4 5',0],['4\n1 1 2 1',0],['6\n1 2 1 2 1 2',2],['8\n4 2 1 2 3 3 2 1',7],['9\n7 1 7 4 7 7 1 4 5',5],['10\n4 1 3 2 3 1 4 2 1 1',8],['9\n3 3 3 4 4 5 3 3 3',3]],
 ['固定重复的数 `y`：选用 `y` 的最后两次出现总能给 `x` 留出最宽的前缀范围，因此只需在 `y` 倒数第二次出现的位置，统计它左边有多少种不等于 `y` 的不同数。|Fix the repeated value `y`: choosing the last two copies of `y` gives `x` the largest possible prefix, so only at the second-to-last `y` do we count distinct earlier values unequal to `y`.', '先统计每个值的总出现次数 `remaining`，再从左往右扫描并用集合 `seen` 记录左边出现过的不同值：在扣减 `remaining[y]` 之前，若 `remaining[y] == 2`，就把 `len(seen) - (1 if y in seen else 0)` 加入答案。|Count total occurrences `remaining` first, then scan left to right maintaining a set `seen` of earlier distinct values: before decrementing `remaining[y]`, if `remaining[y] == 2`, add `len(seen) - (1 if y in seen else 0)` to the answer.'],
 '**先限制规模。** 对几十个数，可以枚举三个位置，把符合条件的 `(x, y)` 放进集合。三个位置都要选，数据扩大后会太慢。\n\n**固定 y。** 样例中 3 出现在第 1、5、6 位。用最后两个 3，左边有 3、1、1、2，只有 1 和 2 能当 x。再加一个 `3 1 1`，共三种。\n\n凡是能用较早两个 y 形成的叫声，把这两个 y 换成最后两个，x 仍在它们左边。反过来，最后两个 y 能搭配的每个不同的 x 都真能选到。\n\n**一次计数，一次扫描。** 先数每个值的总次数。再次从左往右走。减掉当前项以前，若 y 还剩两次，就恰好到达倒数第二个 y。用集合记已走过的不同值。若集合里有 y，减去它自己。每个 y 最多贡献一次，平均时间 O(n)。|**Small inputs.** Try three positions and store valid `(x, y)` pairs in a set. Choosing three indices becomes too expensive as n grows.\n\n**Fix y.** In the example, 3 occurs at positions 1, 5 and 6. Using the last two leaves 3, 1, 1, 2 before them. Only 1 and 2 can be x. One more triple, `3 1 1`, gives three in total.\n\nIf a triple works with any earlier pair of y’s, replacing them with the last two cannot put them before x. Conversely, every distinct earlier value except y makes a valid triple with the last two.\n\n**Count, then scan.** Count each value first. On the next pass, before removing the current value y from the count, a remaining count of two means we have reached the second-to-last y. Keep a set of earlier values. Subtract one if it includes y. Each y contributes at most once. Expected time is O(n).',
 `n = int(input())
a = list(map(int, input().split()))
remaining = [0] * (n + 1)
for x in a:
    remaining[x] += 1

seen = set()
answer = 0
for y in a:
    if remaining[y] == 2:
        answer += len(seen)
        if y in seen:
            answer -= 1
    remaining[y] -= 1
    seen.add(y)
print(answer)`,
 {exam:true,official:1468,season:jan25,sample:'三种叫声分别是 `3 1 1`、`1 3 3` 和 `2 3 3`。|The three moos are `3 1 1`, `1 3 3` and `2 3 3`.'});

P('checkups','Cow Checkups',
 '有一排 n 头牛。第 i 头的品种是 a[i]。医生在位置 i 只给品种为 b[i] 的牛做检查。\n\n必须选一段连续的牛，把它们的顺序反过来一次。可以只选一头。对于从 0 到 n 的每个数 c，求有多少种选法能让恰好 c 头牛接受检查。即使最后队伍相同，起点或终点不同也算不同选法。|There are n cows in a line. The cow at position i has species a[i]. At that position the vet will examine only a cow of species b[i].\n\nReverse exactly one nonempty consecutive stretch. A single cow is allowed. For every c from 0 through n, count the choices that let exactly c cows be examined. Different endpoints count separately even when the resulting line is identical.',
 '- 输入：第 1 行 `n`；第 2 行 `n` 个整数 `a`；第 3 行 `n` 个整数 `b`\n- 范围：1 ≤ n ≤ 7500，`a` 和 `b` 中所有整数均在 1 到 n 之间\n- 输出：`n + 1` 行，依次为恰好 `c = 0, 1, …, n` 头牛接受检查的反转选法数|- Input: line 1 has `n`; line 2 has `n` integers `a`; line 3 has `n` integers `b`\n- Constraints: 1 ≤ n ≤ 7500, all values in `a` and `b` are in 1..n\n- Output: `n + 1` lines, the number of reversals yielding `c = 0, 1, …, n` matches in order',
 [['3\n1 2 1\n1 1 2','0\n5\n0\n1'],['1\n1\n1','0\n1'],['2\n1 2\n2 1','2\n0\n1'],['4\n3 3 3 3\n3 3 3 3','0\n0\n0\n0\n10'],['3\n1 1 1\n2 2 2','6\n0\n0\n0'],['4\n3 1 2 4\n4 2 3 1','6\n3\n1\n0\n0'],['5\n3 1 2 4 2\n2 1 3 4 2','1\n4\n3\n6\n0\n1'],['6\n1 2 3 4 5 6\n6 5 4 3 2 1','18\n0\n1\n0\n1\n0\n1']],
 ['直接枚举端点每次反转耗时 O(n³)（可用于小数据对拍）；按中心向外扩展就能降到 O(n²)：把反转区间 `[l, r]` 扩大成 `[l - 1, r + 1]` 时，中间部分位置完全不变，只有新加入的两端互换了位置。|Reversing each `[l, r]` from scratch takes O(n³) (useful for small tests). Expanding outward from each center drops this to O(n²): growing `[l, r]` to `[l - 1, r + 1]` leaves every inner element unchanged and only swaps the two new endpoints.', '先算出不反转时的初始匹配数 `base`（所有 `n` 个单元素区间答案都是 `base`），再分别从每个奇数长度中心和偶数长度中心向外双指针扩展：每次外扩只在 O(1) 内减去两端原匹配并加上互换后的新匹配。|Precompute the unreversed match count `base` (counting all `n` length-1 segments at once), then expand both odd-length and even-length centers with two pointers: each step updates `score` in O(1) by subtracting both old endpoint matches and adding both swapped matches.'],
 '**先做小数据** 每段复制列表、反转那一段，再比较 n 个位置。段数约为 n² 的一半，每段 O(n)，总时间 O(n³)。先让这个方法通过小输入，留着核对。\n\n**固定中间的位置** 把 `a b c d e` 的中间三项反转得到 `a d c b e`，反转五项得到 `e d c b a`。里面三项没有变化。因为两边各多一项，原先对称的位置仍然对称。\n\n**O(1) 更新检查数** 向外扩展时，两端之前都没参与反转。先减去左右两头在原位时各自的匹配，再加上它们交换后各自的匹配。Python 把相加的 `True` 和 `False` 分别当作 1 和 0。\n\n**覆盖全部奇数与偶数长度区间** 奇数长度的段有一个正中位置，先统计长度 1，再向两边扩。偶数长度的中心在两个位置之间，从长度 2 开始。每段有唯一的中心和长度，恰好统计一次。\n\n每次扩展只算两个位置，总时间 O(n²)。所有输出之和应为 n(n+1)/2。官方提示 Python 在最大数据上有时间压力，先确保小数据无误。|**First solve small cases** Copy, reverse and count matches for each stretch. About n²/2 stretches at O(n) work each give O(n³) time. Keep this version for small checks.\n\n**Fix a center** In `a b c d e`, reversing the middle three produces `a d c b e`. Reversing all five produces `e d c b a`. The inside positions stay unchanged because adding one position at each end preserves every inner pair.\n\n**Update the count in O(1)** The two new endpoints were still in their original places. Remove their two old matches, then add the matches after swapping them. In arithmetic Python counts `True` as 1 and `False` as 0.\n\n**Cover every stretch** An odd length has a central item. Count length one, then grow outward. An even length has a center between two items; begin with length two. Each stretch has a unique center and length, so it is counted once.\n\nTwo endpoint checks per expansion give O(n²) time. The printed counts must add to n(n+1)/2. The official statement warns about Python on the largest cases. Secure small cases first.',
 `n = int(input())
a = list(map(int, input().split()))
b = list(map(int, input().split()))
original = [a[i] == b[i] for i in range(n)]
base = sum(original)
counts = [0] * (n + 1)
counts[base] = n  # all singletons
for center in range(n):
    for start in (center, center + 1):
        left = center - 1
        right = start
        score = base
        while left >= 0 and right < n:
            score -= original[left] + original[right]
            score += (a[left] == b[right]) + (a[right] == b[left])
            counts[score] += 1
            left -= 1
            right += 1
for count in counts:
    print(count)`,
 {exam:true,official:1469,season:jan25,scope:'原题提示：Python 可能难以拿满分。|The official statement cautions against relying on Python for full credit.',sample:'反转最后两头时三头都能接受检查。其他五种选法都恰好匹配一头。|Reversing the last two gives three matches. Each of the other five choices gives one.'});

P('typing',"It's Mooin’ Time IV",
 '屏幕最初为空。键盘上有 M 和 O 两个键。按 M 会在末尾加上 M。按 O 时，先把屏幕上已有的每个字母换成另一个字母，再在末尾加上 O。\n\n给定目标字符串，判断能否打出它。当 k = 1 时，还需要给出一种按键顺序。|The screen starts empty. Pressing M appends an M. Pressing O first switches every letter already on the screen, M to O or O to M, and then appends an O.\n\nDecide whether you can produce each target string. When k = 1, also give one sequence of keys that produces it.',
 '- 输入：第 1 行 `T k`；每组第 1 行 `n`，第 2 行长度为 `n`、仅含 `M` 和 `O` 的目标串\n- 范围：1 ≤ T ≤ 10000，`k` 为 `0` 或 `1`，1 ≤ n ≤ 200000，各组 `n` 之和 ≤ 400000\n- 输出：每组先输出 `YES` 或 `NO`；仅当有解且 `k = 1` 时，下一行再输出依次按下的 `n` 个字母|- Input: line 1 has `T k`; each case has `n` on line 1 and a length-`n` target string of `M`/`O` on line 2\n- Constraints: 1 ≤ T ≤ 10000, `k` is `0` or `1`, 1 ≤ n ≤ 200000, total `n` ≤ 400000\n- Output: `YES` or `NO` per case; only when possible and `k = 1`, print the `n` keystrokes on the next line',
 [['1 1\n3\nOOM','YES\nMOM'],['2 0\n1\nO\n5\nMMOMO','YES\nYES'],['2 1\n1\nM\n1\nO','YES\nM\nYES\nO'],['2 1\n3\nOMO\n5\nMMMMM','YES\nOOO\nYES\nMMMMM'],['1 1\n6\nMOMOMO','YES\nOOOOOO'],['3 1\n5\nMOOMM\n8\nMMOOMMMO\n5\nMOMOO','YES\nOMOMM\nYES\nMOMOMMOO\nYES\nOOOMO'],['1 1\n11\nMOOMOMOMMMO','YES\nOMOOOOOMMOO']],
 ['从末尾倒推：最后一个字符从未被后面的按键翻转，因此最后一键必等于末位字母；同理每位都能唯一反推，所以任何目标字符串都可以打出（总是输出 `YES`）。|Work backward from the end: the last character is never flipped afterward, so it equals the last key; every preceding key is likewise uniquely determined, meaning every target is always `YES`.', '某位置只受其右侧按下的 `O` 键（而非最终屏幕上的 `O`）翻转，且两次翻转抵消：从右往左扫描，用布尔变量 `flip` 维护右侧 `O` 键数的奇偶性，根据 `flip` 决定当前按键，每确定一个 `O` 键就将 `flip` 取反。|A position is flipped only by `O` keystrokes to its right (not screen `O`’s), and pairs cancel: scan right to left with a boolean `flip` tracking the parity of later `O` keys, flip `target[i]` when `flip` is true to get `keys[i]`, and toggle `flip` whenever `keys[i] == "O"`.'],
 '**从最后一次按键开始。** 最后一个字母不会再翻转，所以按键就是屏幕上的字母。目标 `OOM` 的最后一键只能是 M。按 M 不改变前面的字，所以先前的屏幕一定是 `OO`。\n\n**再退一步。** `OO` 的最后一键是 O。按它时先把第一个字母翻成了 O，所以第一键是 M。按键顺序是 `MOM`。每一步都能唯一确定，任何目标都可以打出。\n\n**不用真的翻转整段。** 一个位置只会受右边按下的 O 影响。两次翻转互相抵消，所以只要记住右边的 O 键数是奇数还是偶数。奇数时按目标字母的反面，否则按原字母。每确定一个 O 键就切换一次状态。\n\n从右往左填列表，最后拼成字符串。每个位置处理一次，时间 O(n)。k = 0 时只回答是否可行。|**Undo the last key.** The last letter cannot be flipped later, so it must equal the last key. For `OOM`, that key is M. It changes nothing before it, so the previous screen was `OO`.\n\n**Undo one more key.** The last key for `OO` must be O. It flipped the first letter to O, so the first key was M. The keystrokes are `MOM`. We can always determine exactly one key at each step. Every target is possible.\n\n**Avoid flipping entire strings.** A position is affected only by O keys pressed to its right. Two flips cancel. Keep a yes-or-no flag: is the number of later O keys odd? If so, press the opposite of the target letter. Otherwise press the target letter. Toggle the flag whenever the chosen key is O.\n\nFill a list from right to left and join its letters. This visits each position once, taking O(n) time. For k = 0, just report feasibility.',
 `tests, k = map(int, input().split())
for case in range(tests):
    n = int(input())
    target = input()
    print("YES")
    if k == 0:
        continue
    keys = [""] * n
    flip = False
    for i in range(n - 1, -1, -1):
        key = target[i]
        if flip:
            key = "O" if key == "M" else "M"
        keys[i] = key
        if key == "O":
            flip = not flip
    print("".join(keys))`,
 {exam:true,official:1563,season:second26,sample:'按 M、O、M 时，屏幕依次为 `M`、`OO`、`OOM`。|The keys M, O, M give the screens `M`, `OO`, `OOM` in turn.'});

P('hunt','Moo Hunt',
 '有一行 n 个格子，每格填 M 或 O。填完以后不再改动。接下来依次进行 k 次操作。每次给出三个互不相同的位置 x、y、z。若这三个位置依次是 M、O、O，就得一分。重复操作每次都单独计分。\n\n你可以自由选择最初的字母。求最高总分，以及能达到最高分的不同填法数。|Fill n cells with M or O. The board then stays fixed for k moves. Each move specifies three different positions x, y, z in that order. Earn one point if those positions read M, O, O. Repeated moves score separately.\n\nYou may choose the initial letters. Find the highest possible score and the number of different boards that attain it.',
 '- 输入：第 1 行 `n k`；接下来 `k` 行每行三个互不相同的位置编号 `x y z`\n- 范围：3 ≤ n ≤ 20，1 ≤ k ≤ 200000，1 ≤ x, y, z ≤ n\n- 输出：两个空格隔开的整数，依次为最高总分和达到最高分的不同填法数|- Input: line 1 has `n k`; each of the next `k` lines has three distinct 1-based positions `x y z`\n- Constraints: 3 ≤ n ≤ 20, 1 ≤ k ≤ 200000, 1 ≤ x, y, z ≤ n\n- Output: two space-separated integers, the maximum score and the number of boards achieving it',
 [['4 3\n1 2 3\n1 2 4\n2 1 3','2 1'],['3 1\n1 2 3','1 1'],['3 3\n1 2 3\n2 3 1\n3 1 2','1 3'],['6 5\n1 2 3\n1 2 3\n1 4 5\n6 4 5\n5 3 2','4 1'],['5 7\n1 2 3\n3 2 1\n2 1 3\n2 3 1\n3 1 2\n4 5 1\n2 4 5','3 3'],['7 5\n4 5 6\n3 4 5\n5 6 7\n2 3 4\n1 2 3','2 6'],['10 2\n1 2 3\n4 5 6','2 16'],['12 4\n3 1 2\n3 2 1\n3 1 2\n3 2 1','4 512']],
 ['用填 `M` 的位置集合 `S` 表示棋盘（共 2ⁿ 种）。单次操作 `(x, y, z)` 仅在 `x ∈ S` 且 `y, z ∉ S` 时得 1 分，可用容斥拆成四笔子集贡献：`{x}` 加 1、`{x, y}` 减 1、`{x, z}` 减 1、`{x, y, z}` 加 1。|Represent each board by its set `S` of `M` positions (2ⁿ states). Move `(x, y, z)` scores 1 iff `x ∈ S` and `y, z ∉ S`, decomposing by inclusion-exclusion into four subset updates: +1 at `{x}`, −1 at `{x, y}`, −1 at `{x, z}`, and +1 at `{x, y, z}`.', '用二进制权重 `1, 2, 4, ...` 给集合编号，先把全部 `k` 次操作的四笔贡献记进 `score` 数组，再逐位做子集前缀和（SOS DP，把不含当前位 `w` 的项加到含 `w` 的项），最后直接求 `max(score)` 和 `score.count(best)`。|Encode subsets as bitmask indices `0..2ⁿ-1`, record all four updates for each of the `k` moves in `score`, run subset-sum DP across each bit weight `w` (adding `score[i - w]` into `score[i]`), and print `max(score)` and `score.count(best)`.'],
 '**先拿小数据** 每格有两种选择。像 2.6 一样递归填完一块板，再逐条检查操作。超过最高分就重置计数为 1，等于最高分就再加 1。n = 8 时只有 256 块板。n = 20 时超过一百万块，再让每块板重复检查二十万次操作就太慢了。\n\n**换一个计分方向** 用集合 S 表示写 M 的位置。例如 `MOMO` 是 {1,3}。先看一次操作 (1,2,3)。只要 S 含 1 就加一；若还含 2 就扣回一分，若还含 3 也扣回一分。如果 1、2、3 全在，刚才加一扣二变成 −1，应再补一分。这样恰好只给 MOO 一分。\n\n**把四条指令记下来** 表里只记四笔：{1} 加 1，{1,2} 减 1，{1,3} 减 1，{1,2,3} 加 1。做完所有操作后，一块板 S 的分数等于把 S 包含的所有小集合的表值加起来。空集也在表里，初值为 0。\n\n**用二进制权重给集合编号** 各位置依次给权重 1、2、4、8……，选中哪些就把对应权重相加。例如 {1,3} 是 1+4=5。每加一个新位置，先保留已有编号，再给这些编号各加上新的权重，就得到不重复的后半段。这样所有编号恰好从 0 到 2ⁿ−1。\n\n**先处理位置 1** 编号 1 把 0 的值加进来，3 加 2，5 加 4。每一对里，前者有位置 1，后者没有，其余位置完全相同。现在每一项已经包括“去掉位置 1”的情况。\n\n**再处理位置 2** 编号 3 把 1 的值加进来。3 原来含 3 和 2 的贡献，1 已经含 1 和 0 的贡献。合并后四种子集各出现一次。一般地，每处理一个位置，就把保留它和去掉它的两类子集相加。这两类互不重复。\n\n**对应到代码** 权重为 w 时，每 2w 个编号为一段。后 w 项含这个位置，分别加上前 w 项。所有位置都处理完，每块板都有正确分数。时间 O(k + n×2ⁿ)，存储 O(2ⁿ)。|**Secure the small cases** Give each cell two choices as in 2.6. When a board is complete, check every move. Reset the count to one for a new best, and add one for a tie. There are only 256 boards at n = 8. At n = 20, checking 200000 moves on each of a million boards is too slow.\n\n**Score one move across boards** Represent each board by its set S of M positions. For example, `MOMO` is {1,3}. Consider move (1,2,3). Add one if S contains 1. Take it back if S also contains 2. Take it back if S also contains 3. If all three are present, we added one and removed two, so add one back. Only MOO earns a point.\n\n**Store four entries** Record +1 at {1}, −1 at {1,2}, −1 at {1,3}, +1 at {1,2,3}. Do this for every move. To score a board S, add all the table entries whose sets are contained in S. Include the empty set, initially worth zero.\n\n**Give each set an index** Give positions weights 1, 2, 4, 8, … and add the weights for chosen positions. For example, {1,3} has index 1+4=5. Each new position keeps the existing indices and adds a second copy shifted up by its weight. This produces exactly the numbers 0 through 2ⁿ−1 without overlap.\n\n**Process position 1** Add entry 0 into 1, 2 into 3, 4 into 5, and so on. The destination has position 1, the source does not. They otherwise match. Every entry now includes the option of dropping position 1.\n\n**Process position 2** Add entry 1 into 3. Before adding, 3 already includes entries 3 and 2. Entry 1 already includes 1 and 0. Now all four subsets appear once. Each new position combines two disjoint choices: keep it or remove it.\n\n**Read the loop** For weight w, take blocks of 2w consecutive indices. The upper half has that position. Add each lower entry into the matching upper entry. After all positions, every board has its score. Time O(k + n×2ⁿ), space O(2ⁿ).',
 `n, k = map(int, input().split())
weight = [0] + [2 ** i for i in range(n)]
size = 2 ** n
score = [0] * size
for move in range(k):
    x, y, z = map(int, input().split())
    a, b, c = weight[x], weight[y], weight[z]
    score[a] += 1
    score[a + b] -= 1
    score[a + c] -= 1
    score[a + b + c] += 1

for w in weight[1:]:
    for start in range(w, size, 2 * w):
        for i in range(start, start + w):
            score[i] += score[i - w]

best = max(score)
print(best, score.count(best))`,
 {exam:true,official:1564,season:second26,sample:'`MOOO` 在前两次得分，第三次不得分。|The board `MOOO` scores on the first two moves and misses the third.'});

P('milk','Purchasing Milk',
 '有 n 种牛奶套餐。第一种有 1 桶，第二种有 2 桶，第三种有 4 桶，之后每种的桶数都是前一种的两倍。价格严格递增。每种套餐都可以购买任意多次。\n\n对每个独立的询问，求购买**至少** x 桶的最低总花费。多买的牛奶不会留给下一个询问。|There are n milk deals. They contain 1, 2, 4, … buckets, with each deal twice as large as the last. Prices are strictly increasing. You may buy each deal any number of times.\n\nFor each independent query, find the minimum cost of buying **at least** x buckets. Extra milk does not carry over to another query.',
 '- 输入：第 1 行 `n q`；第 2 行 `n` 个递增的套餐价格（对应 1, 2, 4, … 桶）；接下来 `q` 行每行一个需求 `x`\n- 范围：1 ≤ n ≤ 100000，1 ≤ q ≤ 10000，价格和 `x` 均为 1 到 10⁹ 的整数\n- 输出：`q` 行，每行输出购买至少 `x` 桶的最低总花费|- Input: line 1 has `n q`; line 2 has `n` strictly increasing prices (for 1, 2, 4, … buckets); next `q` lines each have a demand `x`\n- Constraints: 1 ≤ n ≤ 100000, 1 ≤ q ≤ 10000, prices and `x` are integers in 1..10⁹\n- Output: `q` lines, each the minimum cost to buy at least `x` buckets',
 [['3 3\n4 7 9\n3\n5\n8','9\n13\n18'],['1 2\n1000000000\n1\n1000000000','1000000000\n1000000000000000000'],['4 4\n5 20 30 40\n1\n2\n7\n8','5\n10\n35\n40'],['4 4\n7 9 12 13\n7\n10\n14\n19','13\n22\n26\n38'],['3 4\n3 5 9\n3\n5\n29\n33','8\n12\n66\n75'],['5 4\n6 8 13 29 32\n8\n11\n23\n32','26\n32\n58\n64'],['2 3\n3 4\n999999999\n1\n10','1999999999\n3\n20'],['31 2\n'+Array.from({length:31},(_,i)=>100+i).join(' ')+'\n1000000000\n536870912','130\n129']],
 ['先从小到大把每种套餐的价格优化为恰好凑出 `2^i` 桶的最低价：`cost[i] = min(cost[i], 2 * cost[i - 1])`；因为 `2³⁰ > 10⁹` 且更大套餐必更贵，只需保留前 31 种。|First optimize each deal from smallest to largest into the cheapest exact cost for `2^i` buckets via `cost[i] = min(cost[i], 2 * cost[i - 1])`; since `2³⁰ > 10⁹` and larger deals cost more, keep at most the first 31 deals.', '处理每次询问时从大到小遍历套餐 `size = 2^i`：先买下 `need // size` 份并取余；若有余数，一方面记录“再买一份当前大套餐直接超额完成”的候选总价 `paid + cost[i]`，另一方面继续用更小套餐尝试补齐余数。|For each query, scan deals from largest `size = 2^i` downward: buy `need // size` deals and set `need %= size`; if a remainder stays, record the overshoot candidate `paid + cost[i]` toward `best` while also continuing with smaller deals.'],
 '**多买有时更便宜** 样例里需要 3 桶，买 1+2 桶要 11，而直接买 4 桶只要 9。只计算恰好买够的价格会漏掉后一种。\n\n**先算恰好买 2 桶** 可以买一份 2 桶，也可以买两份 1 桶。取两者较小的花费。求 4 桶时，用已经算好的 2 桶价格乘二，再和原价比较。按这个顺序继续。\n\n**合并两份小套餐的最优性** 凑出 4 桶却不用 4 桶套餐，就只能用 1 桶和 2 桶。1 桶套餐一定成对出现，可以合并成 2 桶。更大的目标也一样，从最小的开始把相同大小的两份合为一份，花费不会变高。\n\n**从大到小决定买多少** 对当前大小 s，先拿不超过剩余需求的最多份数。若还差一些，记下“再买一份就结束”的总价，同时继续用小套餐试着补足。比如 5 桶先拿 4 桶，补一份 4 桶要 18，改补 1 桶只要 13。\n\n**为什么只需检查这两种选择** 如果买的大份太少而用小份凑到了 s，就能两两合并，变为同价或更便宜的大份。如果大份已经够，再多买只会增加费用。因此每种大小只需检查刚才的两个选择。\n\n**控制数字大小** 2³⁰ 已超过任意需求。若有更大的套餐，它一定更贵，一份 2³⁰ 就够，所以只保留前 31 种。每次询问最多看 31 种。|**Buying extra can save money** In the example, exactly three buckets cost 4 + 7 = 11. Four cost only 9. An exact-only calculation misses this.\n\n**Price exactly two buckets** Compare one pair with two singles. For four buckets, compare the listed price with twice the improved price for two. Continue in order.\n\n**Why merging pairs suffices** Without a four-bucket deal, exactly four must be made from singles and pairs. Singles occur in pairs and can be merged. For any larger power of two, merge equal smaller deals in pairs, starting with the smallest. An improved price makes each merge no more expensive.\n\n**Buy from large to small** At size s, buy as many as fit without exceeding what is still needed. If a remainder exists, record the cost of finishing with one more of size s. Also continue to try smaller sizes. For five buckets, start with four. Finishing with four more costs 18 in total; adding one costs only 13.\n\n**Why these two choices suffice** If a plan uses fewer large deals, enough smaller ones to cover s can be merged into a deal of size s without increasing cost. If the large deals already suffice, buying more cannot help. This leaves exactly the two choices above.\n\n**Keep numbers small** A single deal of size 2³⁰ covers every possible demand. All larger deals cost more, so retain at most 31 sizes. Each query then needs at most 31 steps.',
 `n, q = map(int, input().split())
cost = list(map(int, input().split()))[:31]
for i in range(1, len(cost)):
    cost[i] = min(cost[i], 2 * cost[i - 1])

for query in range(q):
    need = int(input())
    best = need * cost[0]
    paid = 0
    for i in range(len(cost) - 1, -1, -1):
        size = 2 ** i
        paid += (need // size) * cost[i]
        need %= size
        if need == 0:
            best = min(best, paid)
            break
        best = min(best, paid + cost[i])
    print(best)`,
 {exam:true,official:1565,season:second26,sample:'第一个询问可以买 4 桶，花 9。第二个可以买 4 桶和 1 桶，花 13。|For the first query, four buckets cost 9. For the second, four plus one cost 13.'});
