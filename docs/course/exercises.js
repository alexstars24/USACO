import {P} from './model.js';

P('battery','充电记录|Battery log',
 '电池的电量在 0 和容量 c 之间。每一步给出一个整数变化量。充满后多充的部分消失；若不够用，电量降到 0。开始时电量为 s。求最后的电量。|A battery holds between 0 and c units of charge. Start with s. Apply the changes in order. Excess charge is lost, and any drain larger than the charge left empties the battery. Find the final charge.',
 '- 输入：第 1 行 `n c s`；第 2 行 `n` 个整数变化量\n- 范围：1 ≤ n, c ≤ 1000，0 ≤ s ≤ c，每次变化在 −1000 到 1000 之间\n- 输出：一个整数，表示最终电量|- Input: line 1 has `n c s`; line 2 has `n` integer changes\n- Constraints: 1 ≤ n, c ≤ 1000, 0 ≤ s ≤ c, each change is between −1000 and 1000\n- Output: one integer, the final charge',
 [['4 8 6\n5 -10 3 2',5],['1 1 0\n-1',0],['3 5 2\n3 1 -1',4],['2 10 2\n-4 1',1],['3 4 4\n0 -4 7',4],['1 5 0\n4',4]],
 ['不能把所有变化量直接求和再截断：中途超出容量 c 或降到 0 以下的部分会立刻丢失，后续步骤必须从截断后的真实电量继续。|Do not sum all changes first and clamp at the end: any excess above c or drain below 0 is lost immediately, so each next step must start from the clamped charge.', '按顺序处理每个变化量：先累加到当前电量，再依次用 `min(charge, c)` 限制上限、用 `max(charge, 0)` 限制下限。|Process each change in order: add it to the current charge, then clamp from above with `min(charge, c)` and from below with `max(charge, 0)`.'],
 '每次先把变化量加到 `charge` 上。若超过容量，就只能留下 c。用 `min(charge, c)` 取较小值，恰好做到了这一点。\n\n电量也不能低于 0。`max(charge, 0)` 会把负数变成 0，其他值不变。\n\n两次比较都必须放在循环里：下一次充放电必须从当前的真实电量开始。如果最后才处理溢出，中途已经丢失的电量就会被错误地拿来继续使用。|Add one change to `charge`. If that puts it above capacity, only c units remain. Taking the smaller value with `min(charge, c)` does exactly that.\n\nThe charge cannot fall below zero either. `max(charge, 0)` replaces a negative number with zero and leaves every other value unchanged.\n\nBoth checks belong inside the loop because the next change must start from the actual charge. Waiting until the end would let us spend energy that was already lost.',
 `n, c, charge = map(int, input().split())
changes = list(map(int, input().split()))
for change in changes:
    charge += change
    charge = min(charge, c)
    charge = max(charge, 0)
print(charge)`,{sample:'初始电量为 6。充 5 后只能存到 8，再用 10 就只剩 0。最后两步依次充到 3 和 5。|Start at 6. Adding 5 fills the battery to its limit of 8. Draining 10 empties it. The last two steps bring the charge to 3 and then 5.'});

P('lamps','亮灯|Lights',
 '一排 n 盏灯中，1 表示亮，0 表示灭。每秒开始时，只要一盏灯自己亮着，或它左右紧邻的灯中至少有一盏亮着，它在下一秒就亮。其余灯灭。两端外面没有灯。求 t 秒后的整行状态。|There are n lamps in a row. A lamp is on (1) next second if it or an immediate neighbor is on now. Otherwise it is off (0). All lamps change together. The two ends do not touch. Report the row after t seconds.',
 '- 输入：第 1 行 `n t`；第 2 行长度为 `n` 的 `0`/`1` 字符串\n- 范围：1 ≤ n ≤ 200，0 ≤ t ≤ 200\n- 输出：一行长度为 `n` 的 `0`/`1` 字符串，表示 `t` 秒后的状态|- Input: line 1 has `n t`; line 2 is a length-`n` string of `0` and `1`\n- Constraints: 1 ≤ n ≤ 200, 0 ≤ t ≤ 200\n- Output: one length-`n` string of `0` and `1` after `t` seconds',
 [['6 1\n001000','011100'],['5 2\n10000','11100'],['1 9\n0','0'],['1 1\n1','1'],['3 0\n010','010'],['6 4\n100001','111111'],['5 1\n00001','00011']],
 ['一秒内，每盏灯的新状态只取决于旧状态中自己和左右紧邻共三盏灯；整行同时更新，不能边修改边读取。|In one second, each lamp’s next state depends only on itself and its two immediate neighbors in the old row; update the whole row simultaneously instead of mutating in place.', '在旧字符串两端各补一个 `0` 代表永不亮的外侧灯，这样原下标 `i` 对应的三盏灯正好是切片 `old[i:i + 3]`，只要其中含 `1` 下一秒就亮。|Pad the old string with `0` on both ends to stand for unlit outer lamps; then lamp `i` inspects `old[i:i + 3]` and lights up next second whenever `"1"` appears in that slice.'],
 '从 `100` 开始。这一秒里，左边的灯能点亮中间那盏。右边的灯看到的中间那盏仍是灭的，所以结果是 `110`。求新的一行时，始终读取旧的一行。\n\n**处理两端** 在左右各补一个 0，当作两盏永远不亮的灯，`100` 就变成 `01000`。从左到右，每盏灯看到的三个字符依次是 `010`、`100`、`000`。\n\n**取出三个相邻字符** 原下标 i 的灯在补过 0 的字符串里移到了 i+1。左邻、自己、右邻的下标依次是 i、i+1、i+2。切片不取结束位置，所以写 `old[i:i + 3]`。\n\n若这三个字符中有 `1`，就在新列表末尾加 `1`，否则加 `0`。一整行算完后用 `"".join(new)` 拼回字符串。每秒看 n 盏灯，t 秒共做 O(nt) 的更新。|Start with `100`. The left lamp lights the middle one. The right lamp still sees an unlit middle lamp, so the result is `110`. Read only the old row while building the next one.\n\n**Handling the two ends** Add a zero at each end to stand for a lamp that never lights. Now `100` becomes `01000`. The three lamps see `010`, `100` and `000`, respectively.\n\n**Slicing the three characters** The lamp originally at index i is now at i+1. Its left neighbor, itself and its right neighbor occupy i, i+1 and i+2. A slice excludes its stop index, so use `old[i:i + 3]`.\n\nAppend `1` to the new list if those three characters contain a `1`, and `0` otherwise. Once the whole row is ready, `"".join(new)` turns it back into a string. Updating n lamps for t seconds takes O(nt) work.',
 `n, t = map(int, input().split())
s = input()
for second in range(t):
    old = "0" + s + "0"
    new = []
    for i in range(n):
        if "1" in old[i:i + 3]:
            new.append("1")
        else:
            new.append("0")
    s = "".join(new)
print(s)`,{sample:'开始时只有第 3 盏亮。过一秒，它仍亮着，两侧的第 2、4 盏也亮了。|Only lamp 3 is on at the start. After one second it stays on and its two neighbors, lamps 2 and 4, light up.'});

