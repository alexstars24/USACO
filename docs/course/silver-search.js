import {L,S,Q,T,W,K,X,D} from './cpp-model.js';
const r=String.raw;

L('15.1','在有序数组里找边界|Find a boundary in sorted data',[
 S('用上下界定位重复值的范围|Locate duplicate ranges with lower and upper bounds',
 '在 `[1, 4, 4, 4, 9]` 中只找到任意一个 4 无法知道共有几个 4。正确做法是求两个边界：第一项 **≥ 4** 的位置与第一项 **> 4** 的位置，两者下标之差正好是 4 的出现次数。|Finding one arbitrary 4 in `[1, 4, 4, 4, 9]` does not tell you how many fours exist. Instead, locate two boundaries: the first position **≥ 4** and the first position **> 4**. Their index difference is the exact count of fours.',
 T(['下标|Index',0,1,2,3,4,5],[['值|Value',1,4,4,4,9,'末尾|End'],['≥ 4','×','✓','✓','✓','✓','—'],['> 4','×','×','×','×','✓','—']]),
 '答案是下标 1 和 4。因此有 4−1=3 项。若找严格大于 9 的位置，就会到达下标 5，即末尾之后。|The two indices are 1 and 4. The count is 4−1=3. Looking for the first item above 9 takes us to index 5, just past the end.'),
 S('用 lower_bound 与 upper_bound 统计区间元素|Count values in [L, R] with lower_bound and upper_bound',
 '`lower_bound` 找第一项 ≥ 目标值，`upper_bound` 找第一项 > 目标值。像 `sort` 一样，给它们起点和不包含的终点，最后写目标值。|`lower_bound` finds the first item ≥ the target. `upper_bound` finds the first item > the target. As with `sort`, pass the beginning and the excluded end. Put the target last.',
 X(`vector<int> a = {1, 4, 4, 4, 9};
auto left = lower_bound(a.begin(), a.end(), 4);
auto end = upper_bound(a.begin(), a.end(), 4);
cout << left - a.begin() << " " << end - left;`,'1 3'),
 '返回的是迭代器。两个向量迭代器相减，得到它们之间跨过几项。查询前先排序，每次查询用 O(log n)。下一页课程会拆开这个过程。|Each call returns an iterator. Subtract two iterators into the same vector to count the positions between them. Sort before searching. Each search takes O(log n). The next lesson explains why.',
 K(`// a must be sorted ascending
auto itL = lower_bound(a.begin(), a.end(), L); // first >= L
auto itR = upper_bound(a.begin(), a.end(), R); // first >  R
int idxL = itL - a.begin();
int idxR = itR - a.begin();
int cntInRange = itR - itL; // count of values in [L, R]`,'查找前必须先 `sort`；若无匹配元素，返回 `a.end()` 且相减仍正确；单次查询 O(log n)。|Sort `a` first; if no element matches, the result is `a.end()` and subtraction still works cleanly in O(log n).'))
],Q('在 `[1,4,4,4,9]` 中查找 6，两个边界的下标是多少？|What are the two boundary indices for 6 in `[1,4,4,4,9]`?', ['3, 4','4, 4','4, 5'],1,'9 是第一个大于等于 6 的数，也严格大于 6。|9 is both the first value at least 6 and the first strictly above it.'),'score-band');
D('score-band','重复的分数|Repeated scores','第 12 章的分数查询增加到 20 万次。给定 n 个分数，每次问落在闭区间 `[l, r]` 内的分数之和。重复分数分别计算。|The score queries from Chapter 12 now number up to 200000. For each closed interval `[l, r]`, sum all scores in that range. Include every copy of a repeated score.',
 '- 第一行：两个整数 n、q（1 ≤ n, q ≤ 200000）。\n- 第二行：n 个分数（0 到 10⁹）。\n- 接下来 q 行：每行两个整数 l、r（0 ≤ l ≤ r ≤ 10⁹）。\n- 输出：共 q 行，每行输出闭区间 `[l, r]` 内所有分数（含重复）之和。|- Line 1: two integers n and q (1 ≤ n, q ≤ 200000).\n- Line 2: n integer scores (0 to 10⁹).\n- Next q lines: two integers l and r (0 ≤ l ≤ r ≤ 10⁹).\n- Output: q lines, each giving the sum of all scores (with duplicates) in `[l, r]`.',
 [['5 3\n8 1 3 5 3\n3 5\n2 2\n0 8','11\n0\n20'],['1 1\n6\n7 9',0],['4 2\n2 2 2 2\n2 2\n0 1','8\n0'],['3 1\n1000000000 1000000000 1000000000\n0 1000000000',3000000000],['4 1\n2 5 7 3\n0 3',5]],
 ['先对分数升序排序并建前缀和数组 `p`，再用 `lower_bound(..., l)` 和 `upper_bound(..., r)` 把值域 `[l, r]` 映射为下标区间 `[a, b)`。|Sort the scores and build prefix sums `p`, then map `[l, r]` to index range `[a, b)` via `lower_bound` for `l` and `upper_bound` for `r`.','下标区间 `[a, b)` 的元素之和等于 `p[b] - p[a]`（空区间时 `a == b` 自然得 0）；前缀和需用 `long long` 防止 32 位溢出。|The sum over indices `[a, b)` is `p[b] - p[a]` (automatically 0 when `a == b`); store prefix sums in `long long` to prevent 32-bit overflow.'],
 '排序使满足要求的数连在一起。第一个 ≥ l 的下标为 a，第一个 > r 的下标为 b，需要下标 a 到 b−1。\n\n前 b 项减去前 a 项正好保留这些数。如果没有符合的数，a=b，结果也正确。\n\n排序和前缀和只做一次。时间 O((n+q) log n)，空间 O(n)。|Sorting puts all matching scores together. Let a be the first index with value ≥ l and b the first with value > r. We need indices a through b−1.\n\nSubtract the sum of the first a items from the first b. When nothing fits, a=b and the same formula gives zero.\n\nSort and build prefixes once. Time O((n+q) log n), space O(n).',
 r`int n, q;
cin >> n >> q;
vector<int> scores(n);
for (int i = 0; i < n; i++) cin >> scores[i];
sort(scores.begin(), scores.end());
vector<long long> p(n + 1);
for (int i = 0; i < n; i++) p[i+1] = p[i] + scores[i];
for (int i = 0; i < q; i++) {
    int l, r;
    cin >> l >> r;
    int a = lower_bound(scores.begin(), scores.end(), l) - scores.begin();
    int b = upper_bound(scores.begin(), scores.end(), r) - scores.begin();
    cout << p[b] - p[a] << "\n";
}`,{sample:'区间 `[3, 5]` 包含 `3, 3, 5`（和为 11）；`[2, 2]` 内没有分数（0）；`[0, 8]` 包含全部 5 个分数（和为 20）。|Interval `[3, 5]` holds `3, 3, 5` (sum 11); `[2, 2]` is empty (0); `[0, 8]` holds all five scores (sum 20).' });

