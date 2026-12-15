// Original restatements, examples and solutions. `official` points to the USACO statement/judge.
import {P} from './model.js';

P('herdle','Herdle',
 '有两张 3 × 3 的大写字母表，分别是答案和猜测。字母和位置都对的格子标为绿色。其余猜测中，若能和答案里另一个未使用的相同字母配对，就标为黄色。每个格子只能参与一次配对。先确定全部绿色，再尽量多配黄色。求两种数量。|Compare a guess to a target, each a three-by-three grid of uppercase letters. Mark every exact position match green first. Among the remaining cells, match as many equal letters as possible across the two grids, marking those guesses yellow. A cell can be used only once. Report both counts.',
 '前三行是答案，后三行是猜测。每行三个大写字母，没有空格。第一行输出绿色数，第二行输出黄色数。|Read three target rows followed by three guess rows. Each row has three uppercase letters without spaces. Print the green count, then the yellow count on a separate line.',
 [['ABC\nDEF\nGHI\nBAC\nAAZ\nZZZ','1\n2'],['ABB\nCCD\nEEE\nABB\nCCD\nEEE','9\n0'],['AAA\nAAA\nAAA\nBBB\nBBB\nBBB','0\n0'],['AAB\nBBB\nCCC\nAXX\nAAA\nAAA','1\n1'],['AAA\nBBB\nCCC\nBBB\nCCC\nAAA','0\n9'],['ABC\nAAA\nAAA\nAAA\nAAA\nAAA','7\n0']],
 ['猜测中一个字母出现三次，答案里只有一次。哪一种匹配有优先权？|If three guesses compete for one target letter, which kind of match takes priority?', '去掉同位置匹配后，每种字母两边分别还剩几次？|After exact matches are removed, how many copies of each letter remain on each side?'],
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
 '第一行 n，第二行依次给出 n 个花瓣数。1 ≤ n ≤ 100，每朵有 1 到 1000 片花瓣。输出一个整数。|Read n and then a line of n petal counts in order. There are 1 to 100 flowers with 1 to 1000 petals each. Print a single count.',
 [['4\n2 4 6 8',6],['1\n999',1],['4\n6 6 6 6',10],['2\n1 3',2],['2\n2 3',2],['4\n1 1 3 3',6],['5\n1 2 3 4 5',9]],
 ['只有一朵花的区间应该保留吗？同一段里有两朵符合时算几张照片？|What about one flower? Do two qualifying flowers in one stretch give two photos?', '能不能用乘法检查平均值，避免把非整数平均值取整？|Could multiplication test equality to the mean without rounding?'],
 '一张照片由第一朵和最后一朵花确定。下标从 l 到 r，包括 r，所以照片里的花是 `a[l:r + 1]`。允许 l 和 r 相等，就能包括单朵花的照片。\n\n**怎样精确比较平均数？** 例如 `2, 4, 6` 的和是 12。要检查 4 是不是平均数，可以问 `4 × 3 = 12` 吗？一般地，m 朵花的总数是 s。把 `x = s / m` 两边同乘 m，就得到 `x × m = s`，全程只用整数。\n\n**一张照片算几次？** 若照片中是 `4, 4`，两朵花都符合，但只有一张照片。找到第一朵符合的花就加一，用 `break` 结束对这张照片的检查。\n\n至多有 n² 对端点。每张照片先复制、再求和、再寻找，共至多 `n + n + n` 步。总时间为 O(n³)。n 最多为 100，这个方法可以直接试。|The first and last flowers determine a photo. Both endpoints count, so indices l through r give `a[l:r + 1]`. Allowing l and r to be equal includes photos of a single flower.\n\n**How can we compare with the exact average?** The numbers `2, 4, 6` sum to 12. To check whether 4 is the average, ask whether `4 × 3 = 12`. In general, let m flowers have a total of s petals. Multiply both sides of `x = s / m` by m to get `x × m = s`. We only need integers.\n\n**How many times does a photo count?** In `4, 4`, both flowers match, but this is one photo. Add one at the first match, then use `break` to stop checking this photo.\n\nAt most n² endpoint pairs are possible. Copying, summing and searching a photo happen in sequence, taking at most `n + n + n` steps. Total time is O(n³). Here n is at most 100, so this direct approach is practical.',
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
 '第一行 n，第二行 n 个上限。1 ≤ n ≤ 100000，每个上限为 1 到 10⁶ 的整数。输出总收入、学费，中间空一格。|Read n followed by n limits on one line. There are 1 to 100000 applicants; each limit is an integer from 1 to 10⁶. Print revenue and tuition separated by a space.',
 [['5\n8 1 6 6 2','18 6'],['4\n2 2 4 4','8 2'],['1\n97','97 97'],['5\n5 5 5 5 5','25 5'],['4\n1 2 3 100','100 100'],['3\n3 2 1','4 2'],['3\n1 1 2','3 1']],
 ['若定价没有刚好等于任何人的上限，还能提高多少而不失去学生？|If no limit equals your chosen price, how far can you raise it without losing a student?', '排好序后，相同价格第一次出现时，右边连同自己有多少人？|In sorted order, how many applicants remain from the first copy of this price onward?'],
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
 '第一行 n、q。2 ≤ n ≤ 1000，1 ≤ q ≤ 200000。之后 q 行为各次删除的 x、y、z，均从 0 到 n−1。每次输出当前摆法总数，各占一行。|First n and q, with 2 ≤ n ≤ 1000 and 1 ≤ q ≤ 200000. Each next line has the removed cell x, y, z from 0 through n−1. Print the current total after each removal, one per line.',
 [['2 4\n0 0 0\n1 0 0\n0 1 0\n1 1 0','0\n1\n2\n4'],['2 1\n1 1 1',0],['3 4\n1 2 1\n1 2 0\n1 1 2\n1 2 2','0\n0\n0\n1'],['2 4\n0 0 1\n0 1 0\n1 0 0\n0 0 0','0\n0\n0\n3'],['2 8\n0 0 0\n0 0 1\n0 1 0\n0 1 1\n1 0 0\n1 0 1\n1 1 0\n1 1 1','0\n1\n2\n4\n5\n7\n9\n12']],
 ['把长条沿 x 轴放置。它与立方体一样长，哪两个坐标足以确定整根长条？|An x-directed bar is as long as the cube. Which two coordinates identify its entire placement?', '挖一个格子，只会改变哪三条直线？何时把某一条加入总数？|Which three lines pass through a removed cell? At what count should a line start contributing?'],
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
 '首行是测试组数 T 和固定的 k = 1。每组两行：n，然后长度 3n 的 s。1 ≤ T ≤ 10000，n ≥ 1，所有 n 之和 ≤ 100000。无解仅输出一行 −1。有解先输出次数 m，下一行对原串每个字符输出它在哪一次被删，编号 1 到 m，用空格隔开。|First read the case count T and the fixed value k = 1. For each case read n, then s of length 3n on the next line. 1 ≤ T ≤ 10000, n ≥ 1 and the sum of n is at most 100000. Print just −1 for an impossible case. Otherwise print the move count m, then a line of 3n space-separated move numbers from 1 to m, one per original character.',
 [['2 1\n1\nWCO\n2\nCOWOWC','-1\n3\n1 2 3 2 3 1'],['1 1\n2\nWCOWCO','1\n1 1 1 1 1 1'],['1 1\n4\nCOWCOWOWCWCO','3\n1 2 3 1 2 3 2 3 1 3 1 2'],['1 1\n4\nCOWOWCCOWOWC','1\n1 1 1 1 1 1 1 1 1 1 1 1'],['2 1\n3\nWCOOWCCOW\n1\nOWC','-1\n-1']],
 ['一次删除对每种字母的总数有什么共同要求？|What is true about the number of copies of each letter removed in one move?', '若一次无法删完，最优次数至少是多少？现在允许用几次？|If one move cannot finish, how small could the optimum be? How many moves are then safe to use?'],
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
 '两人从同一堆取石子。Bessie 先手，之后和 Elsie 轮流。每次必须取一个不超过当前石子数的正整数，并且这个数的十进制表示正反读一样，例如 7、44、303。这种数叫回文数。不能写前导零。轮到某人时若已没有石子，此人输。双方都采用能让自己获胜的策略，判断胜者。|Bessie moves first, alternating with Elsie. On each turn, remove a positive number of stones from a single pile, never more than remain. That number must read the same forward and backward in decimal, such as 7, 44 or 303. Such a number is a palindrome. No leading zeros are allowed. Whoever faces an empty pile loses. Determine the winner under optimal play.',
 '第一行 T，1 ≤ T ≤ 10。随后每行一个石子数，正整数，最多有 100000 位。每组输出一行，若 Bessie 获胜，输出 B；若 Elsie 获胜，输出 E。|First T, 1 ≤ T ≤ 10. Then each line gives a positive pile size with up to 100000 digits. Print B for a Bessie win or E for an Elsie win, one per line.',
 [['4\n1\n20\n23\n100','B\nE\nB\nE'],['1\n101','B'],['2\n50\n55','E\nB'],['3\n2000\n2001\n1331','E\nB\nB'],['1\n7'+'0'.repeat(4800),'E']],
 ['从 1 到 20，哪些数不希望在轮到自己时见到？|Among 1 through 20, which piles would you hate to face?', '一个正回文数能以 0 结尾吗？能否用个位数字把一个数变成整十数？|Can a positive palindrome end in zero? Can a single digit turn a number into a multiple of ten?'],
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
 '第一行 T，1 ≤ T ≤ 10。接下来每行 8 个整数，前四个是 A，后四个是 B。每组输出小写 yes 或 no，各占一行。|First T, 1 ≤ T ≤ 10. Each of the next T lines has eight integers: four faces of A, then four of B. Print lowercase yes or no for each case on its own line.',
 [['2\n2 3 6 9 3 3 4 5\n5 5 5 5 5 5 5 5','yes\nno'],['1\n1 2 3 4 2 3 4 5','no'],['1\n5 4 3 3 6 2 9 3','yes'],['1\n1 2 6 9 3 3 3 8','yes'],['2\n1 1 3 3 2 2 2 2\n10 10 10 10 1 1 1 1','no\nno']],
 ['一次对决有 16 个等可能的面组合。去掉平局后要比较哪些数？|There are 16 equally likely face pairs. What two counts decide the winner after ties are removed?', '先确定 A 和 B 谁胜，再列出 C 的全部可能。面出现的顺序重要吗？|Determine the winner between A and B first. Can you enumerate C without considering face order?'],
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
 '第一行 T，1 ≤ T ≤ 10000。之后每行依次为 A、B、a、b、f。A、B、f 在 0 到 10⁹ 之间，a、b 在 1 到 10⁹ 之间。每组输出一行 x。|First T, 1 ≤ T ≤ 10000. Each test line gives A, B, a, b, f in that order. A, B, f range from 0 to 10⁹ and a, b from 1 to 10⁹. Print x for each case on its own line.',
 [['2\n1 2 3 4 6\n5 0 1 1 4','7\n0'],['2\n3 9 1 4 7\n0 0 7 2 5','7\n6'],['1\n2 2 1 3 5',7],['3\n0 3 6 5 7\n0 0 2 2 8\n2 0 3 1 9','8\n9\n7'],['1\n0 0 1 999999999 1000000000','999999999000000000'],['1\n0 0 6 8 0',0]],
 ['若题目保证答案不超过 10，能否逐个试 x，并把 x 拆成 i 枚甲和 x−i 枚乙？|If the answer is at most 10, can you try every x and every split into i A chips and x−i B chips?', '换个方向：仍然会失败的礼物最多有几枚？先固定能再兑 k 次，分别算最多能收到多少甲和乙。|Turn the question around. How large a gift can still fail? Fix k additional trades and maximize the two gift counts separately.'],
 '先把已有的乙筹码尽量换成甲。目标只看甲，兑换又不会损失甲，所以早点换不会吃亏。记剩下的乙为 `r = B % b`，还缺的甲为 `d = f - A - (B // b) * a`。若 d ≤ 0，已经成功，答案是 0。\n\n**怎样证明六枚不够？** 样例第一组还缺 5 甲，有 2 乙，4 乙可换 3 甲。再给 1 甲和 5 乙，总共 7 乙只能换一次。新增的甲只有 1 + 3 = 4。只要存在这一种失败的分法，六枚就无法保证成功。\n\n**失败时最多能收到多少？** 按能多换几次来分类。若一次也没多换，最多收 1 乙，否则加上原有的 2 乙就够换了；最多收 4 甲，否则已经成功。共 5 枚。\n\n若能多换一次，最多收 5 乙，否则够换两次。兑换已得到 3 甲，所以最多再收 1 甲仍会失败，共 6 枚。能多换两次就能得到 6 甲，必然成功。因此最多 6 枚会失败，7 枚一定够。\n\n**换成一般的数字。** 设礼物中的甲、乙分别有 u、v 枚，凑出 k 次额外兑换。失败意味着 `u + k × a ≤ d − 1`，因此 u 最多为 `d − 1 − k × a`。\n\n恰好能换 k 次，说明 `k × b ≤ r + v < (k + 1) × b`。乙筹码是整数，所以 v 最多为 `(k + 1) × b − 1 − r`。这个取值恰好差一枚才够再换一次。两种上限可以同时取到。\n\n**需要逐个试 k 吗？** k 每增加 1，甲的上限减少 a，乙的上限增加 b，总数改变 b−a。若 b ≤ a，取 0 次就能达到最大值。若 b > a，取最大的可行 k。因为 u 至少为 0，必须有 `k × a ≤ d − 1`，故最大 k 是 `(d - 1) // a`。\n\n比最大失败总数多给一枚，所有分法都成功。给得更少呢？从那份失败的礼物里拿走一些筹码，甲和可兑换次数都不会增加，仍会失败。这就证明了最小性。每组只需固定次数的算术运算。|Trade the complete groups of B you already have. Only A counts toward the goal, and trading never costs A, so doing it early is safe. This leaves `r = B % b` chips of B and a shortage of `d = f - A - (B // b) * a` chips of A. If d ≤ 0, we need no gift.\n\n**How can six fail?** In the first example we need 5 more A and have 2 B. Each 4 B buys 3 A. Give 1 A and 5 B. The resulting 7 B buy just one trade. We gain only 1 + 3 = 4 A. This single failing split disproves a guarantee of success with six.\n\n**How large can a failing gift be?** Group gifts by the number of extra trades they allow. With no extra trades, we can receive at most 1 B: one more would bring the 2 we have up to 4. We can receive at most 4 A before succeeding. That makes five chips.\n\nWith one extra trade we can receive at most 5 B before a second trade becomes possible. The first trade already gives 3 A, so we can receive only 1 more A and still fail. That makes six chips. Two trades give 6 A, enough by themselves. Six is the largest failing gift, so seven always works.\n\n**Now use variables.** Let the gift contain u chips of A and v of B, allowing k extra trades. Failure means `u + k × a ≤ d − 1`. The most A we can receive is `d − 1 − k × a`.\n\nExactly k trades means `k × b ≤ r + v < (k + 1) × b`. Chip counts are integers, so the largest v is `(k + 1) × b − 1 − r`. This leaves us one chip short of another trade. We can take both maxima together.\n\n**Must we try every k?** Raising k by one lowers the A maximum by a and raises the B maximum by b. The total changes by b−a. If b ≤ a, zero trades maximizes the total. If b > a, choose the largest feasible k. Since u cannot be negative, `k × a ≤ d − 1`, giving a largest k of `(d - 1) // a`.\n\nOne more than the largest failing total guarantees success. For any smaller gift size, remove chips from that failing gift. Neither the A count nor the possible trades can increase, so this smaller gift still fails. This proves minimality. Each case uses a fixed number of arithmetic operations.',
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
 '第一行 T 和 k（1 ≤ T ≤ 10000，k 为 0 或 1）。每组先读 n，再读长度 3n 的 s。n ≥ 1，所有 n 之和至多 100000。无解只输出 −1。有解先输出操作次数，下一行输出 3n 个用空格分隔的数字，表示原串各位置的删除次序，从 1 开始。|Read T and k (1 ≤ T ≤ 10000; k is 0 or 1). For each case read n, then s of length 3n. Each n is positive and total n is at most 100000. Print only −1 if impossible. Otherwise print the move count followed by a line of 3n space-separated move numbers starting at 1, one per original position.',
 [['2 0\n2\nCOWOWC\n1\nWCO','2\n1 2 2 2 2 1\n-1'],['1 0\n2\nCOWCOW','1\n1 1 1 1 1 1'],['1 0\n4\nCOWOWCOWCWCO','2\n1 2 2 1 2 2 2 2 1 2 2 1'],['1 0\n4\nWCOCOWWCOWCO','2\n1 2 2 2 2 1 1 2 2 1 2 2'],['1 1\n2\nWCOWCO','2\n1 2 2 1 2 2'],['1 1\n2\nWCOOWC','3\n3 1 2 2 3 1']],
 ['先处理 n 为奇数和整串已经重复的情况。剩下的最少需要几次？|Settle odd n and an already repeated string first. How many moves are needed at a minimum in the remaining case?', '把左半第 i 块与右半第 i 块配对。试着在两块中删除同一个字母，使剩下的两字母顺序一致。|Pair block i of the first half with block i of the second. Can you remove the same letter from both so the remaining two letters agree in order?'],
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
