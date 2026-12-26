import {L,S,Q,T,K,X,D} from './cpp-model.js';
const r=String.raw;

L('20.1','独立读题：确认每次询问的含义|Read an unfamiliar query carefully',[
 S('先把题目变成一个小实验|Make a small experiment first',
 '从这里开始，题目不会先告诉你该用哪种算法。先读 **本课练习**，再按需要回来看这一页。\n\n遇到多次修改时，先确认两件事：修改作用在原数组还是当前数组，以及后续询问是否保留前一次改动。对同一位置连续改两次，手算一个能区分两种理解的小例子。|From here, problems come without an algorithm label. Open **Exercise** first and return to this page if useful.\n\nFor repeated changes, confirm two things first: which array is edited, and whether later queries see earlier changes. Hand-trace two edits at the same position using an example where the two readings give different answers.'),
 S('用小程序守住已经理解的部分|Keep a simple version as a check',
 '先写一个按题意直接计算的小程序。即使过不了最大数据，它也能验证你后来想到的方法。改进时，一次只换最慢的一步，在同一组小数据上对比两份输出。|Write a direct program first. Even if it cannot handle the largest cases, it can check a faster idea. Replace one expensive step at a time and compare outputs on the same small data.',
 T(['数据|Test','想排除的错误|What it checks'],[['只有一项|One item','首尾边界|Boundaries'],['所有值相同|All values equal','重复值|Duplicates'],['两次修改不同位置|Edits at two positions','改动是否保留|Whether changes persist']]))
],Q('原数组 `[1, 2]`，每次询问独立。先把第 1 项改为 8，再问第 2 项改为 5 后的总和。第二问答案？|Start with `[1, 2]`. Queries are independent. First replace item 1 with 8. Then ask for the sum after replacing item 2 with 5. What is the second answer?', ['6','13'],0,'第二次从原数组重新开始。|The second query begins with the original array.'),'milk-sum');
D('milk-sum','Milk Sum','给一个数组。将它从小到大排序成 b，按位置加权后的和是 `1×b₁ + 2×b₂ + … + n×bₙ`。\n\n每次询问把原数组第 i 项临时替换成 j，求替换后重新排序的加权和。每次询问都从原数组开始。|Sort an array in increasing order to obtain b. Its weighted sum is `1×b₁ + 2×b₂ + … + n×bₙ`.\n\nFor each query, temporarily replace item i in the original array by j. Report the weighted sum after sorting again. Every query starts from the original array.',
 '- 第 1 行读入 n（1 ≤ n ≤ 150000），第 2 行读入 n 个数组元素（0 到 10⁸）。\n- 第 3 行读入 q（1 ≤ q ≤ 150000），接着 q 行每行 `i j`（1 ≤ i ≤ n，0 ≤ j ≤ 10⁸）。\n- 每行输出一次独立询问后的排序加权和。|- Line 1: n (1 ≤ n ≤ 150,000); Line 2: n array values (0 to 10⁸).\n- Line 3: q (1 ≤ q ≤ 150,000); next q lines: `i j` (1 ≤ i ≤ n, 0 ≤ j ≤ 10⁸).\n- Output: one weighted sum per independent query.',
 [['4\n3 1 4 1\n3\n1 2\n2 5\n3 1','25\n39\n18'],['1\n5\n2\n1 2\n1 8','2\n8'],['3\n4 4 4\n3\n1 4\n2 1\n3 8','24\n21\n36'],['4\n1 2 3 4\n2\n1 4\n4 1','36\n21'],['3\n8 2 6\n3\n2 4\n1 1\n3 6','40\n23\n38'],['3\n0 2 0\n3\n2 0\n1 3\n3 0','0\n13\n6'],['8\n'+Array(8).fill('100000000').join(' ')+'\n1\n4 100000000','3600000000']],
 ['把原数组复制一份排序为 `b` 并预处理前缀和；只替换一个数时，只有位于旧位置 `p` 与新位置 `q` 之间的元素会整体左移或右移一格，其余元素位置与权重不变。|Keep a sorted copy `b` with prefix sums; replacing one value shifts only the elements between its old index `p` and new index `q` by one position, leaving all others unchanged.','先从初始加权和减去旧值贡献 `(p + 1) * old`：若 `x < old`，区间 `[q, p - 1]` 右移一格（加上区间和）；若 `x > old`，删除旧值后新位置为 `q - 1`，区间 `[p + 1, q - 1]` 左移一格（减去区间和），最后加上新值贡献 `(q + 1) * x`。|Subtract `(p + 1) * old` from the base score: if `x < old`, add the sum of `b[q..p-1]` (shifted right); if `x > old`, decrement `q` for the deleted copy and subtract `b[p+1..q]` (shifted left), then add `(q + 1) * x`.'],
 '**先固定下标。** 另外保存排序后的 b，代码从 0 编号，权重是下标加 1。用第一个等于旧值的位置 p。相同的数可以互换，不影响加权和。先扣掉旧值的贡献。\n\n**向左移。** 新值更小时，用第一个大于等于新值的位置 q。原来下标 q 到 p−1 的数各向右移一格，权重各加 1。因此加上这些数的和，再加上新值乘 q+1。\n\n**向右移。** 新值更大时，先在原来的 b 中找插入位置。它左边的旧值会被删，所以 q 要再减 1。下标 p+1 到 q 的数各左移一格，扣掉这段总和。若新旧相等，直接用原答案。\n\n**样例第二问。** `[1,1,3,4]` 原来是 28。把一个 1 换成 5，先扣掉 1，中间的 1、3、4 都左移，扣 8，最后加入 4×5，得到 39。\n\n用前缀和求移动部分的和，用二分找位置。每次只改局部变量，不碰原数组。时间 O((n+q) log(n+1))。|**Fix the indexing.** Keep a sorted copy b. The code uses zero-based indices, with weight equal to index plus one. Let p be the first copy of the old value. Equal copies are interchangeable. Subtract the old contribution.\n\n**Move left.** For a smaller replacement, q is the first position at least as large as the new value. Items q through p−1 move right one place and gain one unit of weight. Add their sum and then the new value times q+1.\n\n**Move right.** For a larger replacement, find its insertion point in the original sorted copy. The deletion to its left reduces that index by one. Items p+1 through q slide left one place, losing their sum. Equal replacements need no changes.\n\n**Query two.** `[1,1,3,4]` originally scores 28. Replace a 1 with 5. Remove 1, subtract 8 for the shifted 1, 3 and 4, then add 4×5. The result is 39.\n\nPrefix sums give the moved range’s sum and binary search gives both positions. Change only local variables per query. Time O((n+q) log(n+1)).',
 r`int n;
cin >> n;
vector<long long> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
vector<long long> b = a, sum(n+1);
sort(b.begin(), b.end());
long long base = 0;
for (int i = 0; i < n; i++) {
    sum[i+1] = sum[i] + b[i];
    base += (i+1) * b[i];
}
int queries;
cin >> queries;
for (int t = 0; t < queries; t++) {
    int i;
    long long x;
    cin >> i >> x;
    long long old = a[i-1];
    int p = lower_bound(b.begin(), b.end(), old) - b.begin();
    int q = lower_bound(b.begin(), b.end(), x) - b.begin();
    long long score = base - (p+1)*old;
    if (x < old) score += sum[p] - sum[q];
    if (x > old) {
        q--;
        score -= sum[q+1] - sum[p+1];
    }
    cout << score + (q+1)*x << "\n";
}`,{official:1326,season:'2023 年美国公开赛|2023 US Open',syntax:X('vector<int> a = {2, 7};\nvector<int> b = a;\nb[0] = 3;\ncout << a[0] << " " << b[0];','2 3'),sample:'把原数组第 1 项 3 换成 2 后排序为 `[1, 1, 2, 4]`，加权和 `1×1 + 2×1 + 3×2 + 4×4 = 25`；后两问分别得到 `[1, 3, 4, 5]`（39）和 `[1, 1, 1, 3]`（18）。|Replacing item 1 (`3`) with `2` sorts to `[1, 1, 2, 4]` with weighted sum `1+2+6+16 = 25`; queries 2 and 3 yield 39 and 18.'});

