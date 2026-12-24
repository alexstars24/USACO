// These are independent archive problems. No lesson introduces their method.
import {P} from './model.js';

function mixed(id,official,season,title,statement,io,cases,sample,hints,explain,solution){
  P(id,title,statement,io,cases,hints,explain,solution,{mixed:true,official,season,sample});
}
const alphabet='abcdefghijklmnopqrstuvwxyz';

mixed('uddered',1083,'2021 年 1 月|January 2021','Uddered but not Herd',
 '一头牛反复从头到尾唱同一串字母。每一遍都把 26 个小写英文字母各唱一次，顺序由题目给出。\n\n你只听到了其中一些字母，记下了它们出现的先后顺序。中间可以漏听任意多个字母。她最少唱了几遍完整的字母表？|A cow sings the same alphabet from start to finish, possibly many times. Each performance includes all 26 lowercase letters exactly once, in a given order.\n\nYou heard some of the letters in the order she sang them. You may have missed any number of letters. What is the fewest complete performances that could account for your record?',
 '- 输入：第 1 行是 26 个小写字母的排列（牛的字母表）；第 2 行是听到的字母串\n- 范围：听到的字母串为小写字母，长度 1 到 1000\n- 输出：一个整数，表示最少唱的完整遍数|- Input: line 1 is a permutation of the 26 lowercase letters (the cow’s alphabet); line 2 is the heard string\n- Constraints: the heard string has length 1 to 1,000 (lowercase letters)\n- Output: one integer, the fewest complete performances',
 [['bacdefghijklmnopqrstuvwxyz\nbaabc',3],[alphabet+'\nz',1],[alphabet+'\nacez',1],[alphabet+'\nppp',3],['zyxwvutsrqponmlkjihgfedcba\nzya',1],['zyxwvutsrqponmlkjihgfedcba\nacb',2],[alphabet+'\nzaaz',3],[alphabet+'\n'+'c'.repeat(1000),1000]],
 '这里每一遍先唱 `b`，再唱 `a`。可能听到的三段分别是 `ba`、`a` 和 `bc`。|Here each performance starts with `b` then `a`. One possible record is `ba` from the first, `a` from the second and `bc` from the third.',
 ['相邻听到的两个字母能否来自同一遍，只看它们在给定字母表里的顺序：后者严格在右边就能留在同一遍，后者位置小于或等于前者就必须开始新的一遍。|Whether two consecutive heard letters fit in one performance depends only on their order in the given alphabet: strictly farther right stays in the same pass, while equal or earlier forces a new pass.',
  '从 `passes = 1` 和首字母位置 `previous = alphabet.index(heard[0])` 开始扫描剩余字母；每当 `alphabet.index(letter) <= previous` 就把 `passes` 加 1，并更新 `previous`。|Start with `passes = 1` and `previous = alphabet.index(heard[0])`, then scan the rest: increment `passes` whenever `alphabet.index(letter) <= previous`, and update `previous` each step.'],
 '**从第一声开始** 至少听到了一个字母。它可以出现在第一遍的任何位置，因为你可能没听到前面的部分。先记一遍。\n\n**必须换一遍的条件** 样例中 `b` 在下标 0，`a` 在下标 1。先听到 `ba` 可以在同一遍。再听到 `a` 时，唯一的 `a` 已经唱过了。接着听到 `b`，它也已经唱过了。两次都必须开始新的一遍。\n\n**为什么计数恰好最优** 只有当下一个位置小于或等于刚才的位置时，我们才换一遍。这个界限无法避免。其余相邻字母的位置严格向右，整段都能在同一遍中依次听到，所以这些遍数也确实够用。\n\n每个字母用 `index` 在给定的 26 个字母中找位置。每次至多看 26 个字符。若听到 m 个字母，总时间为 O(m)。|**Start with the first sound** The record is nonempty. Its first letter can occur anywhere in the first performance because you may have missed the beginning. Start the count at one.\n\n**When a new performance is required** In the sample, `b` is at index 0 and `a` at 1. You can hear `ba` in one performance. To hear another `a` you must start a new one. The following `b` is already behind you, so you must start again.\n\n**Why the count is minimal** You need a new performance whenever the next position is smaller or equal. Every such break is necessary. Between breaks all positions increase, so the entire stretch fits in one performance. That proves the count is also enough.\n\nUse `index` to find each letter in the given order. Each lookup examines at most 26 letters. For a record of length m the time is O(m).',
 `alphabet = input()
heard = input()
passes = 1
previous = alphabet.index(heard[0])
for letter in heard[1:]:
    current = alphabet.index(letter)
    if current <= previous:
        passes += 1
    previous = current
print(passes)`);

