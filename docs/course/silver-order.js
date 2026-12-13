import {L,S,Q,T,W,X,D} from './cpp-model.js';
const r=String.raw;
L('14.1','把很大的坐标换成排名|Replace large coordinates with ranks',[
 S('一条数轴要开多少格？|How many slots would a number line need?',
 '坐标是 90、10、10⁹、90。如果只需要判断左右次序，就用不上两个坐标之间的空位。先排序，只给不同的值编号。这叫**坐标压缩**。|Consider 90, 10, 10⁹ and 90. To compare left and right, we do not need the gaps between coordinates. Sort the values, then number only the distinct ones. This is **coordinate compression**.',
 W(['排序后|Sorted','新编号|Rank','理由|Reason'],[[10,0,'最小|Smallest'],[90,1,'下一个值|Next value'],[90,1,'重复|Duplicate'],['10⁹',2,'下一个值|Next value']]),
 '顺序和相等关系都保留了。原来 10 和 90 的距离是 80，编号之差却是 1。计算距离要保留原坐标。|Order and equality survive. The gap from 10 to 90 was 80, but their ranks differ by 1. Keep the original coordinates for distances.'),
 S('怎样回到输入顺序？|How do we recover input order?',
 '第 12 章的 `set` 会去重并按升序遍历。用 `map` 从原数值查排名。最后按原顺序逐项查询。|The `set` from Chapter 12 removes duplicates and visits values in increasing order. Use a `map` to look up a rank by value. Finally visit the original input in order.',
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
 '每次插入或查询至多 O(log n)，共 O(n log n)。本章后面还会直接使用排序后的原值。|Each insert or lookup takes at most O(log n). Total time is O(n log n). Later in this chapter we will also use sorted values directly.')
],Q('压缩后 2 和 3 对应的原坐标一定相差 1 吗？|Must original coordinates at ranks 2 and 3 be one unit apart?', ['一定|Yes','只知道它们之间没有其他输入坐标|We only know that no input coordinate lies between them'],1,'压缩去掉了空隙。|Compression discards gaps.'));