L('20.2','独立推理：分析单次操作的影响|Reason about a single allowed move',[
 S('先读懂比较标准|Read the comparison rule',
 '两列数按**字典序**比较时，从左往右找第一个不同的位置。这个位置上的数字更大，整列就更大。若较短的一列完全等于另一列的开头，则较长的一列更大。|To compare two sequences **lexicographically**, look for the first position where they differ. The one with the larger number there wins. If the shorter sequence matches the entire beginning of the longer one, the longer one wins.',
 T(['A','B','更大|Larger'],[['4 1','3 9 9','A'],['5 2','5 2 1','B'],['2 8 1','2 7 9','A']]),
 '数字按数值比较。10 比 9 大，即使字符串形式的第一个字符是 1。|Compare numbers as numbers. Ten is larger than nine even though its decimal spelling starts with 1.'),
 S('先给自己的推断找麻烦|Try to break your own claim',
 '若想移动某一个元素，先写出两个互相竞争的候选方案，再用比较规则决定优劣。特别试试最大值出现两次、所有数相同、以及完全不移动的情况。|If you want to move one item, write down two competing candidates. Apply the comparison rule to choose between them. Test a repeated maximum, all equal values and the option of doing nothing.')
],Q('`[6, 4, 4]` 和 `[6, 4, 3, 9]`，哪个更大？|Which is larger, `[6, 4, 4]` or `[6, 4, 3, 9]`?', ['第一列|First','第二列|Second'],0,'第一次不同出现在第三位。|They first differ at position three.'),'best-line');
D('best-line','The Best Lineup','给定一列奶牛的编号。开始前至多做一次移动：选择一头牛，把它插到原来位置之前的某处，其他牛相对次序不变。\n\n然后从前往后逐头处理。每头可以放到新队列末尾，也可以跳过。输出所有可能的新队列中字典序最大的一列。先比较第一处不同的数；若一列是另一列的前缀，较长者更大。|You have a line of labeled cows. Before processing, you may move at most one cow to any earlier position, keeping all others in relative order.\n\nThen process cows from front to back. Either append each cow to the end of a new line or skip it. Print the lexicographically greatest line obtainable. Compare the first differing numbers; if one line is a prefix of the other, the longer wins.',
 '- 第 1 行读入 T（1 ≤ T ≤ 100）。\n- 每组先读 n（1 ≤ n ≤ 200000，总和 ≤ 10⁶），再读 n 个 1 到 n 的编号（可重复）。\n- 每组输出一行空格分隔的字典序最大队列。|- Line 1: T (1 ≤ T ≤ 100).\n- Each case: n (1 ≤ n ≤ 200,000, sum ≤ 10⁶) followed by n labels in 1..n (duplicates allowed).\n- Output: one space-separated line per case with the lexicographically greatest lineup.',
 [['2\n6\n3 1 2 3 4 2\n3\n3 1 3','4 3 3 2\n3 3 1'],['1\n1\n1',1],['1\n4\n4 3 2 1','4 3 2 1'],['1\n5\n1 2 3 4 5','5 4'],['2\n4\n3 3 3 3\n3\n2 1 3','3 3 3 3\n3 2 1'],['1\n5\n3 3 2 1 2','3 3 2 2 1'],['1\n6\n5 2 1 4 2 3','5 4 3 2']],
 ['不移动时，最优结果由从右往左扫描得到的后缀最大值组成：只要某元素不小于其右侧所有元素就保留它。|Without any move, the optimal line consists of all suffix maxima found by scanning right to left: keep every element at least as large as every element to its right.','记录不移动时保留的下标 `keep`；依次检查每个被跳过间隙 `[start, pos)`，找到首个区间最大值 `>= nextValue`（末尾视作 `0`）的间隙，把 `a[pos]` 移到 `start` 后再做一次后缀最大值扫描。|Store the kept indices `keep`; scan each skipped gap `[start, pos)` for the first gap whose maximum is `>= nextValue` (`0` after the last kept item), move `a[pos]` to `start`, and run the suffix-maximum pass once more.'],
 '**不移动时的结果。** 第一项应选全局最大值。若并列，选最早的不会损失任何后续选择。对剩余部分重复。等价于从右往左扫描，保留不小于右侧最大值的每一项，包括相等的。\n\n**唯一有效的移动方式。** 原本被跳过的数右边有一个更大的数，把它往前移仍会被跳过。对原本保留的一项 x，把它移到前一保留项之后，就能让两者之间整段被跳过的数重新有机会。移动得更少只开放部分，越过更大的保留项则无法保住原来的大数顺序。越过相等的项没有额外好处。\n\n**判定一段间隙是否有效。** 这一段里每个数都严格小于 x。若最大值小于下一保留项，仍会被跳过；若大于等于它，就能插入至少一项。末尾没有下一项时，用 0 比较即可，因为编号都为正。\n\n**优先选择第一个有效间隙。** 若插入项比下一项大，后面再移动就已经输在这里。若相等，这次可以多保留一个相同的值。更晚的移动只能在某个值后面加严格更小的数，无法补上这个相同的值。\n\n样例首组不移动得到 4、2。把 4 移到最前，3、1、2、3 都有机会；再从右往左筛，得到 4、3、3、2。每个间隙只扫一次，只做一次实际移动。总时间 O(n)。|**Without a move.** The first item should be the global maximum. Taking its earliest copy keeps every later option. Repeat on the remaining suffix. Equivalently, scan backward and keep every item at least as large as all items to its right, including ties.\n\n**Moves that help.** A skipped item has a larger one to its right and stays skipped if moved earlier. A kept item x can move just behind the preceding kept item. This makes their entire skipped gap available after x. Moving less frees only part of the gap. Moving across a larger kept item loses the original order of large values. Crossing equal copies gains nothing extra.\n\n**Testing a skipped gap.** Every skipped item in this gap is strictly below x. If the gap maximum is below the next kept value, it is still skipped. If at least as large, it can now be included. Use zero for a missing next item because labels are positive.\n\n**Choosing the first useful gap.** If the insertion beats the next value, a later move loses at this first difference. If it ties, we keep an extra copy of that value. A later move can only insert numbers strictly smaller than the item it moves. It cannot add another copy of this value.\n\nIn the first case, the original choice is 4, 2. Moving 4 to the front exposes 3, 1, 2, 3. The backward scan now gives 4, 3, 3, 2. Scan each gap once and perform at most one actual move. Total time O(n).',
 r`int tests;
cin >> tests;
for (int t = 0; t < tests; t++) {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> keep = positions(a);
    int start = 0;
    for (int j = 0; j < keep.size(); j++) {
        int pos = keep[j], nextValue = 0;
        if (j+1 < keep.size()) nextValue = a[keep[j+1]];
        int largest = 0;
        for (int k = start; k < pos; k++) largest = max(largest, a[k]);
        if (largest > 0 && largest >= nextValue) {
            int x = a[pos];
            for (int k = pos; k > start; k--) a[k] = a[k-1];
            a[start] = x;
            break;
        }
        start = pos + 1;
    }
    for (int i : positions(a)) cout << a[i] << " ";
    cout << "\n";
}`,{helpers:`vector<int> positions(const vector<int>& a) {
    vector<int> keep;
    int largest = 0;
    int n = a.size();
    for (int i = n-1; i >= 0; i--) {
        if (a[i] >= largest) {
            keep.push_back(i);
            largest = a[i];
        }
    }
    reverse(keep.begin(), keep.end());
    return keep;
}`,official:1494,season:'2025 年 2 月|February 2025',syntax:X('vector<int> a = {8, 2, 1};\nreverse(a.begin(), a.end());\ncout << a[0];',1),sample:'第一组把 `4` 移到开头得到 `4 3 1 2 3 2`，按后缀最大值选出 `4 3 3 2`；第二组把末尾 `3` 移到第 2 位得到 `3 3 1`。|In case 1, moving `4` to the front gives `4 3 1 2 3 2`, yielding `4 3 3 2`; in case 2, moving the trailing `3` before `1` gives `3 3 1`.'});