P('marker','杯下的标记|Hidden marker',
 '四只杯子占据位置 1 到 4，其中一只下面有标记。每轮先交换位置 a、b 的杯子，再猜标记在 g。猜对得 1 分。初始位置可以任选。最多能得多少分？|Four cups occupy positions 1 through 4. One carries a marker. Each round swaps the cups at a and b, then guesses the marker is at g. A correct guess earns one point. Choose the initial position for the highest possible score.',
 '- 输入：第 1 行 `n`；接下来 `n` 行每行三个整数 `a b g`\n- 范围：1 ≤ n ≤ 1000，1 ≤ a, b, g ≤ 4，且 a ≠ b\n- 输出：一个整数，表示最高得分|- Input: line 1 has `n`; each of the next `n` lines has `a b g`\n- Constraints: 1 ≤ n ≤ 1000, 1 ≤ a, b, g ≤ 4, a ≠ b\n- Output: one integer, the maximum score',
 [['3\n1 2 2\n2 3 3\n3 4 1',2],['1\n1 2 4',1],['4\n1 2 1\n1 2 1\n1 2 1\n1 2 1',2],['3\n1 4 1\n1 2 2\n3 4 2',3],['4\n1 2 1\n3 4 2\n1 2 3\n2 3 4',1]],
 ['初始位置只有 1 到 4 四种可能。一旦选定初始位置，后面每轮标记的位置和得分就完全确定，分别模拟四种起点取最高分即可。|There are only four possible starting positions (1 through 4). Once the start is fixed, every subsequent position and score is determined, so simulate all four starts and take the maximum.', '先把全部 n 轮读入列表 `rounds` 以便重放；每轮交换用 `if / elif` 更新标记位置（避免同一轮换过去又换回来），交换后再判断是否猜中。|Save all n rounds in a list `rounds` so you can replay them for each start. Use `if / elif` for the swap so the marker moves at most once per round, then check `guess` afterward.'],
 '先固定一个起点。假设标记在 1，第一轮是 `1 2 2`。先交换 1 和 2，标记移到 2。再看第三个数，也就是猜测的位置。猜中，得一分。\n\n**单轮交换与计分** 若 `pos` 是 a，就改成 b。若原来在 b，就改成 a。用 `elif` 保证只移动一次。在别处就保持不变。交换完成后才和猜测比较。\n\n**保存并重放所有轮次** 读入时，把一行的三个数存成 `(a, b, guess)`，加入 `rounds` 列表。每试一个新起点，都把分数归零，再从列表开头模拟。\n\n每个起点都完全决定了后面的过程。四个起点依次试过，最高分就是答案。每轮共检查四次。|Fix one starting position. Suppose the marker starts at 1 and the first round is `1 2 2`. Swapping 1 and 2 puts the marker at 2. Only now look at the third number, the guess. It matches, so score one point.\n\n**Simulating one round** If `pos` equals a, change it to b. If it started at b, change it to a. Use `elif` so it moves only once. Elsewhere it stays put. Compare with the guess after the swap.\n\n**Storing and replaying rounds** Save each line as `(a, b, guess)` in the list `rounds`. For every new starting position, reset the score to zero and go through this list from the beginning.\n\nThe start determines the entire sequence of positions. Trying all four starts covers every possibility. Take the highest score. Each round is examined four times.',
 `n = int(input())
rounds = []
for i in range(n):
    a, b, guess = map(int, input().split())
    rounds.append((a, b, guess))

best = 0
for start in range(1, 5):
    pos = start
    score = 0
    for a, b, guess in rounds:
        if pos == a:
            pos = b
        elif pos == b:
            pos = a
        if pos == guess:
            score += 1
    best = max(best, score)
print(best)`,{sample:'若从位置 1 开始，三次交换后标记依次在 2、3、4。猜的是 2、3、1，前两次猜对了。|Starting at position 1 puts the marker at 2, then 3, then 4. The guesses are 2, 3 and 1, so the first two are correct.'});

const pairRules='有 n 张卡，每张有一个整数。选两个不同位置，使两数之和等于 t。交换顺序算同一对。求一共有多少对。|Each of n cards has an integer. Count pairs of distinct positions whose values sum to t. Picking the same two positions in reverse order gives the same pair.';
const pairTests=[['5 8\n3 5 3 5 4',4],['1 4\n2',0],['4 6\n3 3 3 3',6],['4 0\n-2 2 0 0',2],['3 5\n0 5 0',2],['4 -1\n-1 -3 2 9',1],['3 10\n1 2 3',0]];
P('pairs','两张卡片|Two cards',pairRules,
 '- 输入：第 1 行 `n t`；第 2 行 `n` 个整数\n- 范围：1 ≤ n ≤ 500，卡片数值和 t 均在 −1000 到 1000 之间\n- 输出：一个整数，表示合法的配对数|- Input: line 1 has `n t`; line 2 has `n` integers\n- Constraints: 1 ≤ n ≤ 500, card values and t are between −1000 and 1000\n- Output: one integer, the number of valid pairs',pairTests,
 ['数值相同的两张卡仍属于不同位置，各自都能参与配对；每张卡不能自配，且交换前后顺序算同一对。|Equal-valued cards at different indices still count as distinct positions; a card cannot pair with itself, and reversing the order gives the same pair.', '用两层循环枚举所有满足 `i < j` 的下标对：外层固定 `i`，内层只让 `j` 从 `i + 1` 遍历到 `n - 1`，检查 `a[i] + a[j] == target`。|Use nested loops over pairs with `i < j`: fix `i` in the outer loop, scan `j` from `i + 1` to `n - 1` in the inner loop, and count matches where `a[i] + a[j] == target`.'],
 '样例两个 3 分别可以配两个 5，只有一张 4 无法自配。每对都有唯一较小的下标 i，另一张就从 i+1 起检查。每对检查一次，最多 500 × 499 ÷ 2 次。|Each of the two 3’s can pair with either 5. The lone 4 cannot pair with itself. Each pair has one smaller index i, so try the other index from i+1 onward. This makes at most 500 × 499 ÷ 2 checks.',
 `n, target = map(int, input().split())
a = list(map(int, input().split()))
answer = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] + a[j] == target:
            answer += 1
print(answer)`,{sample:'两个 3 各自都能和两个 5 配对，共四对。只有一张 4，不能和自己配对。|Each of the two 3s can pair with either 5. That makes four pairs. The lone 4 cannot pair with itself.'});

P('lineup','排队拍照|Photo lineup',
 'A、B、C、D 四人排成一行。摄影师给出若干对人，每一对都必须相邻，谁在左边都可以。多少种排法满足所有要求？左右翻转算不同排法。|Line up A, B, C and D. The photographer lists pairs who must stand side by side, in either order. Count the orders satisfying every requirement. Reversing a row gives a different order.',
 '- 输入：第 1 行 `m`；接下来 `m` 行每行两个空格分隔的不同字母（取自 `A`–`D`）\n- 范围：0 ≤ m ≤ 6\n- 输出：一个整数，表示满足全部要求的排法数|- Input: line 1 has `m`; each of the next `m` lines has two distinct letters from `A`–`D` separated by a space\n- Constraints: 0 ≤ m ≤ 6\n- Output: one integer, the number of valid lineups',
 [['2\nA B\nB C',4],['0',24],['1\nA B',12],['3\nA C\nA D\nA B',0],['2\nD A\nC B',8],['3\nC D\nA B\nB C',2]],
 ['四个人一共只有 4! = 24 种完整排法，直接枚举全部排列并逐条检验相邻要求即可。|With only four people there are just 4! = 24 full orders, so enumerate every permutation and check all adjacency rules against it.', '用 `itertools.permutations("ABCD")` 生成每种排列；两人在 `row` 中相邻等价于 `abs(row.index(a) - row.index(b)) == 1`，一旦某条约束不满足就提前跳出。|Generate orders with `itertools.permutations("ABCD")`; two people are adjacent iff `abs(row.index(a) - row.index(b)) == 1`, and you can break on the first violated rule.'],
 '四个人只有 24 个完整排列。`row.index(a)` 找 a 所在的位置。两位置相减取绝对值，等于 1 才相邻。任何约束失败都可以停止检查这一排。样例中 ABC 或 CBA 要连在一起，D 可放两边。|There are only 24 orders. `row.index(a)` finds the position of a. The absolute difference of two positions must be one for neighbors. Stop checking a row on its first failure. In the sample either ABC or CBA forms a block, with D on either side.',
 `from itertools import permutations
m = int(input())
rules = []
for i in range(m):
    rules.append(input().split())
answer = 0
for row in permutations("ABCD"):
    ok = True
    for a, b in rules:
        if abs(row.index(a) - row.index(b)) != 1:
            ok = False
            break
    if ok:
        answer += 1
print(answer)`,{sample:'四种排法是 `ABCD`、`DABC`、`CBAD`、`DCBA`。每种排法中，B 都挨着 A 和 C。|The four orders are `ABCD`, `DABC`, `CBAD` and `DCBA`. In each, B is beside both A and C.'});

