import {extra} from './extra-model.js';

extra(1108, "2021 年 2 月|February 2021",
  "在空方格纸上逐个放入奶牛，每格至多一头。若一头牛的上、下、左、右恰有三个格子有牛，就称它舒适。每放一头，统计当前舒适的牛。|Add cows one by one to an empty grid. A cow is comfortable when exactly three of its four side neighbors are occupied. Count the comfortable cows after each addition.",
  "先读 N（1 到 10⁵），再读 N 行互不重复的坐标 x y（0 到 1000）。每次输出一行。|Read N (1 to 10⁵), then N distinct cells x y with coordinates from 0 to 1000. Print one count per line.",
  [
    ["5\n2 2\n1 2\n2 1\n3 2\n2 3","0\n0\n0\n1\n0"],
    ["1\n0 0","0"],
    ["4\n0 1\n1 0\n2 1\n1 1","0\n0\n0\n1"],
    ["6\n1 1\n2 1\n1 0\n2 0\n1 2\n2 2","0\n0\n0\n0\n1\n2"]
  ],
  "第 4 步，(2,2) 左、下、右有牛。第 5 步上方也有牛，它就不舒适了。|On step four (2,2) has cows to its left, below and right. The fifth cow fills the last gap.",
  "怎样先扣除旧贡献，再加上新贡献？|How could you remove an old contribution before adding its replacement?",
  [
    "给每个已占格存一个数，表示它有几个邻居。新牛以外，只有紧邻它的旧牛会多一个邻居。|Store the number of occupied neighbors at each occupied cell. Only cows next to the newcomer gain a neighbor.",
    "遇到一头旧牛时，若原先是 3 就把总数减一。给它的邻居数加一，再看是否刚好到了 3。|For each such cow, subtract one from the total if its old count was three. Increase the count and add one if it is now three.",
    "碰到的旧牛数量也是新牛的邻居数，最后算上新牛。每步只查四格，无需重扫整个牧场。|The number of cows you visited is the new cow’s count. Include it last. Four lookups per step replace a scan of the whole field."
  ],
  "它不再符合恰好三个的要求，贡献减一。别忘了新牛自己也可能舒适。|It no longer has exactly three neighbors, so subtract one. The new cow itself might also qualify.",
  ["seats = {(2, 5): 7}\nprint(seats[2, 5])","7","两个坐标一起组成字典的键。|The two coordinates form one dictionary key."],
  String.raw`neighbors = {}
total = 0
for _ in range(int(input())):
    x, y = map(int, input().split())
    count = 0
    for cell in [(x-1,y), (x+1,y), (x,y-1), (x,y+1)]:
        if cell in neighbors:
            count += 1
            if neighbors[cell] == 3:
                total -= 1
            neighbors[cell] += 1
            if neighbors[cell] == 3:
                total += 1
    neighbors[x, y] = count
    if count == 3:
        total += 1
    print(total)`);

extra(1277, "2023 年 1 月|January 2023",
  "每次可以删掉首字符或尾字符，也可以将首尾中的一个字符在 M 和 O 之间切换。把字符串变成 MOO 最少要几步？|In one move delete the first or last letter, or flip one of those letters between M and O. What is the minimum number of moves to get MOO?",
  "先读 Q（1 到 100），再读 Q 行只含 M、O 的串，长度 1 到 100。逐行输出答案，无法完成输出 −1。|Read Q (1–100) followed by Q strings of 1–100 letters M or O. Print one answer per string, or −1 if impossible.",
  [
    ["3\nOMOO\nMOM\nMMM","1\n1\n-1"],
    ["2\nO\nMO","-1\n-1"],
    ["2\nOOO\nOOM","1\n2"],
    ["3\nMOO\nMOOOO\nMMOM","0\n2\n2"]
  ],
  "OMOO 删首字母，MOM 改尾字母。MMM 的中间字母改不了。|Drop the first letter of OMOO or flip the last of MOM. The middle M in MMM is out of reach.",
  "只检查中间是 O 的连续三位，还需要改几个端点？|For each consecutive triple centered on O, how many ends need flipping?",
  [
    "从两端删除只能留下连续的一段。最终三位中，中间一位左右各有一位一直保留，所以它从未成为端点。|End deletions leave one continuous piece. The surviving middle letter always has a survivor on each side. It was never an endpoint.",
    "因此中间已经得是 O。选定这样的三位后，先删掉外面所有字符，代价是原长减三。|The center must already be O. Choose such a triple and delete everything outside it for a cost of length minus three.",
    "左边不是 M 就改一次，右边不是 O 也改一次。每个错误都必须改，现在也都能改。取所有候选的最小值。|Flip the left end if it is not M and the right if it is not O. Each wrong end needs one move and both are now accessible. Minimize over triples."
  ],
  "不会。每次只有删除会减少长度，且只少一个字符。|No. Each deletion shortens the string by one and flips preserve length.",
  ["s = \"planet\"\nprint(s[2:5])","ane","取下标 2、3、4，右边界不取。|Take positions 2, 3 and 4. Stop before 5."],
  String.raw`for _ in range(int(input())):
    s = input()
    costs = []
    for i in range(1, len(s)-1):
        if s[i] == 'O':
            cost = len(s)-3
            if s[i-1] != 'M':
                cost += 1
            if s[i+1] != 'O':
                cost += 1
            costs.append(cost)
    print(min(costs) if costs else -1)`);

extra(1107, "2021 年 2 月|February 2021",
  "Bessie 生于牛年。生肖依次是 Ox Tiger Rabbit Dragon Snake Horse Goat Monkey Rooster Dog Pig Rat，然后循环。利用给出的出生关系，求 Elsie 与 Bessie 出生年份之差的绝对值。|Bessie was born in an Ox year. Years cycle through Ox Tiger Rabbit Dragon Snake Horse Goat Monkey Rooster Dog Pig Rat in that order. Find the absolute difference between Elsie’s birth year and Bessie’s.",
  "先读 N（1 到 100）。接下来每行如 Amy born in next Tiger year from Bessie。首名是新牛，末名年份已知。next 或 previous 指严格晚于或早于末名年份的最近指定生肖年。输出一个整数。|Read N (1–100), then N lines like Amy born in next Tiger year from Bessie. The first name is new. The last has a known year. Use the nearest matching animal year strictly after (next) or before (previous) it. Print one integer.",
  [
    ["2\nAmy born in previous Rat year from Bessie\nElsie born in next Tiger year from Amy","1"],
    ["1\nElsie born in previous Ox year from Bessie","12"],
    ["1\nElsie born in next Goat year from Bessie","6"],
    ["2\nSue born in next Ox year from Bessie\nElsie born in previous Rat year from Sue","11"]
  ],
  "Amy 比 Bessie 早一年。之后先到牛年再到虎年，所以 Elsie 晚一年。|Amy is one year earlier. From there the next two years are Ox and Tiger, putting Elsie one year later.",
  "若起点生肖已经匹配，为什么仍须先走一步？|Why must you move at least once even if the starting animal matches?",
  [
    "把 Bessie 的年份记成 0，前一年是 −1。年份除以 12 的余数就是生肖下标，Python 中 −1 % 12 得到 11。|Set Bessie’s year to zero. The preceding year is −1. Its remainder modulo 12 gives the animal index: Python evaluates −1 % 12 as 11.",
    "从句末那头牛出发，按方向先走一年，然后逐年找匹配。十二年内必定遇到一次。|Start at the last cow’s year. Move one year in the stated direction, then keep moving until the animal matches. A full cycle always suffices.",
    "把找到的年份存到句首名字下，后续句子就能用它。最后对 Elsie 的年份取绝对值。|Store this year under the first name for use in later lines. Take the absolute value of Elsie’s year."
  ],
  "向前跨过 0 时会从 Ox 到 Rat。再往前一年是 Pig，对应下标 10。|Counting backward from Ox crosses zero into Rat. One more step gives Pig at index 10.",
  ["print(-2 % 5)","3","除数是正数时，余数从零开始且小于除数。|With a positive divisor the remainder lies between zero and the divisor, excluding the divisor."],
  String.raw`animals = "Ox Tiger Rabbit Dragon Snake Horse Goat Monkey Rooster Dog Pig Rat".split()
year = {"Bessie": 0}
for _ in range(int(input())):
    words = input().split()
    step = 1 if words[3] == "next" else -1
    y = year[words[-1]] + step
    while animals[y % 12] != words[4]:
        y += step
    year[words[0]] = y
print(abs(year["Elsie"]))`);