L('20.3','独立验证：从小规模推广|Verify a claim beyond small cases',[
 S('同一个故事，新的输出|A familiar story with a different output',
 '下一题的 Bronze 版本可能在你的模拟卷里出现过。Silver 版改变了输出和数据规模。先把它当成新题，不打开旧代码。\n\n对 3 个位置列出能做的每一种操作。每一行代表一种操作，每一列对应一个位置。每格填 0 或 1 来表示该位置是否符合要求，再手算总答案。|You may have seen the Bronze version of the next problem on a practice paper. The Silver version changes both the output and the limits. Read it afresh with your old code closed.\n\nFor three positions, list all possible operations. Give each operation a row and each position a column. Put 0 or 1 in each cell for whether it qualifies. Compute the total by hand.'),
 S('从错误回到第一处分歧|Trace an error to the first disagreement',
 '若快速算法和手算不同，先对比每个位置贡献了多少。减少输入，保留错误，直到能指出是哪一类操作多算或漏算。\n\n如果是模考后回来复盘，就选一题，写下第一条错误判断，造一个能推翻它的最小输入。关掉原程序，用自己的推理重写。|If the fast method disagrees with your hand work, compare contributions at each position. Shrink the input while preserving the error until you can identify which operations were missed or counted twice.\n\nIf you came back after a mock, choose one problem. Write the first wrong claim and a minimal example that disproves it. Close the old code and rebuild from your own reasoning.',null,'',
 K(`// Stress-check fast() against brute() on small cases:
if (fast(tc) != brute(tc)) {
    cerr << "Mismatch:\n" << tc << "\n";
    cerr << "fast=" << fast(tc) << " brute=" << brute(tc);
}`,'用暴力程序对拍小数据可快速找出反例，再缩小反例规模以定位漏算或多算的那一类情况。|Cross-checking `fast()` against `brute()` on tiny cases surfaces a minimal counterexample to isolate missed or double-counted cases.'))
],Q('你提出的公式和手算只相差 1。最有帮助的下一步是？|Your formula differs from the hand result by one. What is the most useful next step?', ['给公式加 1|Add one to the formula','找出具体哪次操作被漏算或多算|Identify the single missing or extra operation'],1,'先定位分歧才能判断公式在哪些条件下需要修改。|Locate the disagreement before deciding when the formula needs to change.'),'silver-checkups');
D('silver-checkups','Cow Checkups','有两列长度为 n 的编号 a、b。必须选择一次 `1 ≤ l ≤ r ≤ n`，反转 a 的第 l 到 r 项。统计反转后有几个位置 i 满足 `a[i] = b[i]`。\n\n输出所有不同 (l,r) 的这个数量之和。不同操作即使得到相同数组也要分别计算。|Two sequences a and b have length n. Choose exactly one pair `1 ≤ l ≤ r ≤ n` and reverse positions l through r of a. Count the positions i where `a[i] = b[i]` afterward.\n\nSum this count over every choice of (l,r). Count different operations separately even if their resulting arrays are identical.',
 '- 第 1 行读入 n（1 ≤ n ≤ 500000）。\n- 第 2、3 行各读入 n 个 1 到 n 的整数，依次表示数组 a 和 b。\n- 输出所有反转操作产生的匹配数总和。|- Line 1: n (1 ≤ n ≤ 500,000).\n- Lines 2–3: arrays a and b, each with n integers in 1..n.\n- Output: the total match count summed over all reversals.',
 [['4\n1 2 1 2\n2 1 2 1',10],['1\n1\n1',1],['3\n1 2 3\n1 2 3',12],['3\n1 1 1\n2 2 2',0],['4\n1 1 1 1\n1 1 1 1',40],['5\n2 2 3 4 5\n2 3 4 5 2',19]],
 ['改为按每个原位置 `i` 统计贡献：分开计算“不包含 `i` 的反转”（仅当 `a[i] == b[i]` 时，左右两侧子区间各有 `x*(x+1)/2` 个）与“包含 `i` 的反转”。|Switch to counting each original index `i`’s contribution separately for reversals missing `i` (when `a[i] == b[i]`, adding `x*(x+1)/2` on each side) and reversals containing `i`.','令 `d(i) = min(i, n + 1 - i)`，把 `i` 反转到 `j` 的合法区间数恰为 `min(d(i), d(j))`；将 `b` 中每种编号的 `d(j)` 排序并建前缀和，固定 `i` 后用 `lower_bound` 批量累加两侧贡献（总和用 `long long`）。|With `d(i) = min(i, n + 1 - i)`, exactly `min(d(i), d(j))` reversals map `i` to `j`; group and sort `d(j)` by label in `b` with prefix sums, then use `lower_bound` per `i` to sum in `long long`.'],
 '**一、没有动到 i。** 若 a[i]=b[i]，在 i 左边或右边的所有反转都会保留这个匹配。长度为 x 的一段有 x(x+1)/2 个子区间，因为左端依次有 x、x−1、…、1 个右端可选。两侧分别相加。\n\n**二、反转包含 i。** 目标是把 a[i] 送到 j，且 a[i]=b[j]。用从 1 开始的编号。最短区间从较小的下标到较大的下标。两端每次同时向外扩一格，i 仍然去 j，因为两端之和必须等于 i+j。其他扩法都不行。\n\n**三、统计扩展次数。** 令 `d(i)=min(i,n+1−i)`。连最短那次算在内，次数恰好是 `min(d(i),d(j))`。例如 n=6、i=2、j=4，有 `[2,4]` 和 `[1,5]` 两种。i=j 也适用，这时 i 是反转中心。\n\n**四、相同编号可能很多。** 把 b 中每种编号出现位置的 d 值单独排序。固定 i，令 x=d(i)，只查与 a[i] 相同的那一列。小于 x 的值贡献它们本身，其余每个贡献 x。\n\n**五、批量计算。** 对每列建前缀和，二分找到第一个不小于 x 的位置，两部分就能一起算出。加上第一步的贡献。时间 O(n log(n+1))，空间 O(n)，总和用 `long long`。|**1. Reversals missing i.** If a[i]=b[i], all reversals entirely to the left or right preserve this match. A side of length x has x(x+1)/2 subintervals since successive left ends have x, x−1, …, 1 possible right ends. Add both sides.\n\n**2. Reversals containing i.** We want a[i] to land at j with a[i]=b[j]. Use one-based positions. The shortest interval spans the two indices. Extend both ends by one together and i still goes to j: the endpoints must sum to i+j. No other extensions work.\n\n**3. Count extensions.** Let `d(i)=min(i,n+1−i)`. Including the shortest interval, the count is exactly `min(d(i),d(j))`. For n=6, i=2, j=4 we have `[2,4]` and `[1,5]`. This works for i=j too, when i is the center.\n\n**4. There may be many equal labels.** Group the d values of positions in b by label and sort each list. Fix i and set x=d(i). Look only in the list for a[i]. Values below x contribute themselves; every other value contributes x.\n\n**5. Add in batches.** Build prefix sums per list. Binary-search for the first value at least x to handle both parts at once. Include the contribution from step 1. Time O(n log(n+1)), space O(n), with a `long long` total.',
 `int n;
cin >> n;
vector<int> a(n+1), b(n+1);
vector<vector<int>> depth(n+1);
for (int i = 1; i <= n; i++) cin >> a[i];
for (int i = 1; i <= n; i++) {
    cin >> b[i];
    depth[b[i]].push_back(min(i, n+1-i));
}
vector<vector<long long>> prefix(n+1);
for (int v = 1; v <= n; v++) {
    auto& row = depth[v];
    if (row.empty()) continue;
    sort(row.begin(), row.end());
    prefix[v].push_back(0);
    for (int x : row) prefix[v].push_back(prefix[v].back() + x);
}
long long answer = 0;
for (int i = 1; i <= n; i++) {
    if (a[i] == b[i]) answer += intervals(i-1) + intervals(n-i);
    int v = a[i], x = min(i, n+1-i);
    const auto& row = depth[v];
    if (row.empty()) continue;
    int split = lower_bound(row.begin(), row.end(), x) - row.begin();
    int count = row.size();
    answer += prefix[v][split] + 1LL * (count - split) * x;
}
cout << answer;`,{helpers:`long long intervals(long long x) {
    return x * (x+1) / 2;
}`,official:1470,season:'2025 年 1 月|January 2025',syntax:X('vector<vector<int>> a(4);\na[2].push_back(7);\nconst auto& row = a[2];\ncout << row[0];',7),sample:'共有 10 个区间 `(l, r)`：反转 `[1,2]`、`[2,3]`、`[3,4]`、`[1,4]` 分别产生 2、2、2、4 个匹配（其余为 0），总计 `2 + 2 + 2 + 4 = 10`。|Of all 10 intervals `(l, r)`, reversing `[1,2]`, `[2,3]`, `[3,4]`, and `[1,4]` produce 2, 2, 2, and 4 matches respectively, totaling 10.'});

