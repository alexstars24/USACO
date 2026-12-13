import {L,S,Q,T,W,X,D} from './cpp-model.js';
const r=String.raw;

L('15.1','在有序数组里找边界|Find a boundary in sorted data',[
 S('多个 4 从哪开始，到哪结束？|Where do the fours begin and end?',
 '在 `[1, 4, 4, 4, 9]` 中只找到一个 4 的位置，并不能告诉你有几个 4。改问两个问题：第一项大于等于 4 的位置是什么？第一项严格大于 4 的位置呢？|Finding just one 4 in `[1, 4, 4, 4, 9]` does not tell you how many fours there are. Ask instead: where is the first item at least 4? Where is the first one strictly above 4?',
 T(['下标|Index',0,1,2,3,4,5],[['值|Value',1,4,4,4,9,'末尾|End'],['≥ 4','×','✓','✓','✓','✓','—'],['> 4','×','×','×','×','✓','—']]),
 '答案是下标 1 和 4。因此有 4−1=3 项。若找严格大于 9 的位置，就会到达下标 5，即末尾之后。|The two indices are 1 and 4. The count is 4−1=3. Looking for the first item above 9 takes us to index 5, just past the end.'),
 S('从迭代器得到下标|Convert an iterator to an index',
 '`lower_bound` 找第一项 ≥ 目标值，`upper_bound` 找第一项 > 目标值。像 `sort` 一样，给它们起点和不包含的终点，最后写目标值。|`lower_bound` finds the first item ≥ the target. `upper_bound` finds the first item > the target. As with `sort`, pass the beginning and the excluded end. Put the target last.',
 X(`vector<int> a = {1, 4, 4, 4, 9};
auto left = lower_bound(a.begin(), a.end(), 4);
auto end = upper_bound(a.begin(), a.end(), 4);
cout << left - a.begin() << " " << end - left;`,'1 3'),
 '返回的是迭代器。两个向量迭代器相减，得到它们之间跨过几项。查询前先排序，每次查询用 O(log n)。下一页课程会拆开这个过程。|Each call returns an iterator. Subtract two iterators into the same vector to count the positions between them. Sort before searching. Each search takes O(log n). The next lesson explains why.')
],Q('在 `[1,4,4,4,9]` 中查找 6，两个边界的下标是多少？|What are the two boundary indices for 6 in `[1,4,4,4,9]`?', ['3, 4','4, 4','4, 5'],1,'9 是第一个大于等于 6 的数，也严格大于 6。|9 is both the first value at least 6 and the first strictly above it.'),'score-band');
D('score-band','重复的分数|Repeated scores','第 12 章的分数查询增加到 20 万次。给定 n 个分数，每次问落在闭区间 `[l, r]` 内的分数之和。重复分数分别计算。|The score queries from Chapter 12 now number up to 200000. For each closed interval `[l, r]`, sum all scores in that range. Include every copy of a repeated score.',
 '第一行 n、q（各 1 到 200000），第二行 n 个分数，接着 q 行每行 l、r。分数和界限为 0 到 10⁹ 的整数，l ≤ r。每行输出一个和。|Read n and q (1 to 200000), n scores, then q lines of l and r. Scores and limits are integers from 0 to 10⁹, with l ≤ r. Print a sum per line.',
 [['5 3\n8 1 3 5 3\n3 5\n2 2\n0 8','11\n0\n20'],['1 1\n6\n7 9',0],['4 2\n2 2 2 2\n2 2\n0 1','8\n0'],['3 1\n1000000000 1000000000 1000000000\n0 1000000000',3000000000],['4 1\n2 5 7 3\n0 3',5]],
 ['对分数排序会改变询问的答案吗？|Does sorting the scores change any answer?','把分数范围变成位置范围后，怎样用第 13 章的方法求和？|After converting score limits to indices, how can Chapter 13 give you the sum?'],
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
}`);

L('15.2','每次只保留一半|Keep only half each time',[
 S('找第一个真的位置|Find the first true position',
 '对 `[2, 3, 5, 8, 9, 12]` 找第一项 ≥ 7。每个位置只回答是或否，得到 `否 否 否 是 是 是`。一旦为真，往后就都是真。这个性质叫**单调性**。|Find the first value ≥ 7 in `[2, 3, 5, 8, 9, 12]`. Each position answers yes or no: `no no no yes yes yes`. Once true, every later answer stays true. This property is **monotonicity**.',
 T(['下标|Index','−1','0 1 2','3 4 5','6'],[['答案|Answer','假定否|Assume no','× × ×','✓ ✓ ✓','假定是|Assume yes']]),
 '用 lo 记录一个已知的否，用 hi 记录一个已知的是。起初把区间外的 −1 和 6 当作这样的标记。永远不读取这两个位置。|Keep a known no at lo and a known yes at hi. Start with imaginary positions −1 and 6 outside the vector. Never read those two positions.'),
 S('中点能告诉我们什么？|What does the midpoint tell us?',
 '取中间的整数下标 mid。若它为否，左边也都为否，可令 lo=mid。若它为是，可能就是答案，所以让 hi=mid 保留它。|Pick an integer index mid in the middle. If it says no, everything to its left also says no: set lo=mid. If yes, it might be the answer, so keep it by setting hi=mid.',
 W(['lo, hi','mid','比较|Test','新的范围|New bounds'],[['−1, 6',2,'5 < 7','2, 6'],['2, 6',4,'9 ≥ 7','2, 4'],['2, 4',3,'8 ≥ 7','2, 3']]),
 '两端相邻时，hi 就是第一个是。每次把范围约减半，这就是**二分查找**。|When the bounds become neighbors, hi is the first yes. This roughly halves the gap on every step: **binary search**.'),
 S('让循环保留这条保证|Preserve the guarantee in code',
 '循环每次开始都保持的事实叫**不变量**。这里是 lo 为否、hi 为是。把目标 7 改成 20，再想一想返回 6 代表什么。|A fact kept true at the start of every iteration is an **invariant**. Here lo is a no and hi a yes. Change the target from 7 to 20. What would an answer of 6 mean?',
 X(`vector<int> a = {2, 3, 5, 8, 9, 12};