extra(1084, "2021 年 1 月|January 2021",
  "把所有牛分到非空的组，每头恰好用一次，允许重新排列。第一组的编号之和须为偶数，第二组为奇数，此后交替。最多能分几组？|Rearrange all cows into nonempty groups, using each cow once. Group sums must alternate even, odd, even, starting with even. Maximize the number of groups.",
  "先读 N（2 到 1000），再读一行 N 个编号（1 到 100），输出最大组数。|Read N (2–1000), then N IDs from 1 to 100. Print the largest group count.",
  [
    ["5\n2 4 3 7 5","3"],
    ["2\n1 1","1"],
    ["4\n2 4 6 8","1"],
    ["4\n1 3 5 7","1"],
    ["6\n1 1 1 1 1 1","4"]
  ],
  "分成 [7,5]、[3]、[2,4]，各组之和是 12、3、6。|The groups [7,5], [3], [2,4] have sums of 12, 3 and 6.",
  "固定组数，奇数组至少消耗多少个奇数？剩余奇数一定要成对吗？|Fix a group count. How many odd IDs must the odd groups use? Can leftover odd IDs be unpaired?",
  [
    "试着分成 g 组。奇数组数是 g 除以二向下取整，给每组先分一个奇数。如果不够就不可能。|Try g groups. Exactly floor(g/2) must be odd. Give each of those one odd ID. Too few odd IDs makes this impossible.",
    "剩下的奇数必须成对才不改变各组奇偶性。每一对或单独一个偶数都可以填一组偶数组。|All remaining odd IDs must pair up to preserve the required parities. Each pair or single even ID can fill one even group.",
    "偶数组都填满后，多余的偶数或数对全部放进第一组即可。组数从大到小试，第一次可行就是答案。|Put any spare pairs and even IDs in the first group. Try group counts in descending order and stop at the first feasible one."
  ],
  "单个奇数会改变某一组的奇偶性。可以减小组数，重新算出需要留给奇数组的个数。|One unpaired odd ID flips a group’s parity. Try fewer groups and recompute how many odd IDs the odd groups need.",
  ["print(list(range(5, 1, -1)))","[5, 4, 3, 2]","步长为负时向下数，仍不包括终点。|A negative step counts down and still excludes the stop."],
  String.raw`n = int(input())
odd = sum(x % 2 for x in map(int, input().split()))
even = n - odd
for g in range(n, 0, -1):
    left = odd - g // 2
    if left >= 0 and left % 2 == 0 and even + left // 2 >= g - g // 2:
        print(g)
        break`);

extra(1131, "2021 年美国公开赛|US Open 2021",
  "有至少 h 篇论文各被引用至少 h 次时，称 h 达标。你最多能选 L 篇不同论文，各加一次引用。求能达标的最大 h。|A target h requires at least h papers with at least h citations each. Give one extra citation to each of at most L distinct papers. Maximize h.",
  "读 N L，再读一行 N 个引用数。1 ≤ N ≤ 10⁵，L 和引用数均为 0 到 10⁵。输出一个整数。|Read N L and a row of N counts. N is 1–10⁵. L and each count are 0–10⁵. Print one integer.",
  [
    ["4 2\n3 2 2 0","3"],
    ["1 0\n0","0"],
    ["2 2\n0 9","1"],
    ["3 1\n2 2 2","2"],
    ["1 1\n0","1"]
  ],
  "给两篇被引用两次的论文各加一次，得到三篇各三次。|Raise both twos to threes. Three papers now have three citations each.",
  "按引用数降序排。前 h 篇中，能有几篇还不到 h 次？|Sort from highest to lowest. How many of the first h papers may fall short?",
  [
    "优先看前 h 篇。把其中一篇换成引用更少的论文只会增加或保持所需补充量。|Consider the top h papers. Replacing one with a lower count cannot reduce the work needed.",
    "第 h 篇必须至少有 h−1 次。否则补一次也不够。满足这个条件时，只需检查有几篇还差一次。|The h-th count must reach h−1, since a paper can gain only one. Then every shortfall is exactly one.",
    "最多 L 篇可以不足 h。如果 h 大于 L，排第 h−L 的就必须已经达标。逐个 h 检查这两个条件。|At most L papers may fall short. If h exceeds L, the paper ranked h−L must already qualify. Test these two conditions for each h."
  ],
  "每篇最多补一次。所以即使预算很大，也不能把 0 一步补到 2。|Each paper can gain at most one. Even a large budget cannot lift zero to two.",
  ["print(sorted([4, 7, 3], reverse=True))","[7, 4, 3]","reverse=True 让结果从大到小排列。|reverse=True puts larger values first."],
  String.raw`n, limit = map(int, input().split())
a = sorted(map(int, input().split()), reverse=True)
best = 0
for h in range(1, n+1):
    if a[h-1] >= h-1 and (h <= limit or a[h-limit-1] >= h):
        best = h
print(best)`);

extra(1203, "2022 年 2 月|February 2022",
  "每步把相邻两项替换为它们的和。最少几步能使剩余各项都相等？只剩一项也算。|Replace two adjacent entries by their sum in one move. Find the fewest moves until all remaining entries are equal. A single entry qualifies.",
  "先读 T（1 到 10）。每组读 N 和下一行 N 个非负整数。各组 N 合计不超过 10⁵，每组数值之和不超过 10⁶。每组输出一行。|Read T (1–10). Each case gives N then N nonnegative integers on the next line. Total N ≤ 10⁵. Each row sums to at most 10⁶. Print one answer per case.",
  [
    ["1\n5\n2 1 3 1 2","2"],
    ["1\n3\n0 0 0","0"],
    ["2\n3\n2 3 1\n1\n8","2\n0"],
    ["1\n5\n0 2 0 2 0","3"]
  ],
  "合并开头的 2 和 1，再合并末尾的 1 和 2，得到三个 3。|Merge the first pair and the last pair to leave three threes.",
  "当目标和确定后，一段的和已经太大，还能靠后面的数把它减小吗？|Once a piece exceeds the target, can later entries reduce it?",
  [
    "每个剩余数对应原数组的一段。保留 g 段就需要 N−g 次合并，所以从最大的 g 开始试。|Each survivor represents a contiguous piece. Leaving g pieces costs N−g merges, so try the largest g first.",
    "总和必须能被 g 整除。按顺序累加，达到目标就切一刀。零放哪边都不影响段和。总和为零时原本就相等。|The total must divide evenly into g parts. Accumulate in order and cut upon reaching the target. Zeros can join either neighbor. A zero total already works.",
    "超过目标就失败，因为所有数都非负。否则总和保证正好凑出 g 段，末尾的零并入最后一段。|An overshoot cannot be undone because entries are nonnegative. Otherwise the total guarantees g pieces. Attach trailing zeros to the last one."
  ],
  "2、3、1 的总和是 6。想分两段各 3，第一段从 2 跳到 5，无法切分。|For 2,3,1 the total is six. Two pieces of three fail when the first sum jumps from two to five.",
  ["for x in [3, 7]:\n    if x < 0:\n        break\nelse:\n    print(\"ok\")","ok","for 后的 else 只在循环没有被 break 打断时执行。|The else attached to for runs only if the loop ends without break."],
  String.raw`def solve(a):
    total = sum(a)
    if total == 0:
        return 0
    for g in range(len(a), 0, -1):
        if total % g:
            continue
        target = total // g
        current = 0
        for x in a:
            current += x
            if current > target:
                break
            if current == target:
                current = 0
        else:
            return len(a) - g

for _ in range(int(input())):
    n = int(input())
    print(solve(list(map(int, input().split()))))`);