P('packs','背包的重量|Pack weight',
 '每个包最多拿一次，可以一个也不拿。在总重不超过上限 c 的前提下，最多能背多重？两个同样重的包可以同时选。|Take each bag at most once, or take none. What is the greatest total weight at most c? You may take separate bags of equal weight.',
 '- 输入：第 1 行 `n c`；第 2 行 `n` 个正整数重量\n- 范围：1 ≤ n ≤ 16，0 ≤ c ≤ 10000，每个重量 ≤ 10000\n- 输出：一个整数，表示不超过 `c` 的最大总重量|- Input: line 1 has `n c`; line 2 has `n` positive integer weights\n- Constraints: 1 ≤ n ≤ 16, 0 ≤ c ≤ 10000, each weight ≤ 10000\n- Output: one integer, the largest total weight at most `c`',
 [['3 10\n7 6 4',10],['1 0\n3',0],['3 6\n3 3 3',6],['2 1\n10 4',0],['4 11\n2 7 6 3',11],['2 9\n4 6',6],['1 10\n4',4]],
 ['先拿最重的包并不总是最优（样例容量 10 时先拿 7 会错过 6 + 4 = 10）；因为 n ≤ 16，最多 2ⁿ 种选法，可以枚举所有不超过上限的总重。|Greedily taking the heaviest bag can fail (in the sample, taking 7 misses 6 + 4 = 10). Since n ≤ 16, there are at most 2ⁿ subsets, so enumerate all reachable totals within capacity.', '维护当前可达总重列表 `totals = [0]`：每读入一个重量 `w`，保留原有每个 `x`（不选），并将所有满足 `x + w <= cap` 的 `x + w` 加入列表（选），最后输出 `max(totals)`。|Maintain a list of reachable totals `totals = [0]`. For each weight `w`, keep every old `x` (skip) and append `x + w` whenever `x + w <= cap` (take), then print `max(totals)`.'],
 '从 0 开始。每来一个包，旧总重表示不选它；把包重加上去表示选它。因为重量都是正数，一旦超过上限，之后不会降下来，可以舍去。所有选择都有对应结果，最多生成 2ⁿ 个总重。|Start with zero. Keep old totals to skip the bag; add its weight to take it. Since every weight is positive, an overweight total can never become feasible again. Discard it. Every choice is covered, with at most 2ⁿ totals.',
 `n, cap = map(int, input().split())
totals = [0]
for w in map(int, input().split()):
    extra = []
    for x in totals:
        if x + w <= cap:
            extra.append(x + w)
    totals.extend(extra)
print(max(totals))`,{sample:'拿重 6 和 4 的两只包，正好达到容量 10。|The bags weighing 6 and 4 fill the capacity of 10 exactly.'});

P('codes','信号序列|Signal sequences',
 '每个位置只写 A 或 B。求长度为 n、恰好含 k 个 A、且相邻两位不同时为 A 的不同字符串数。|Each position contains A or B. Count length-n strings with exactly k A’s and no two adjacent A’s.',
 '- 输入：一行两个整数 `n k`\n- 范围：1 ≤ n ≤ 16，0 ≤ k ≤ n\n- 输出：一个整数，表示满足条件的不同字符串个数|- Input: one line with two integers `n k`\n- Constraints: 1 ≤ n ≤ 16, 0 ≤ k ≤ n\n- Output: one integer, the number of valid strings',
 [['4 2',3],['1 0',1],['1 1',1],['6 4',0],['5 3',1],['7 2',15],['8 1',8]],
 ['用递归逐位构造长度为 n 的字符串，每步在 `A` 和 `B` 之间选择；因为 n ≤ 16，完整搜索空间不超过 2ⁿ。|Build the length-n string recursively one character at a time by choosing `A` or `B`; with n ≤ 16, at most 2ⁿ strings exist.', '边构造边剪枝：一旦前缀末尾已是 `A`，下一位就跳过 `A`（已形成的 `AA` 无法在后面修复）；长度达到 `n` 时，仅当 `path.count("A") == k` 才返回 1。|Prune while building: if the current prefix ends with `A`, skip adding another `A` (an `AA` can never be undone later). When length reaches `n`, return 1 iff `path.count("A") == k`.'],
 '先沿用课堂的 `path` 列表。`count()` 返回从当前开头出发，能完成多少个合格的词。每次调用都有自己的 `total`，所有调用共用 `path`。\n\n**终止条件** 长度到 n 才判断。`path.count("A")` 数列表中有几个 A。恰好 k 个才返回 1，否则返回 0。例如 n = 3、k = 2 时，ABA 返回 1，ABB 返回 0。\n\n**回溯与剪枝** 若已有 AB，先加 A，递归得到 1。弹出这个 A，恢复 AB，再加 B，得到 0。开头 AB 的答案就是 1 + 0。每次添加前都跳过会产生 AA 的选择。\n\n每个合法的词都能依次选出自己的字母，也只对应这一条路径。最多有 2ⁿ 个完整的词，每个词检查 A 的次数至多读 n 项，总用时上界为 O(n × 2ⁿ)。|Use the same `path` list as in the lesson. `count()` returns the number of valid words we can finish from that beginning. Each call has its own `total`. All calls share `path`.\n\n**Base case** Wait until the length reaches n. `path.count("A")` counts the A entries. Return 1 if there are exactly k, otherwise 0. For n = 3 and k = 2, ABA returns 1 and ABB returns 0.\n\n**Backtracking and pruning** From AB, append A and get 1 from the recursive call. Pop that A to restore AB, then try B and get 0. The count for AB is 1 + 0. Before every append, skip any choice that would create AA.\n\nEvery valid word can be built letter by letter in exactly one way. At most 2ⁿ words reach full length. Checking the A count reads at most n letters each time, giving an O(n × 2ⁿ) time bound.',
 `n, k = map(int, input().split())
path = []
def count():
    if len(path) == n:
        if path.count("A") == k:
            return 1
        return 0
    total = 0
    for letter in "AB":
        if letter == "A" and path and path[-1] == "A":
            continue
        path.append(letter)
        total += count()
        path.pop()
    return total
print(count())`,{sample:'符合条件的是 `ABAB`、`ABBA` 和 `BABA`。例如 `BAAB` 有两个 A，但它们紧挨着。|The valid strings are `ABAB`, `ABBA` and `BABA`. In `BAAB` the two A’s are adjacent.'});

P('visits','第一次重访|First return',
 '依次给出到访的站号。找出第一次到访一个已经见过的站时，这是第几次到访。次数从 1 开始。若没有重访，输出 −1。|Given a list of stop IDs, find the first visit to a stop already visited. Visits are numbered from 1. Print −1 if there is no repeat.',
 '- 输入：第 1 行 `n`；第 2 行 `n` 个整数站号\n- 范围：1 ≤ n ≤ 100000，站号在 0 到 10⁹ 之间\n- 输出：第一次重访的到访序号（从 1 开始），若无重访输出 −1|- Input: line 1 has `n`; line 2 has `n` integer stop IDs\n- Constraints: 1 ≤ n ≤ 100000, stop IDs are between 0 and 10⁹\n- Output: the 1-based visit number of the first repeat, or −1 if none',
 [['5\n9 3 9 3 7',3],['1\n0',-1],['4\n3 2 1 0',-1],['3\n0 0 0',2],['5\n5 7 3 4 7',5],['2\n1000000000 1000000000',2]],
 ['题目要求输出的是从 1 开始的到访次序，而不是站号本身；按顺序扫描并用集合 `seen` 记录此前到过的站即可。|The answer is the 1-based visit index, not the stop ID itself. Scan left to right while storing all previously visited stop IDs in a set `seen`.', '处理下标 `i` 时，先检查 `visits[i] in seen`，命中就记录 `i + 1` 并立刻 `break`，未命中再加入 `seen`，避免把当前站误当成已访问。|At index `i`, check `visits[i] in seen` before adding it; on the first match, record `i + 1` and `break`, otherwise add `visits[i]` to `seen`.'],
 '集合恰好存前面到过的站。如果新站已在其中，当前 i+1 就是答案，立刻停。扫完还没找到就保留 −1。每个站平均只做常数次操作。|Keep exactly the earlier stops in a set. On the first match, i+1 is the visit number. Stop immediately. If no match appears the initial −1 remains. Each stop takes constant work on average.',
 `n = int(input())
visits = list(map(int, input().split()))
seen = set()
answer = -1
for i in range(n):
    if visits[i] in seen:
        answer = i + 1
        break
    seen.add(visits[i])
print(answer)`,{sample:'第 3 次到达的是 9 号站，第 1 次已经去过。要输出到访的序号 3。|Visit 3 returns to stop 9, first seen on visit 1. Print the visit number, 3.'});