L('14.2','尽量参加更多活动|Attend as many events as possible',[
 S('最早开始就最好吗？|Should you start as early as possible?',
 '一个人参加活动，时间不能重叠。可以在一个结束时立刻参加另一个。目标是参加最多场。先在下表里找一个反例，说明选最早开始的会吃亏。|One person can attend non-overlapping events. An event may start exactly when another ends. The goal is the largest count. Find a counterexample to taking the earliest start.',
 T(['活动|Event','开始|Start','结束|End'],[['A',1,9],['B',2,4],['C',4,6],['D',6,8]]),
 '选 A 只有一场，选 B、C、D 有三场。第一次选择后，能否继续参加别的活动取决于结束时刻。|A gives just one event. B, C and D give three. After the first choice, the finish time determines which events can still fit.'),
 S('怎样证明最早结束是安全的？|Why is the earliest finish safe?',
 '取一个场数最多的安排。把它的第一场换成所有活动中结束最早的那场。新的结束时间只会提前或相同，所以后面的每一场都还能参加。\n\n因此至少有一个最优安排以我们的选择开头。删去来不及参加的活动，剩下的又是同一个问题。这是**交换论证**。|Take a schedule with as many events as possible. Replace its first event by the one finishing earliest overall. Its finish time stays the same or gets earlier, so every later event still fits.\n\nThus some optimal schedule starts with our choice. Discard events we can no longer attend. What remains is the same problem on fewer events. This is an **exchange argument**.',
 X(`vector<pair<int,int>> events = {{9,1},{4,2},{6,4}};
sort(events.begin(), events.end());
for (auto [finish, start] : events) {
    cout << start << " ";
}`,'2 4 1'),
 '先放结束时刻，就能直接用数对默认的排序规则。|Placing the finish time first gives the desired order with ordinary pair sorting.')
],Q('把一份可行日程中的第一场换成结束最早的活动，为什么后面的活动仍然能参加？|Replace the first event in a schedule with the earliest-finishing one. Why do all later events still fit?', ['它开始得最早|It starts earliest','它结束得不会更晚|It finishes no later','它的时长最短|It is shortest'],1,'后面的活动只受前一场结束时间限制。|Only the previous finish limits later events.'),'events');
D('events','一间排练室|One rehearsal room','一间排练室有 n 个预约请求，每个请求占用时间 `[s, e)`。同一时刻只能满足一个请求。求最多能接受几个请求。|A room has n booking requests. Each occupies time `[s, e)`. At most one request can use the room at any instant. Maximize the number accepted.',
 '第一行 n（1 到 200000）。接下来 n 行各有 s、e（0 ≤ s < e ≤ 10⁹）。输出最多能接受的请求数。|Read n (1 to 200000), then n lines of s and e (0 ≤ s < e ≤ 10⁹). Print the maximum number accepted.',
 [['5\n4 7\n0 6\n6 9\n0 4\n7 10',3],['1\n0 1',1],['3\n2 4\n2 4\n2 4',1],['4\n5 7\n0 1\n1 2\n2 5',4],['3\n0 4\n2 5\n4 8',2]],
 ['第一个预约结束得越早，给后面的选择留下的时间怎样变化？|How does an earlier first finish affect later options?','只记下最早可以再次开始的时刻。|Keep just the earliest time the room can be used again.'],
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
cout << count;`);

L('14.3','从两端排除选择|Rule out choices from both ends',[
 S('一次能排除多少对？|How many pairs can one check eliminate?',
 '从排好序的 `[1, 3, 6, 8, 12]` 中选两个不同位置，和要等于 11。用 `l` 和 `r` 记录还在考虑的两端。这两个移动的下标通常叫**双指针**。|Choose two distinct positions summing to 11 in sorted `[1, 3, 6, 8, 12]`. Let `l` and `r` name the ends still under consideration. These moving indices are often called **two pointers**.',
 W(['两端|Ends','和|Sum','理由|Reason'],[['1, 12',13,'12 配最小也大|12 is too big even with the smallest'],['1, 8',9,'1 配最大也小|1 is too small even with the largest'],['3, 8',11,'找到|Found']]),
 '每次排除一个位置和它能组成的所有配对。前提是数列已经排序。|Each step rules out one position and all pairs using it. This depends on the sorted order.'),
 S('两个下标何时停止？|When should the indices stop?',
 '只剩一个位置时不能自己和自己配对。下面的 `break` 表示立即结束当前循环。|A single remaining position cannot pair with itself. Here `break` exits the current loop immediately.',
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
 '最多移动 n−1 步。若要先排序，总时间 O(n log n)。|There are at most n−1 moves. Including a sort, total time is O(n log n).')
],Q('两端之和太小，为什么可以放弃左端？|When the end sum is too small, why can we discard the left end?', ['它配最大的候选仍不够|Even the largest partner falls short','它只能配最小的数|It can only pair with the smallest'],0,'换成其他候选只会更小或相等。|Any other partner is smaller or equal.'),'at-most');
D('at-most','两件行李|Two bags','从 n 件行李中选两件不同的，总重量不能超过上限。相同重量的不同件仍然可以分别选择。忽略顺序，求有多少种选法。|Choose two distinct bags with total weight at most a limit. Equal-weight bags are still separate items. Count unordered choices.',
 '第一行 n（1 到 200000）、上限 b（1 到 2×10⁹）。第二行 n 个重量（1 到 10⁹）。输出配对数。|Read n (1 to 200000) and limit b (1 to 2×10⁹), then n weights (1 to 10⁹). Print the pair count.',
 [['5 8\n5 3 2 3 7',6],['1 7\n3',0],['4 4\n2 2 2 2',6],['3 1\n1 1 1',0],['4 6\n5 4 2 1',4],['70000 2\n'+'1 '.repeat(69999)+'1',2449965000]],
 ['如果最轻的和最重的仍能一起带走，最轻的还能和谁搭配？|If the lightest fits with the heaviest, who else can go with the lightest?','数完含左端的全部配对就移走左端。若和太大，此时该移走哪一端？|After counting every pair using the left end, remove it. Which end can you remove if the sum is too large?'],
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
cout << count;`);