int lo = -1, hi = a.size();
while (hi - lo > 1) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= 7) hi = mid;
    else lo = mid;
}
cout << hi;`,3),
 '6 表示所有真实位置都不够大。先判断 `hi < n` 才能读取 `a[hi]`。|6 means every real item is too small. Check `hi < n` before reading `a[hi]`.')
],Q('在找第一个是时，mid 为是，为什么不能令 hi=mid−1？|For a first yes, why not set hi=mid−1 when mid is yes?', ['mid 可能正是第一个是|mid itself might be the first yes','减 1 会让循环变慢|Subtracting 1 makes the loop slower'],0,'必须保留已经找到的可行位置。|Keep the working position you just found.'));

L('15.3','答案没有排成数组时|Search without storing the answers',[
 S('把“最早”改成一个是非问题|Turn “earliest” into a yes-or-no question',
 '两台机器各自每 3 和 5 分钟生产一个零件。至少生产 6 个零件要多久？先问：到第 t 分钟，够了吗？|Two machines make one part every 3 and 5 minutes respectively. How soon can they finish at least six parts? Start with a different question: by minute t, are there enough?',
 W(['t','机器 A|Machine A','机器 B|Machine B','够 6 个吗？|At least 6?'],[[9,3,1,'否|No'],[10,3,2,'否|No'],[11,3,2,'否|No'],[12,4,2,'是|Yes'],[13,4,2,'是|Yes']]),
 '时间增加，生产总量不会下降。于是可行性也具有单调性。直接对整数时间二分，每次只计算中点的答案。|More time cannot reduce output. Feasibility is monotone, so search integer times directly and compute only the answer at each midpoint.'),
 S('先给出一定成立的上界|Find a guaranteed upper bound first',
 '0 分钟不够。只用第一台机器，18 分钟就够。把这两个确定的判断交给刚才的循环。`enough` 单独负责问题本身。|Zero minutes is too short. Machine A alone finishes in 18 minutes. Use these two known answers in the same loop. Keep the actual question in `enough`.',
 X(`int lo = 0, hi = 18;
while (hi - lo > 1) {
    int mid = lo + (hi - lo) / 2;
    if (enough(mid)) hi = mid;
    else lo = mid;
}
cout << hi;`,12,'',`bool enough(int t) {
    return t / 3 + t / 5 >= 6;
}`),
 '下一题若有很多台机器，生产总量可能溢出。只要已经够了，就可以立即返回真。|With many machines, summing all production might overflow. As soon as you have enough, return true.')
],Q('机器一直在生产零件。“总共恰好生产了 6 个”一旦成立，以后都会成立吗？|A machine keeps making parts. Once it has made exactly 6, does that condition stay true?', ['能|Yes','不能|No'],1,'机器继续工作，数量会超过 6。|Production continues past six.'),'factory');
D('factory','生产订单|An order of parts','n 台机器在时刻 0 同时开始，各自连续生产。机器 i 每用 aᵢ 分钟做好一个零件。最早到第几分钟，总数至少为 k？|At minute 0, n machines start working continuously. Machine i finishes a part every aᵢ minutes. Find the first integer minute when at least k parts are complete.',
 '先读 n（1 到 200000）和 k（1 到 10⁹），再读 n 个用时（1 到 10⁹）。输出最早分钟数。|Read n (1 to 200000) and k (1 to 10⁹), then n production times (1 to 10⁹). Print the earliest minute.',
 [['3 8\n2 3 7',9],['1 1\n7',7],['3 2\n1 1 1',1],['1 1000000000\n1000000000',1000000000000000000],['4 10\n3 3 3 3',9],['3 6\n4 8 1',5]],
 ['同一台机器在时间 t 能完成几个完整零件？|How many whole parts can one machine finish by t?','哪怕只让其中一台做，最多需要多久？|Even with just one machine, how long would suffice?'],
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
}`});