P('badges','换徽章|Changing badges',
 '每人佩戴一枚徽章，编号为 1 到 n。每次指定一人换上某种徽章。每次更换后，输出现在出现过的不同徽章种数。|People numbered 1 through n each wear one badge. Each update replaces one person’s badge. After each update report how many different badge types are currently worn.',
 '- 输入：第 1 行 `n q`；第 2 行长度为 `n` 的大写字母串（按编号 1 到 n 排列）；接下来 `q` 行每行给出人的编号和新字母\n- 范围：1 ≤ n, q ≤ 100000\n- 输出：`q` 行，每行一个整数，表示该次更换后不同徽章的种数|- Input: line 1 has `n q`; line 2 is a length-`n` uppercase string in person order; each of the next `q` lines has a person number and a new letter\n- Constraints: 1 ≤ n, q ≤ 100000\n- Output: `q` lines, each giving the number of distinct badge types after that update',
 [['3 3\nAAB\n2 C\n1 C\n3 C','3\n2\n1'],['1 2\nX\n1 X\n1 Z','1\n1'],['4 2\nABAB\n1 B\n3 B','2\n1'],['2 3\nAB\n2 C\n2 C\n2 A','2\n2\n1'],['3 2\nAAA\n3 B\n3 A','2\n1']],
 ['每次更换只改变一个人的徽章，不需要重扫整行：把字符串转成列表保存每人当前字母，同时用字典维护每种字母的出现次数。|Each update changes only one person’s badge, so avoid rescanning the row: keep a mutable list of current badges alongside a frequency dictionary.', '字典中只保留次数为正的键：每次先把旧字母次数减 1，若降到 0 就用 `del` 删除该键，再把新字母次数加 1 并更新列表，最后直接输出 `len(freq)`。|Keep only positive counts in `freq`: decrement the old badge count and `del` its key if it hits 0, increment the new badge count, update the list entry, and print `len(freq)`.'],
 '把字符串变成可修改的列表。用字典存次数，只保留正数。改动时先减去原字母，降到 0 就删除这个键，再增加新字母。字典长度就是当前种数。同一个位置反复改也要同步更新列表。|Convert the string to an editable list. Store only positive counts in a dictionary. Subtract the old letter, delete its key if the count reaches zero, then add the new letter. The dictionary length is the number of types. Update the list too for repeated edits at one position.',
 `n, q = map(int, input().split())
a = list(input())
freq = {}
for c in a:
    freq[c] = freq.get(c, 0) + 1
for step in range(q):
    pos, new = input().split()
    i = int(pos) - 1
    old = a[i]
    freq[old] -= 1
    if freq[old] == 0:
        del freq[old]
    freq[new] = freq.get(new, 0) + 1
    a[i] = new
    print(len(freq))`,{sample:'三次更换后分别是 `ACB`、`CCB`、`CCC`，所以依次还有 3、2、1 种徽章。|The updates give `ACB`, then `CCB`, then `CCC`. Those rows contain 3, 2 and 1 different badge types.'});

P('relay','传球次数|Relay passes',
 '球从 1 号队员出发。每位队员都会把球传给一个固定的人，可以传给自己。球第一次到 n 号时一共传了几次？如果永远到不了，输出 −1。|The ball starts with player 1. Every player always passes to a fixed recipient, possibly themselves. How many passes until player n first has the ball? Print −1 if that never happens.',
 '- 输入：第 1 行 `n`；第 2 行 `n` 个整数，依次为 1 到 n 号队员的接球人编号\n- 范围：1 ≤ n ≤ 100000，接球人编号均为 1 到 n\n- 输出：到达 n 号的最少传球次数；若永远无法到达，输出 −1|- Input: line 1 has `n`; line 2 has `n` integers giving the recipient for players 1 through n\n- Constraints: 1 ≤ n ≤ 100000, every recipient is in 1..n\n- Output: the pass count to first reach player n, or −1 if unreachable',
 [['5\n3 2 4 5 1',3],['1\n1',0],['4\n2 3 2 1',-1],['3\n1 3 1',-1],['2\n2 2',1],['4\n4 1 2 3',1]],
 ['每人的接球人固定，路线完全确定：一旦再次遇到已经访问过的队员，球就会陷入死循环，永远到不了 n 号。|Every player’s recipient is fixed, so the path is deterministic: revisiting any player means entering a cycle and never reaching player n.', '从 `p = 1`、`steps = 0` 出发，用集合 `seen` 记录已访队员；只要 `p != n` 且 `p not in seen` 就继续传球。当 `n = 1` 时起点即终点，直接输出 0。|Start with `p = 1`, `steps = 0`, and an empty `seen` set, stepping while `p != n` and `p not in seen`. When `n = 1`, the loop does not run and the answer is 0.'],
 '当前编号不是 n 且从未遇过时，记录它并传一次。遇到 n 就报告传球次数；先遇到旧编号就进入环。总共最多访问 n 个新编号，时间和空间都是 O(n)。|While the current player is neither n nor already seen, remember that player and pass once. Reaching n gives the pass count; an earlier repeat means a cycle. There are at most n new players, so time and space are O(n).',
 `n = int(input())
to = [0] + list(map(int, input().split()))
seen = set()
p = 1
steps = 0
while p != n and p not in seen:
    seen.add(p)
    p = to[p]
    steps += 1
if p == n:
    print(steps)
else:
    print(-1)`,{sample:'球依次经过 `1 → 3 → 4 → 5`。从 1 号出发，到 5 号一共传了三次。|The ball follows `1 → 3 → 4 → 5`. It starts with player 1 and takes three passes to reach player 5.'});

P('trips','周末远足|Weekend walks',
 '有 n 条步道，每条至多走一次，时间足够时可按任意顺序走，不计转场时间。总共可用 b 分钟。最多走完几条？若有多种选法，再求走完这么多条所需的最少分钟数。|You have b minutes for n walks. You may complete each at most once, in any order, with no travel time between them. Maximize the number of walks, then minimize the time spent for that count.',
 '- 输入：第 1 行 `n b`；第 2 行 `n` 个正整数，表示每条步道的耗时（分钟）\n- 范围：1 ≤ n ≤ 100000，0 ≤ b ≤ 10⁹，每条耗时 1 到 10000\n- 输出：两个空格隔开的整数，依次为最多走完的条数和所需最少总时间|- Input: line 1 has `n b`; line 2 has `n` positive durations in minutes\n- Constraints: 1 ≤ n ≤ 100000, 0 ≤ b ≤ 10⁹, each duration is 1 to 10000\n- Output: two space-separated integers, the maximum walk count and minimum total time for that count',
 [['4 10\n6 4 3 1','3 8'],['2 0\n2 1','0 0'],['2 10\n2 1','2 3'],['4 8\n4 4 4 4','2 8'],['1 1\n1','1 1'],['3 5\n5 3 3','1 3']],
 ['要走完任意 k 条步道，选耗时最短的前 k 条总用时最少；因此优先选短步道可以同时最大化条数并最小化耗时。|Among any k walks, the k shortest minimize total time. Picking shorter walks first maximizes the count and minimizes time for that count at once.', '把所有时长升序排序后依次累加，遇到第一条会让总用时超过 `b` 的步道就立即 `break`，输出已累加的条数和总时间。|Sort durations in ascending order and accumulate them until the next walk would exceed `b`, then `break` and print the count and time used.'],
 '任意 k 条中若有一条比没选的更长，交换就能降低总用时。所以前 k 短的步道用时最少。从短到长累加，下一条超预算时就停。这样在走了最多条的同时也把用时压到了最低。排序耗时 O(n log n)。|If a selected walk is longer than an unselected one, exchanging them saves time. Thus the k shortest use the least total time for k walks. Take walks in increasing order until the next one no longer fits. This maximizes count and minimizes time for that count. Sorting takes O(n log n).',
 `n, budget = map(int, input().split())
walks = sorted(map(int, input().split()))
used = 0
count = 0
for duration in walks:
    if used + duration > budget:
        break
    used += duration
    count += 1
print(count, used)`,{sample:'用时 1、3、4 分钟的三次远足共用 8 分钟。四次全选要 14 分钟，超过了 10 分钟的预算。|The walks lasting 1, 3 and 4 minutes take 8 minutes in total. All four walks would take 14, more than the 10 available.'});

