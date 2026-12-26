import {L,S,Q,T,W,K,X,D} from './cpp-model.js';
const r=String.raw;
L('14.1','把很大的坐标换成排名|Replace large coordinates with ranks',[
 S('坐标压缩：把大坐标映射为连续排名|Coordinate compression: map sparse values to ranks',
 '当输入坐标高达 `10⁹`（如 `90, 10, 10⁹, 90`）时，直接用坐标当数组下标会爆内存。如果题目只关心大小顺序与是否相等，而不关心中间的空隙，就可以先排序，再把不同的值依次映射成连续排名 `0, 1, 2…`，这就是**坐标压缩**。|When input coordinates reach `10⁹` (such as `90, 10, 10⁹, 90`), indexing an array by raw coordinates runs out of memory. If you only need relative order and equality, sort the values and assign consecutive ranks `0, 1, 2…` to distinct values. This is **coordinate compression**.',
 W(['排序后|Sorted','新编号|Rank','理由|Reason'],[[10,0,'最小|Smallest'],[90,1,'下一个值|Next value'],[90,1,'重复|Duplicate'],['10⁹',2,'下一个值|Next value']]),
 '顺序和相等关系都保留了。原来 10 和 90 的距离是 80，编号之差却是 1。计算距离要保留原坐标。|Order and equality survive. The gap from 10 to 90 was 80, but their ranks differ by 1. Keep the original coordinates for distances.'),
 S('去重排序并按原顺序查排名|Deduplicate, sort, and look up ranks in input order',
 '第 12 章的 `set` 会去重并按升序遍历。用 `map` 从原数值查排名，最后按原顺序逐项查询。竞赛中也可以用 `sort` + `unique` + `lower_bound` 实现相同效果。|The `set` from Chapter 12 removes duplicates and visits values in increasing order. Use a `map` to look up a rank by value, then visit the original input in order. In contests, `sort` + `unique` + `lower_bound` gives the same mapping with smaller constant factor.',
 X(`vector<int> a = {90, 10, 1000000000, 90};
set<int> values;
for (int x : a) values.insert(x);
map<int,int> rankOf;
int id = 0;
for (int x : values) {
    rankOf[x] = id;
    id++;
}
for (int x : a) cout << rankOf[x] << " ";`,'1 0 2 1'),
 '每次插入或查询至多 O(log n)，共 O(n log n)。本章后面还会直接使用排序后的原值。|Each insert or lookup takes at most O(log n). Total time is O(n log n). Later in this chapter we will also use sorted values directly.',
 K(`vector<int> vals = a;
sort(vals.begin(), vals.end());
vals.erase(unique(vals.begin(), vals.end()), vals.end());
auto rankOf = [&](int x) {
    return lower_bound(vals.begin(), vals.end(), x)
           - vals.begin();
};`,'两种写法均为 O(n log n)；`sort` + `unique` + `lower_bound` 内存更紧、常数更小。|Both methods run in O(n log n); `sort` + `unique` + `lower_bound` uses less memory and lower overhead.'))
],Q('压缩后 2 和 3 对应的原坐标一定相差 1 吗？|Must original coordinates at ranks 2 and 3 be one unit apart?', ['一定|Yes','只知道它们之间没有其他输入坐标|We only know that no input coordinate lies between them'],1,'压缩去掉了空隙。|Compression discards gaps.'));