L('15.4','找最后一个可行值|Find the last possible value',[
 S('如果越大越难呢？|What if larger is harder?',
 '在位置 0、4、7、10 放三个传感器。希望任意两个相距至少 d。若 d=4，选 0、4、10 就行。若 d=5 呢？|Put three sensors at positions chosen from 0, 4, 7 and 10. Every pair must be at least d apart. For d=4, use 0, 4, 10. What about d=5?',
 T(['d',3,4,5,6], [['可行|Possible','✓','✓','×','×']]),
 '能达到 d，就能达到比它小的距离要求。真在左，假在右。这次令 lo 可行、hi 不可行，最后返回 lo。|If a gap d is achievable, any smaller requirement is achievable too. Yes is on the left. Keep lo possible and hi impossible. Return lo this time.'),
 S('怎样检查一个距离？|How do you test a gap?',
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
 '第一行 n、k（2 ≤ k ≤ n ≤ 200000）。第二行 n 个整数位置，介于 0 和 10⁹。输出最优的最小距离。|Read n and k (2 ≤ k ≤ n ≤ 200000), then n integer positions from 0 to 10⁹. Print the largest possible minimum distance.',
 [['5 3\n8 1 2 4 9',3],['2 2\n0 1000000000',1000000000],['4 4\n4 3 8 10',1],['5 2\n10 40 20 30 50',40],['4 3\n0 4 7 10',4]],
 ['先猜一个距离 d，把它变成能或不能的问题。|Pick a candidate distance d and turn it into a yes-or-no question.','挑好一个位置后，下一次在什么位置放，可以留下最多余地？|After placing one sensor, where can the next go to leave as much room as possible?'],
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
}`});

L('15.5','先验证判断方法|Test the decision before the search',[
 S('两个错误不要一起查|Separate two possible errors',
 '如果最后的答案是 6，先独立判断 5、6、7 是否可行。找最小值时，5 应该不行、6 应该可行。若手算与函数不同，先修判断函数。|If your answer is 6, separately decide whether 5, 6 and 7 work. When minimizing, 5 should fail and 6 should pass. If hand calculations disagree with your function, fix the function first.',
 T(['猜测|Guess',5,6,7],[['手算|By hand','×','✓','✓'],['程序|Program','×','×','✓']]),
 '这里应先检查“刚好等于限制”这一种情况。若判断都对，再检查二分的起点、终点和返回值。|Check equality at the limit first. If all decisions agree, inspect the search bounds and the value you return.'),
 S('换一个没有代码提示的问题|Try a problem without a code outline',
 '假设一辆车在最后一名乘客到达时立即开走。第一位乘客等得最久。下一题还限制了座位数。先自己写一组只受座位限制的数据，再写一组只受时间限制的数据。|Suppose a bus leaves as soon as its last passenger arrives. Its first passenger waits longest. The next problem also limits seats. Make one test constrained only by seats, then one constrained only by time.')
],Q('某最小值问题的判断函数对 4、5、6 依次返回真、假、真。该怎么办？|A proposed minimum search reports yes, no, yes at 4, 5, 6. What next?', ['直接搜索|Search anyway','先检查单调性和判断函数|Check monotonicity and the decision procedure first'],1,'中间的否无法排除它左边的全部候选。|The middle no cannot rule out every smaller choice.'),'convention');
D('convention','Convention','n 头牛在不同或相同的时刻到达。有 m 辆车，每辆最多载 c 头，每辆最多出发一次。车在车上最后一头牛到达时出发。安排所有牛乘车，使任何一头牛等待的最长时间尽量短。|There are n cows arriving at possibly equal times and m buses with c seats each. Each bus can depart once, as soon as its last passenger arrives. Transport every cow while minimizing the longest wait experienced by any cow.',
 '读 n、m、c（1 ≤ n,m ≤ 100000，1 ≤ c ≤ n，mc ≥ n），再读 n 个 0 到 10⁹ 的整数到达时刻。输出最小的最长等待时间。原题文件 `convention.in`、`convention.out`。|Read n, m, c (1 ≤ n,m ≤ 100000, 1 ≤ c ≤ n, mc ≥ n), then n integer arrival times from 0 to 10⁹. Print the minimum possible longest wait. Archived files: `convention.in`, `convention.out`.',
 [['6 2 3\n9 1 3 6 2 8',3],['3 3 1\n0 5 8',0],['4 2 2\n2 2 2 2',0],['2 1 2\n1000000000 0',1000000000],['5 2 4\n0 2 5 7 9',4],['7 3 3\n0 0 0 1 1 1 2',0]],
 ['如果把最长等待固定为 w，能按到达顺序决定第一辆车载哪些牛吗？|Given a maximum wait w, can you choose the first bus in arrival order?','最早还没上车的牛决定这辆车的最晚出发时刻。在座位够用时，尽量多载前面的牛。|The earliest unassigned cow sets this bus’s departure deadline. Fill it with as many early passengers as allowed.'],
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
}`,syntax:X('vector<int> v = {6, 3, 5};\nsort(v.begin(), v.end());\ncout << v[2] - v[0];',3),official:858,season:'2018 年 12 月|December 2018'});