P('shows','演出之间的休息时间|Breaks between shows',
 '有 n 场演出，要从头看到尾。看完一场后，至少休息 b 分钟才能看下一场。第一场之前、最后一场之后都不需要休息。最多看几场？|There are n shows. Watch each selected show in full. Rest at least b minutes between shows, with no required rest before the first or after the last. Find the maximum number you can watch.',
 '- 输入：第 1 行 `n b`；接下来 `n` 行每行两个整数 `s e`，表示开始和结束时间\n- 范围：1 ≤ n ≤ 100000，0 ≤ b ≤ 10⁵，0 ≤ s < e ≤ 10⁹\n- 输出：一个整数，表示最多能看的演出场数|- Input: line 1 has `n b`; each of the next `n` lines has start `s` and end `e`\n- Constraints: 1 ≤ n ≤ 100000, 0 ≤ b ≤ 10⁵, 0 ≤ s < e ≤ 10⁹\n- Output: one integer, the maximum number of shows you can watch',
 [['4 2\n1 7\n0 2\n3 4\n4 6',2],['3 0\n2 3\n1 2\n0 1',3],['1 100\n0 1',1],['3 1\n0 2\n2 3\n3 5',2],['4 3\n1 4\n2 6\n6 10\n9 10',2],['3 2\n1 3\n2 3\n4 8',1]],
 ['每场演出后的休息时间 `b` 相同，结束越早的演出就越早恢复空闲，给后面留出的选择空间一定最大。|Because the break `b` is identical for every show, an earlier end time always yields an earlier next-available time and leaves the most room for later shows.', '按结束时间 `end` 升序排序并维护最早可开场时刻 `free = 0`；遍历每场演出，只要 `start >= free` 就选择它并更新 `free = end + b`。|Sort shows by ascending `end` time and track the earliest next start `free = 0`. For each show with `start >= free`, take it and set `free = end + b`.'],
 '下一次能开始的时刻等于结束时间加 b。所有人都加同一个 b，所以结束最早也最早空闲。用最早结束的可行演出替换某个最优方案的下一场，不会挤掉后来任何一场。不断这样选即可。|The next available time is end plus b. Adding the same b preserves finish order. Replacing the next show in an optimal schedule with the earliest feasible finish leaves room for all later shows. Repeat this choice after each break.',
 `n, b = map(int, input().split())
order = []
for i in range(n):
    start, end = map(int, input().split())
    order.append((end, start))
free = 0
answer = 0
for end, start in sorted(order):
    if start >= free:
        answer += 1
        free = end + b
print(answer)`,{sample:'看完 0 到 2 的演出，休息到时刻 4，刚好赶上 4 到 6 的演出。时刻 3 开始的那场太早。|Watch the show from 0 to 2, rest until 4 and catch the show from 4 to 6. The show starting at 3 is too early.'});

P('cycle','轮值|Duty roster',
 'n 个人按 1、2、…、n、1、2、…的顺序每天轮值一人。第 1 天从编号 s 的人开始。第 d 天是哪一位？|A duty roster cycles through people 1, 2, …, n, 1, 2, … . Person s takes day one. Who takes day d?',
 '- 输入：一行三个整数 `n s d`\n- 范围：1 ≤ s ≤ n ≤ 10⁹，1 ≤ d ≤ 10¹⁸\n- 输出：一个整数，表示第 `d` 天轮值的人的编号|- Input: one line with three integers `n s d`\n- Constraints: 1 ≤ s ≤ n ≤ 10⁹, 1 ≤ d ≤ 10¹⁸\n- Output: one integer, the person number on day `d`',
 [['5 4 4',2],['1 1 98765',1],['4 4 1',4],['3 1 1000000000000000000',1],['5 2 6',2],['3 3 2',1]],
 ['第 1 天已经确定为 s 号，到第 d 天一共经过 `d - 1` 次交接；d 高达 10¹⁸，必须用取余在 O(1) 内计算。|Day 1 is already person s, so day d is `d - 1` handoffs later. Since d can reach 10¹⁸, compute the result in O(1) using modulo arithmetic.', '先把编号转成 0 到 n−1（起点 `s - 1`），加上 `d - 1` 后对 `n` 取余，最后加 1 还原原编号：`((s - 1 + d - 1) % n) + 1`。|Shift to 0-based numbering (`s - 1`), add `d - 1`, take `% n`, and add 1 back: `((s - 1 + d - 1) % n) + 1`.'],
 '第 1 天起点是下标 s−1。每次换人下标加一，走 d−1 次。除以 n 的余数就是最后的下标。再加 1 还原原题编号。只做几步算术，d 很大也能处理。|Start at index s−1. Advance d−1 times. The remainder on division by n is the ending index. Add one to restore person numbers. This uses a fixed number of arithmetic operations even for large d.',
 `n, s, d = map(int, input().split())
index = (s - 1 + d - 1) % n
print(index + 1)`,{sample:'前四天依次轮到 4、5、1、2 号。|The first four days go to people 4, 5, 1 and 2, in that order.'});

P('undo','恢复初始数|Recover the start',
 '从一个正整数开始，按顺序执行一串操作。A 表示加 1，D 表示乘 2。给出最后结果，求初始数。若没有这样的正整数，输出 −1。|Start with a positive integer. Apply operations in order: A adds one, D doubles. Recover the initial value from the final result, or print −1 if no positive integer works.',
 '- 输入：第 1 行最终结果 `y`；第 2 行仅含 `A`、`D` 的操作串\n- 范围：1 ≤ y ≤ 10¹⁸，操作串长度 1 到 100\n- 输出：初始正整数；若无解，输出 −1|- Input: line 1 has final value `y`; line 2 has the operation string of `A` and `D`\n- Constraints: 1 ≤ y ≤ 10¹⁸, operation string length 1 to 100\n- Output: the initial positive integer, or −1 if impossible',
 [['14\nDAD',3],['1\nA',-1],['7\nD',-1],['5\nDA',2],['8\nDDD',1],['10\nAD',4],['3\nAA',1]],
 ['正向的加 1 和乘 2 都有唯一逆操作，因此从最终结果 `y` 出发，按操作串的倒序逐一反推即可。|Each forward step (+1 or ×2) has a unique inverse, so start from `y` and undo the operations in reverse order.', '倒序遇到 `A` 就减 1；遇到 `D` 时若当前数是奇数立刻判无解，否则整除 2。全部撤销后还需检查结果 `>= 1`，否则输出 −1。|Working backward, subtract 1 for `A`; for `D`, reject odd values immediately and otherwise integer-divide by 2. Finally check that the result is at least 1, else print −1.'],
 '按倒序撤销每一步。遇 A 就减一；遇 D，若为奇数立即判无解，否则整除以二。正向两种操作都有唯一的逆操作，且只会增加正整数，因此非正的起点也要排除。|Undo operations backward. Subtract one for A. For D reject an odd value, otherwise divide by two. Each valid inverse is unique. Since both forward operations increase a positive input, reject a nonpositive start as well.',
 `x = int(input())
ops = input()
for op in reversed(ops):
    if op == "A":
        x -= 1
    elif x % 2 != 0:
        x = -1
        break
    else:
        x //= 2
if x < 1:
    print(-1)
else:
    print(x)`,{sample:'从 3 出发，执行 `D` 得到 6，执行 `A` 得到 7，最后执行 `D` 得到 14。|Starting from 3, `D` gives 6, `A` gives 7 and the last `D` gives 14.'});

P('tiles','最短围栏|Shortest fence',
 '用 n 块单位正方形砖拼成一个实心长方形，边长均为正整数。将它四周围起来，最少需要多长的围栏？|Arrange n unit tiles into one filled rectangle with positive integer sides. Find the smallest perimeter that encloses it.',
 '- 输入：一行一个整数 `n`\n- 范围：1 ≤ n ≤ 10¹²\n- 输出：一个整数，表示最小周长|- Input: one line with a single integer `n`\n- Constraints: 1 ≤ n ≤ 10¹²\n- Output: one integer, the minimum perimeter',
 [['12',14],['1',4],['7',16],['36',24],['100',40],['18',18],['77',36]],
 ['长方形的边长是一对乘积等于 `n` 的正整数因数 `(d, n // d)`，其中较短的一边一定满足 `d * d <= n`。|The rectangle sides form a positive factor pair `(d, n // d)` multiplying to `n`, and the shorter side always satisfies `d * d <= n`.', '从 `d = 1` 枚举到 `d * d <= n`；只要 `n % d == 0`，就用 `2 * (d + n // d)` 更新最小周长，总耗时 O(√n)。|Check every `d` from 1 while `d * d <= n`; whenever `n % d == 0`, update the minimum perimeter with `2 * (d + n // d)` in O(√n) time.'],
 '1 和 n 一定可行，用它们初始化最小周长。试每个 d² ≤ n 的正整数。若 d 整除 n，另一边是 n//d，计算 2 倍的长宽之和。每个长方形都按它的短边检查到，总共 O(√n) 次尝试。|The 1 by n rectangle gives an initial bound. Try positive d with d² ≤ n. When d divides n, the other side is n//d, so the perimeter is twice their sum. Every rectangle is visited by its short side, in O(√n) trials.',
 `n = int(input())
best = 2 * (n + 1)
d = 1
while d * d <= n:
    if n % d == 0:
        best = min(best, 2 * (d + n // d))
    d += 1
print(best)`,{sample:'长宽 4 和 3 用完了 12 块砖。四条边加起来是 `4 + 3 + 4 + 3 = 14`。|A 4 by 3 rectangle uses all 12 tiles. Its four sides add up to `4 + 3 + 4 + 3 = 14`.'});