mixed('abcs',1059,'2020 年 12 月|December 2020','Do You Know Your ABCs?',
 '三个正整数满足 `A ≤ B ≤ C`。有人把 `A`、`B`、`C`、`A+B`、`A+C`、`B+C` 和 `A+B+C` 写下来，打乱了顺序。相同的数会保留多份。找出原来的三个数。|Three positive integers satisfy `A ≤ B ≤ C`. Someone wrote down `A`, `B`, `C`, `A+B`, `A+C`, `B+C` and `A+B+C`, then shuffled the seven entries. Repeated values are kept. Recover the original three numbers.',
 '- 输入：一行 7 个正整数（打乱后的七项）\n- 范围：每个整数在 1 到 10⁹ 之间，保证有唯一解\n- 输出：一行三个空格隔开的整数，按顺序为 `A B C`|- Input: one line with 7 positive integers (the shuffled entries)\n- Constraints: each integer is between 1 and 10⁹; unique answer guaranteed\n- Output: `A B C` in order on one space-separated line',
 [['13 3 5 15 2 12 10','2 3 10'],['2 1 3 2 1 2 1','1 1 1'],['9 3 6 12 6 3 9','3 3 6'],['9 6 5 10 4 1 5','1 4 5'],['18 6 12 12 6 6 12','6 6 6'],['999999999 2 1000000000 1 999999998 3 999999997','1 2 999999997'],['12 5 9 3 7 2 10','2 3 7']],
 '选 `2 3 10` 时，两两之和是 5、12、13，三个数的总和是 15。|For `2 3 10`, the pair sums are 5, 12 and 13. The total is 15.',
 ['因为 `A, B, C` 均为正整数且 `A ≤ B ≤ C`，七个数里最大的必然是总和 `A + B + C`，最小的两个必然是 `A` 和 `B`（最小的两数之和 `A + B` 严格大于 `B`）。|Because `A, B, C` are positive with `A ≤ B ≤ C`, the largest entry is always `A + B + C`, and the two smallest are always `A` and `B` (since `A + B > B`).',
  '将七个数升序排序后取 `a = numbers[0]`、`b = numbers[1]`，再算出 `c = numbers[-1] - a - b`；不要直接把 `numbers[2]` 当作 `C`，因为它可能是 `A + B`。|Sort the seven numbers, take `a = numbers[0]` and `b = numbers[1]`, and compute `c = numbers[-1] - a - b`; do not use `numbers[2]` as `C`, since it can be `A + B`.'],
 '**先检查一个常见误区** 直接取最小的三个数会出错：样例从小到大以 2、3、5 开始，但 5 是 2+3，真正的 C 是 10。\n\n**前两项必然是 A 和 B** 最小的两数之和是 A+B。由于 A 是正数，A+B 严格大于 B。因此所有和都排在 B 之后。排好序后，前两个值就是 A、B。它们相等时也要保留两份。\n\n**由总和反推 C** 在任意两数之和上再加剩下的正数，结果都会更大。最大值只能是总和。减掉已知的 A 和 B，样例就是 `15 − 2 − 3 = 10`。\n\n总共只有七个数。即使数值变大，排序的元素个数也不变。|**Checking a tempting pitfall** Taking the three smallest numbers fails: in the sample they are 2, 3 and 5, but 5 is 2+3 while the real C is 10.\n\n**Why the first two are always A and B** The smallest pair sum is A+B. Since A is positive, A+B is strictly greater than B. All sums therefore come after B. The first two sorted values are A and B, even when they are equal. Keep both copies.\n\n**Recovering C from the total** Adding the remaining positive number makes any pair sum larger. The greatest entry must be the total. Subtract A and B. In the sample, `15 − 2 − 3 = 10`.\n\nThere are always seven entries. The number of items to sort stays fixed even when their values grow.',
 `numbers = list(map(int, input().split()))
numbers.sort()
a = numbers[0]
b = numbers[1]
c = numbers[-1] - a - b
print(a, b, c)`);

