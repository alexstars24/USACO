// These are independent archive problems. No lesson introduces their method.
import {P} from './model.js';

function mixed(id,official,season,title,statement,io,cases,sample,hints,explain,solution){
  P(id,title,statement,io,cases,hints,explain,solution,{mixed:true,official,season,sample});
}
const alphabet='abcdefghijklmnopqrstuvwxyz';

mixed('uddered',1083,'2021 年 1 月|January 2021','Uddered but not Herd',
 '一头牛反复从头到尾唱同一串字母。每一遍都把 26 个小写英文字母各唱一次，顺序由题目给出。\n\n你只听到了其中一些字母，记下了它们出现的先后顺序。中间可以漏听任意多个字母。她最少唱了几遍完整的字母表？|A cow sings the same alphabet from start to finish, possibly many times. Each performance includes all 26 lowercase letters exactly once, in a given order.\n\nYou heard some of the letters in the order she sang them. You may have missed any number of letters. What is the fewest complete performances that could account for your record?',
 '第一行是这头牛的字母表。第二行是听到的字母，长度为 1 到 1000。输出一个整数。|Line one gives the alphabet. Line two gives the letters you heard, a lowercase string of length 1 to 1,000. Print one integer.',
 [['bacdefghijklmnopqrstuvwxyz\nbaabc',3],[alphabet+'\nz',1],[alphabet+'\nacez',1],[alphabet+'\nppp',3],['zyxwvutsrqponmlkjihgfedcba\nzya',1],['zyxwvutsrqponmlkjihgfedcba\nacb',2],[alphabet+'\nzaaz',3],[alphabet+'\n'+'c'.repeat(1000),1000]],
 '这里每一遍先唱 `b`，再唱 `a`。可能听到的三段分别是 `ba`、`a` 和 `bc`。|Here each performance starts with `b` then `a`. One possible record is `ba` from the first, `a` from the second and `bc` from the third.',
 ['先只听相邻两个字母。例如连续听到两个 `a`，可能来自同一遍吗？|Consider just two consecutive letters you heard. Could two copies of `a` come from one performance?',
  '在给定的字母表中找到两个字母的位置。如果第二个还在第一个的右边，是否需要再唱一遍？|Find both letters in the given alphabet. If the second is farther to the right, do you need another performance?'],
 '**从第一声开始。** 至少听到了一个字母。它可以出现在第一遍的任何位置，因为你可能没听到前面的部分。先记一遍。\n\n**什么时候一定换了一遍？** 样例中 `b` 在下标 0，`a` 在下标 1。先听到 `ba` 可以在同一遍。再听到 `a` 时，唯一的 `a` 已经唱过了。接着听到 `b`，它也已经唱过了。两次都必须开始新的一遍。\n\n**这样会不会多算？** 只有当下一个位置小于或等于刚才的位置时，我们才换一遍。这个界限无法避免。其余相邻字母的位置严格向右，整段都能在同一遍中依次听到，所以这些遍数也确实够用。\n\n每个字母用 `index` 在给定的 26 个字母中找位置。每次至多看 26 个字符。若听到 m 个字母，总时间为 O(m)。|**Start with the first sound.** The record is nonempty. Its first letter can occur anywhere in the first performance because you may have missed the beginning. Start the count at one.\n\n**When is another performance unavoidable?** In the sample, `b` is at index 0 and `a` at 1. You can hear `ba` in one performance. To hear another `a` you must start a new one. The following `b` is already behind you, so you must start again.\n\n**Why is the count minimal?** You need a new performance whenever the next position is smaller or equal. Every such break is necessary. Between breaks all positions increase, so the entire stretch fits in one performance. That proves the count is also enough.\n\nUse `index` to find each letter in the given order. Each lookup examines at most 26 letters. For a record of length m the time is O(m).',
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
 '一行七个整数，每个在 1 到 10⁹ 之间。保证有唯一答案。按顺序输出 A、B、C，用空格分隔。|Read seven integers on one line, each between 1 and 10⁹. There is exactly one answer. Print A, B and C in order, separated by spaces.',
 [['13 3 5 15 2 12 10','2 3 10'],['2 1 3 2 1 2 1','1 1 1'],['9 3 6 12 6 3 9','3 3 6'],['9 6 5 10 4 1 5','1 4 5'],['18 6 12 12 6 6 12','6 6 6'],['999999999 2 1000000000 1 999999998 3 999999997','1 2 999999997'],['12 5 9 3 7 2 10','2 3 7']],
 '选 `2 3 10` 时，两两之和是 5、12、13，三个数的总和是 15。|For `2 3 10`, the pair sums are 5, 12 and 13. The total is 15.',
 ['七个数中最大的那个一定代表什么？题目中的哪个词保证了这一点？|Which expression must be the largest entry? What word in the statement guarantees it?',
  '最小的两数之和是 `A+B`。把它和 B 比，再和 C 比，哪一次的大小关系是确定的？|The smallest pair sum is `A+B`. Compare it with B, then with C. Which comparison has a guaranteed outcome?'],
 '**先检查一个猜想。** 能否直接取最小的三个数？样例从小到大以 2、3、5 开始。但 5 是 2+3，真正的 C 是 10。\n\n**前两项为什么可靠？** 最小的两数之和是 A+B。由于 A 是正数，A+B 严格大于 B。因此所有和都排在 B 之后。排好序后，前两个值就是 A、B。它们相等时也要保留两份。\n\n**第三个数从哪里来？** 在任意两数之和上再加剩下的正数，结果都会更大。最大值只能是总和。减掉已知的 A 和 B，样例就是 `15 − 2 − 3 = 10`。\n\n总共只有七个数。即使数值变大，排序的元素个数也不变。|**Test a tempting idea.** Could we take the three smallest numbers? In the sample they are 2, 3 and 5. But 5 is the sum 2+3. The real C is 10.\n\n**Why can we trust the first two?** The smallest pair sum is A+B. Since A is positive, A+B is strictly greater than B. All sums therefore come after B. The first two sorted values are A and B, even when they are equal. Keep both copies.\n\n**Where can we find C?** Adding the remaining positive number makes any pair sum larger. The greatest entry must be the total. Subtract A and B. In the sample, `15 − 2 − 3 = 10`.\n\nThere are always seven entries. The number of items to sort stays fixed even when their values grow.',
 `numbers = list(map(int, input().split()))
numbers.sort()
a = numbers[0]
b = numbers[1]
c = numbers[-1] - a - b
print(a, b, c)`);