P('runs','最长一段|Longest run',
 '一行字符中，最长的一段连续相同字符有多长？|Find the length of the longest uninterrupted stretch of equal characters.',
 '- 输入：一行非空大写字母字符串\n- 范围：长度 1 到 100000\n- 输出：一个整数，表示最长连续相同字符的长度|- Input: one nonempty uppercase string\n- Constraints: length 1 to 100000\n- Output: one integer, the length of the longest run of equal characters',
 [['BBCCCA',3],['A',1],['ABCD',1],['AAAAA',5],['BAAAA',4],['AABAABB',2],['ABA',1]],
 ['单次从左到右扫描字符串，维护“以当前位置结尾的连续相同段长度” `now` 和历史最大值 `best`。|Scan left to right once, maintaining the run length `now` ending at the current character and the overall maximum `best`.', '将 `now` 和 `best` 均初始化为 1（自然覆盖单字符输入）；从下标 1 起，与前一位相同则 `now += 1`，不同则重置 `now = 1`，每步更新 `best`。|Initialize both `now` and `best` to 1 (covering length-1 strings). From index 1 onward, increment `now` if `s[i] == s[i - 1]`, else reset `now = 1`, updating `best` every step.'],
 '保留以当前字符结尾的连续段长度。相同就延长，否则从 1 开始。每次都更新历史最大值，包括最后一位。以 1 初始化还能覆盖单个字符。|Track the length of the run ending at the current character. Extend on equality, restart at one otherwise. Update the maximum at each character, including the last. Initializing to one covers a single letter.',
 `s = input()
now = 1
best = 1
for i in range(1, len(s)):
    if s[i] == s[i - 1]:
        now += 1
    else:
        now = 1
    best = max(best, now)
print(best)`,{sample:'`BB`、`CCC`、`A` 的长度依次是 2、3、1。|The stretches `BB`, `CCC` and `A` have lengths 2, 3 and 1.'});

P('pattern','查找短串|Search the text',
 '给出一段文字和一个短串。找出所有匹配的起始位置，允许重叠。位置从 1 开始编号。|Given a text and a pattern, report all starting positions of matches, including overlaps. Number the positions from 1.',
 '- 输入：第 1 行文字串 `s`；第 2 行短串 `p`（均只含大写字母）\n- 范围：1 ≤ len(s) ≤ 2000，1 ≤ len(p) ≤ 100\n- 输出：从小到大空格隔开输出所有匹配的 1-based 起点；若无匹配，输出 −1|- Input: line 1 is text `s`; line 2 is pattern `p` (uppercase letters only)\n- Constraints: 1 ≤ len(s) ≤ 2000, 1 ≤ len(p) ≤ 100\n- Output: all 1-based match starts in ascending order separated by spaces, or −1 if none',
 [['ABABABA\nABA','1 3 5'],['AAA\nAA','1 2'],['ABC\nBC',2],['AB\nABC',-1],['A\nA',1],['ZZZ\nX',-1]],
 ['匹配允许重叠，因此必须逐个起始下标向后推进 1 位检查，不能在命中后直接跳过整个短串。|Overlapping matches are allowed, so advance the start index by 1 each step instead of jumping past the whole pattern after a match.', '枚举 0-based 起点 `i` 从 `0` 到 `len(s) - len(p)`，判断切片 `s[i:i + len(p)] == p`；命中则记录 `i + 1`，最后无命中时输出 −1。|Test every 0-based start `i` in `range(len(s) - len(p) + 1)` with `s[i:i + len(p)] == p`; store `i + 1` on each hit, or print −1 if none match.'],
 '从 0 到 n−k 每个起点都试一次。匹配成功就把 i+1 转成字符串存起来。最后用空格拼接。n 小于 k 时循环自然为空。每个起点最多检查 k 个字符。|Try every start from 0 to n−k. For a match, store i+1 as text so you can join the positions with spaces. When n is smaller than k, the loop is empty. Each start costs at most k character checks.',
 `s = input()
p = input()
positions = []
for i in range(len(s) - len(p) + 1):
    if s[i:i + len(p)] == p:
        positions.append(str(i + 1))
if positions:
    print(" ".join(positions))
else:
    print(-1)`,{sample:'第 1 到 3 位和第 3 到 5 位都是 `ABA`，它们共用第 3 位的 A。第 5 到 7 位也匹配。|Positions 1–3 and 3–5 both spell `ABA`, sharing the A at position 3. Positions 5–7 give the third match.'});

P('rainfall','多次查询降雨量|Rainfall queries',
 '给出连续 n 天的降雨量。每次询问给出 L 和 R，求第 L 天到第 R 天的总量，包含两端。|Given n days of rainfall, answer queries for the total from day L through day R, including both endpoints.',
 '- 输入：第 1 行 `n q`；第 2 行 `n` 个降雨量；接下来 `q` 行每行两个整数 `L R`\n- 范围：1 ≤ n, q ≤ 100000，每天降雨量 0 到 10⁶，1 ≤ L ≤ R ≤ n\n- 输出：`q` 行，每行一个整数，表示第 `L` 到第 `R` 天的总降雨量|- Input: line 1 has `n q`; line 2 has `n` rainfall values; each of the next `q` lines has `L R`\n- Constraints: 1 ≤ n, q ≤ 100000, values in 0..10⁶, 1 ≤ L ≤ R ≤ n\n- Output: `q` lines, each the total rainfall from day `L` through day `R`',
 [['5 3\n1 0 4 7 3\n1 3\n3 5\n4 4','5\n14\n7'],['1 2\n0\n1 1\n1 1','0\n0'],['3 2\n2 3 5\n1 3\n1 1','10\n2'],['4 2\n4 0 0 3\n2 3\n4 4','0\n3'],['2 1\n1000000 1000000\n1 2','2000000']],
 ['询问多达 10⁵ 次，不能每次循环累加；先预处理前缀和 `p[i]`（前 `i` 天的总量），把重复加法合为一次预处理。|With up to 10⁵ queries, summing each interval directly is too slow. Precompute prefix sums `p[i]` (total of the first `i` days) once.', '令 `p = [0]` 并依次追加 `p[-1] + amount`；之后每个含端点的区间 `[L, R]` 都只需 O(1) 计算 `p[R] - p[L - 1]`。|Start with `p = [0]` and append `p[-1] + amount` for each day. Then answer each inclusive query `[L, R]` in O(1) as `p[R] - p[L - 1]`.'],
 '建立列表 p，p[i] 表示前 i 天总量。先放一个 0。每个询问只需去掉前 L−1 天，差就是区间总量。准备一次 O(n)，每次 O(1)。|Build p so p[i] is the total of the first i days, starting with one zero. For each query remove the first L−1 days from the total through R. Preparation takes O(n), each query O(1).',
 `n, q = map(int, input().split())
p = [0]
for amount in map(int, input().split()):
    p.append(p[-1] + amount)
for i in range(q):
    L, R = map(int, input().split())
    print(p[R] - p[L - 1])`,{sample:'第二个问题问第 3 到第 5 天，答案是 `4 + 7 + 3 = 14`。最后一个问题只问第 4 天。|The second query covers days 3 through 5: `4 + 7 + 3 = 14`. The last query covers just day 4.'});