L('20.4','独立完成一套 Silver 比赛|Take a full Silver contest',[
 S('选一套没读过的 Silver 卷|Choose an unseen Silver paper',
 '找一个能连续投入四小时的时间。选 **Silver** 的一套题，留另一套做以后独立检验。先通读三题，写下每题你能确定解决的范围，选择最有把握的一题开始。\n\n**运行** 只测输入框。**提交** 记录这次程序的本地结果。每题代码分开保存，切题不会清空。关掉网页，计时仍会继续。|Choose a time when you have four uninterrupted hours. Pick one **Silver** paper and save the other for an independent check later. Read all three problems, identify the cases you can solve for each, and start with your strongest one.\n\n**Run** uses the input panel. **Submit** records the local result of that version. Each problem keeps a separate editor. Closing the page does not pause the clock.'),
 S('卡住时保留可检验的进展|Keep progress you can test',
 '如果暂时想不出满分解，先读评分条件，针对受限子任务写出你确定正确的程序。留一份已验证的版本，再逐步改进。若一段时间仍在重复同一种尝试，就切题。|If a full solution is out of reach, open **Scoring** below the sample and write a reliable program for a restricted subtask first. Keep a tested version before improving it. If you find yourself repeating the same attempt, switch problems.',
 T(['现象|What happened','下一步|Next action'],[['题意不确定|Unclear rule','构造能区分两种理解的例子|Find a case separating the two readings'],['小输入正确，大输入太慢|Correct but too slow','找重复工作|Identify repeated work'],['偶尔出错|Occasional failures','与简单程序逐项对比|Compare with a direct implementation']]),'',
 K(`// Pre-submit checklist (Silver C++17):
// 1. long long for sums/products > 2e9 & 1LL << i
// 2. ios::sync_with_stdio(false); cin.tie(nullptr);
// 3. Test n=1, all equal, min/max bounds, zero answer
// 4. Complexity fits ~1e8 ops (O(n log n) for n <= 2e5)`,'提交前逐项核对溢出、快速 I/O、极端边界与时间复杂度，可避免绝大多数非算法失分。|Checking overflow, fast I/O, edge cases, and complexity before submitting prevents most avoidable mistakes.')) ,
 S('赛后复盘与持续提升|Review and next steps',
 '交卷后把原提交放到官方练习评测，记录真实结果。只选最接近完成的一题，找到第一次偏离正确思路的位置。补那一小节，从空白重写，再用保留的陌生卷检验。\n\n能在新题中独立解释为什么正确、为什么来得及，并写出通过官方测试的程序，比记住某套卷更有用。晋级由正式比赛评测和该场分数线决定。正式参赛前查阅当季规则，比赛时关闭本课程、题解和 AI 工具。|After finishing, check your original submissions on the official practice judge and record the results. Choose the closest miss. Find the first faulty step, revisit that lesson, and write a new solution from blank. Test yourself on the unseen paper you saved.\n\nLook for independent explanations of correctness and runtime, followed by code that passes official tests on unfamiliar problems. Promotion depends on the actual contest and its cutoff. Read the current rules before competing and close the course, solutions and AI tools during live competition.')
],Q('所有本地测试都通过，下一步怎样判断这次模拟的表现？|All local tests passed. How do you evaluate your mock?', ['换算成 1000 分|Convert to 1000 points','用原提交去官方练习评测|Check the same submissions on the official practice judge'],1,'本地只测试部分情况，不能给出官方分数。|Local checks cover selected cases and cannot give an official score.'));