L('14.2','尽量参加更多活动|Attend as many events as possible',[
 S('按结束时间贪心排序|Sort intervals by earliest finish time',
 '一个人要从多场活动中参加尽量多的场次，时间不能重叠（一场结束时可立刻开始下一场）。凭直觉选“最早开始”并不对：下表里如果先选开始最早的 A（1 到 9），整段都被挡住；改选结束最早的 B、C、D 反而能参加三场。|Suppose you want to attend as many non-overlapping events as possible, where one event may start right when another ends. Picking the earliest start fails: in the table below, A (1 to 9) blocks everything else, while picking earlier finishes B, C, and D yields three events.',
 T(['活动|Event','开始|Start','结束|End'],[['A',1,9],['B',2,4],['C',4,6],['D',6,8]]),
 '关键在于结束时刻越早，留给后面活动的可用时间就越多。下一页我们严格证明为什么每次选“结束最早”一定最优。|Finishing earlier leaves the most remaining time for later events. Next, we prove why always picking the earliest finish is optimal.',
 K(`// intervals as {finish, start}
sort(events.begin(), events.end());
int freeAt = 0, count = 0;
for (auto [finish, start] : events) {
    if (start >= freeAt) {
        count++;
        freeAt = finish;
    }
}`,'把结束时刻放在 `pair` 第一位升序排序；每遇到开始时刻 `>= freeAt` 的活动就立刻接受并更新 `freeAt`。|Put finish time first in each `pair` and sort ascending; accept every event with `start >= freeAt` and update `freeAt`.')),
 S('交换论证与自定义排序比较器|Exchange argument and custom sort comparator',
 '取一个场数最多的安排。把它的第一场换成所有活动中结束最早的那场。新的结束时间只会提前或相同，所以后面的每一场都还能参加。\n\n因此至少有一个最优安排以我们的选择开头。删去来不及参加的活动，剩下的又是同一个问题。这是**交换论证**。排序时既可以把结束时刻放到 `pair` 第一位，也可以给 `sort` 传入自定义 lambda 比较器。|Take a schedule with as many events as possible. Replace its first event by the one finishing earliest overall. Its finish time stays the same or gets earlier, so every later event still fits.\n\nThus some optimal schedule starts with our choice. Discard events we can no longer attend, leaving the same problem on fewer events. This is an **exchange argument**. To sort by finish time, either place finish first in a `pair` or pass a custom lambda comparator to `sort`.',
 X(`vector<pair<int,int>> events = {{9,1},{4,2},{6,4}};
sort(events.begin(), events.end());
for (auto [finish, start] : events) {
    cout << start << " ";
}`,'2 4 1'),
 '先放结束时刻，就能直接用数对默认的排序规则。|Placing the finish time first gives the desired order with ordinary pair sorting.',
 K(`struct Event { int start, finish; };
sort(ev.begin(), ev.end(), [](const auto& a, const auto& b) {
    if (a.finish != b.finish) return a.finish < b.finish;
    return a.start < b.start;
});`,'自定义比较器必须满足严格弱序（相等时返回 `false`，绝不可写 `<=`）。|Custom comparators must define a strict weak ordering (return `false` on ties; never use `<=`).'))
],Q('把一份可行日程中的第一场换成结束最早的活动，为什么后面的活动仍然能参加？|Replace the first event in a schedule with the earliest-finishing one. Why do all later events still fit?', ['它开始得最早|It starts earliest','它结束得不会更晚|It finishes no later','它的时长最短|It is shortest'],1,'后面的活动只受前一场结束时间限制。|Only the previous finish limits later events.'),'events');
D('events','一间排练室|One rehearsal room','一间排练室有 n 个预约请求，每个请求占用时间 `[s, e)`。同一时刻只能满足一个请求。求最多能接受几个请求。|A room has n booking requests. Each occupies time `[s, e)`. At most one request can use the room at any instant. Maximize the number accepted.',
 '- 第一行：整数 n（1 ≤ n ≤ 200000）。\n- 接下来 n 行：每行两个整数 s、e（0 ≤ s < e ≤ 10⁹），表示半开时间段 `[s, e)`。\n- 输出：一个整数，表示最多能接受的预约数。|- Line 1: integer n (1 ≤ n ≤ 200000).\n- Next n lines: two integers s and e (0 ≤ s < e ≤ 10⁹) for half-open slot `[s, e)`.\n- Output: a single integer, the maximum number of accepted bookings.',
 [['5\n4 7\n0 6\n6 9\n0 4\n7 10',3],['1\n0 1',1],['3\n2 4\n2 4\n2 4',1],['4\n5 7\n0 1\n1 2\n2 5',4],['3\n0 4\n2 5\n4 8',2]],
 ['按结束时刻 `e` 升序排列全部请求，每次贪心接受最早结束且与前一场不冲突的请求（交换论证保证最优）。|Sort all requests by finish time `e` ascending and greedily accept each request compatible with the previous one (optimal by exchange argument).','只维护变量 `freeAt` 记录上一场已选请求的结束时刻；由于区间半开，满足 `s >= freeAt` 即可接受并更新 `freeAt = e`。|Track only `freeAt`, the finish time of the last accepted booking; since slots are half-open, accept whenever `s >= freeAt` and set `freeAt = e`.'],
 '按结束时刻排序。若下一项开始时房间可用，就接受它，并把可用时刻更新为它的结束时刻。\n\n换成最早结束的可用请求不会影响后续，故每一步都能保留最优解。相接不冲突，用 `>=`。排序 O(n log n)，扫描 O(n)。|Sort by finish. Accept each request that starts when the room is free, then set the next free time to its finish.\n\nReplacing the first compatible request with the earliest compatible finish leaves the rest possible. Each choice can be part of an optimal schedule. Use `>=` for touching intervals. Sorting takes O(n log n), scanning O(n).',
 `int n;
cin >> n;
vector<pair<int,int>> a;
for (int i = 0; i < n; i++) {
    int s, e;
    cin >> s >> e;
    a.push_back({e, s});
}
sort(a.begin(), a.end());
int freeAt = 0, count = 0;
for (auto [e, s] : a) {
    if (s >= freeAt) {
        count++;
        freeAt = e;
    }
}
cout << count;`,{sample:'可以依次安排 `[0, 4)`、`[4, 7)`、`[7, 10)`，互不重叠且最多 3 场。|Bookings `[0, 4)`, `[4, 7)`, and `[7, 10)` do not overlap, giving a maximum of 3.'});