extra(1276, "2023 年 1 月|January 2023",
  "牛棚有 1 到 100 号位置。每头牛要求自己区间的每个位置都至少降温 c。空调可以独立开关，降温量叠加。找出满足全部要求的最低费用。|Stalls are numbered 1 through 100. Each cow needs a drop of at least c at every stall in its interval. Switch units on independently. Their cooling adds up. Minimize cost while meeting every requirement.",
  "读 N M（最多 20 头牛、10 台空调）。N 行 s t c 表示互不重叠的需求。M 行 a b p m 表示在 a 到 b 降温 p，花费 m。两端都包含，全部开启保证可行。输出最低费用。|Read N M (up to 20 cows and 10 units). N rows s t c give disjoint requirements. M rows a b p m give cooling p from a through b for cost m. Both ends count. All units together suffice. Print the minimum cost.",
  [
    ["1 3\n2 3 5\n1 3 3 4\n2 4 2 1\n2 3 6 9","5"],
    ["1 1\n100 100 2\n100 100 2 6","6"],
    ["2 2\n1 1 1\n2 2 1\n1 1 2 2\n2 2 3 3","5"],
    ["1 2\n1 1 1\n1 1 1 7\n1 1 1 3","3"]
  ],
  "前两台在位置 2 和 3 都能合计降温 5，费用是 4+1。|The first two units supply 3+2 at both required stalls and cost 4+1.",
  "每台有两种状态。十台最多有多少种开关组合？|Each unit has two states. How many settings are there for ten?",
  [
    "M 台只有 2 的 M 次方种组合，最多 1024。把每一种都检查一遍，就不会漏掉最便宜的方案。|There are at most 2¹⁰ = 1024 settings. Checking every one includes the cheapest feasible setting.",
    "每次从全零的降温表开始，只对打开的设备累加区间贡献和费用。|Start each trial with zero cooling. Add the intervals and costs of only the running units.",
    "逐格比较，任何一格不足都淘汰整套方案。只用合格的方案更新最低价。|Compare each stall to its requirement. A single shortage rules out the whole setting. Update the minimum only for valid settings."
  ],
  "要叠加。比如需要 5 的位置可以由两台分别提供 2 和 3。|Add the effects. Two units supplying two and three can meet a demand of five together.",
  ["from itertools import product\nprint(list(product(\"ab\", repeat=2)))","[('a', 'a'), ('a', 'b'), ('b', 'a'), ('b', 'b')]","product 为每个位置分别选择一个字符。|product chooses a character independently for each position."],
  String.raw`from itertools import product

n, m = map(int, input().split())
need = [0] * 101
for _ in range(n):
    s, t, c = map(int, input().split())
    for x in range(s, t+1):
        need[x] = c
units = [list(map(int, input().split())) for _ in range(m)]
best = sum(row[3] for row in units)
for switches in product([False, True], repeat=m):
    cool = [0] * 101
    cost = 0
    for on, (a, b, p, price) in zip(switches, units):
        if on:
            cost += price
            for x in range(a, b+1):
                cool[x] += p
    if all(cool[x] >= need[x] for x in range(1, 101)):
        best = min(best, cost)
print(best)`);

extra(1085, "2021 年 1 月|January 2021",
  "把 N 头牛分到 N 个不同的牛栏，一栏一头。身高不能超过牛栏的限高。牛和牛栏都按编号区分，即使高度相同。求分配方案数。|Assign N distinct cows to N distinct stalls, one per stall. A cow may not exceed its stall’s height limit. Equal heights do not make cows or stalls interchangeable. Count assignments.",
  "读 N（1 到 20），再读两行各 N 个数，分别为身高与限高（1 到 10⁹）。输出方案数。|Read N (1–20), then two rows of N integers: heights and limits (1–10⁹). Print the count.",
  [
    ["3\n2 3 1\n1 3 3","2"],
    ["1\n8\n7","0"],
    ["3\n2 2 2\n2 2 2","6"],
    ["2\n5 2\n4 5","1"]
  ],
  "身高为 1 的牛必须占第一个牛栏，其余两头可以交换。|Only the shortest cow fits the first stall. The other two can switch places.",
  "按照从高到矮的顺序，之前用掉的牛栏是否都能装下当前牛？|If taller cows go first, would every used stall also fit the current cow?",
  [
    "先安排最高的牛，记下它有多少种选择。接着看第二高的牛能用哪些牛栏。|Place the tallest cow first and count its options. Then list the stalls that fit the next tallest.",
    "只要能装下更高的牛，也能装下现在这头。可选数量就是合格总数减去已经使用的数量。|Every used stall also fits this cow. Subtract the number already used from the total that fit.",
    "前面每种安排都留下相同数量的选择，所以逐次相乘。若某次为零，整个答案就是零。|Each earlier arrangement leaves the same number of choices, so multiply. A zero factor means no arrangement works."
  ],
  "只取决于数量。这个结论依赖从高到矮的顺序。|Only the count matters. This relies on processing taller cows first.",
  ["print(list(enumerate([\"red\", \"blue\"])))","[(0, 'red'), (1, 'blue')]","enumerate 同时给出从 0 开始的位置和元素。|enumerate pairs each item with its zero-based position."],
  String.raw`n = int(input())
cows = sorted(map(int, input().split()), reverse=True)
limits = list(map(int, input().split()))
ways = 1
for used, height in enumerate(cows):
    choices = sum(limit >= height for limit in limits) - used
    if choices <= 0:
        ways = 0
        break
    ways *= choices
print(ways)`);

extra(1275, "2023 年 1 月|January 2023",
  "队列中有 G 和 H 两种牛，各选一位队长。牛 i 的名单包含位置 i 到 Eᵢ。每位队长的名单必须包含同种的所有牛，或包含另一位队长，或两者都满足。求队长组合数。|Choose one leader of each breed G and H. Cow i lists positions i through Eᵢ. Each leader must list all cows of its own breed, the other leader, or both. Count possible pairs.",
  "读 N（2 到 10⁵）、一行含两种字母的队列、一行 N 个终点（i ≤ Eᵢ ≤ N，位置从 1 开始）。保证有解，输出组合数。|Read N (2–10⁵), a string containing both breeds, then N endpoints with i ≤ Eᵢ ≤ N in 1-based positions. At least one pair works. Print the count.",
  [
    ["3\nGGH\n3 3 3","2"],
    ["2\nHG\n1 2","1"],
    ["4\nGHGH\n3 4 3 4","1"],
    ["5\nHHHGG\n1 4 5 5 5","2"]
  ],
  "位置 3 是唯一的 H。位置 1 和 2 的名单都包含它，可以各自与它配对。|Position 3 is the only H. Both 1 and 2 list it, so either can be its partner.",
  "站得靠后的队长能把前面的队长写进名单吗？|Could the later leader list the earlier one?",
  [
    "后面的队长只能向右看，所以它必须覆盖自己整个品种。它一定是该品种第一头，且名单要够到最后一头。|The later leader cannot see back. It must cover its whole breed, so it must be first of its kind and reach the last.",
    "队首已经是一种牛。因此后面的队长必是另一品种第一次出现的位置。|The first position already represents one breed. The later leader must be the first occurrence of the other breed.",
    "枚举它之前的牛。能列出后队长或能覆盖自己品种就计一次。|Scan earlier cows. Count each once if it lists that leader or covers its own breed."
  ],
  "不会。固定后队长，用一个或条件判断前队长，每头只检查一次。|No. Fix the later leader and use a single OR test per earlier cow.",
  ["s = \"paper\"\nprint(s.index(\"p\"), s.rindex(\"p\"))","0 2","index 找首次出现，rindex 找最后一次。|index finds the first occurrence and rindex the last."],
  String.raw`n = int(input())
s = input()
ends = [int(x)-1 for x in input().split()]
other = 'H' if s[0] == 'G' else 'G'
j = s.index(other)
last = s.rindex(s[0])
answer = 0
if ends[j] >= s.rindex(other):
    for i in range(j):
        if ends[i] >= j or (i == 0 and ends[i] >= last):
            answer += 1
print(answer)`);