mixed('liars',1228,'2022 年美国公开赛|2022 US Open','Counting Liars',
 '一头牛藏在数轴上的某处，位置记作 x。每位目击者给出一句话。`L p` 表示 x 至多是 p，`G p` 表示 x 至少是 p。所有人说的是同一个位置。最少有多少人说错了？|A cow is hiding at a point x on a number line. Each witness makes one claim. `L p` means x is at most p. `G p` means x is at least p. All claims concern the same point. What is the smallest possible number of false claims?',
 '- 输入：第 1 行 `n`；接下来 `n` 行每行一个字母（`L` 或 `G`）和一个整数 `p`\n- 范围：1 ≤ n ≤ 1000，0 ≤ p ≤ 10⁹\n- 输出：一个整数，表示最少说错的人数|- Input: line 1 has `n`; each of the next `n` lines has a letter (`L` or `G`) and an integer `p`\n- Constraints: 1 ≤ n ≤ 1000, 0 ≤ p ≤ 10⁹\n- Output: one integer, the minimum number of false claims',
 [['4\nG 5\nL 5\nL 3\nG 2',1],['1\nG 1000000000',0],['3\nL 0\nG 0\nL 0',0],['4\nL 2\nL 2\nG 3\nG 3',2],['3\nL 12\nG 8\nG 12',0],['4\nG 12\nL 2\nL 11\nG 10',2],['5\nL 1\nL 2\nL 3\nL 4\nL 5',0],['5\nG 8\nL 4\nL 5\nG 5\nG 7',2]],
 '若 x 是 5，只有 `L 3` 不成立。`G 5` 和 `L 3` 无法同时成立，所以答案至少是 1。|At x = 5, only `L 3` is false. Since `G 5` and `L 3` cannot both hold, at least one claim must be false.',
 ['把 `x` 从两个相邻输入值之间滑到边界上的某个输入值时，因为 `L` 和 `G` 都允许相等，原本正确的说法一条也不会变错，所以最优位置一定在输入给出的 `p` 值中。|Sliding `x` from between two listed numbers to an adjacent input value never breaks any true `L` or `G` claim (both allow equality), so an optimal `x` always lies among the given `p` values.',
  '把每个输入值 `p` 依次当作候选 `x`，遍历全部 `n` 条说法统计错误数：`L p` 仅在 `x > p` 时为错，`G p` 仅在 `x < p` 时为错，取最小错误数即可（复杂度 O(n²)）。|Test every input value `p` as candidate `x` and count false claims across all `n` statements: `L p` fails only when `x > p`, `G p` fails only when `x < p`, taking the minimum in O(n²).'],
 '**先试一个位置** 若 x 是 4，`G 5` 和 `L 3` 都错。移到 5 后，`G 5` 变对，`L 5` 仍然成立。判断说错要用严格的 `x < p` 或 `x > p`。\n\n**只需检查输入给出的位置** 取任何没有列出的位置，往右移到第一个列出的数。途中没跨过任何界限。到了界限处，允许相等，所以原来正确的说法仍然正确。\n\n如果右边没有列出的数，往左移到最大的数，道理相同。因此总有一个最优位置等于某人给出的数。\n\n把每个人给出的数依次当作 x。对每个 x 重新从零统计，取最少的错误数。最多检查 `1000 × 1000` 条说法，时间 O(n²)。|**Try one position** At x = 4, both `G 5` and `L 3` are false. At 5, `G 5` becomes true and `L 5` stays true. The tests for a false claim must be strict: `x < p` or `x > p`.\n\n**Only listed coordinates need to be tested** Start at any unlisted position. Slide right to the first listed value. You cross no boundary on the way. At the boundary, equality is allowed, so every previously true claim still holds.\n\nIf there is no listed value to the right, slide left to the largest one instead. The same reasoning applies. Some optimal position must therefore be a value from the input.\n\nTry each reported value as x. Restart the count at zero for each candidate and keep the smallest count. At most `1000 × 1000` claims are checked, taking O(n²) time.',
 `n = int(input())
claims = []
for i in range(n):
    side, value = input().split()
    claims.append((side, int(value)))

best = n
for _, x in claims:
    wrong = 0
    for side, p in claims:
        if side == "L" and x > p:
            wrong += 1
        if side == "G" and x < p:
            wrong += 1
    best = min(best, wrong)
print(best)`);

mixed('hungry',1299,'2023 年 2 月|February 2023','Hungry Cow',
 '第一天早晨送货前，仓库是空的。有些早晨会送来干草。每天晚上，仓库里只要有干草，牛就吃掉一捆。剩余的干草会留到以后。\n\n从第 1 天到第 T 天（含当天），牛一共吃了多少捆？|The barn starts empty before the first morning. Hay arrives on certain mornings. Each evening the cow eats one bale if any remain. Leftover hay stays in the barn.\n\nHow many bales does she eat from day 1 through day T, including both days?',
 '- 输入：第 1 行 `n T`；接下来 `n` 行每行两个整数 `d b`，表示第 `d` 天早晨送来 `b` 捆干草\n- 范围：1 ≤ n ≤ 100000，1 ≤ T ≤ 10¹⁴，1 ≤ d ≤ T 且日期严格递增，1 ≤ b ≤ 10⁹\n- 输出：一个整数，表示第 1 天到第 `T` 天共吃掉的干草捆数|- Input: line 1 has `n T`; each of the next `n` lines has delivery day `d` and bale count `b`\n- Constraints: 1 ≤ n ≤ 100,000, 1 ≤ T ≤ 10¹⁴, 1 ≤ d ≤ T (strictly increasing), 1 ≤ b ≤ 10⁹\n- Output: one integer, the total bales eaten from day 1 through day `T`',
 [['3 9\n2 3\n4 2\n8 5',7],['1 1\n1 8',1],['1 100000000000000\n100000000000000 5',1],['2 9\n1 4\n2 3',7],['2 7\n1 4\n5 3',7],['3 13\n3 1\n7 1\n12 20',4],['3 100000000000000\n1 1000000000\n2 1000000000\n3 1000000000',3000000000]],
 '样例中，牛在第 2 到第 6 天每天吃一捆。第 7 天没有干草。第 8、9 天各吃一捆。|In the sample the cow eats on days 2 through 6. She has no hay on day 7. She eats again on days 8 and 9.',
 ['总天数 `T` 高达 10¹⁴，不能逐天模拟；在相邻两次送货之间没有新草入库，可以一次性算出整段空档期吃掉的捆数 `min(stock, 晚餐数)`。|Since `T` reaches 10¹⁴, avoid day-by-day simulation; between consecutive deliveries no hay arrives, so settle each entire gap at once with `min(stock, dinners)`.',
  '维护上次送货日 `start`（初值 1）和存量 `stock`（初值 0）：到第 `day` 天早晨共过了 `day - start` 顿晚餐，先扣减消耗再加新草；循环结束后单独结算最后一段 `T - start + 1` 顿晚餐（含第 `T` 天）。|Track `start` (initially 1) and `stock` (initially 0): before `day`, `day - start` dinners pass, so eat `min(stock, day - start)` bales before adding `bales`; after the loop, settle the final `T - start + 1` dinners through day `T`.'],
 '**先用小例子** 第 2 天早晨有 3 捆，第 4 天早晨再送货。这之前只有第 2、3 天两顿晚饭。牛吃了 2 捆，还剩 1 捆。第 4 天的 2 捆到货后，一共有 3 捆。\n\n**把这段时间一次算完** 假设上次送完货是第 `start` 天，仓库有 `stock` 捆。到第 d 天早晨，过去了 `d − start` 顿晚饭。晚饭次数和存量都限制了消耗量，所以吃掉 `min(stock, d − start)` 捆。\n\n先把吃掉的捆数加到答案里，从存量里扣除，再加入今天的货。这样每次更新后，存量都恰好是当天早晨送完货的数量。最初从第 1 天、存量 0 开始。\n\n**结算最后一次送货之后** 最后一个送货日也能吃，第 T 天也能吃。还有 `T − start + 1` 顿晚饭。把这一段单独结算。总共只处理 n 次送货，时间 O(n)，额外空间 O(1)。|**Start small** On the morning of day 2 there are 3 bales. The next delivery is on day 4. Before it arrives there are only two dinners, on days 2 and 3. One bale remains. The delivery of 2 brings the stock to 3.\n\n**Count the whole gap at once** Suppose the last delivery left `stock` bales on day `start`. By the morning of day d, there have been `d − start` dinners. Both the stock and the number of dinners limit consumption, so she has eaten `min(stock, d − start)`.\n\nAdd that amount to the answer, subtract it from the stock and add today’s delivery. The stored quantity now matches the barn just after the new delivery. Begin at day 1 with zero stock.\n\n**After the last delivery** Both its evening and the evening of day T count. That leaves `T − start + 1` dinners. Settle this last gap separately. Processing n deliveries takes O(n) time and O(1) extra space.',
 `n, last_day = map(int, input().split())
start = 1
stock = 0
eaten = 0
for i in range(n):
    day, bales = map(int, input().split())
    meals = min(stock, day - start)
    eaten += meals
    stock = stock - meals + bales
    start = day

eaten += min(stock, last_day - start + 1)
print(eaten)`);