L('15.2','每次只保留一半|Keep only half each time',[
 S('找第一个真的位置|Find the first true position',
 '对 `[2, 3, 5, 8, 9, 12]` 找第一项 ≥ 7。每个位置只回答是或否，得到 `否 否 否 是 是 是`。一旦为真，往后就都是真。这个性质叫**单调性**。|Find the first value ≥ 7 in `[2, 3, 5, 8, 9, 12]`. Each position answers yes or no: `no no no yes yes yes`. Once true, every later answer stays true. This property is **monotonicity**.',
 T(['下标|Index','−1','0 1 2','3 4 5','6'],[['答案|Answer','假定否|Assume no','× × ×','✓ ✓ ✓','假定是|Assume yes']]),
 '用 `lo` 保存一个已知为“否”的位置，`hi` 保存一个已知为“是”的位置。初始设在数组外侧的 `−1` 和 `6`（即 `a.size()`）：即使第 0 项已经满足条件，`−1` 仍保持为“否”；即使全部元素都不满足，`6` 仍保持为“是”。程序永远不会读取这两个哨兵位置。|Keep a known “no” at `lo` and a known “yes” at `hi`. Start outside the array at `−1` and `6` (`a.size()`): `−1` stays “no” even if index 0 already qualifies, and `6` stays “yes” even if nothing qualifies. Never read those two sentinel positions.'),
 S('每次比较中点将范围减半|Halve the search range at the midpoint',
 '取中间的整数下标 mid。若它为否，左边也都为否，可令 lo=mid。若它为是，可能就是答案，所以让 hi=mid 保留它。|Pick an integer index mid in the middle. If it says no, everything to its left also says no: set lo=mid. If yes, it might be the answer, so keep it by setting hi=mid.',
 W(['lo, hi','mid','比较|Test','新的范围|New bounds'],[['−1, 6',2,'5 < 7','2, 6'],['2, 6',4,'9 ≥ 7','2, 4'],['2, 4',3,'8 ≥ 7','2, 3']]),
 '两端相邻时，hi 就是第一个是。每次把范围约减半，这就是**二分查找**。|When the bounds become neighbors, hi is the first yes. This roughly halves the gap on every step: **binary search**.'),
 S('用循环不变量写零出错的二分|Write bug-free binary search with a loop invariant',
 '循环每次开始都保持的事实叫**不变量**。这里始终保持 `lo` 为否、`hi` 为是。若目标改成 20，所有真实元素都小于 20，循环结束时 `hi` 留在 6（即 `a.size()`）。|A fact kept true at the start of every iteration is an **invariant**. Here `lo` is always no and `hi` is always yes. If the target is 20, every real element is smaller, so `hi` finishes at 6 (`a.size()`).',
 X(`vector<int> a = {2, 3, 5, 8, 9, 12};
int lo = -1, hi = a.size();
while (hi - lo > 1) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= 7) hi = mid;
    else lo = mid;
}
cout << hi;`,3),
 '6 表示所有真实位置都不够大。先判断 `hi < n` 才能读取 `a[hi]`。|6 means every real item is too small. Check `hi < n` before reading `a[hi]`.',
 K(`// open-sentinel style: a[lo] < target, a[hi] >= target
int lo = -1, hi = a.size();
while (hi - lo > 1) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= target) hi = mid;
    else lo = mid;
}
// answer is hi (or a.size() if none)`,'用 `lo + (hi - lo) / 2` 计算中点可防止 `(lo + hi) / 2` 溢出；访问 `a[hi]` 前先检查 `hi < a.size()`。|Use `lo + (hi - lo) / 2` to avoid integer overflow, and check `hi < a.size()` before reading `a[hi]`.'))
],Q('在找第一个是时，mid 为是，为什么不能令 hi=mid−1？|For a first yes, why not set hi=mid−1 when mid is yes?', ['mid 可能正是第一个是|mid itself might be the first yes','减 1 会让循环变慢|Subtracting 1 makes the loop slower'],0,'必须保留已经找到的可行位置。|Keep the working position you just found.'));