mixed('liars',1228,'2022 年美国公开赛|2022 US Open','Counting Liars',
 '一头牛藏在数轴上的某处，位置记作 x。每位目击者给出一句话。`L p` 表示 x 至多是 p，`G p` 表示 x 至少是 p。所有人说的是同一个位置。最少有多少人说错了？|A cow is hiding at a point x on a number line. Each witness makes one claim. `L p` means x is at most p. `G p` means x is at least p. All claims concern the same point. What is the smallest possible number of false claims?',
 '第一行 n（1 到 1000）。接下来 n 行各有一个字母和一个整数 p（0 到 10⁹），中间有空格。输出一个整数。|Read n (1 to 1,000), followed by n lines with a letter and an integer p (0 to 10⁹), separated by a space. Print one integer.',
 [['4\nG 5\nL 5\nL 3\nG 2',1],['1\nG 1000000000',0],['3\nL 0\nG 0\nL 0',0],['4\nL 2\nL 2\nG 3\nG 3',2],['3\nL 12\nG 8\nG 12',0],['4\nG 12\nL 2\nL 11\nG 10',2],['5\nL 1\nL 2\nL 3\nL 4\nL 5',0],['5\nG 8\nL 4\nL 5\nG 5\nG 7',2]],
 '若 x 是 5，只有 `L 3` 不成立。`G 5` 和 `L 3` 无法同时成立，所以答案至少是 1。|At x = 5, only `L 3` is false. Since `G 5` and `L 3` cannot both hold, at least one claim must be false.',
 ['假设你已经知道 x。`L p` 在什么情况下说错？x 恰好等于 p 呢？|Suppose x is known. When is `L p` false? What happens at equality?',
  '如果 x 在两个相邻的已知数之间，把它移到右边那个数，原本正确的说法有哪条会变错？|If x lies between consecutive listed numbers, move it to the right endpoint. Which true claims, if any, become false?'],
 '**先试一个位置。** 若 x 是 4，`G 5` 和 `L 3` 都错。移到 5 后，`G 5` 变对，`L 5` 仍然成立。判断说错要用严格的 `x < p` 或 `x > p`。\n\n**需要试十亿个位置吗？** 取任何没有列出的位置，往右移到第一个列出的数。途中没跨过任何界限。到了界限处，允许相等，所以原来正确的说法仍然正确。\n\n如果右边没有列出的数呢？往左移到最大的数，道理相同。因此总有一个最优位置等于某人给出的数。\n\n把每个人给出的数依次当作 x。对每个 x 重新从零统计，取最少的错误数。最多检查 `1000 × 1000` 条说法，时间 O(n²)。|**Try one position.** At x = 4, both `G 5` and `L 3` are false. At 5, `G 5` becomes true and `L 5` stays true. The tests for a false claim must be strict: `x < p` or `x > p`.\n\n**Must we try a billion positions?** Start at any unlisted position. Slide right to the first listed value. You cross no boundary on the way. At the boundary, equality is allowed, so every previously true claim still holds.\n\nWhat if there is no listed value to the right? Slide left to the largest one instead. The same reasoning applies. Some optimal position must therefore be a value from the input.\n\nTry each reported value as x. Restart the count at zero for each candidate and keep the smallest count. At most `1000 × 1000` claims are checked, taking O(n²) time.',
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
 '第一行 n、T（1 ≤ n ≤ 100000，1 ≤ T ≤ 10¹⁴）。接下来 n 行每行给出送货日期 d（1 到 T）和捆数 b（1 到 10⁹）。日期严格递增。输出吃掉的捆数。|Read n and T (1 ≤ n ≤ 100,000 and 1 ≤ T ≤ 10¹⁴). Each of the next n lines gives a delivery day d (1 to T) and a bale count b (1 to 10⁹). Days are strictly increasing. Print the total eaten.',
 [['3 9\n2 3\n4 2\n8 5',7],['1 1\n1 8',1],['1 100000000000000\n100000000000000 5',1],['2 9\n1 4\n2 3',7],['2 7\n1 4\n5 3',7],['3 13\n3 1\n7 1\n12 20',4],['3 100000000000000\n1 1000000000\n2 1000000000\n3 1000000000',3000000000]],
 '样例中，牛在第 2 到第 6 天每天吃一捆。第 7 天没有干草。第 8、9 天各吃一捆。|In the sample the cow eats on days 2 through 6. She has no hay on day 7. She eats again on days 8 and 9.',
 ['只考虑连续几天没有新干草送到的情况。手里有 3 捆，离下次送货还有 7 顿晚饭。会吃掉多少？|Suppose 3 bales are available and there are 7 dinners until the next delivery. How many bales get eaten?',
  '把上一次送货的当天算进去，把今天的晚餐留给下一段。从第 4 天早晨到第 8 天早晨，一共过了几顿晚餐？|Include the previous delivery day and leave today’s dinner for later. How many dinners pass between the mornings of days 4 and 8?'],
 '**先用小例子。** 第 2 天早晨有 3 捆，第 4 天早晨再送货。这之前只有第 2、3 天两顿晚饭。牛吃了 2 捆，还剩 1 捆。第 4 天的 2 捆到货后，一共有 3 捆。\n\n**把这段时间一次算完。** 假设上次送完货是第 `start` 天，仓库有 `stock` 捆。到第 d 天早晨，过去了 `d − start` 顿晚饭。晚饭次数和存量都限制了消耗量，所以吃掉 `min(stock, d − start)` 捆。\n\n先把吃掉的捆数加到答案里，从存量里扣除，再加入今天的货。这样每次更新后，存量都恰好是当天早晨送完货的数量。最初从第 1 天、存量 0 开始。\n\n**最后一批之后怎么办？** 最后一个送货日也能吃，第 T 天也能吃。还有 `T − start + 1` 顿晚饭。把这一段单独结算。总共只处理 n 次送货，时间 O(n)，额外空间 O(1)。|**Start small.** On the morning of day 2 there are 3 bales. The next delivery is on day 4. Before it arrives there are only two dinners, on days 2 and 3. One bale remains. The delivery of 2 brings the stock to 3.\n\n**Count the whole gap at once.** Suppose the last delivery left `stock` bales on day `start`. By the morning of day d, there have been `d − start` dinners. Both the stock and the number of dinners limit consumption, so she has eaten `min(stock, d − start)`.\n\nAdd that amount to the answer, subtract it from the stock and add today’s delivery. The stored quantity now matches the barn just after the new delivery. Begin at day 1 with zero stock.\n\n**After the last delivery.** Both its evening and the evening of day T count. That leaves `T − start + 1` dinners. Settle this last gap separately. Processing n deliveries takes O(n) time and O(1) extra space.',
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
 '第一行 n、q，各在 1 到 200000 之间。第二行 n 个关门时间，第三行 n 个从起床算起的用时。第 i 个用时对应第 i 座农场。随后 q 行各给出 v、s，1 ≤ v ≤ n。所有时间均为 1 到 10⁶ 的整数。每个问题输出一行 `YES` 或 `NO`。|Read n and q, each from 1 to 200,000. Line two gives the n closing times. Line three gives elapsed times in the same order. Each of the next q lines gives v and s, with 1 ≤ v ≤ n. All times are integers from 1 to 10⁶. Print `YES` or `NO` on its own line for each question.',
 [['4 4\n10 11 5 9\n4 8 3 3\n2 5\n3 3\n3 2\n1 6','YES\nNO\nYES\nNO'],['1 2\n5\n2\n1 2\n1 3','YES\nNO'],['3 2\n2 3 2\n3 3 8\n1 1\n3 2','NO\nNO'],['3 3\n10 8 9\n4 2 3\n3 5\n2 6\n1 1','YES\nNO\nYES'],['2 2\n1000000 1\n1 1000000\n1 999998\n2 1','YES\nNO'],['4 3\n9 7 15 3\n8 1 8 1\n2 4\n3 3\n4 1','YES\nNO\nNO']],
 '第一个问题中，时刻 5 起床，分别在 9、13、8、8 到达。第一座和第四座还开着。|For the first question, waking at 5 gives arrival times 9, 13, 8 and 8. The first and fourth farms are open on arrival.',
 ['只看一座农场。能否把 `s + tᵢ < cᵢ` 改写成只有 s 在左边的式子？|Consider a single farm. Can you rewrite `s + tᵢ < cᵢ` with only s on the left?',
  '如果要有三种选择，按对起床时间的宽松程度从高到低排，第三座能否决定答案？|If you need three options, order the farms from most to least forgiving about a late start. What does the third one tell you?'],
 '**从一座农场开始。** 起床时刻加上对应的用时就是到达时刻。把 `s + tᵢ < cᵢ` 两边都减去 tᵢ，得到 `s < cᵢ − tᵢ`。右边只由农场决定，换问题也不变。\n\n**先算好这几个界限。** 样例得到 6、3、2、6。降序排成 6、6、3、2。假如 s 是 3，只有前两个界限严格大于 3。排在第三的界限是 3，对应原来的第 2 座农场。到达时刻为 `3 + 8 = 11`，它恰好关门。\n\n**一次比较够吗？** 如果第 v 大的界限大于 s，它前面的也都大于 s，至少有 v 个选择。否则从第 v 个往后都不行，至多有 v−1 个选择。Python 的第 v 项下标是 `v − 1`。\n\n必须先让同一座农场的两个时间相减，再排序。先排序两行会弄乱对应关系。排序一次，之后每个问题只比较一次，总时间 O(n log n + q)。|**Start with one farm.** Wake-up time plus the elapsed time gives arrival. Subtract tᵢ from both sides of `s + tᵢ < cᵢ` to get `s < cᵢ − tᵢ`. The right side depends only on the farm, so it stays the same across questions.\n\n**Compute these limits once.** In the sample they are 6, 3, 2 and 6. In descending order: 6, 6, 3, 2. If s is 3, only the first two limits are strictly greater than 3. The third limit, 3, belongs to farm 2 in the input. You arrive at `3 + 8 = 11`, exactly at closing.\n\n**Why is one comparison enough?** If the v-th largest limit exceeds s, every earlier limit does too. You have at least v choices. Otherwise the v-th and all later farms fail. At most v−1 work. In Python, item v has index `v − 1`.\n\nSubtract the two times for each farm before sorting. Sorting the original rows separately would break the pairing. One sort and one comparison per question take O(n log n + q) time.',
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
 '第一行 n（1 到 200000），第二行是 n 个整数，每个在 0 到 n 之间。按 i = 0, 1, …, n 的顺序输出 n+1 行，每行一个答案。|Read n (1 to 200,000), then n integers from 0 to n on the next line. Print n+1 answers, one per line, in order for i = 0, 1, …, n.',
 [['5\n0 0 3 3 4','2\n0\n1\n2\n2\n2'],['1\n0','1\n0'],['1\n1','0\n1'],['4\n4 4 4 4','0\n1\n2\n3\n4'],['4\n0 1 2 3','1\n1\n1\n1\n0'],['5\n2 2 2 0 5','1\n0\n3\n1\n2\n3'],['6\n1 1 1 3 3 6','0\n3\n1\n2\n2\n3\n4']],
 '样例中想要 mex = 3，可以把两个 3 分别改成 1 和 2。原来的两个 3 都必须改变。|For mex 3 in the sample, change the two copies of 3 to 1 and 2. Both copies must change.',
 ['若答案要等于 4，哪些数必须出现？哪一个数一定不能出现？|For mex 4, which numbers must appear and which number must be absent?',
  '如果还缺一个 0，同时必须去掉三个 4，一次改动能不能同时满足两个要求？|If you lack a 0 and need to remove three copies of 4, can one edit do both jobs?'],
 '**把目标说完整。** 要让 mex 等于 i，`0` 到 `i−1` 每个都要有，i 则一个也不能有。比 i 大的数不影响答案。先数出原列表中每个数出现的次数。\n\n**需要几次改动？** 设比 i 小的数里缺少 m 种，i 出现 c 次。每次至多补一种，至少要 m 次。每个 i 都得改，至少还要满足 c 这个下限。把一个 i 改成缺少的数能同时完成两件事，所以先试两个下限中较大的那个。\n\n**当 c ≥ m。** 用 m 个 i 补齐缺少的数。其余的 i 都改成 i+1。共 c 次。样例的 i = 3 正好是两边都等于 2。\n\n**当 c < m，先看一个例子。** 样例是 `[0, 0, 3, 3, 4]`。目标为 4 时，缺 1 和 2，却只有一个 4 可改。把 4 改成 1，再把多出来的一个 0 改成 2。结果是 `[0, 2, 3, 3, 1]`，恰好缺 4。\n\n**总能找到多余的位置吗？** 先用完 c 个 i，还缺 `m−c` 种。假设还缺 2 种，就只需保护已经有的 `i−2` 种各一份。列表至少有 i 个位置，至少还有 2 个能改。\n\n同样地，若还缺 r 种，保护 `i−r` 个位置就够了。至少还有 r 个位置可以改，正好能补齐这 r 种数。总共改了 `c + (m−c) = m` 次。\n\n**怎样一次得到所有答案？** 处理 i 时，`missing` 只数比 i 小的缺失值。先输出 `max(missing, count[i])`。若 i 本身没出现，它才会成为下一个目标缺少的数。这样只需走两遍，时间和空间都是 O(n)。|**Spell out the target.** For mex i, each value from 0 to i−1 must occur, and i must be absent. Larger values do not matter. First count how many copies of each value occur in the original list.\n\n**How many changes are necessary?** Suppose m smaller values are missing and i occurs c times. Each edit supplies at most one missing value, so we need at least m edits. Removing every i requires at least c. Changing an i into a missing value does both jobs, so try the larger of the two bounds.\n\n**When c ≥ m.** Use m copies of i to fill the gaps. Change all remaining copies of i to i+1. That takes c edits. For i = 3 in the sample, both counts are 2.\n\n**When c < m, try the sample.** The list is `[0, 0, 3, 3, 4]`. For target 4 we lack 1 and 2 but have just one 4 to change. Turn the 4 into a 1. Then turn a spare 0 into a 2. The result `[0, 2, 3, 3, 1]` has mex 4.\n\n**Can we always find spare positions?** After using all c copies of i, we still lack `m−c` values. Suppose we lack two. We only need to protect one copy of each of the `i−2` smaller values already present. The list has at least i slots, so at least two slots are free to change.\n\nThe same reasoning works for any number r of remaining gaps. Protect `i−r` slots. That leaves at least r slots free, enough to fill all r gaps. In total we made `c + (m−c) = m` edits.\n\n**Produce every answer in one pass.** At target i, `missing` counts only absent values below i. First print `max(missing, count[i])`. If i was absent, add it to the missing values for the next target. Two passes use O(n) time and space.',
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
 '第一行 T（1 到 100）。读取每组时先跳过空行。接着是 n（1 到 20），再是 n 行目标图案；然后是 k（1 到 n），再是 k 行印章图案。图案由 `*` 和 `.` 组成。目标中的 `.` 表示白色。每组输出 `YES` 或 `NO`，各占一行。|Read T (1 to 100). Skip blank lines before each case. Next come n (1 to 20) and n target rows, then k (1 to n) and k stamp rows. Patterns use `*` and `.`. A dot in the target means white. Print `YES` or `NO` on a separate line per case.',
 [['2\n\n2\n*.\n*.\n2\n**\n..\n\n2\n*.\n.*\n2\n**\n..','YES\nNO'],['1\n\n1\n.\n1\n*','YES'],['1\n\n1\n*\n1\n.','NO'],['1\n\n3\n***\n*..\n...\n2\n**\n..','YES'],['1\n\n3\n***\n*..\n..*\n2\n**\n..','NO'],['1\n\n3\n*..\n**.\n.*.\n3\n.**\n**.\n...','YES'],['1\n\n3\n*..\n**.\n.*.\n3\n**.\n.**\n...','NO'],['1\n\n3\n...\n.*.\n...\n3\n*..\n...\n...','NO']],
 '第一组把印章逆时针转 90° 就能盖出左边一列。第二组的两个黑格不共边。|In the first case, a 90° counterclockwise turn prints the left column. The two black cells in the second case share no edge.',
 ['假设一次盖章会碰黑一个本应为白的格子。剩下的操作能补救吗？|If a placement inks a cell that must stay white, can any later operation repair it?',
  '两次单独使用都安全的盖章，叠在一起会破坏目标吗？有哪些格子可能仍然盖不到？|If two impressions are safe separately, could using both spoil the target? Which cells could still be missing?'],
 '**先判断一次盖章。** 假设印章左上角放在第 r 行、第 c 列。印章上 `(i, j)` 处有墨，纸上 `(r+i, c+j)` 就会变黑。只要有一处本该白，这种放法就永远不能用。\n\n**是否需要挑选顺序？** 安全的放法只会碰黑目标中的黑格。重复盖同一格没有影响，印章的空白也不会擦掉已有的墨。因此可以把所有安全的放法全部盖上去。\n\n**怎样判定不可能？** 全部盖完若仍有目标黑格是白的，就没有任何安全放法能覆盖它。若每个都盖到了，刚才的盖法本身就是一个方案。\n\n**怎样列完所有放法？** 只记有墨的坐标。顺时针转 90° 时，原来第 j 列变到第 j 行，原来第 0 行变到最右边。下标从 0 开始，所以 `(i, j)` 变为 `(j, k−1−i)`。检查四个方向。\n\n每个方向的左上角行列都能从 0 取到 n−k。即使印章边缘是空的，也得让整个方框放得下。每种放法至多看 k² 个格子。每组最多做 `4 × (n−k+1)² × k²` 次落点检查。|**Test one placement.** Put the top left of the stamp at row r, column c. Ink at `(i, j)` lands on `(r+i, c+j)`. If even one of those cells should be white, this placement can never be used.\n\n**Must we choose an order?** A safe placement only inks cells that should be black. Inking a black cell again has no effect. A dot cannot erase earlier ink. We can therefore use every safe placement together.\n\n**How can we prove impossibility?** If a required black cell is still white afterward, no safe placement covers it. If every required cell was covered, the placements we just used give a valid plan.\n\n**List the orientations.** Store only inked coordinates. In a clockwise quarter turn, column j becomes row j and the top row goes to the rightmost column. Counting from zero, `(i, j)` becomes `(j, k−1−i)`. Check four orientations.\n\nFor each orientation, the top left row and column can each range from 0 through n−k. The whole square must fit, even with a blank border. There are at most k² inked cells per placement, so each case takes at most `4 × (n−k+1)² × k²` landing checks.',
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
 '第一行 n（3 到 500000）。第二行是长为 n 的字符串，只有 `G` 和 `H`。输出一个整数，可能超过 32 位整数的范围。|Read n (3 to 500,000), followed by a length-n string containing only `G` and `H` on the next line. Print a single integer. The answer may exceed a signed 32-bit integer.',
 [['5\nGGHGG',6],['3\nHGH',1],['6\nGGGGGG',0],['4\nHHGG',2],['5\nGHHHH',3],['7\nGHGHGHG',5],['6\nHHGHHG',7],['4\nHGGH',2]],
 '样例有三张长度 3 的照片、两张长度 4 的照片和一张长度 5 的照片，全部不合要求。|In the sample there are three photos of length 3, two of length 4 and one of length 5. All six are rejected.',
 ['固定照片里唯一的那头 H。向左和向右扩展时，分别是什么阻止你继续？|Fix the only H in a photo. As you extend to the left or right, what stops you?',
  '按这头牛是否在照片边缘来分情况。两边都取牛时，最短的照片有多长？如果只往一边取呢？|Separate photos where that cow is at an end from those where it is inside. What is the shortest length in each case?'],
 '**换个数法。** 枚举起点和终点，可能要试上千亿次。每张被拒的照片里，恰好有一头牛是自己品种的唯一代表。因为长度至少为 3，另一种牛至少有两头。因此可以按那头唯一的牛来数，每张照片只会数一次。\n\n**固定样例中间的 H。** 它左边连着 2 头 G，右边也有 2 头。更一般地，记左边连续的另一品种有 L 头，右边有 R 头。遇到和中间这头同品种的牛就停，否则它就不再是唯一的了。\n\n**两侧都取。** 左边取 1 到 L 头，右边取 1 到 R 头。长度至少是 3。左右任意搭配，共 `L × R` 张。样例有 `2 × 2 = 4` 张。\n\n**只取一侧。** 左边至少取 2 头才能达到总长度 3。左边可选 2 到 L 头，给出 `max(0, L−1)` 张。右边同理。样例另有 1 + 1 张，合计 6 张。\n\n**为什么逐头向外找也够快？** 看任意一段连续相同的牛，例如 `HGGGH` 里的 `GGG`。只有紧挨这段的左 H 和右 H 会走进这段 G。更远的 H 会先遇到另一头 H。因此每个位置最多被成功扫过两次，另加每头牛左右各一次停止检查。总时间 O(n)。|**Change what you count.** Trying every pair of endpoints could take over a hundred billion checks. Each rejected photo has just one cow of one breed. Since its length is at least three, there are at least two of the other breed. Count by the unique cow and each photo belongs to exactly one group.\n\n**Fix the middle H in the sample.** It has 2 consecutive Gs on either side. In general, call the lengths of the opposite breed immediately to the left and right L and R. Stop at the first cow of the same breed as the chosen cow. Including it would destroy uniqueness.\n\n**Take cows on both sides.** Choose 1 through L on the left and 1 through R on the right. The photo already has at least three cows. Any left choice works with any right choice, for `L × R` photos. In the sample that gives `2 × 2 = 4`.\n\n**Take cows on just one side.** On the left we need at least two more cows. Choices 2 through L give `max(0, L−1)` photos. The same holds on the right. The sample adds 1 + 1, for 6 in all.\n\n**Why are outward scans fast?** Look at a run such as `GGG` in `HGGGH`. Only the two Hs immediately beside it can scan into it. A farther H encounters another H first. Each position is crossed at most twice, plus a stopping check on each side of each cow. Total time is O(n).',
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