mixed('productive',1397,'2024 年 2 月|February 2024','Maximizing Productivity',
 '一头牛每天按固定计划走访 n 座农场。她会在起床后的第 tᵢ 个时间单位到达第 i 座农场。该农场在时刻 cᵢ 关门。到达时必须**严格早于**关门时间，才算成功访问。\n\n每个问题给出 v 和 s。如果她在时刻 s 起床，能否成功访问至少 v 座农场？每个问题单独考虑。|A cow follows a fixed schedule to visit n farms. She reaches farm i exactly tᵢ time units after waking up. That farm closes at time cᵢ. A visit counts only if she arrives **strictly before** closing.\n\nEach question gives v and s. If she wakes up at time s, can she visit at least v farms in time? Consider each question independently.',
 '- 输入：第 1 行 `n q`；第 2 行 `n` 个关门时间 `cᵢ`；第 3 行 `n` 个用时 `tᵢ`；接下来 `q` 行每行 `v s`\n- 范围：1 ≤ n, q ≤ 200000，1 ≤ v ≤ n，所有时间均为 1 到 10⁶ 的整数\n- 输出：`q` 行，每行输出 `YES` 或 `NO`|- Input: line 1 has `n q`; line 2 has `n` closing times `cᵢ`; line 3 has `n` travel times `tᵢ`; next `q` lines each have `v s`\n- Constraints: 1 ≤ n, q ≤ 200,000, 1 ≤ v ≤ n, all times in 1..10⁶\n- Output: `q` lines, each `YES` or `NO`',
 [['4 4\n10 11 5 9\n4 8 3 3\n2 5\n3 3\n3 2\n1 6','YES\nNO\nYES\nNO'],['1 2\n5\n2\n1 2\n1 3','YES\nNO'],['3 2\n2 3 2\n3 3 8\n1 1\n3 2','NO\nNO'],['3 3\n10 8 9\n4 2 3\n3 5\n2 6\n1 1','YES\nNO\nYES'],['2 2\n1000000 1\n1 1000000\n1 999998\n2 1','YES\nNO'],['4 3\n9 7 15 3\n8 1 8 1\n2 4\n3 3\n4 1','YES\nNO\nNO']],
 '第一个问题中，时刻 5 起床，分别在 9、13、8、8 到达。第一座和第四座还开着。|For the first question, waking at 5 gives arrival times 9, 13, 8 and 8. The first and fourth farms are open on arrival.',
 ['对单座农场 `i`，成功条件 `s + tᵢ < cᵢ` 等价于 `s < cᵢ - tᵢ`；右边的上限 `cᵢ - tᵢ` 只取决于农场本身，与每次询问无关。|For farm `i`, `s + tᵢ < cᵢ` rearranges to `s < cᵢ - tᵢ`, where the threshold `cᵢ - tᵢ` depends only on the farm and stays fixed across queries.',
  '先算出全部 `n` 座农场的 `cᵢ - tᵢ` 并降序排序；每次询问 `(v, s)` 只需 O(1) 判断第 `v` 大的界限是否严格大于 `s`，即 `s < limits[v - 1]`。|Precompute `cᵢ - tᵢ` for all `n` farms and sort descending; then each query `(v, s)` answers YES iff the `v`-th largest threshold strictly exceeds `s`, i.e., `s < limits[v - 1]`.'],
 '**从一座农场开始** 起床时刻加上对应的用时就是到达时刻。把 `s + tᵢ < cᵢ` 两边都减去 tᵢ，得到 `s < cᵢ − tᵢ`。右边只由农场决定，换问题也不变。\n\n**先算好这几个界限** 样例得到 6、3、2、6。降序排成 6、6、3、2。假如 s 是 3，只有前两个界限严格大于 3。排在第三的界限是 3，对应原来的第 2 座农场。到达时刻为 `3 + 8 = 11`，它恰好关门。\n\n**用第 v 大界限一次判断** 如果第 v 大的界限大于 s，它前面的也都大于 s，至少有 v 个选择。否则从第 v 个往后都不行，至多有 v−1 个选择。Python 的第 v 项下标是 `v − 1`。\n\n必须先让同一座农场的两个时间相减，再排序。先排序两行会弄乱对应关系。排序一次，之后每个问题只比较一次，总时间 O(n log n + q)。|**Start with one farm** Wake-up time plus the elapsed time gives arrival. Subtract tᵢ from both sides of `s + tᵢ < cᵢ` to get `s < cᵢ − tᵢ`. The right side depends only on the farm, so it stays the same across questions.\n\n**Compute these limits once** In the sample they are 6, 3, 2 and 6. In descending order: 6, 6, 3, 2. If s is 3, only the first two limits are strictly greater than 3. The third limit, 3, belongs to farm 2 in the input. You arrive at `3 + 8 = 11`, exactly at closing.\n\n**Deciding with a single comparison** If the v-th largest limit exceeds s, every earlier limit does too. You have at least v choices. Otherwise the v-th and all later farms fail. At most v−1 work. In Python, item v has index `v − 1`.\n\nSubtract the two times for each farm before sorting. Sorting the original rows separately would break the pairing. One sort and one comparison per question take O(n log n + q) time.',
 `n, q = map(int, input().split())
closing = list(map(int, input().split()))
travel = list(map(int, input().split()))
limits = []
for i in range(n):
    limits.append(closing[i] - travel[i])
limits.sort(reverse=True)

for i in range(q):
    v, s = map(int, input().split())
    if s < limits[v - 1]:
        print("YES")
    else:
        print("NO")`);