extra(1301, "2023 年 2 月|February 2023",
  "需要在指定的 N 天看节目。每次订阅连续 d 天花费 d+K，可以多次订阅。求覆盖所有指定日期的最低总价。|You need service on N specified days. A subscription for d consecutive days costs d+K. You can subscribe multiple times. Find the minimum total cost.",
  "读 N K，再读一行严格递增的 N 个日期。N ≤ 10⁵，K ≤ 10⁹，日期 ≤ 10¹⁴，均为正整数。输出总价。|Read N K and N strictly increasing days. Positive limits: N ≤ 10⁵, K ≤ 10⁹, days ≤ 10¹⁴. Print the cost.",
  [
    ["3 3\n1 3 10","10"],
    ["1 5\n8","6"],
    ["2 1\n1 2","3"],
    ["3 2\n4 7 10","9"]
  ],
  "先订第 1 到 3 天，花 6。第 10 天另订一天花 4。|Days 1 through 3 cost six. A new subscription for day 10 costs four.",
  "已经付到上一次观看日，延长到下一次要多买几天？|If the last viewing day is paid for, how many more days buy coverage through the next?",
  [
    "第一天必需一次订阅，先付 K+1。考虑两个相邻的观看日 a 和 b。|The first day requires a subscription, so start with K+1. Consider consecutive viewing dates a and b.",
    "不断订的额外费用是 b−a。重新订只付新的一天和开户费，即 K+1。|Extending costs b−a more. Starting fresh costs one day plus the fee, K+1.",
    "两种选择都刚好付到 b，之后面临的问题相同。逐个间隔取较小值即可。|Both choices end at b, leaving exactly the same future decisions. Take the cheaper option for each gap."
  ],
  "延长费用用日期差。连续两天之间没有空日，但仍要多买一天。|Use the date difference. Consecutive days have no idle day but require one additional paid day.",
  ["a = [8, 2, 4]\nprint(list(zip(a, a[1:])))","[(8, 2), (2, 4)]","zip 把两个序列对应位置配成一对，到较短的序列结束为止。|zip pairs corresponding items until the shorter sequence ends."],
  String.raw`n, k = map(int, input().split())
days = list(map(int, input().split()))
cost = k + 1
for a, b in zip(days, days[1:]):
    cost += min(b-a, k+1)
print(cost)`);

extra(1204, "2022 年 2 月|February 2022",
  "每次把一头牛抽出，插到它左边的某个位置，其余牛相对顺序不变。求从起始队列变成目标队列的最少操作次数。|Move one cow to an earlier position, preserving the order of all others. Find the fewest moves from the starting line to the target.",
  "读 N（1 到 10⁵），再读起始和目标各一行，都是 1 到 N 的排列。输出次数。|Read N (1–10⁵), then the initial and target orders, each a permutation of 1 through N. Print the move count.",
  [
    ["4\n1 2 3 4\n3 1 4 2","2"],
    ["1\n1\n1","0"],
    ["4\n1 2 3 4\n4 3 2 1","3"],
    ["3\n3 1 2\n2 3 1","1"]
  ],
  "先把 3 放在 1 前，再把 4 放在 2 前。|Move 3 before 1, then 4 before 2.",
  "按原队列看每头牛的目标位置。它是否要超过前面某头牛？|Read target positions in initial order. Must this cow pass any earlier cow?",
  [
    "两头牛若颠倒顺序，原来在后面的那头必须主动向左移动。|When two cows reverse order, the one originally behind must move left.",
    "记录之前最大的目标位置。当前目标位置比它小，说明必须超过至少一头，因此至少动一次。|Keep the largest target position seen. A smaller current position means this cow must pass someone, so it must move.",
    "按目标顺序从左到右补齐队首。前面还有没轮到的牛时，把当前牛一次移到位，否则不动。这恰好移动上面标记的牛。|Build the target from the front. If another unplaced cow precedes the one you need, pull it forward once. Otherwise leave it. Exactly the marked cows move."
  ],
  "样例中 4 越过 2，所以无论怎样移动其他牛，4 都要主动移动。|In the example 4 passes 2. Moving the other cows alone cannot produce that reversal.",
  ["rank = {v:i for i,v in enumerate(\"xyz\")}\nprint(rank[\"z\"])","2","冒号左边作键，右边是存入的值。|The expression before the colon is the key. The one after it gives the stored value."],
  String.raw`n = int(input())
start = list(map(int, input().split()))
goal = list(map(int, input().split()))
rank = {cow:i for i,cow in enumerate(goal)}
largest = -1
moves = 0
for cow in start:
    if rank[cow] < largest:
        moves += 1
    largest = max(largest, rank[cow])
print(moves)`);

extra(1371, "2024 年 1 月|January 2024",
  "任选连续一段牛开会。若一种偏好严格超过该段人数的一半，全段就改成它，否则不变。可反复开会。哪些偏好能让所有牛最终一致？|Choose any consecutive group. If more than half favor one option, everyone in the group adopts it. Otherwise nothing changes. Repeat freely. Which options could become unanimous?",
  "先读 T（1 到 10）。每组读 N（2 到 10⁵），再读 N 个 1 到 N 的偏好，N 合计 ≤ 2×10⁵。每组从小到大输出所有可能值，空格隔开，没有就输出 −1。|Read T (1–10). Each case has N (2–10⁵), then N preferences from 1 to N. Total N ≤ 200,000. Print possible values in ascending order on one line, separated by spaces, or −1 if none.",
  [
    ["1\n4\n1 2 1 2","1 2"],
    ["1\n2\n1 2","-1"],
    ["1\n4\n2 2 1 3","2"],
    ["2\n3\n3 3 3\n4\n1 2 3 1","3\n-1"]
  ],
  "前三头开会能使 1 占满前三位。改为先让后三头开会，则 2 占满后三位。|The first three can agree on 1. Alternatively, the last three can agree on 2.",
  "若每两次出现中间至少隔着两头其他牛，k 次出现最短要占多长？|If two other cows separate consecutive occurrences, how long a group do k occurrences need?",
  [
    "相同偏好相距一或二，就有一对相邻支持者，或能通过三人会议得到这样一对。|Two occurrences one or two positions apart give adjacent supporters immediately or after a meeting of three.",
    "相邻两人加一个邻居开会便能再扩大一格。反复做，就能覆盖全队。|Two adjacent supporters plus one neighbor can recruit that neighbor. Repeat until everyone agrees.",
    "反过来，若每次相距至少三，k ≥ 2 次出现至少占 3k−2 格，已经不少于 2k。它从未过半，也就无法第一次扩大。|Conversely, spacing of at least three needs 3k−2 positions for k ≥ 2 copies, at least 2k. Such an option cannot win a first expansion."
  ],
  "每次用边界上两名支持者和外侧一人开会，两票严格超过三人的一半。|Meet with two supporters at the boundary and one outsider. Two votes exceed half of three.",
  ["values = {9, 2, 5}\nprint(*sorted(values))","2 5 9","星号把序列拆成 print 的多个参数。|The star passes the sequence items as separate arguments to print."],
  String.raw`for _ in range(int(input())):
    n = int(input())
    a = list(map(int, input().split()))
    possible = set()
    for i in range(n):
        if a[i] in a[i+1:i+3]:
            possible.add(a[i])
    if possible:
        print(*sorted(possible))
    else:
        print(-1)`);