L('14.3','从两端排除选择|Rule out choices from both ends',[
 S('有序数组上的相向双指针|Opposing two pointers on a sorted array',
 '从排好序的 `[1, 3, 6, 8, 12]` 中选两个不同位置，使和等于 11。用 `l` 和 `r` 记录还在考虑的两端，每次比较两端之和就能一次排除一整批配对。这两个移动的下标通常叫**双指针**。|Choose two distinct positions summing to 11 in sorted `[1, 3, 6, 8, 12]`. Let `l` and `r` mark the remaining ends; each comparison rules out an entire family of pairs at once. These moving indices are called **two pointers**.',
 W(['两端|Ends','和|Sum','理由|Reason'],[['1, 12',13,'12 配最小也大|12 is too big even with the smallest'],['1, 8',9,'1 配最大也小|1 is too small even with the largest'],['3, 8',11,'找到|Found']]),
 '每次排除一个位置和它能组成的所有配对。前提是数列已经排序。|Each step rules out one position and all pairs using it. This depends on the sorted order.'),
 S('相向双指针循环与终止条件|Opposing two-pointer loop and termination',
 '循环条件写 `l < r`，因为只剩一个位置时不能自己和自己配对。下面的 `break` 表示找到答案后立即结束当前循环。|Use `l < r` because a single remaining position cannot pair with itself. Here `break` exits the current loop as soon as a match is found.',
 X(`vector<int> a = {1, 3, 6, 8, 12};
int l = 0, r = 4;
while (l < r) {
    int sum = a[l] + a[r];
    if (sum == 11) {
        cout << a[l] << " " << a[r];
        break;
    }
    if (sum < 11) l++;
    else r--;
}`,'3 8'),
 '最多移动 n−1 步。若要先排序，总时间 O(n log n)。|There are at most n−1 moves. Including a sort, total time is O(n log n).',
 K(`sort(a.begin(), a.end());
int l = 0, r = n - 1;
while (l < r) {
    long long sum = (long long)a[l] + a[r];
    if (sum == target) { /* found */ break; }
    if (sum < target) l++;
    else r--;
}`,'条件 `l < r` 保证下标不同；每步至少移动一端，扫描本身 O(n)，排序加扫描共 O(n log n)。|Condition `l < r` keeps the two indices distinct; one end moves each step, giving O(n) scan after O(n log n) sort.'))
],Q('两端之和太小，为什么可以放弃左端？|When the end sum is too small, why can we discard the left end?', ['它配最大的候选仍不够|Even the largest partner falls short','它只能配最小的数|It can only pair with the smallest'],0,'换成其他候选只会更小或相等。|Any other partner is smaller or equal.'),'at-most');
D('at-most','两件行李|Two bags','从 n 件行李中选两件不同的，总重量不能超过上限。相同重量的不同件仍然可以分别选择。忽略顺序，求有多少种选法。|Choose two distinct bags with total weight at most a limit. Equal-weight bags are still separate items. Count unordered choices.',
 '- 第一行：两个整数 n（1 ≤ n ≤ 200000）与重量上限 b（1 ≤ b ≤ 2×10⁹）。\n- 第二行：n 个整数重量（1 到 10⁹）。\n- 输出：一个整数，表示合法无序配对的总数。|- Line 1: two integers n (1 ≤ n ≤ 200000) and weight limit b (1 ≤ b ≤ 2×10⁹).\n- Line 2: n integer weights (1 to 10⁹).\n- Output: the number of valid unordered pairs.',
 [['5 8\n5 3 2 3 7',6],['1 7\n3',0],['4 4\n2 2 2 2',6],['3 1\n1 1 1',0],['4 6\n5 4 2 1',4],['70000 2\n'+'1 '.repeat(69999)+'1',2449965000]],
 ['先升序排序并设 `l = 0`、`r = n - 1`；一旦 `a[l] + a[r] <= b`，左端 `l` 与 `l+1 .. r` 中任一位置搭配都合法，可一次累加 `r - l` 对。|Sort ascending with `l = 0`, `r = n - 1`; whenever `a[l] + a[r] <= b`, `l` pairs validly with every index in `l+1 .. r`, adding `r - l` pairs at once.','若 `a[l] + a[r] <= b` 则累加 `r - l` 并 `l++`，否则 `r--` 淘汰最重项；总配对数可达 n(n-1)/2，必须用 `long long` 计数。|Add `r - l` and do `l++` when `a[l] + a[r] <= b`, else `r--` to discard the heaviest item; counts can reach n(n-1)/2, so use `long long`.'],
 '排序后若两端的和不超过 b，则与 l 配对的每个位置 l+1 到 r 都满足，共 r−l 对。加入答案后移走 l。\n\n若超过 b，最重的一件找不到伙伴，移走 r。每对只在其中一个端点被移走时考虑一次。用 `long long` 计数，总时间 O(n log n)。|After sorting, if both ends fit, every position from l+1 through r fits with l. Add r−l pairs and remove l.\n\nIf the ends exceed b, the heaviest has no partner, so remove r. Each pair is settled when its first endpoint is removed. Use `long long` for the count. Total time O(n log n).',
 `int n, b;
cin >> n >> b;
vector<int> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
sort(a.begin(), a.end());
int l = 0, r = n - 1;
long long count = 0;
while (l < r) {
    if (a[l] + a[r] <= b) {
        count += r - l;
        l++;
    } else r--;
}
cout << count;`,{sample:'排序后为 `[2, 3, 3, 5, 7]`，总重不超过 8 的无序配对有 `(2,3)`、`(2,3)`、`(2,5)`、`(3,3)`、`(3,5)`、`(3,5)`，共 6 对。|Sorted weights `[2, 3, 3, 5, 7]` yield 6 pairs summing to at most 8: `(2,3)`, `(2,3)`, `(2,5)`, `(3,3)`, `(3,5)`, and `(3,5)`.'});