mixed('mex',1492,'2025 年 2 月|February 2025','Making Mexes',
 '一个列表的 **mex** 是没有出现在里面的最小非负整数。非负整数从 0 开始。例如 `[0, 2, 2]` 的 mex 是 1，因为 0 在，1 不在。\n\n一次操作可以把任意一项改成任意非负整数。对于从 0 到 n 的每个目标 i，问使 mex 等于 i 最少要改几次。每个目标都从原列表重新开始。|The **mex** of a list is the smallest nonnegative integer missing from it. Nonnegative integers start at 0. For example, `[0, 2, 2]` has mex 1 because 0 occurs and 1 does not.\n\nOne operation changes any entry to any nonnegative integer. For each target i from 0 to n, find the fewest changes needed to make the mex equal i. Start from the original list for each target.',
 '- 输入：第 1 行 `n`；第 2 行 `n` 个整数\n- 范围：1 ≤ n ≤ 200000，每个整数在 0 到 n 之间\n- 输出：`n + 1` 行，依次为目标 `i = 0, 1, …, n` 的最少修改次数|- Input: line 1 has `n`; line 2 has `n` integers\n- Constraints: 1 ≤ n ≤ 200,000, each integer in 0..n\n- Output: `n + 1` lines, the fewest changes for target `i = 0, 1, …, n` in order',
 [['5\n0 0 3 3 4','2\n0\n1\n2\n2\n2'],['1\n0','1\n0'],['1\n1','0\n1'],['4\n4 4 4 4','0\n1\n2\n3\n4'],['4\n0 1 2 3','1\n1\n1\n1\n0'],['5\n2 2 2 0 5','1\n0\n3\n1\n2\n3'],['6\n1 1 1 3 3 6','0\n3\n1\n2\n2\n3\n4']],
 '样例中想要 mex = 3，可以把两个 3 分别改成 1 和 2。原来的两个 3 都必须改变。|For mex 3 in the sample, change the two copies of 3 to 1 and 2. Both copies must change.',
 ['要让 mex 等于 `i`，`0` 到 `i - 1` 必须全部出现，且 `i` 不能出现；设比 `i` 小的数缺 `missing` 种、`i` 出现 `count[i]` 次，则至少需要 `max(missing, count[i])` 次改动。|For mex to equal `i`, every value `0..i-1` must appear and `i` must be absent; with `missing` absent values below `i` and `count[i]` copies of `i`, at least `max(missing, count[i])` edits are required.',
  '把一个 `i` 改成缺失值能同时消去 `i` 并补齐缺失，且总长度 `n ≥ i` 保证总有足够多余位置可改，因此答案恰好是 `max(missing, count[i])`；按 `i = 0..n` 顺序扫描并同步维护 `missing` 即可。|Changing an `i` into a missing value does both jobs at once, and `n ≥ i` guarantees enough spare slots when `missing > count[i]`, so the answer is exactly `max(missing, count[i])`; scan `i = 0..n` while updating `missing`.'],
 '**把目标说完整** 要让 mex 等于 i，`0` 到 `i−1` 每个都要有，i 则一个也不能有。比 i 大的数不影响答案。先数出原列表中每个数出现的次数。\n\n**最少改动次数的下界** 设比 i 小的数里缺少 m 种，i 出现 c 次。每次至多补一种，至少要 m 次。每个 i 都得改，至少还要满足 c 这个下限。把一个 i 改成缺少的数能同时完成两件事，所以先试两个下限中较大的那个。\n\n**当 c ≥ m** 用 m 个 i 补齐缺少的数。其余的 i 都改成 i+1。共 c 次。样例的 i = 3 正好是两边都等于 2。\n\n**当 c < m，先看一个例子** 样例是 `[0, 0, 3, 3, 4]`。目标为 4 时，缺 1 和 2，却只有一个 4 可改。把 4 改成 1，再把多出来的一个 0 改成 2。结果是 `[0, 2, 3, 3, 1]`，恰好缺 4。\n\n**总有足够的多余位置可改** 先用完 c 个 i，还缺 `m−c` 种。假设还缺 2 种，就只需保护已经有的 `i−2` 种各一份。列表至少有 i 个位置，至少还有 2 个能改。\n\n同样地，若还缺 r 种，保护 `i−r` 个位置就够了。至少还有 r 个位置可以改，正好能补齐这 r 种数。总共改了 `c + (m−c) = m` 次。\n\n**一次遍历求出全部答案** 处理 i 时，`missing` 只数比 i 小的缺失值。先输出 `max(missing, count[i])`。若 i 本身没出现，它才会成为下一个目标缺少的数。这样只需走两遍，时间和空间都是 O(n)。|**Spell out the target** For mex i, each value from 0 to i−1 must occur, and i must be absent. Larger values do not matter. First count how many copies of each value occur in the original list.\n\n**Lower bound on edits** Suppose m smaller values are missing and i occurs c times. Each edit supplies at most one missing value, so we need at least m edits. Removing every i requires at least c. Changing an i into a missing value does both jobs, so try the larger of the two bounds.\n\n**When c ≥ m** Use m copies of i to fill the gaps. Change all remaining copies of i to i+1. That takes c edits. For i = 3 in the sample, both counts are 2.\n\n**When c < m, try the sample** The list is `[0, 0, 3, 3, 4]`. For target 4 we lack 1 and 2 but have just one 4 to change. Turn the 4 into a 1. Then turn a spare 0 into a 2. The result `[0, 2, 3, 3, 1]` has mex 4.\n\n**Why spare slots always exist** After using all c copies of i, we still lack `m−c` values. Suppose we lack two. We only need to protect one copy of each of the `i−2` smaller values already present. The list has at least i slots, so at least two slots are free to change.\n\nThe same reasoning works for any number r of remaining gaps. Protect `i−r` slots. That leaves at least r slots free, enough to fill all r gaps. In total we made `c + (m−c) = m` edits.\n\n**Produce every answer in one pass** At target i, `missing` counts only absent values below i. First print `max(missing, count[i])`. If i was absent, add it to the missing values for the next target. Two passes use O(n) time and space.',
 `n = int(input())
values = list(map(int, input().split()))
count = [0] * (n + 1)
for value in values:
    count[value] += 1

missing = 0
for i in range(n + 1):
    print(max(missing, count[i]))
    if count[i] == 0:
        missing += 1`);