extra(1347, "2023 年 12 月|December 2023",
  "依次挂起糖棍，每根下端最初在地面。牛按原顺序各吃一次，吃掉剩下部分里不高于自己身高的那段。糖棍不下移。一轮后每头牛长高自己刚吃的长度。新糖棍又从第一头开始。|Hang each cane from ground level in turn. Cows take one turn each in input order, eating all remaining candy up to their height. The cane stays fixed. Each cow grows by the length it ate after the round. Restart at cow one for each cane.",
  "读 N M（1 到 2×10⁵），再读一行 N 个牛高、一行 M 个糖棍高度，初值 1 到 10⁹。逐行输出每头牛最终身高。|Read N M (1–200,000), then N cow heights and M cane heights on separate lines, initially 1–10⁹. Print final heights in order, one per line.",
  [
    ["3 2\n2 1 5\n4 3","7\n1\n7"],
    ["1 2\n3\n10 1","7"],
    ["2 1\n5 4\n2","7\n4"],
    ["2 3\n1 3\n2 5 3","7\n6"]
  ],
  "第一轮各吃 2、0、2，身高变成 4、1、7。第二根由第一头吃完。|The first round gives 2, 0 and 2 units, leaving heights 4, 1 and 7. Cow one finishes the next cane.",
  "如果第一头没能吃完，它的身高变成原来的几倍？|When cow one cannot finish, by what factor does its height grow?",
  [
    "记剩下的下端为 low。这头牛能到的上端是身高和糖棍高度的较小者。|Track the lower end still available as low. The reachable top is the smaller of cow and cane heights.",
    "上端高于 low 时才更新。先算上端再长高。每头一轮只吃一次，所以可以直接修改身高。|Only a top above low gives food. Compute it before growth. Updating height immediately is safe because this cow has no second turn this round.",
    "一旦吃完就停止。每次需要继续看后面的牛，第一头的身高都会翻倍。糖棍至多 10⁹ 高，最多约 30 轮需要长扫描。|Stop when the cane is gone. Every round reaching cow two doubles cow one’s height. At most about 30 rounds need long scans before reaching the 10⁹ limit."
  ],
  "身高至少等于糖棍高度就能吃完。否则第一头恰好吃掉自己原来的身高。|It finishes when at least as tall as the cane. Otherwise it eats exactly its original height.",
  ["v = [4, 9]\nv[0] += 3\nprint(v)","[7, 9]","加法赋值只更新指定位置。|The augmented assignment updates only the selected entry."],
  String.raw`n, m = map(int, input().split())
height = list(map(int, input().split()))
for cane in map(int, input().split()):
    low = 0
    for i in range(n):
        top = min(height[i], cane)
        if top > low:
            height[i] += top - low
            low = top
        if low == cane:
            break
for h in height:
    print(h)`);

extra(1323, "2023 年美国公开赛|US Open 2023",
  "消息串中 B、E 表示两个发信人，F 表示未知。将各个 F 独立替换成 B 或 E。每对相邻且相同的字母得一分，允许重叠。求所有可能总分。|B and E identify senders, while F is unknown. Replace each F independently by B or E. Score one for each pair of equal adjacent letters, including overlaps. Find every possible score.",
  "读 N（1 到 2×10⁵），再读长度 N 的串。第一行输出不同得分数，再按升序每行输出一种得分。|Read N (1–200,000) and a string of length N. Print the number of distinct scores, then each score in increasing order on its own line.",
  [
    ["3\nBFB","2\n0\n2"],
    ["1\nF","1\n0"],
    ["4\nFFFF","4\n0\n1\n2\n3"],
    ["5\nFBFEE","2\n2\n3"],
    ["4\nBFFB","2\n1\n3"]
  ],
  "BEB 得 0 分，BBB 的两个相邻对都得分。|BEB scores zero. Both adjacent pairs in BBB score.",
  "从一个已知字母走到下一个，换发信人的次数是奇数还是偶数？|Between two known letters, must the number of sender changes be odd or even?",
  [
    "两端相同就要换偶数次，不同就换奇数次。设两端相距 d，每个允许的次数都能实现，先连续换够次数，再保持不变。|Equal endpoints require even changes, different ones odd. Across d gaps any allowed count up to d works: change that many times first, then stay.",
    "得分为 d 减变化次数。最少得 0 或 1，最多得 d 或 d−1，中间每隔 2 可取。各段独立，合计也能每次增加 2。|The score is d minus the changes. Its minimum is zero or one, its maximum d or d−1. Each segment can add two at a time independently, so their sum has the same spacing.",
    "首尾自由部分可逐格选择得分与否，有一个自由位置就能补齐奇偶间隔。全为 F 时，任选首字母，剩余 N−1 格自由。|At a free end, choose independently whether each gap scores. Even one such gap fills parity holes. With only F, fix the first letter and leave N−1 free gaps."
  ],
  "不受两端限制了。从已知端向外走，每一步都能自由决定是否更换发信人。|No. Walk outward from the known end and decide independently whether to switch each time.",
  ["print(7 % 2, 8 % 2)","1 0","除以 2 的余数区分奇偶。|The remainder modulo two distinguishes odd and even numbers."],
  String.raw`n = int(input())
s = input()
known = [i for i in range(n) if s[i] != 'F']
free = known[0] + n-1-known[-1] if known else n-1
low, high = 0, free
for i, j in zip(known, known[1:]):
    maximum = j-i-int(s[i] != s[j])
    high += maximum
    low += maximum % 2
scores = range(low, high+1, 1 if free else 2)
print(len(scores))
for score in scores:
    print(score)`);

extra(1443, "2024 年 12 月|December 2024",
  "对每个 2 到 N 的整数 x，找不小于 x 的最小十的幂。比较两种四舍五入：直接舍入到这一位，或先到十位，再百位，逐位到目标位。恰好一半时向上取。统计结果不同的 x。|For each integer x from 2 through N, target the smallest power of ten at least x. Round to that place directly, or round to tens, then hundreds and so on up to the target. Round ties upward. Count the numbers where the results differ.",
  "先读 T（1 到 10⁵），再读 T 行互不相同的 N（1 到 10⁹）。每行输出一个计数。|Read T (1–10⁵), then T distinct bounds N (1–10⁹), one per line. Print one count per bound.",
  [
    ["3\n44\n45\n50","0\n1\n5"],
    ["1\n1","0"],
    ["2\n444\n445","5\n6"],
    ["2\n499\n500","60\n60"]
  ],
  "45 直接到百位得 0，先到十位得 50，再到百位得 100。45 至 49 都不同。|45 rounds straight to zero but passes through 50 to reach 100 by stages. Every number from 45 through 49 differs.",
  "要逐步进到 1000，最少需要先到 500。什么数最早能逐步到 500？|To round up to 1000 in stages you first need 500. What is the earliest starting value that reaches 500?",
  [
    "目标为 100 时，直接进位的门槛是 50，逐步进位的门槛是 45。两种方法随输入增大都不会变小。|For a target of 100, direct rounding goes up at 50 and staged rounding at 45. Both results are nondecreasing.",
    "目标扩大十倍后，先舍到十位并去掉末尾的零，就回到上一题。因此新门槛是旧门槛乘 10 再减 5，即 445；直接门槛变为 500。|For a tenfold target, round to tens and drop the trailing zero to recover the previous problem. The new staged threshold is ten times the old one minus five, or 445. The direct threshold becomes 500.",
    "每次只数从逐步门槛到直接门槛前一个数，右端截在 N。门槛每轮多一位。|Count from the staged threshold through one below the direct threshold, cutting off at N. Each round adds one digit."
  ],
  "例如 444 不计，445 到 499 都计，500 又不计。|For example 444 is excluded, 445 through 499 count, and 500 is excluded again.",
  ["print(min(18, 12) - 8 + 1)","5","整数区间两端都包含时，长度是右减左再加一。|Count both endpoints by adding one to the difference."],
  String.raw`for _ in range(int(input())):
    n = int(input())
    low, direct = 45, 50
    answer = 0
    while low <= n:
        answer += min(n, direct-1) - low + 1
        low = 10 * low - 5
        direct *= 10
    print(answer)`);