L('14.4','让两端向同一个方向移动|Move both ends forward',[
 S('保留尽量长的一段|Keep the longest stretch that fits',
 '按顺序播放 `[3, 1, 4, 2, 1]` 分钟的片段。连续看，总计最多 6 分钟。不能排序。每次把右边一个片段加进来，超时就从左边删，直到总长重新合适。这段连续范围叫**滑动窗口**。|Clips in order last `[3, 1, 4, 2, 1]` minutes. Watch consecutive clips for at most 6 minutes. Sorting would change the question. Add the next clip on the right. While over budget, remove clips from the left. This moving range is a **sliding window**.',
 W(['加入|Add','删掉|Remove','剩下|Remaining','总长|Sum'],[[3,'—','3',3],[1,'—','3, 1',4],[4,3,'1, 4',5],[2,1,'4, 2',6],[1,4,'2, 1',3]])),
 S('为什么删掉后不用再考虑？|Why is deletion permanent?',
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
 '允许负数就不同了。上限 6 时，`[8]` 超限，而 `[8, -3]` 又合法。直接删掉 8 会漏解。|Negative values change the argument. With limit 6, `[8]` is too large but `[8, -3]` fits. Discarding 8 would lose that answer.')
],Q('窗口总和不能超过 6。已有 `[2, 2, 2]`，右端加入 5。只从左端删除一项够吗？|The window sum cannot exceed 6. Append 5 to `[2, 2, 2]`. Is removing one item on the left enough?', ['够|Yes','不够|No'],1,'上限 6，给 `[2,2,2]` 加 5，就得删掉三个 2。|With limit 6, appending 5 to `[2,2,2]` requires removing all three twos.'),'types');
D('types','连续的颜色|Consecutive colors','一排珠子各有一种颜色。任选一段连续的珠子，至多含 k 种不同颜色。求最长长度。|Each bead in a row has a color. Find the longest consecutive piece with at most k distinct colors.',
 '读 n、k（1 ≤ k ≤ n ≤ 200000），再读 n 个颜色编号（1 到 10⁹）。输出最长长度。|Read n and k (1 ≤ k ≤ n ≤ 200000), then n color IDs (1 to 10⁹). Print the maximum length.',
 [['7 2\n3 4 3 5 5 3 4',4],['1 1\n1',1],['4 1\n5 5 5 5',4],['5 1\n1 2 3 4 5',1],['6 3\n1 1 2 3 4 4',4],['6 2\n1 2 1 2 3 3',4]],
 ['新珠子会让不同颜色的数量变少吗？|Can appending a bead reduce the number of colors?','移走一颗珠子时，怎么判断这个颜色已经完全离开了区间？|When removing one bead, how can you tell that its color is gone completely?'],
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
cout << best;`);

L('14.5','输入按组给出时|When input comes in groups',[
 S('数一数真正的输入规模|Count the records you actually have',
 '一条记录 `(数量 400000000, 值 7)` 代表四亿个相同的值。把它们展开为整数向量，仅这一组就约需 1.6 GB。想一想：同值的对象在这一步有区别吗？|A record with count 400000000 and value 7 represents four hundred million equal items. Expanding just this group into integers takes about 1.6 GB. Do items with the same value behave differently in your next step?',
 X(`int red = 8, blue = 3;
int pairs = min(red, blue);
red -= pairs;
blue -= pairs;
cout << pairs << " " << red << " " << blue;`,'3 5 0'),
 '每对取红蓝各一时，一次取到某组耗尽就够了。若两个位置指向同一组，就要重新考虑每对消耗的数量。|When a pair needs one red and one blue, we can take a whole batch until one group runs out. If two indices point to the same group, reconsider how many items one pair consumes.'),
 S('先自己选配对规则|Choose your own pairing rule',
 '下一题需要使最慢的一对尽量快。先对 1、2、6、9 写出三种配法，各自算出最慢时间。再试着用 14.2 的交换论证解释自己的选择。|In the next problem you want the slowest pair to finish as early as possible. Write down all three pairings of 1, 2, 6, 9 and their slowest times. Then try to justify your choice with the exchange argument from 14.2.')
],Q('同一组剩 8 个对象，只在组内配对，有几对？|Eight items remain in a single group. How many pairs within it?', ['4','8','16'],0,'一对消耗两个。|Each pair consumes two.'),'paired');
D('paired','Paired Up','每头奶牛有一个挤奶用时。全部两两配对，每对的用时为两头牛用时之和。所有对同时开始。最早多久可以全部结束？|Each cow has a milking time. Pair all cows. A pair takes the sum of its two times. All pairs start simultaneously. Find the earliest possible finish for the entire group.',
 '先读组数 n（1 到 100000）。接下来 n 行，每行 x、y 表示有 x 头用时为 y 的牛（1 ≤ y ≤ 10⁹）。总头数为正偶数且至多 10⁹。输出最短总时间。原题文件 `pairup.in`、`pairup.out`。|Read the number of groups n (1 to 100000). Each of n lines gives x and y for x cows needing y units of time (1 ≤ y ≤ 10⁹). The total number is positive, even and at most 10⁹. Print the minimum finish time. Archived files: `pairup.in`, `pairup.out`.',
 [['3\n2 8\n1 2\n3 4',12],['1\n4 7',14],['2\n500000000 2\n500000000 1000000000',1000000002],['3\n1 1\n4 10\n1 11',20],['4\n1 9\n1 1\n1 6\n1 2',10],['1\n2 1000000000',2000000000]],
 ['用时最大的牛必须有个伙伴。最小用时和它配对怎样？|The slowest cow needs a partner. What happens if you give it the fastest?','把原来的两对 `(大, a)`、`(小, b)` 换成 `(大, 小)`、`(a, b)`，比较最慢时间。|Exchange `(largest, a)` and `(smallest, b)` for `(largest, smallest)` and `(a, b)`. Compare the slower time.'],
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
cout << row.second;`,4,'4 29'),official:738,season:'2017 年美国公开赛|2017 US Open'});