mixed('stamp-grid',1300,'2023 年 2 月|February 2023','Stamp Grid',
 '一张 n × n 的方格纸最初全白。印章大小为 k × k。印章上的 `*` 会把对应格子涂黑，`.` 则保留该格原来的颜色。黑色无法擦掉。\n\n每次盖章前可以把印章转动任意个 90°，不能翻面。整个印章都要放在纸内，并与格线对齐。可以盖任意次，包括一次也不盖。能否恰好得到指定的黑白图案？|An n × n sheet starts white. A k × k stamp turns each cell marked `*` black. A `.` on the stamp leaves the paper unchanged. Ink cannot be erased.\n\nBefore each use, you can rotate the stamp by any multiple of 90° but cannot flip it over. The whole stamp must fit inside the sheet and align with the grid. Can you make the exact target pattern using any number of impressions, including zero?',
 '- 输入：第 1 行 `T`；每组先跳过空行，再读 `n` 与 `n` 行目标图案，接着 `k` 与 `k` 行印章图案（均由 `*` 和 `.` 组成）\n- 范围：1 ≤ T ≤ 100，1 ≤ k ≤ n ≤ 20\n- 输出：`T` 行，每行输出 `YES` 或 `NO`|- Input: line 1 has `T`; before each case skip blank lines, then read `n` + `n` target rows, then `k` + `k` stamp rows (`*` and `.`)\n- Constraints: 1 ≤ T ≤ 100, 1 ≤ k ≤ n ≤ 20\n- Output: `T` lines, each `YES` or `NO`',
 [['2\n\n2\n*.\n*.\n2\n**\n..\n\n2\n*.\n.*\n2\n**\n..','YES\nNO'],['1\n\n1\n.\n1\n*','YES'],['1\n\n1\n*\n1\n.','NO'],['1\n\n3\n***\n*..\n...\n2\n**\n..','YES'],['1\n\n3\n***\n*..\n..*\n2\n**\n..','NO'],['1\n\n3\n*..\n**.\n.*.\n3\n.**\n**.\n...','YES'],['1\n\n3\n*..\n**.\n.*.\n3\n**.\n.**\n...','NO'],['1\n\n3\n...\n.*.\n...\n3\n*..\n...\n...','NO']],
 '第一组把印章逆时针转 90° 就能盖出左边一列。第二组的两个黑格不共边。|In the first case, a 90° counterclockwise turn prints the left column. The two black cells in the second case share no edge.',
 ['黑色无法擦掉，因此任何会把目标白格涂黑的放法都绝对禁用；相反，所有仅落在目标黑格内的安全放法互不干扰，可以全部盖上。|Ink cannot be erased, so any placement that inks a target white cell is forbidden. Conversely, every placement whose ink lands solely on target black cells is safe and can be applied together.',
  '只保存印章有墨坐标，按 `(i, j) -> (j, k - 1 - i)` 旋转 4 次并枚举所有左上角 `(r, c)`（`0..n-k`），将全部安全放法覆盖到的格子加入集合 `covered`，最后检查 `covered == target`。|Store only inked stamp coordinates, rotate 4 times via `(i, j) -> (j, k - 1 - i)`, try every top-left `(r, c)` in `0..n-k`, add all safe placements into `covered`, and test `covered == target`.'],
 '**先判断一次盖章** 假设印章左上角放在第 r 行、第 c 列。印章上 `(i, j)` 处有墨，纸上 `(r+i, c+j)` 就会变黑。只要有一处本该白，这种放法就永远不能用。\n\n**合并所有安全放法** 安全的放法只会碰黑目标中的黑格。重复盖同一格没有影响，印章的空白也不会擦掉已有的墨。因此可以把所有安全的放法全部盖上去。\n\n**判定可行与无解** 全部盖完若仍有目标黑格是白的，就没有任何安全放法能覆盖它。若每个都盖到了，刚才的盖法本身就是一个方案。\n\n**枚举旋转与位置** 只记有墨的坐标。顺时针转 90° 时，原来第 j 列变到第 j 行，原来第 0 行变到最右边。下标从 0 开始，所以 `(i, j)` 变为 `(j, k−1−i)`。检查四个方向。\n\n每个方向的左上角行列都能从 0 取到 n−k。即使印章边缘是空的，也得让整个方框放得下。每种放法至多看 k² 个格子。每组最多做 `4 × (n−k+1)² × k²` 次落点检查。|**Test one placement** Put the top left of the stamp at row r, column c. Ink at `(i, j)` lands on `(r+i, c+j)`. If even one of those cells should be white, this placement can never be used.\n\n**Combining all safe placements** A safe placement only inks cells that should be black. Inking a black cell again has no effect. A dot cannot erase earlier ink. We can therefore use every safe placement together.\n\n**Deciding feasibility** If a required black cell is still white afterward, no safe placement covers it. If every required cell was covered, the placements we just used give a valid plan.\n\n**List the orientations** Store only inked coordinates. In a clockwise quarter turn, column j becomes row j and the top row goes to the rightmost column. Counting from zero, `(i, j)` becomes `(j, k−1−i)`. Check four orientations.\n\nFor each orientation, the top left row and column can each range from 0 through n−k. The whole square must fit, even with a blank border. There are at most k² inked cells per placement, so each case takes at most `4 × (n−k+1)² × k²` landing checks.',
 `t = int(input())
for case in range(t):
    size = input().strip()
    while not size:
        size = input().strip()
    n = int(size)
    target = set()
    for r in range(n):
        row = input()
        for c in range(n):
            if row[c] == "*":
                target.add((r, c))

    k = int(input())
    ink = []
    for i in range(k):
        row = input()
        for j in range(k):
            if row[j] == "*":
                ink.append((i, j))

    covered = set()
    for turn in range(4):
        for r in range(n - k + 1):
            for c in range(n - k + 1):
                cells = []
                for i, j in ink:
                    cell = (r + i, c + j)
                    if cell not in target:
                        break
                    cells.append(cell)
                if len(cells) == len(ink):
                    covered.update(cells)
        ink = [(j, k - 1 - i) for i, j in ink]

    if covered == target:
        print("YES")
    else:
        print("NO")`);