extra(1491, "2025 年 2 月|February 2025",
  "画布要同时关于水平和竖直中线对称。一次修补可将一格在 # 和 . 之间切换。求最少修补次数。另有一系列永久的单格切换，每次之后重新求答案，但不要真的执行修补。|A canvas should be symmetric about both center lines. A repair flips one cell between painted (#) and blank (.). Find the fewest repairs needed. Apply permanent single-cell toggles in sequence and recompute after each one, without applying any repairs.",
  "读偶数 N（2 到 2000）和 U（0 到 10⁵），再读 N 行各 N 格。接着 U 行从 1 开始的行列号。先输出初值，再逐行输出每次切换后的答案。|Read even N (2–2000) and U (0–10⁵), then N rows of N cells. Each of U updates gives a 1-based row and column. Print the initial answer and one line after each update.",
  [
    ["2 2\n#.\n..\n1 2\n2 2","1\n2\n1"],
    ["2 0\n##\n##","0"],
    ["2 1\n..\n..\n1 1","0\n1"],
    ["4 1\n#..#\n....\n....\n#..#\n4 4","0\n1"]
  ],
  "四格里被涂黑的数量先是 1，再到 2、3。可以全部擦掉也可以全部涂黑。|The painted count changes from one to two to three. Either clear all four cells or fill them all.",
  "同组有 k 格涂黑，全部擦掉或全部涂黑各要几步？|If k of four cells are painted, what does each uniform color cost?",
  [
    "下标从 0 开始，行 r 的镜像是 N−1−r，列同理。两行与两列交出四个必须相同的格子。|With zero-based indices the reflected row is N−1−r and likewise for columns. These two rows and columns give four cells that must agree.",
    "每组只需改较少的那种颜色。左上四分之一的每格代表一组，逐组相加没有重复。|Flip the less common color in each group. The upper-left quadrant contributes exactly one representative per group.",
    "更新时先扣掉该组旧代价，翻转，再加回新代价。初始计算用 O(N²)，之后每次只看四格。|Subtract the group’s cost before a toggle and add it again afterward. After O(N²) initialization each update touches just four cells."
  ],
  "只有该格所在的一组，因为每个格子只属于一个四格组。|Only its own group. Each cell belongs to exactly one quartet.",
  ["row = list(\"abc\")\nrow[1] = \"z\"\nprint(\"\".join(row))","azc","先转成列表才能单独修改一个字符。|Convert the string to a list to replace a single character."],
  String.raw`n, u = map(int, input().split())
grid = [list(input()) for _ in range(n)]
def cost(r, c):
    k = 0
    for i in (r, n-1-r):
        for j in (c, n-1-c):
            k += grid[i][j] == '#'
    return min(k, 4-k)

total = sum(cost(r,c) for r in range(n//2) for c in range(n//2))
print(total)
for _ in range(u):
    r, c = map(int, input().split())
    r -= 1
    c -= 1
    total -= cost(r, c)
    grid[r][c] = '.' if grid[r][c] == '#' else '#'
    total += cost(r, c)
    print(total)`);

extra(1445, "2024 年 12 月|December 2024",
  "在小写字符串里，叫声由连续三个字符组成，后两个相同且不同于第一个。原串可能有至多一处字母抄错。哪些叫声有可能至少出现 F 次？每种叫声可分别考虑一种改法。|A call is a triple of consecutive letters whose last two match and differ from the first. At most one letter in the text was copied incorrectly. Which calls could occur at least F times? You can consider a different correction for each candidate.",
  "读 N F（3 ≤ N ≤ 20000，1 ≤ F ≤ N）和长度 N 的小写英文串。先输出种数，再按字母序每行一种。|Read N F (3 ≤ N ≤ 20,000, 1 ≤ F ≤ N), then N lowercase English letters. Print the count followed by one call per line in alphabetical order.",
  [
    ["6 2\nabbabc","1\nabb"],
    ["3 2\nabb","0"],
    ["6 2\nxyzxyz","0"],
    ["9 3\naggaggagg","1\nagg"],
    ["3 1\nabc","2\nabb\nacc"]
  ],
  "将最后一个 c 改成 b，得到两次 abb。|Changing the final c to b produces two copies of abb.",
  "改变下标 i 时，受影响的三字符片段从哪些下标开始？|Which starting indices can give triples containing position i?",
  [
    "先统计原串所有合法叫声。要是某种已经达到门槛，直接记下，因为允许不修改。|Count all original calls. Keep those already at the threshold since a change is optional.",
    "修改 i 之前，先删除从 i−2、i−1、i 开始且没有越界的旧片段贡献。其他位置的计数完全不动。|Remove contributions from valid starts i−2, i−1 and i before changing i. Counts elsewhere remain intact.",
    "尝试一个字母，加入新贡献并检查是否达标。再撤回这些贡献。所有字母都试完后恢复原串。每个位置只做常数次检查。|For each letter add the new contributions, checking the threshold, then undo them. Restore the original after all letters. Each position needs a bounded number of checks."
  ],
  "每次先删除本次试改产生的片段。否则两个互斥的修改可能会被一起计数。|Remove the trial triples each time. Otherwise the count might combine two mutually exclusive edits.",
  ["from collections import Counter\nc = Counter(\"piano\")\nprint(c[\"z\"])","0","Counter 查询没出现过的键时返回零。|Counter returns zero for an unseen key."],
  String.raw`from collections import Counter
from string import ascii_lowercase

n, f = map(int, input().split())
s = list(input())
counts = Counter()
answer = set()
def change(starts, delta):
    for j in starts:
        a, b, c = s[j], s[j+1], s[j+2]
        if a != b == c:
            word = a+b+c
            counts[word] += delta
            if counts[word] >= f:
                answer.add(word)

change(range(n-2), 1)
for i in range(n):
    starts = range(max(0,i-2), min(i+1,n-2))
    old = s[i]
    change(starts, -1)
    for letter in ascii_lowercase:
        s[i] = letter
        change(starts, 1)
        change(starts, -1)
    s[i] = old
    change(starts, 1)
print(len(answer))
for word in sorted(answer):
    print(word)`);