L('14.4','让两端向同一个方向移动|Move both ends forward',[
 S('用同向滑动窗口维护最长合法区间|Maintain the longest valid stretch with a sliding window',
 '按顺序播放 `[3, 1, 4, 2, 1]` 分钟的片段。连续看，总计最多 6 分钟。不能排序。每次把右边一个片段加进来，超时就从左边删，直到总长重新合适。这段连续范围叫**滑动窗口**。|Clips in order last `[3, 1, 4, 2, 1]` minutes. Watch consecutive clips for at most 6 minutes. Sorting would change the question. Add the next clip on the right. While over budget, remove clips from the left. This moving range is a **sliding window**.',
 W(['加入|Add','删掉|Remove','剩下|Remaining','总长|Sum'],[[3,'—','3',3],[1,'—','3, 1',4],[4,3,'1, 4',5],[2,1,'4, 2',6],[1,4,'2, 1',3]])),
 S('滑动窗口单调性与 O(n) 模板|Sliding-window monotonicity and O(n) pattern',
 '一段已经超时，在右边加非负时长只会让它一样长或更长。因此被删去的开头不可能在以后重新可用。每项进出各至多一次，即使有内层循环，也只需 O(n)。|Once a stretch is too long, appending nonnegative durations can only maintain or increase its sum. A discarded start can never become valid later. Each item enters and leaves at most once, so even with an inner loop the scan is O(n).',
 X(`vector<int> a = {3, 1, 4, 2, 1};
int l = 0, sum = 0;
for (int r = 0; r < 5; r++) {
    sum += a[r];
    while (sum > 6) {
        sum -= a[l];
        l++;
    }
    cout << r - l + 1 << " ";
}`,'1 2 2 2 2'),
 '允许负数就不同了。上限 6 时，`[8]` 超限，而 `[8, -3]` 又合法。直接删掉 8 会漏解。|Negative values change the argument. With limit 6, `[8]` is too large but `[8, -3]` fits. Discarding 8 would lose that answer.',
 K(`int l = 0, best = 0;
long long sum = 0;
for (int r = 0; r < n; r++) {
    sum += a[r];
    while (sum > limit) {
        sum -= a[l];
        l++;
    }
    best = max(best, r - l + 1);
}`,'要求向右扩展不会让超限重新合法（如元素非负）；`l` 与 `r` 各自单调前进至多 n 次，总时间 O(n)。|Requires monotonicity (e.g. nonnegative values so extending right never fixes a violation); both `l` and `r` advance at most n times for O(n) total.'))
],Q('窗口总和不能超过 6。已有 `[2, 2, 2]`，右端加入 5。只从左端删除一项够吗？|The window sum cannot exceed 6. Append 5 to `[2, 2, 2]`. Is removing one item on the left enough?', ['够|Yes','不够|No'],1,'上限 6，给 `[2,2,2]` 加 5，就得删掉三个 2。|With limit 6, appending 5 to `[2,2,2]` requires removing all three twos.'),'types');
D('types','连续的颜色|Consecutive colors','一排珠子各有一种颜色。任选一段连续的珠子，至多含 k 种不同颜色。求最长长度。|Each bead in a row has a color. Find the longest consecutive piece with at most k distinct colors.',
 '- 第一行：两个整数 n、k（1 ≤ k ≤ n ≤ 200000）。\n- 第二行：n 个颜色编号（1 到 10⁹）。\n- 输出：一个整数，表示至多含 k 种颜色的最长连续段长度。|- Line 1: two integers n and k (1 ≤ k ≤ n ≤ 200000).\n- Line 2: n color IDs (1 to 10⁹).\n- Output: the length of the longest contiguous segment with at most k distinct colors.',
 [['7 2\n3 4 3 5 5 3 4',4],['1 1\n1',1],['4 1\n5 5 5 5',4],['5 1\n1 2 3 4 5',1],['6 3\n1 1 2 3 4 4',4],['6 2\n1 2 1 2 3 3',4]],
 ['向窗口右端加入新珠子不会减少不同颜色种数，具备单调性，因此可用同向滑动窗口为每个右端维护合法的左端 `l`。|Appending a bead on the right never decreases distinct color count, so a sliding window can advance `l` monotonically for each right end `r`.','用 `map<int, int> freq` 记录窗口内各颜色次数；左端移出时先减 1，若归 0 必须调用 `freq.erase(x)`，这样 `freq.size()` 才始终等于当前颜色种数。|Maintain frequencies in `map<int, int> freq` and call `freq.erase(x)` whenever a color’s count drops to 0 so `freq.size()` always matches the distinct color count.'],
 '用 map 保存窗口内每种颜色的出现次数。移走一个位置时，要等次数归零才从 map 删除这个颜色。这样 `size()` 正好是颜色数。\n\n对每个右端，左端只移到首次合法为止。被跳过的开头在未来只会有更多或相同种类，永远不再需要。因此保留的是每个右端对应的最长合法段。共 O(n log n) 时间。|Keep color frequencies in a map. When removing a position, erase the key only if its count reaches zero. Then `size()` is the number of colors.\n\nFor each right end, advance the left end only until the window fits. Every discarded start will still have at least as many colors in the future. What remains is therefore the longest valid piece ending here. Total time O(n log n).',
 `int n, k;
cin >> n >> k;
vector<int> a(n);
map<int,int> freq;
int l = 0, best = 0;
for (int r = 0; r < n; r++) {
    cin >> a[r];
    freq[a[r]]++;
    while (freq.size() > k) {
        int x = a[l];
        freq[x]--;
        if (freq[x] == 0) freq.erase(x);
        l++;
    }
    best = max(best, r - l + 1);
}
cout << best;`,{sample:'子段 `3 5 5 3`（长度 4）只包含颜色 3 和 5，是至多 2 种颜色的最长连续段。|The segment `3 5 5 3` has length 4 and uses only colors 3 and 5, the longest with at most 2 colors.'});