L('15.3','答案没有排成数组时|Search without storing the answers',[
 S('把“求最早”转化为单调判定|Turn “earliest” into a monotone decision',
 '两台机器分别每 3 分钟和每 5 分钟生产一个零件，目标是求产满至少 6 个零件的最早时刻。把这个优化问题改写为判定函数 `enough(t)`：到第 t 分钟时，累计产量是否已达到 6。|Two machines finish one part every 3 and 5 minutes respectively, and we want the earliest minute with at least 6 parts. Rewrite this optimization question as a decision check `enough(t)`: by minute t, have at least 6 parts been completed.',
 W(['t','机器 A|Machine A','机器 B|Machine B','至少 6 个|At least 6'],[[9,3,1,'否|No'],[10,3,2,'否|No'],[11,3,2,'否|No'],[12,4,2,'是|Yes'],[13,4,2,'是|Yes']]),
 '时间增加，生产总量不会下降。于是可行性也具有单调性。直接对整数时间二分，每次只计算中点的答案。|More time cannot reduce output. Feasibility is monotone, so search integer times directly and compute only the answer at each midpoint.'),
 S('先定上界，再二分最小可行答案|Set a guaranteed bound and binary-search the minimum',
 '0 分钟不够；只用第一台机器，18 分钟一定够。将判定逻辑封装在 `enough` 中，再套用二分模板即可直接求得最小可行时刻。|Zero minutes is too short, while Machine A alone finishes in 18 minutes. Put the check inside `enough` and binary-search directly for the minimum feasible minute.',
 X(`int lo = 0, hi = 18;
while (hi - lo > 1) {
    int mid = lo + (hi - lo) / 2;
    if (enough(mid)) hi = mid;
    else lo = mid;
}
cout << hi;`,12,'',`bool enough(int t) {
    return t / 3 + t / 5 >= 6;
}`),
 '下一题若有很多台机器，生产总量可能溢出。只要已经够了，就可以立即返回真。|With many machines, summing all production might overflow. As soon as you have enough, return true.',
 K(`// min-feasible: false, ..., false, true, ..., true
long long lo = minVal, hi = maxVal;
while (lo < hi) {
    long long mid = lo + (hi - lo) / 2;
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
}
// lo == hi is the smallest value with ok(lo) == true`,'闭区间 `[lo, hi]` 要求 `ok(hi)` 必为真；下方的开哨兵写法 `while (hi - lo > 1)` 保持 `lo` 必假、`hi` 必真，最终返回 `hi`。|Closed `[lo, hi]` requires `ok(hi)` true; the open-sentinel variant `while (hi - lo > 1)` below keeps `lo` false and `hi` true, returning `hi`.'))
],Q('机器一直在生产零件。“总共恰好生产了 6 个”一旦成立，以后都会成立吗？|A machine keeps making parts. Once it has made exactly 6, does that condition stay true?', ['能|Yes','不能|No'],1,'机器继续工作，数量会超过 6。|Production continues past six.'),'factory');
D('factory','生产订单|An order of parts','n 台机器在时刻 0 同时开始，各自连续生产。机器 i 每用 aᵢ 分钟做好一个零件。最早到第几分钟，总数至少为 k？|At minute 0, n machines start working continuously. Machine i finishes a part every aᵢ minutes. Find the first integer minute when at least k parts are complete.',
 '- 第一行：两个整数 n（1 ≤ n ≤ 200000）和 k（1 ≤ k ≤ 10⁹）。\n- 第二行：n 个整数，表示每台机器单件耗时 aᵢ（1 ≤ aᵢ ≤ 10⁹）。\n- 输出：一个整数，表示完成至少 k 个零件的最早分钟数。|- Line 1: two integers n (1 ≤ n ≤ 200000) and k (1 ≤ k ≤ 10⁹).\n- Line 2: n integers aᵢ (1 ≤ aᵢ ≤ 10⁹), each machine’s time per part.\n- Output: the earliest integer minute with at least k completed parts.',
 [['3 8\n2 3 7',9],['1 1\n7',7],['3 2\n1 1 1',1],['1 1000000000\n1000000000',1000000000000000000],['4 10\n3 3 3 3',9],['3 6\n4 8 1',5]],
 ['到时刻 t 时所有机器共生产 `sum(t / a[i])` 个完整零件，总量随 t 单调不减，可以直接对 t 二分寻找最小可行值。|By minute t the machines complete `sum(t / a[i])` whole parts, which is monotone non-decreasing in t, enabling binary search for the smallest feasible t.','上界可取 `1LL * a[0] * k`（全程使用 `long long`）；判定函数中只要累计达到 `>= k` 就立即 `return true`，防止总和超过 64 位整数范围。|Set the upper bound to `1LL * a[0] * k` in `long long`, and return `true` inside `enough` as soon as `total >= k` so the sum cannot overflow 64-bit integers.'],
 '用整数除法算每台机器的完成量。到 t 已够，之后也够。因此找第一个满足的 t。\n\n令 lo=0，hi=a[0]×k。乘法从一开始就用 `long long`。最多约 60 次将范围减半。\n\n累加前总量小于 k，新加的一项至多 10¹⁸。一旦达到 k 就返回，避免不必要的大和。时间 O(n log(hi+1))。|Integer division counts completed parts per machine. Once the total is enough at t, later times also work. Find the first working t.\n\nSet lo=0 and hi=a[0]×k. Use `long long` for the multiplication itself. At most about 60 halvings are needed.\n\nBefore each addition the total is below k. One addition is at most 10¹⁸. Return immediately at k to avoid a much larger sum. Time O(n log(hi+1)).',
 `int n;
long long k;
cin >> n >> k;
vector<int> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
long long lo = 0, hi = a[0] * k;
while (hi - lo > 1) {
    long long mid = lo + (hi - lo) / 2;
    if (enough(a, k, mid)) hi = mid;
    else lo = mid;
}
cout << hi;`,{helpers:`bool enough(const vector<int>& a, long long k, long long t) {
    long long total = 0;
    for (int x : a) {
        total += t / x;
        if (total >= k) return true;
    }
    return false;
}`,sample:'第 9 分钟时三台机器分别完成 `9/2=4`、`9/3=3`、`9/7=1` 个零件，共 8 个；第 8 分钟只有 `4+2+1=7` 个，不够。|At minute 9 the machines have finished `4 + 3 + 1 = 8` parts; at minute 8 they only have `4 + 2 + 1 = 7`.'});