P('islands','孤立的树|Isolated trees',
 '地图上 `T` 表示树，`.` 表示空地。若一棵树的上下左右都没有别的树，就算孤立。斜对角不算。求孤立的树有几棵。|In a map, `T` is a tree and `.` is empty ground. A tree is isolated if none of the cells immediately above, below, left or right contains a tree. Diagonal trees do not matter. Count isolated trees.',
 '- 输入：第 1 行 `h w`；接下来 `h` 行每行 `w` 个字符（`T` 或 `.`）\n- 范围：1 ≤ h, w ≤ 300\n- 输出：一个整数，表示孤立的树的数量|- Input: line 1 has `h w`; next `h` lines each have `w` characters (`T` or `.`)\n- Constraints: 1 ≤ h, w ≤ 300\n- Output: one integer, the number of isolated trees',
 [['3 4\nT..T\n.T.T\nT...',3],['1 1\nT',1],['2 2\n..\n..',0],['1 3\nT.T',2],['3 1\nT\nT\nT',0],['2 4\nTTT.\n...T',1]],
 ['只对字符为 `T` 的格子做检查，并只看上下左右四个正交方向（忽略斜对角），四个方向都没有 `T` 即为孤立。|Check only cells containing `T`, inspecting their four orthogonal neighbors (ignoring diagonals); a tree is isolated if none of those neighbors is `T`.', '遍历四个偏移 `[(-1, 0), (1, 0), (0, -1), (0, 1)]` 时，访问网格前先判断 `0 <= a < h and 0 <= b < w`（越界视为没有树），遇到相邻 `T` 即排除该树。|Loop over `[(-1, 0), (1, 0), (0, -1), (0, 1)]`, check `0 <= a < h and 0 <= b < w` before indexing (out-of-bounds cells have no tree), and disqualify the tree on the first adjacent `T`.'],
 '先跳过空地。对每棵树检查四个坐标，只有合法的邻居也是树时才排除它。一旦找到就退出方向循环。每个格子最多检查四次，时间 O(hw)。|Skip empty ground. For each tree, look at four neighboring coordinates. Disqualify it only when an in-bounds neighbor is a tree, then leave the direction loop. At most four checks per cell give O(hw) time.',
 `h, w = map(int, input().split())
grid = []
for i in range(h):
    grid.append(input())
answer = 0
for r in range(h):
    for c in range(w):
        if grid[r][c] != "T":
            continue
        alone = True
        for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            a, b = r + dr, c + dc
            if 0 <= a < h and 0 <= b < w and grid[a][b] == "T":
                alone = False
                break
        if alone:
            answer += 1
print(answer)`,{sample:'最右一列的两棵树上下相邻。其余三棵树只在斜对角上有邻居，所以都算孤立。|The two trees in the last column touch vertically. The remaining three have only diagonal neighbors, so they are isolated.'});

P('route','准时到达|Arrive on time',
 '在无限的平面网格上从 (0,0) 出发，每秒必须朝上下左右之一移动一格。能否在恰好 t 秒时到达 (x,y)？允许经过同一格多次。|Start at (0,0) on an infinite grid. Each second you must move one cell up, down, left or right. Can you be at (x,y) after exactly t seconds? Revisits are allowed.',
 '- 输入：一行三个整数 `x y t`\n- 范围：−10⁹ ≤ x, y ≤ 10⁹，0 ≤ t ≤ 10⁹\n- 输出：能恰好到达输出 `YES`，否则输出 `NO`|- Input: one line with three integers `x y t`\n- Constraints: −10⁹ ≤ x, y ≤ 10⁹, 0 ≤ t ≤ 10⁹\n- Output: `YES` if reachable in exactly `t` seconds, otherwise `NO`',
 [['-2 4 8','YES'],['0 0 0','YES'],['0 0 1','NO'],['3 2 3','NO'],['3 -2 6','NO'],['-1 0 1','YES'],['0 0 1000000000','YES']],
 ['从 `(0, 0)` 到 `(x, y)` 至少需要曼哈顿距离 `d = abs(x) + abs(y)` 步；每走一步都会翻转坐标和的奇偶性，多余步数只能通过成对往返消耗。|Reaching `(x, y)` from `(0, 0)` takes at least the Manhattan distance `d = abs(x) + abs(y)` steps, and each step flips the parity of `x + y`, so extra steps must come in even round trips.', '直接判断 `t >= d and (t - d) % 2 == 0`：两条件同时成立输出 `YES`，否则输出 `NO`。|Check `t >= d and (t - d) % 2 == 0`: print `YES` if both hold and `NO` otherwise.'],
 '横向和纵向至少要走的距离之和为 d。如果 t 小于 d，时间不够。每步都会改变坐标和的奇偶性，因此比最短路多出的步数必须是偶数。反过来，任意多出的偶数步都能用往返消耗。|The minimum d is the sum of the horizontal and vertical distances. Reject t below d. Each move flips the parity of the coordinate sum, so extra moves must come in even numbers. Conversely, any even surplus can be spent on round trips.',
 `x, y, t = map(int, input().split())
d = abs(x) + abs(y)
if t >= d and (t - d) % 2 == 0:
    print("YES")
else:
    print("NO")`,{sample:'先向左两步，再向上四步，就到达了目标。剩下两秒可以向右一步再向左一步。|Two steps left and four up reach the target. Use the remaining two seconds to step right and then back left.'});

P('boards','两块展板|Two posters',
 '两张矩形海报的边都与坐标轴平行。求被至少一张海报盖住的面积，重叠部分只算一次。|Two rectangular posters have sides parallel to the coordinate axes. Find the area covered by at least one poster, counting overlap once.',
 '- 输入：两行，每行四个整数 `x1 y1 x2 y2`，表示一张海报的左下角和右上角\n- 范围：坐标在 −10000 到 10000 之间，且 `x1 < x2`、`y1 < y2`\n- 输出：一个整数，表示至少被一张海报覆盖的总面积|- Input: two lines, each `x1 y1 x2 y2` for a poster’s bottom-left and top-right corners\n- Constraints: coordinates in −10000..10000 with `x1 < x2` and `y1 < y2`\n- Output: one integer, the total area covered by at least one poster',
 [['0 0 4 3\n2 1 6 4',20],['0 0 1 1\n1 0 2 1',2],['0 0 3 3\n1 1 2 2',9],['-2 -2 0 0\n2 2 3 3',5],['0 0 5 1\n0 0 5 1',5],['1 4 3 5\n1 1 3 2',4]],
 ['直接把两张海报的面积相加会把重叠部分算两次，所以总覆盖面积等于两面积之和减去一次重叠面积。|Adding both poster areas counts their intersection twice, so the covered area equals the sum of both areas minus the overlap area once.', '在 x 轴和 y 轴上分别求重叠长度：`w = max(0, min(c, g) - max(a, e))`，高度同理；不重叠时 `max(0, ...)` 自动给出 0。|Compute overlap independently per axis: `w = max(0, min(c, g) - max(a, e))` and similarly for height; `max(0, ...)` handles disjoint rectangles automatically.'],
 '两张的面积相加后，重叠部分被算了两次。分别取较小的终点减去较大的起点，结果至少取 0，得到交叠宽高。减掉一次交叠面积。样例是 12 + 12 − 2 × 2。|Adding the areas counts the overlap twice. On each axis subtract the larger start from the smaller end and clamp to zero. Multiply these lengths to obtain the overlap and subtract it once. The sample gives 12 + 12 − 2 × 2.',
 `a, b, c, d = map(int, input().split())
e, f, g, h = map(int, input().split())
w = max(0, min(c, g) - max(a, e))
height = max(0, min(d, h) - max(b, f))
area = (c - a) * (d - b) + (g - e) * (h - f)
print(area - w * height)`,{sample:'每张海报的面积都是 12。重叠处宽 2、高 2，这 4 个单位的面积只算一次，所以总面积是 20。|Each poster covers 12 squares. The overlap is 2 by 2. Counting those four squares just once gives a total of 20.'});

P('colors','间隔排列|Separated letters',
 '构造一个长度为 n 的字符串，只含 A 和 B。必须有恰好 k 个 A，且任何两个 A 都不能相邻。保证有解。|Construct a length-n string of A and B containing exactly k A’s with no two A’s adjacent. A solution always exists.',
 '- 输入：一行两个整数 `n k`\n- 范围：1 ≤ n ≤ 100000，0 ≤ k ≤ (n + 1) // 2\n- 输出：任意一个长度为 `n`、恰有 `k` 个互不相邻的 `A`（其余为 `B`）的字符串|- Input: one line with two integers `n k`\n- Constraints: 1 ≤ n ≤ 100000, 0 ≤ k ≤ (n + 1) // 2\n- Output: any length-`n` string of `A` and `B` with exactly `k` non-adjacent `A`’s',
 [['6 2','BABABB'],['1 0','B'],['1 1','A'],['5 3','ABABA'],['4 2','ABAB'],['10 0','BBBBBBBBBB'],['9 2','ABABBBBBB']],
 ['最紧凑的无相邻放法是从开头每隔一位放一个 `A`（如 `n = 5, k = 3` 对应 `ABABA`），这个模式对所有合法的 `k` 都适用。|The tightest non-adjacent layout places `A` at every other position from the start (such as `ABABA` for `n = 5, k = 3`), and it works for every valid `k`.', '先建长度为 `n`、全为 `B` 的列表，再把前 `k` 个偶数下标 `2 * i`（`i = 0..k-1`）改成 `A`；因 `k ≤ (n + 1) // 2`，最大下标 `2*(k-1)` 不会越界。|Start with a length-`n` list of `"B"` and set even indices `2 * i` (`i = 0..k-1`) to `"A"`. Since `k ≤ (n + 1) // 2`, the largest index `2*(k-1)` stays within bounds.'],
 '从下标 0 开始每隔一位放一个 A，剩下都用 B。相邻 A 的下标差为 2。k 大于零时最大下标 2(k−1) 至多为 n−1，k 为零时循环为空。|Place A’s every other position from index zero, filling the rest with B. Consecutive A indices differ by two. For positive k the largest index 2(k−1) is at most n−1; for zero the loop is empty.',
 `n, k = map(int, input().split())
row = ["B"] * n
for i in range(k):
    row[2 * i] = "A"
print("".join(row))`,{validator:'colors',sample:'两个 A 在第 2 和第 4 位，中间隔着一个 B。其他合法的排列也会通过。|The A’s at positions 2 and 4 have a B between them. Other valid arrangements are accepted too.'});