L('14.5','输入按组给出时|When input comes in groups',[
 S('按批次处理压缩输入|Process grouped counts in batches',
 '一条记录 `(数量 400000000, 值 7)` 代表四亿个相同的值。把它们展开为整数向量，仅这一组就约需 1.6 GB。相同值的对象在配对时完全等价，直接按组保存 `(值, 数量)` 并一次扣除一整批即可。|A record with count 400000000 and value 7 represents four hundred million equal items, and expanding just this group takes about 1.6 GB. Equal items behave identically during pairing, so keep each group as `(value, count)` and consume whole batches at once.',
 X(`int red = 8, blue = 3;
int pairs = min(red, blue);
red -= pairs;
blue -= pairs;
cout << pairs << " " << red << " " << blue;`,'3 5 0'),
 '每对取红蓝各一时，一次取到某组耗尽就够了。若两个位置指向同一组，就要重新考虑每对消耗的数量。|When a pair needs one red and one blue, we can take a whole batch until one group runs out. If two indices point to the same group, reconsider how many items one pair consumes.',
 K(`// a[i] = {value, count}, sorted by value
int l = 0, r = n - 1;
while (l < r) {
    int take = min(a[l].second, a[r].second);
    a[l].second -= take;
    a[r].second -= take;
    if (a[l].second == 0) l++;
    if (a[r].second == 0) r--;
}`,'每步扣除 `min(cntL, cntR)` 至少耗尽一组，至多循环 n 次；若结束时 `l == r`，组内剩余项两两配对。|Consuming `min(cntL, cntR)` exhausts at least one group per step (at most n steps); if `l == r` remains, pair items within that group.')),
 S('最大配最小的最优配对规则|Why largest-with-smallest minimizes the slowest pair',
 '下一题要让最慢的一对尽量快。对 `[1, 2, 6, 9]`，三种配法的最慢时间分别是：`(1,9)+(2,6)` 得 10，`(1,6)+(2,9)` 得 11，`(1,2)+(6,9)` 得 15。\n\n由 14.2 的交换论证可知：若最大值 `M` 与 `a` 配、最小值 `m` 与 `b` 配，改配成 `(M, m)` 和 `(a, b)` 后，两个新和都不超过 `M + a`，因此把两端配对永远不会变差。|The next problem minimizes the slowest pair. For `[1, 2, 6, 9]`, the three pairings give slowest times 10 for `(1,9)+(2,6)`, 11 for `(1,6)+(2,9)`, and 15 for `(1,2)+(6,9)`.\n\nBy 14.2’s exchange argument, suppose max `M` pairs with `a` and min `m` pairs with `b`. Swapping to `(M, m)` and `(a, b)` keeps both sums at most `M + a`, so pairing opposite ends is always optimal.')
],Q('同一组剩 8 个对象，只在组内配对，有几对？|Eight items remain in a single group. How many pairs within it?', ['4','8','16'],0,'一对消耗两个。|Each pair consumes two.'),'paired');
D('paired','Paired Up','每头奶牛有一个挤奶用时。全部两两配对，每对的用时为两头牛用时之和。所有对同时开始。最早多久可以全部结束？|Each cow has a milking time. Pair all cows. A pair takes the sum of its two times. All pairs start simultaneously. Find the earliest possible finish for the entire group.',
 '- 第一行：组数 n（1 ≤ n ≤ 100000）。\n- 接下来 n 行：每行两个整数 x、y（1 ≤ y ≤ 10⁹），表示有 x 头用时为 y 的奶牛；总头数为正偶数且不超过 10⁹。\n- 输出：一个整数，表示全部完成的最早时间。\n- 说明：原题文件为 `pairup.in`、`pairup.out`。|- Line 1: number of groups n (1 ≤ n ≤ 100000).\n- Next n lines: x and y (1 ≤ y ≤ 10⁹) meaning x cows each take y time; total cows are positive, even, and at most 10⁹.\n- Output: the minimum total finish time.\n- Note: archived files are `pairup.in` and `pairup.out`.',
 [['3\n2 8\n1 2\n3 4',12],['1\n4 7',14],['2\n500000000 2\n500000000 1000000000',1000000002],['3\n1 1\n4 10\n1 11',20],['4\n1 9\n1 1\n1 6\n1 2',10],['1\n2 1000000000',2000000000]],
 ['按挤奶用时升序排列后，把用时最大的牛与用时最小的牛配对可最小化最慢一对的耗时（用交换论证可验证把 `(M, a)` 与 `(m, b)` 换成 `(M, m)` 与 `(a, b)` 不会变差）。|Sort groups by milking time and pair the slowest cows with the fastest to minimize the maximum pair sum (exchanging `(M, a)` and `(m, b)` for `(M, m)` and `(a, b)` never increases the worst time).','不要展开所有牛，改用相向双指针每次批量配对 `min(cnt[l], cnt[r])` 对；循环结束后若 `l == r`，别忘了用 `2 * time[l]` 更新最大值。|Never expand the cows; match `min(cnt[l], cnt[r])` pairs per step with opposing pointers, and if `l == r` remains afterward, update the answer with `2 * time[l]`.'],
 '令 M 最大，m 最小。若原来并非一对，设原配对为 M+a 和 m+b。改成 M+m 和 a+b。因为 m ≤ a 且 b ≤ M，两个新和都不超过原来的 M+a，所以不会变差。\n\n按用时排序，从两端批量配对。每批至少耗尽一组。若两端相遇，剩下的只能同组配，耗时为该值的两倍。\n\n取各批用时的最大值。排序 O(n log n)，之后只需 O(n)。n 是组数。|Let M be largest and m smallest. If they are not paired, suppose we have M+a and m+b. Replace them by M+m and a+b. Since m ≤ a and b ≤ M, both new sums are at most the old M+a. The worst time cannot increase.\n\nSort by time and match batches from opposite ends. Each batch exhausts at least one group. If the ends meet, all remaining pairs take twice that group’s time.\n\nTake the maximum batch time. Sorting costs O(n log n), followed by O(n) work in the number of groups.',
 `int n;
cin >> n;
vector<pair<int,int>> a(n);
for (int i = 0; i < n; i++) cin >> a[i].second >> a[i].first;
sort(a.begin(), a.end());
int l = 0, r = n - 1, best = 0;
while (l < r) {
    best = max(best, a[l].first + a[r].first);
    int take = min(a[l].second, a[r].second);
    a[l].second -= take;
    a[r].second -= take;
    if (a[l].second == 0) l++;
    if (a[r].second == 0) r--;
}
if (l == r) best = max(best, 2 * a[l].first);
cout << best;`,{syntax:X(`int copies, value;
cin >> copies >> value;
pair<int,int> row = {value, copies};
cout << row.second;`,4,'4 29'),official:738,season:'2017 年美国公开赛|2017 US Open',sample:'6 头牛的用时为 `2, 4, 4, 4, 8, 8`。配成 `(2,8)`、`(4,8)`、`(4,4)`，三对分别耗时 10、12、8，最早全部结束时刻为 12。|The six milking times are `2, 4, 4, 4, 8, 8`. Pairing `(2,8)`, `(4,8)`, and `(4,4)` takes 10, 12, and 8, finishing at 12.'});