L('15.4','找最后一个可行值|Find the last possible value',[
 S('最大化可行答案的单调方向|Monotone direction for the maximum feasible answer',
 '在位置 0、4、7、10 放三个传感器，要求任意两个相距至少 d。`d = 4` 时可选 0、4、10；`d = 5` 时最多只能放 0 和 7 两个，无法放满三个。值越大越难满足，可行性呈现“先真后假”。|Place three sensors among positions 0, 4, 7, and 10 so every pair is at least d apart. For `d = 4`, positions 0, 4, 10 work; for `d = 5`, at most two sensors (0 and 7) fit. Larger values are harder, so feasibility runs true then false.',
 T(['d',3,4,5,6], [['可行|Possible','✓','✓','×','×']]),
 '能达到 d，就能达到比它小的距离要求。真在左，假在右。哨兵写法令 lo 可行、hi 不可行，最后返回 lo。|If a gap d is achievable, any smaller requirement is achievable too. Yes is on the left. In the sentinel loop, keep lo possible and hi impossible, and return lo.',
 K(`// max-feasible: true, ..., true, false, ..., false
long long lo = minVal, hi = maxVal;
while (lo < hi) {
    long long mid = lo + (hi - lo + 1) / 2; // round up
    if (ok(mid)) lo = mid;
    else hi = mid - 1;
}
// lo == hi is the largest value with ok(lo) == true`,'闭区间求最大可行值时中点必须**向上取整** `(hi - lo + 1) / 2`，否则 `hi == lo + 1` 会死循环；用 `while (hi - lo > 1)` 哨兵写法则保持向下取整并返回 `lo`。|For max-feasible on `[lo, hi]`, round `mid` **up** with `(hi - lo + 1) / 2` to avoid looping when `hi == lo + 1`; the sentinel loop `while (hi - lo > 1)` keeps floor mid and returns `lo`.')),
 S('用贪心扫描验证候选间距|Check a candidate gap with a greedy scan',
 '从最左端开始放，每次都放在下一个距离足够的位置。任何其他放法的第一个位置都不会更靠左；如果我们的前一个位置更靠左，下一次也只会有更多选择。|Start at the leftmost position. Always place the next sensor at the first point far enough away. No other first sensor is farther left. Whenever our last sensor is farther left, it leaves at least as many choices for the next one.',
 X(`vector<int> a = {0, 4, 7, 10};
int d = 5, used = 1, last = a[0];
for (int i = 1; i < 4; i++) {
    if (a[i] - last >= d) {
        used++;
        last = a[i];
    }
}
cout << used;`,2),
 '所以这样仍放不够，就真的放不够。二分只能减少检查的次数，每一次检查本身也必须正确。|If this procedure cannot place enough, no arrangement can. Binary search reduces the number of checks; each check still needs its own proof.')
],Q('位置范围 3 至 19，至少放两个。哪个距离保证不可行？|With positions from 3 to 19 and at least two sensors, which gap is guaranteed impossible?', ['16','17'],1,'全跨度只有 16。|The entire span is only 16.'),'sensors');
D('sensors','传感器间隔|Sensor spacing','在 n 个互不相同的给定位置中选择 k 个。使所选位置间的最小距离尽量大。|Select k of n distinct positions. Maximize the smallest distance between any two selected positions.',
 '- 第一行：两个整数 n、k（2 ≤ k ≤ n ≤ 200000）。\n- 第二行：n 个互不相同的整数位置（0 到 10⁹）。\n- 输出：一个整数，表示能达到的最大最小间距。|- Line 1: two integers n and k (2 ≤ k ≤ n ≤ 200000).\n- Line 2: n distinct integer positions (0 to 10⁹).\n- Output: the largest achievable minimum distance.',
 [['5 3\n8 1 2 4 9',3],['2 2\n0 1000000000',1000000000],['4 4\n4 3 8 10',1],['5 2\n10 40 20 30 50',40],['4 3\n0 4 7 10',4]],
 ['先对位置升序排序，再对最小间距 d 二分寻找最大可行值：若间距 d 能放下 k 个传感器，则所有更小间距也一定可行。|Sort the positions first, then binary-search for the largest feasible gap d: if k sensors fit at gap d, every smaller gap also works.','判定 `fits(d)` 时贪心把第一个放于 `a[0]`，之后每当 `a[i] - last >= d` 就放下一个；哨兵二分取 `lo = 0`（必可行）、`hi = a[n-1] - a[0] + 1`（必不可行）。|In `fits(d)`, greedily place at `a[0]` and pick the next point whenever `a[i] - last >= d`; use sentinel bounds `lo = 0` (feasible) and `hi = a[n-1] - a[0] + 1` (infeasible).'],
 '排序后只需检查相邻的所选点，因为跨过中间点的距离更长。每次选择最早可放的位置，逐个都不比任何合法安排更靠右。因此这个检查能放到最多。\n\n0 一定能放，跨度加 1 一定不能。对距离二分求最后一个可行值。若跨度为 D，总时间 O(n log n + n log(D+1))。|After sorting, only adjacent selected points matter because skipping a point gives a larger distance. Choosing the earliest legal position each time puts every sensor no farther right than any legal arrangement. This check places as many as possible.\n\nZero is possible and the span plus one is impossible. Binary-search for the last possible gap. With span D the total time is O(n log n + n log(D+1)).',
 `int n, k;
cin >> n >> k;
vector<int> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
sort(a.begin(), a.end());
int lo = 0, hi = a[n-1] - a[0] + 1;
while (hi - lo > 1) {
    int mid = lo + (hi - lo) / 2;
    if (fits(a, k, mid)) lo = mid;
    else hi = mid;
}
cout << lo;`,{helpers:`bool fits(const vector<int>& a, int k, int d) {
    int used = 1, last = a[0];
    for (int i = 1; i < a.size(); i++) {
        if (a[i] - last >= d) {
            used++;
            last = a[i];
        }
    }
    return used >= k;
}`,sample:'选位置 `1, 4, 8`（或 `1, 4, 9`），相邻间距至少为 3；间距 4 时从 1 出发只能再选 8（最多放 2 个）。|Choosing `1, 4, 8` (or `1, 4, 9`) gives minimum gap 3; at gap 4, at most two sensors fit.'});