extra(1324, "2023 年美国公开赛|US Open 2023",
  "用词库写尽量多的词。简单句有两种：名词加不及物动词；或名词加及物动词再接至少一个名词，多个宾语用逗号分隔。可以用一个连词连接两个简单句，不能再连接第三个。每个独立句或合句末尾加句号。词和标点都不能超量。|Use as many words as possible. A clause is a noun and an intransitive verb, or a noun and a transitive verb followed by one or more nouns separated by commas. A sentence contains one clause or two clauses joined by a conjunction. End each sentence with a period. Respect all word and punctuation supplies.",
  "先读 T（1 到 100）。每组读词数 N、逗号数 C、句号数 P（1 ≤ C,P ≤ N ≤ 1000），再读 N 行单词和词性：noun、transitive-verb、intransitive-verb 或 conjunction。同词词性相同。输出最大词数和下一行任一最优文本。标点紧接前词，词间一个空格。零词时第二行留空。|Read T (1–100). Each case starts with words N, commas C and periods P (1 ≤ C,P ≤ N ≤ 1000). Read N word/type pairs, one per line: noun, transitive-verb, intransitive-verb or conjunction. Repetitions keep the same type. Print the maximum word count and any optimal text on the next line. Attach punctuation to the preceding word and separate words by one space. Leave the text line blank for zero words.",
  [
    ["1\n4 1 1\ncows noun\neat transitive-verb\nhay noun\ncorn noun","4\ncows eat hay, corn."],
    ["1\n2 1 1\nbirds noun\nfly intransitive-verb","2\nbirds fly."],
    ["1\n1 1 1\nhay noun","0"],
    ["1\n5 1 1\na noun\nb noun\nrun intransitive-verb\nsit intransitive-verb\nand conjunction","5\na run and b sit."],
    ["1\n3 1 1\na noun\na noun\nb transitive-verb","3\na b a."]
  ],
  "及物动词 eat 需要宾语。用一个逗号就能把两个宾语都写进同一句。|The transitive verb eat needs an object. A comma lets you use both objects in one sentence.",
  "固定及物句和不及物句的数量后，多余名词能放在哪里？最多可以连几对句子？|Once you fix the two clause counts, where can spare nouns go? How many pairs can you join?",
  [
    "每个及物句先花两个名词，不及物句花一个。固定及物句数后，尽量增加不及物句：它多用两词，最多只挤掉一个额外宾语。|Reserve two nouns per transitive clause and one per intransitive clause. Fix the first count and maximize the second. Each additional short clause adds two words while displacing at most one extra object.",
    "每个句号最多容纳两小句，每个连词又能多容纳一小句。因此只看标点和连词，最多能写 P 加上 min(P, 连词数) 个小句。能配对就配对，因为每次多用一个词。|Each period can hold two clauses only with a conjunction. The clause limit is P plus the smaller of P and the conjunction supply. Pair whenever possible to gain a word.",
    "只要有一个及物句，就能在其末尾每用一个逗号再加一个剩余名词。比较全部及物句数量，按最佳数量造句。|With any transitive clause you can spend a comma per spare noun at its end. Compare all possible transitive counts, then build the best arrangement."
  ],
  "两个基本句型用词数分别为 2 和 3，再加连词数和额外宾语数。标点不计。|Count two or three words per basic clause, plus conjunctions and extra objects. Punctuation adds no words.",
  ["parts = [\"tea\", \"milk\"]\nprint(\", \".join(parts) + \".\")","tea, milk.","join 只在相邻项中间插入分隔符。|join places the separator only between adjacent items."],
  String.raw`from collections import defaultdict

for _ in range(int(input())):
    n, commas, periods = map(int, input().split())
    bank = defaultdict(list)
    for i in range(n):
        word, kind = input().split()
        bank[kind].append(word)
    nouns = bank['noun']
    trans = bank['transitive-verb']
    short = bank['intransitive-verb']
    links = bank['conjunction']
    limit = periods + min(periods, len(links))
    best = -1
    for a in range(min(len(trans), len(nouns)//2, limit)+1):
        b = min(len(short), len(nouns)-2*a, limit-a)
        joins = min(len(links), (a+b)//2)
        extra = min(commas, len(nouns)-2*a-b) if a else 0
        count = 3*a + 2*b + joins + extra
        if count > best:
            best = count
            plan = a, b, joins, extra
    a, b, joins, extra = plan
    clauses = []
    for i in range(a):
        clauses.append(nouns.pop()+' '+trans.pop()+' '+nouns.pop())
    for i in range(extra):
        clauses[-1] += ', ' + nouns.pop()
    for i in range(b):
        clauses.append(nouns.pop()+' '+short.pop())
    for i in range(joins):
        right = clauses.pop()
        clauses[i] += ' '+links.pop()+' '+right
    print(best)
    print(' '.join(c+'.' for c in clauses))`);

extra(1515, "2025 年美国公开赛|US Open 2025",
  "双方各展示左右手的两个符号，再各自选一只手。对给定的对手组合，统计自己有多少种有序组合能选出一个符号，无论对方选哪只手都能赢。左右可以相同，平局不算赢。|Each player shows a left and a right symbol, then chooses one to play. For each opposing pair, count your ordered pairs containing a choice that wins regardless of which hand the opponent plays. Repetitions are allowed. Draws do not win.",
  "读 N M（1 到 3000）。第 i 个表格行有 i 个字符，第 j 个是 i 对 j 的结果：W 胜、L 负、D 平，对角线为 D。再读 M 行两个符号编号（1 到 N），每行输出一个计数。|Read N M (1–3000). Chart row i has i letters. Column j gives i against j: W wins, L loses, D draws, with D on the diagonal. Read M opposing pairs numbered 1 to N. Print one count per pair.",
  [
    ["3 1\nD\nWD\nWWD\n1 2","5"],
    ["1 1\nD\n1 1","0"],
    ["2 2\nD\nLD\n2 2\n1 2","3\n0"],
    ["3 2\nD\nWD\nWWD\n1 1\n3 3","8\n0"]
  ],
  "只有 3 能同时赢 1 和 2。左手是 3 有三种，右手是 3 且左手不同还有两种。|Only 3 beats both 1 and 2. Three pairs have 3 on the left and two more have 3 only on the right.",
  "如果有 k 个符号能同时赢，数两只手都不带它们的组合是否更容易？|If k symbols win against both, how many pairs contain none of them?",
  [
    "表格只给一半。i 赢 j 时把 i 加入能赢 j 的集合；i 输时反过来记录。平局跳过。|The chart gives half the outcomes. When i wins against j add i to j’s set of winners. Reverse the roles for a loss and ignore draws.",
    "两个集合的交集恰好是单独拿出来就一定获胜的符号。设它的大小为 k。|The intersection of the two sets contains exactly the guaranteed choices. Call its size k.",
    "所有组合有 N² 种。失败时每只手都只有 N−k 种选择，所以减去 (N−k)²。|There are N² ordered pairs. A failing pair has N−k choices for each hand, so subtract (N−k)²."
  ],
  "顺序重要。用总数减失败数，两只手都能赢的组合也只计一次。|Order matters. Subtracting failures counts a pair with two winning hands only once.",
  ["print({2, 5, 7} & {1, 5})","{5}","两个集合之间的 & 只保留共同元素。|Between sets, & keeps only shared elements."],
  String.raw`n, m = map(int, input().split())
beats = [set() for _ in range(n+1)]
for i in range(1, n+1):
    for j, result in enumerate(input(), 1):
        if result == 'W':
            beats[j].add(i)
        elif result == 'L':
            beats[i].add(j)
for _ in range(m):
    a, b = map(int, input().split())
    k = len(beats[a] & beats[b])
    print(n*n - (n-k)**2)`);