P('arrange','相邻的数|Adjacent numbers',
 '把 1 到 n 每个整数恰好使用一次，排成一行。相邻两数的差的绝对值必须大于 1。|Write the integers 1 through n in a row, using each exactly once. Every neighboring pair must have absolute difference greater than one.',
 '- 输入：一行一个整数 `n`\n- 范围：4 ≤ n ≤ 10000\n- 输出：一行 `n` 个空格隔开的整数，为 1 到 `n` 的任意合法排列|- Input: one line with a single integer `n`\n- Constraints: 4 ≤ n ≤ 10000\n- Output: any valid permutation of 1 through `n` on one space-separated line',
 [['5','1 3 5 2 4'],['4','2 4 1 3'],['6','2 4 6 1 3 5'],['7','2 4 6 1 3 5 7'],['10','2 4 6 8 10 1 3 5 7 9']],
 ['把 1 到 n 分成偶数和奇数两组并各自递增排列，组内相邻两数差值恒为 2，只需保证两组交界处的差也大于 1。|Split 1 through n into ascending evens and ascending odds: internal gaps are all 2 (> 1), so only the seam between the two groups needs a gap > 1.', '把偶数放前面、奇数放后面（`2, 4, ..., 1, 3, ...`）；因为 `n ≥ 4`，最后一个偶数至少为 4，与紧跟的 1 相差至少 3（先奇后偶在 `n = 4` 时会让 3 和 2 相邻）。|Put evens before odds (`2, 4, ..., 1, 3, ...`). Since `n ≥ 4`, the last even is at least 4 and differs from the following 1 by at least 3 (odds first fails at `n = 4` where 3 meets 2).'],
 '先输出所有偶数，再输出所有奇数。每组内部差为 2。n ≥ 4，最后的偶数与紧跟的 1 至少相差 3。每个整数恰好属于一组。`range(2, n+1, 2)` 从 2 开始每次加 2，停在超过 n 之前。|Print increasing evens then increasing odds. Each internal gap is two. For n ≥ 4, the final even and the following 1 differ by at least three. Each integer belongs to one group. `range(2, n+1, 2)` starts at 2 and steps by two through n.',
 `n = int(input())
a = list(range(2, n + 1, 2))
a.extend(range(1, n + 1, 2))
print(" ".join(map(str, a)))`,{validator:'arrange',sample:'相邻两数的差的绝对值依次是 2、2、3、2，都大于 1。|The absolute differences between neighbors are 2, 2, 3 and 2. All four exceed 1.'});

P('largepairs','两张卡片：扩大规模|Two cards at scale', pairRules,
 '- 输入：第 1 行 `n t`；第 2 行 `n` 个整数\n- 范围：1 ≤ n ≤ 200000，卡片数值和 t 均在 −10⁹ 到 10⁹ 之间\n- 输出：一个整数，表示和为 `t` 的不同位置对数|- Input: line 1 has `n t`; line 2 has `n` integers\n- Constraints: 1 ≤ n ≤ 200000, card values and t are between −10⁹ and 10⁹\n- Output: one integer, the number of index pairs summing to `t`',
 [['6 0\n1 -1 0 0 1 -1',5],...pairTests,['8000 0\n'+'0 '.repeat(7999)+'0',31996000]],
 ['数据扩大到 200000 后不能用两层循环；扫描到值 `x` 时，能与它凑成 `t` 的搭档唯一确定为 `t - x`，只需知道 `t - x` 此前出现了几次。|At n = 200,000, nested loops are too slow. For each value `x`, its only matching partner is `t - x`, so track how many times each value has appeared earlier.', '维护频数字典 `freq`：读到 `x` 时先将 `freq.get(t - x, 0)` 加入答案，再把 `freq[x]` 加 1；先查后加可避免自配并让每对只算一次。|Keep a frequency dictionary `freq`: for each `x`, add `freq.get(t - x, 0)` to the total before incrementing `freq[x]`. Querying before inserting prevents self-pairs and counts each pair once.'],
 '读到 x 时，从频数字典中找到 t−x 之前出现的次数，每次贡献一对。先查后加，避免自配。每对都在较晚的一张卡出现时数过一次。平均 O(n) 时间。请自己比较它和第 2 章的程序在小数据上的结果。|For each x, count earlier appearances of t−x using a frequency dictionary. Each supplies one pair. Ask before adding x to avoid self-pairs. Every pair is counted at its later card, in O(n) expected time. Compare against Chapter 2 on small inputs.',
 `n, t = map(int, input().split())
freq = {}
total = 0
for x in map(int, input().split()):
    total += freq.get(t - x, 0)
    freq[x] = freq.get(x, 0) + 1
print(total)`,{sample:'两个 1 各能与两个 −1 配对，得到四对。两个 0 还能配成一对。|Each 1 pairs with either −1, giving four pairs. The two zeroes form one more pair.'});

P('total','所有连续段的总和|Total of segment sums',
 '对于给出的列表，求每一个非空连续段的元素和，再将所有这些和加起来。不同位置的连续段分别计算。|Find the sum of every nonempty contiguous segment of the list. Add all these sums together. Segments at different positions count separately.',
 '- 输入：第 1 行 `n`；第 2 行 `n` 个整数\n- 范围：1 ≤ n ≤ 100000，每个整数在 −10⁶ 到 10⁶ 之间\n- 输出：一个整数，表示所有非空连续段元素和的总和|- Input: line 1 has `n`; line 2 has `n` integers\n- Constraints: 1 ≤ n ≤ 100000, values between −10⁶ and 10⁶\n- Output: one integer, the sum of all nonempty contiguous segment sums',
 [['3\n1 2 3',20],['1\n-7',-7],['2\n1 -1',0],['4\n1 1 1 1',20],['3\n-1 0 8',21],['5\n0 0 2 0 0',18]],
 ['不要枚举所有连续段，改按每个元素被包含的次数来累加贡献：凡是左端 ≤ `i` 且右端 ≥ `i` 的连续段都会包含 `a[i]`。|Instead of enumerating segments, sum each element’s contribution: every segment starting at or before `i` and ending at or after `i` includes `a[i]`.', '对 0-based 下标 `i`，左端有 `i + 1` 种选法（`0..i`），右端有 `n - i` 种选法（`i..n-1`），因此 `a[i]` 共贡献 `a[i] * (i + 1) * (n - i)`，一次遍历即可求总和。|For 0-based index `i`, there are `i + 1` left ends (`0..i`) and `n - i` right ends (`i..n-1`), so `a[i]` contributes `a[i] * (i + 1) * (n - i)` in one O(n) pass.'],
 '下标 i 左边连自己共 i+1 个可选左端，右边连自己共 n−i 个可选右端。每段里它恰好出现一次，因此这一项的贡献是它的值乘以两边的选法数。加完所有位置就得到总和，只需 O(n)。|Index i permits i+1 left endpoints and n−i right endpoints, including itself. It appears once in each such segment. Multiply its value by the two choice counts and add contributions across positions in O(n).',
 `n = int(input())
a = list(map(int, input().split()))
result = 0
for i in range(n):
    result += a[i] * (i + 1) * (n - i)
print(result)`,{sample:'长度为 1 的三段分别贡献 1、2、3；长度为 2 的两段贡献 3 和 5；全段贡献 6。合计 20。|The one-item segments contribute 1, 2 and 3. The two-item segments contribute 3 and 5. The whole list contributes 6, for 20 in total.'});