L('15.5','先验证判断方法|Test the decision before the search',[
 S('两个错误不要一起查|Separate two possible errors',
 '如果最后的答案是 6，先独立判断 5、6、7 是否可行。找最小值时，5 应该不行、6 应该可行。若手算与函数不同，先修判断函数。|If your answer is 6, separately decide whether 5, 6 and 7 work. When minimizing, 5 should fail and 6 should pass. If hand calculations disagree with your function, fix the function first.',
 T(['猜测|Guess',5,6,7],[['手算|By hand','×','✓','✓'],['程序|Program','×','×','✓']]),
 '这里应先检查“刚好等于限制”这一种情况。若判断都对，再检查二分的起点、终点和返回值。|Check equality at the limit first. If all decisions agree, inspect the search bounds and the value you return.'),
 S('用双约束样例测试判定逻辑|Test decision logic with dual-constraint cases',
 '下一题中，每辆车在车上最后一名乘客到达时立即出发，因此车上第一位乘客等得最久，同时每辆车还受座位数 `c` 和等待上限 `w` 两个条件限制。\n\n写完判定函数后，分别构造两组小样例验证两个分支：一组由座位数 `c` 迫使新开一辆车，另一组由时间差超过 `w` 迫使新开一辆车。|In the next problem, each bus departs as soon as its last passenger arrives, so its first passenger waits longest, and every bus is constrained by both seat capacity `c` and wait limit `w`.\n\nAfter writing the check function, test both branches separately: build one small case where seat capacity `c` forces a new bus, and another where exceeding wait limit `w` forces a new bus.',null,'',
 K(`// Verify decision check before writing binary search:
// 1. Test answer - 1 -> should be false (for min)
// 2. Test answer     -> should be true
// 3. Test each constraint branch (capacity vs limit) separately`,'先把判定函数 `ok(mid)` 在临界值两侧测准，再套二分查找模板。|Verify `ok(mid)` on both sides of the threshold before wrapping it in binary search.'))
],Q('某最小值问题的判断函数对 4、5、6 依次返回真、假、真。该怎么办？|A proposed minimum search reports yes, no, yes at 4, 5, 6. What next?', ['直接搜索|Search anyway','先检查单调性和判断函数|Check monotonicity and the decision procedure first'],1,'中间的否无法排除它左边的全部候选。|The middle no cannot rule out every smaller choice.'),'convention');
D('convention','Convention','n 头牛在不同或相同的时刻到达。有 m 辆车，每辆最多载 c 头，每辆最多出发一次。车在车上最后一头牛到达时出发。安排所有牛乘车，使任何一头牛等待的最长时间尽量短。|There are n cows arriving at possibly equal times and m buses with c seats each. Each bus can depart once, as soon as its last passenger arrives. Transport every cow while minimizing the longest wait experienced by any cow.',
 '- 第一行：三个整数 n、m、c（1 ≤ n, m ≤ 100000，1 ≤ c ≤ n，mc ≥ n）。\n- 第二行：n 个整数到达时刻（0 到 10⁹）。\n- 输出：一个整数，表示可达到的最小最长等待时间。\n- 说明：原题文件为 `convention.in`、`convention.out`。|- Line 1: three integers n, m, c (1 ≤ n, m ≤ 100000, 1 ≤ c ≤ n, mc ≥ n).\n- Line 2: n integer arrival times (0 to 10⁹).\n- Output: the minimum possible longest wait time.\n- Note: archived files are `convention.in` and `convention.out`.',
 [['6 2 3\n9 1 3 6 2 8',3],['3 3 1\n0 5 8',0],['4 2 2\n2 2 2 2',0],['2 1 2\n1000000000 0',1000000000],['5 2 4\n0 2 5 7 9',4],['7 3 3\n0 0 0 1 1 1 2',0]],
 ['对最长等待时间 w 二分寻找最小可行值：将到达时刻升序排序后，判定“最多用 m 辆车能否运完所有牛”在 w 上单调。|Binary-search the smallest feasible max wait w: after sorting arrival times, whether at most m buses suffice is monotone in w.','固定 w 后按到达顺序贪心装车：记当前车首头牛下标为 `start`，只要 `i - start < c` 且 `a[i] - a[start] <= w` 就继续上车，否则新开一辆车；哨兵边界取 `lo = -1`、`hi = a[n-1] - a[0]`。|For fixed w, load greedily in sorted order: keep boarding while `i - start < c` and `a[i] - a[start] <= w`, else start a new bus; use sentinel bounds `lo = -1` and `hi = a[n-1] - a[0]`.'],
 '固定 w。先按到达排序。考虑含最早乘客的车。若它载了较晚的 b，却跳过另一车上较早的 a，交换 a 和 b。第一车跨度不增；另一车新来的 b 仍然不晚于全局最早时刻加 w，故跨度也合格。\n\n于是可以按顺序装车。有空位就继续装下一个符合时间的乘客。从其他车中删去这个乘客，不会增加它们的等待。重复后，得到所需的最少车辆数。\n\n放宽等待不会增加所需车辆。以 −1 为不可行、最大时差为可行，二分第一个可行的 w。排序后每次判断 O(n)，最多约 30 次。|Fix w and sort by arrival. Consider the bus carrying the earliest cow. If it carries a later b but skips an earlier a on another bus, swap them. The first bus’s span cannot grow. On the other bus, b is still no later than the global earliest arrival plus w, so its span also fits.\n\nWe may therefore load in order. While there is space, move the next compatible cow onto this bus. Removing it from another bus cannot increase that bus’s span. Repeat to get the minimum bus count.\n\nAllowing a longer wait never needs more buses. Set −1 as impossible and the full time span as possible. Search for the first possible w. After sorting, each check takes O(n), with at most about 30 checks.',
 `int n, m, c;
cin >> n >> m >> c;
vector<int> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
sort(a.begin(), a.end());
int lo = -1, hi = a[n-1] - a[0];
while (hi - lo > 1) {
    int mid = lo + (hi - lo) / 2;
    if (buses(a, c, mid) <= m) hi = mid;
    else lo = mid;
}
cout << hi;`,{helpers:`int buses(const vector<int>& a, int c, int w) {
    int count = 0, i = 0;
    while (i < a.size()) {
        int start = i;
        while (i < a.size() && i-start < c && a[i]-a[start] <= w) i++;
        count++;
    }
    return count;
}`,syntax:X('vector<int> v = {6, 3, 5};\nsort(v.begin(), v.end());\ncout << v[2] - v[0];',3),official:858,season:'2018 年 12 月|December 2018',sample:'到达时刻排序为 `1, 2, 3, 6, 8, 9`。第一辆车载 `{1, 2, 3}`（最长等 2），第二辆车载 `{6, 8, 9}`（最长等 3），整体最长等待为 3。|Sorted arrivals are `1, 2, 3, 6, 8, 9`. Bus 1 takes `{1, 2, 3}` (max wait 2) and bus 2 takes `{6, 8, 9}` (max wait 3), giving overall max wait 3.'});