extra(1541, "2025–26 赛季 · 第 1 场|2025–26 season · Contest 1",
  "N 行 N 列的格子初值都是 0。每次把一个格子的值改得更大。照片是完全落在网格中的连续 K 行、连续 K 列。每次更新后求一张照片内数值之和的最大值。|An N by N grid starts at zero. Each update increases one cell. A photo covers K consecutive rows and K consecutive columns entirely inside the grid. Find the maximum sum of any photo after each update.",
  "读 N K（N ≤ 500，1 ≤ K ≤ min(N,25)），再读 Q（1 到 30000）。Q 行 r c v 表示第 r 行第 c 列的新值 v ≤ 10⁶，行列从 1 开始。每次输出一行。|Read N K (N ≤ 500, 1 ≤ K ≤ min(N,25)), then Q (1–30,000). Each of Q rows r c v sets the 1-based cell to its new value v ≤ 10⁶. Print one answer per update.",
  [
    ["3 2\n3\n1 1 4\n3 3 5\n2 2 2","4\n5\n7"],
    ["1 1\n2\n1 1 2\n1 1 6","2\n6"],
    ["2 1\n2\n1 1 5\n2 2 3","5\n5"],
    ["2 2\n2\n1 2 2\n2 1 7","2\n9"]
  ],
  "两个对角不能在同一张照片里。中心格却能和任一角同时出现。|The opposite corners cannot share a photo. The middle cell can share one with either corner.",
  "下标从 0 开始，若照片从行 i 开始，它覆盖的最后一行是哪一行？|Using zero-based indices, where does a photo starting on row i end?",
  [
    "给每个合法左上角存一张照片的总和。更新给出新值，先减去格子原值，得到需要加的差。|Store the sum at each legal top-left corner. Subtract the old cell value from the new one to obtain the increase.",
    "要覆盖 r，行起点 i 必须满足 i ≤ r ≤ i+K−1。把 r−K+1 到 r 限制在 0 到 N−K。列同理。|To include r the start must satisfy i ≤ r ≤ i+K−1. Clip r−K+1 through r to the range 0 through N−K. Repeat for columns.",
    "只对这些最多 K² 个位置加上差值，同时更新最大值。其他照片没有改变。|Add the increase only at these at most K² positions, updating the best sum along the way. Other photos are unchanged."
  ],
  "每次只增不减。原先最好的照片依然能拍到，得分也不会更低。|Updates only increase values. The previous best photo is still available with at least its old score.",
  ["a = [[0]*2 for _ in range(3)]\na[0][1] = 8\nprint(a[1][1])","0","每一轮创建新行，各行不会共享同一份列表。|Each iteration creates a fresh row, so rows do not share a list."],
  String.raw`n, k = map(int, input().split())
side = n-k+1
grid = [[0]*n for _ in range(n)]
photos = [[0]*side for _ in range(side)]
best = 0
for _ in range(int(input())):
    r, c, value = map(int, input().split())
    r -= 1
    c -= 1
    change = value - grid[r][c]
    grid[r][c] = value
    columns = range(max(0,c-k+1), min(c+1,side))
    for i in range(max(0,r-k+1), min(r+1,side)):
        row = photos[i]
        for j in columns:
            row[j] += change
            if row[j] > best:
                best = row[j]
    print(best)`);

extra(1587, "2025–26 赛季 · 第 3 场|2025–26 season · Contest 3",
  "选一个元素加上固定的非零整数 K 算一步，同一元素可以反复选。改变后的值不受初始范围限制。求让所有元素互不相同的最少步数。|In one move add the same fixed nonzero K to one element. You may reuse an element and values may leave the initial range. Minimize the moves to make all entries distinct.",
  "先读 T（1 到 10）。每组读 N K，再读一行 N 个 1 到 N 的整数。N ≤ 2×10⁵，K 的绝对值不超过 N，N 合计 ≤ 10⁶。每组输出一行。|Read T (1–10). Each case gives N K then N numbers in 1 through N. N ≤ 200,000, absolute K ≤ N, total N ≤ 10⁶. Print one answer per case.",
  [
    ["1\n4 2\n1 1 2 3","2"],
    ["1\n3 -1\n2 2 2","3"],
    ["2\n1 1\n1\n3 3\n1 2 3","0\n0"],
    ["1\n5 -2\n1 1 3 5 5","5"]
  ],
  "把第二个 1 变成 3 再变成 5，其他数不动。只走一步仍有两个 3。|Move the second 1 to 3 and then 5. A single step would still leave two threes.",
  "先把 K 变成正数。若按从小到大处理，同一余数上次用了哪个位置？|Make K positive first. In ascending order, what was the last occupied value in this remainder class?",
  [
    "K 为负时把所有数和 K 同时取反。每一步仍然对应原来的一步，现在只能往大走。不同余数的数永远不会相撞。|For negative K negate every number and K. This preserves moves and makes them go upward. Different remainders can never collide.",
    "同一余数内，较小起点若落在较大起点的右边，交换它们的终点依然可达，总步数不变。因此可以按起点顺序安排终点。|Within one remainder, if a smaller start finishes beyond a larger one, exchanging their destinations is feasible and costs the same. We may keep their order.",
    "给当前数选不小于它且超过上个终点的最小位置。选更远只会多走且挤占后面空间。差值除以 K 就是步数。|Take the earliest reachable value above the previous destination. Moving farther costs more and leaves less room. Divide the increase by K for the move count."
  ],
  "原数要从大到小处理。取反后再升序就自动实现了这个方向。|Process the original values from largest to smallest. Negating before the sort gives that order.",
  ["print([ -v for v in [3, 1, 8] ])","[-3, -1, -8]","列表推导式给每个元素取相反数。|The comprehension negates each element separately."],
  String.raw`for _ in range(int(input())):
    n, k = map(int, input().split())
    values = list(map(int, input().split()))
    if k < 0:
        k = -k
        values = [-x for x in values]
    last = {}
    moves = 0
    for x in sorted(values):
        r = x % k
        y = max(x, last.get(r, x-k) + k)
        moves += (y-x) // k
        last[r] = y
    print(moves)`);

extra(1588, "2025–26 赛季 · 第 3 场|2025–26 season · Contest 3",
  "从正整数 x 开始。如果十进制各位全是 0 或 1，就减一。否则同时把每个奇数位值改成 1、偶数位值改成 0。重复到零，求步数对 10⁹+7 的余数。|Start with a positive decimal integer x. If all digits are zeros or ones, subtract one. Otherwise replace every odd digit by one and every even digit by zero simultaneously. Count steps to reach zero, modulo 10⁹+7.",
  "读 T（1 到 10⁵），接着每行一个无前导零的 x，每个最多 2×10⁵ 位，合计最多 10⁶ 位。每行输出一个答案。|Read T (1–10⁵), then one x per line without leading zeros. Each has at most 200,000 digits, with at most 10⁶ digits in total. Print one answer per line.",
  [
    ["3\n10\n24\n11","3\n1\n4"],
    ["1\n1","1"],
    ["2\n100\n101","6\n7"],
    ["2\n210\n111","4\n10"]
  ],
  "10 变成 9、1、0。24 一步变成 00。11 先减到 10。|10 visits 9, 1 and 0. The digits of 24 turn into 00 in one step. 11 first decreases to 10.",
  "只观察全由 0、1 组成的状态。100 变成 99 后再变成 11，像哪种进制下的减一？|Track only states with zeros and ones. From 100 you visit 99 and then 11. In which base does 100 minus one give 11?",
  [
    "若有其他数字，先花一步取各位奇偶。接下来把 0、1 串暂时当作二进制数 b，原题的减法仍是十进制。|If there are other digits, spend one step taking their parity. Now read the resulting digits as a binary counter b, while the actual subtraction stays decimal.",
    "末位是 1 时一步使 b 减一。末位是 0 时向左借位，末尾的零变成 9，再一步全变成 1。这也让 b 减一，但要两步。|With a final one, a single step lowers b by one. With a final zero, borrowing changes trailing zeros to nines. A second step turns those into ones. This also lowers b by one.",
    "从 b 到 1，每个值花一步，偶数多一步，共 b 加上 b 除以二向下取整。后一项就是去掉末位的二进制值。逐位乘二加当前位并取余，无需存大整数。|Each value from b down to one costs one step, plus one more for each even value. That gives b plus floor(b/2), the prefix without the last bit. Accumulate by doubling and adding each bit modulo the divisor."
  ],
  "不一定。末位为零时，中间要经过一次含有 9 的状态，例如 10 到 9 再到 1。|No. A trailing zero causes an intermediate state with nines, as in 10 to 9 to 1.",
  ["text = \"702\"\nprint([int(c) for c in text])","[7, 0, 2]","逐个字符转成数字，不必把整串转成整数。|Convert one character at a time without parsing the entire number."],
  String.raw`mod = 10**9 + 7
for _ in range(int(input())):
    s = input()
    extra = int(any(c not in "01" for c in s))
    value = 0
    for c in s:
        prefix = value
        value = (2*value + int(c)%2) % mod
    print((extra + value + prefix) % mod)`);