mixed('lonely',1155,'2021 年 12 月|December 2021','Lonely Photo',
 '一排 n 头牛，每头的品种是 `G` 或 `H`。每张照片包含一段连续的牛，至少三头。如果其中恰好有一头 G，或恰好有一头 H，这张照片就不合要求。\n\n数出不合要求的照片有多少张。只要起点或终点不同，就算不同的照片。|Each of n cows in a row is a `G` or an `H`. A photo contains a consecutive stretch of at least three cows. It is rejected if it contains exactly one G or exactly one H.\n\nCount the rejected photos. Different starting or ending positions give different photos.',
 '- 输入：第 1 行 `n`；第 2 行长度为 `n`、仅含 `G` 和 `H` 的字符串\n- 范围：3 ≤ n ≤ 500000\n- 输出：一个整数（可能超过 32 位整数范围），表示不合要求的照片总数|- Input: line 1 has `n`; line 2 is a length-`n` string of `G` and `H`\n- Constraints: 3 ≤ n ≤ 500,000\n- Output: one integer (may exceed 32-bit signed range), the number of rejected photos',
 [['5\nGGHGG',6],['3\nHGH',1],['6\nGGGGGG',0],['4\nHHGG',2],['5\nGHHHH',3],['7\nGHGHGHG',5],['6\nHHGHHG',7],['4\nHGGH',2]],
 '样例有三张长度 3 的照片、两张长度 4 的照片和一张长度 5 的照片，全部不合要求。|In the sample there are three photos of length 3, two of length 4 and one of length 5. All six are rejected.',
 ['每张被拒照片长度 ≥ 3 且恰有一头“孤独的牛”（本品种唯一），改按这头唯一的牛来分类统计，每张被拒照片恰好被数一次。|Every rejected photo has length ≥ 3 and one lonely cow unique to its breed; counting by that unique cow counts each rejected photo exactly once.',
  '对第 `i` 头牛，向左、向右分别数连续不同品种的牛数 `L` 和 `R`（遇到同品种即停）：该牛在照片内部贡献 `L * R` 张，在左端或右端分别贡献 `max(0, R - 1)` 和 `max(0, L - 1)` 张（保证长度 ≥ 3）。|For cow `i`, count consecutive opposite-breed cows `L` to its left and `R` to its right (stopping at the same breed): cow `i` inside adds `L * R`, and cow `i` at either end adds `max(0, L - 1) + max(0, R - 1)` to keep length ≥ 3.'],
 '**换个数法** 枚举起点和终点，可能要试上千亿次。每张被拒的照片里，恰好有一头牛是自己品种的唯一代表。因为长度至少为 3，另一种牛至少有两头。因此可以按那头唯一的牛来数，每张照片只会数一次。\n\n**固定样例中间的 H** 它左边连着 2 头 G，右边也有 2 头。更一般地，记左边连续的另一品种有 L 头，右边有 R 头。遇到和中间这头同品种的牛就停，否则它就不再是唯一的了。\n\n**两侧都取** 左边取 1 到 L 头，右边取 1 到 R 头。长度至少是 3。左右任意搭配，共 `L × R` 张。样例有 `2 × 2 = 4` 张。\n\n**只取一侧** 左边至少取 2 头才能达到总长度 3。左边可选 2 到 L 头，给出 `max(0, L−1)` 张。右边同理。样例另有 1 + 1 张，合计 6 张。\n\n**向外扫描的线性复杂度** 看任意一段连续相同的牛，例如 `HGGGH` 里的 `GGG`。只有紧挨这段的左 H 和右 H 会走进这段 G。更远的 H 会先遇到另一头 H。因此每个位置最多被成功扫过两次，另加每头牛左右各一次停止检查。总时间 O(n)。|**Change what you count** Trying every pair of endpoints could take over a hundred billion checks. Each rejected photo has just one cow of one breed. Since its length is at least three, there are at least two of the other breed. Count by the unique cow and each photo belongs to exactly one group.\n\n**Fix the middle H in the sample** It has 2 consecutive Gs on either side. In general, call the lengths of the opposite breed immediately to the left and right L and R. Stop at the first cow of the same breed as the chosen cow. Including it would destroy uniqueness.\n\n**Take cows on both sides** Choose 1 through L on the left and 1 through R on the right. The photo already has at least three cows. Any left choice works with any right choice, for `L × R` photos. In the sample that gives `2 × 2 = 4`.\n\n**Take cows on just one side** On the left we need at least two more cows. Choices 2 through L give `max(0, L−1)` photos. The same holds on the right. The sample adds 1 + 1, for 6 in all.\n\n**Why outward scans run in O(n)** Look at a run such as `GGG` in `HGGGH`. Only the two Hs immediately beside it can scan into it. A farther H encounters another H first. Each position is crossed at most twice, plus a stopping check on each side of each cow. Total time is O(n).',
 `n = int(input())
cows = input()
answer = 0
for i in range(n):
    left = 0
    j = i - 1
    while j >= 0 and cows[j] != cows[i]:
        left += 1
        j -= 1
    right = 0
    j = i + 1
    while j < n and cows[j] != cows[i]:
        right += 1
        j += 1
    answer += left * right
    answer += max(0, left - 1)
    answer += max(0, right - 1)
print(answer)`);
