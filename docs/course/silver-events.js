import {L,S,Q,T,W,X,D} from './cpp-model.js';
const r = String.raw;

L('18.1','只在发生变化时计算|Process only the times that change',[
 S('两次变化之间发生了什么？|What happens between changes?',
 '一台机器在 `[2, 6)` 工作，另一台在 `[4, 9)` 工作。第 13 章用差分标记开始与结束。若结束时刻变成十亿，就不适合再开十亿格。\n\n机器启动或停止就叫一次**事件**。把事件从早到晚处理，称为**扫描线**。在两个连续事件之间，工作的机器数量保持不变。|One machine runs during `[2, 6)` and another during `[4, 9)`. Chapter 13 used differences to mark starts and ends. A billion slots would be too many if the finish time grew to a billion.\n\nA start or stop is an **event**. Processing events in order is called a **sweep**. Between consecutive event times, the number of active machines stays fixed.',
 W(['时刻|Time','变化|Change','之后工作数|Active after','持续|Until next'],[[2,'+1',1,2],[4,'+1',2,2],[6,'−1',1,3],[9,'−1',0,'—']])),
 S('同一时刻一起处理|Group simultaneous changes',
 '用 `map` 让相同时间累加到同一项，再按时间顺序遍历。下面两次工作首尾相接。看一看时刻 6 的净变化。|A `map` combines changes sharing a time and visits them in order. These two shifts meet at an endpoint. Watch the net change at time 6.',
 X(r`map<int,int> change;
change[2]++; change[6]--;
change[6]++; change[9]--;
int active = 0;
for (auto [t, delta] : change) {
    active += delta;
    cout << t << " " << active << "\n";
}`,'2 1\n6 1\n9 0'),
 '这里的结束时刻不包含在内。若要统计同时包含端点的整数时刻，就在结束时刻加 1 的位置取消。|The finish is excluded here. For inclusive integer slots, cancel at the first slot after the finish instead.')
],Q('`[2, 6)` 和 `[4, 9)` 同时工作的时长是？|How long do `[2, 6)` and `[4, 9)` overlap?', ['2','3','4'],0,'重叠区间为 `[4, 6)`，长度 6−4。|The overlap is `[4, 6)` of length 6−4.'),'overlap');
D('overlap','繁忙时长|Time above a threshold','给出 n 个工作区间 `[s, e)`。求至少 k 台机器同时工作的总时长，每台机器对应一个区间。|Each of n machines runs for one interval `[s, e)`. Find the total duration during which at least k machines are active.',
 '读 n、k（1 ≤ k ≤ n ≤ 200000），接着 n 行各有 s、e（0 ≤ s < e ≤ 10⁹）。输出总时长。|Read n, k (1 ≤ k ≤ n ≤ 200000), then n lines of s and e (0 ≤ s < e ≤ 10⁹). Print the duration.',
 [['3 2\n2 6\n4 9\n8 10',3],['2 2\n0 3\n3 5',0],['1 1\n0 1000000000',1000000000],['4 2\n2 6\n2 6\n1 3\n5 8',4],['3 1\n2 3\n7 8\n2 3',2],['3 3\n0 8\n1 7\n2 6',4]],
 ['改变人数前，上一个事件到当前事件之间有多少台在工作？|Before updating, how many machines were running since the previous event?','相邻事件之间的时间长度是它们的原始差值。|Use the original time difference between neighboring events.'],
 '把每个开始记作 +1，每个结束记作 −1。同一时刻汇总。保持 `active` 为前一事件之后的工作台数。\n\n到时刻 t 时，先看旧数量是否达到 k。如果达到，就加上 `t - last`。再应用当前的变化，为下一段做准备。共 O(n log n) 时间，O(n) 空间。|Record +1 at each start and −1 at each end. Combine equal times. Keep `active` as the count after the previous event.\n\nAt time t, check the old count first. If it reaches k, add `t - last`. Then apply this time’s changes for the next segment. Time O(n log n), space O(n).',
 `int n, k;
cin >> n >> k;
map<int,int> change;
for (int i = 0; i < n; i++) {
    int s, e;
    cin >> s >> e;
    change[s]++;
    change[e]--;
}
int active = 0, last = 0, answer = 0;
for (auto [t, delta] : change) {
    if (active >= k) answer += t - last;
    active += delta;
    last = t;
}
cout << answer;`);

L('18.2','从有序集合中取出一项|Take one item from an ordered collection',[
 S('相同的票价仍是两张票|Equal prices can mean separate tickets',
 '有价格 3、5、5、9 的四张票。卖掉一张 5 后，应该还有一张。`set` 只保留不同的值，而 **multiset** 允许多份相同的值，并且仍按从小到大排列。|Four tickets cost 3, 5, 5 and 9. After selling one 5 there should still be another. A `set` stores distinct values; a **multiset** keeps duplicates in sorted order.',
 X(`multiset<int> tickets = {3, 5, 5, 9};
auto it = tickets.find(5);
if (it != tickets.end()) tickets.erase(it);
cout << tickets.count(5);`,1),
 '`find` 返回其中一张票的位置。按这个位置 `erase(it)` 只删一张，而 `erase(5)` 会删掉所有值为 5 的票。|`find` returns the position of one matching ticket. Calling `erase(it)` removes that one, while `erase(5)` removes every 5.'),
 S('找不超预算的最高价格|Find the highest affordable price',
 '在集合上用成员函数 `tickets.upper_bound(b)` 找第一张超过预算 b 的票。若它不是开头，往前一步就是答案。`*it` 表示读取该位置的值。|Use the collection’s own `tickets.upper_bound(b)` to find the first ticket over budget b. Unless it is at the beginning, one step back gives the answer. `*it` reads the value at that position.',
 X(`multiset<int> tickets = {3, 5, 5, 9};
auto it = tickets.upper_bound(7);
if (it != tickets.begin()) {
    --it;
    cout << *it;
} else cout << -1;`,5),
 '若预算足够买全部票，返回的是 `end()`，非空时也可以往前一步。若集合为空，开头和末尾相等，不能往前走。成员查找只需 O(log n)。|With a very high budget the call returns `end()`, which can step back in a nonempty collection. In an empty one, begin equals end and stepping back is invalid. The member lookup takes O(log n).')
],Q('票价 `[2, 2, 5]`，预算为 1，`upper_bound(1)` 返回哪里？|With tickets `[2, 2, 5]` and budget 1, where is `upper_bound(1)`?', ['begin()','end()','第二张 2|Second 2'],0,'第一张已经超过预算。|The first ticket is already too expensive.'),'tickets');
D('tickets','按顺序售票|Selling tickets in order','顾客按给定顺序各买一张票，总选自己买得起的最贵票。若没有合适票，顾客空手离开。每张票只能卖一次。|Customers arrive in order. Each buys the most expensive ticket within budget, or leaves without one. Each ticket can be sold once.',
 '读 n、q（各 1 到 200000），接下来两行分别给出 n 个票价和 q 个预算，均为 1 到 10⁹ 的整数。依次输出每人的成交价，买不到输出 −1，每人一行。|Read n, q (1 to 200000). The next two lines give n ticket prices and q budgets, all integers from 1 to 10⁹. Print the price paid or −1 if none, one customer per line.',
 [['4 5\n4 4 9 2\n3 4 7 8 10','2\n4\n4\n-1\n9'],['1 2\n2\n2 2','2\n-1'],['2 3\n5 9\n4 6 9','-1\n5\n9'],['3 3\n4 1 2\n10 9 8','4\n2\n1'],['2 2\n3 5\n2 2','-1\n-1']],
 ['先把同价票当作不同的票保存。|Keep separate copies of equal prices.','什么情况下，第一张超预算的票没有前一张？|When does the first over-budget ticket have no predecessor?'],
 '用 multiset 保存剩余票。第一张超预算的票之前都是能买的，所以向前一步正好得到最高可接受价格。若返回开头，打印 −1。\n\n按位置删除刚卖出的那一张，其他同价票仍在。按顺序处理，时间 O((n+q) log(n+1))。|Store unsold tickets in a multiset. Everything before the first over-budget ticket fits, so the previous position gives the highest affordable price. If the iterator equals begin, print −1.\n\nErase the specific ticket sold, leaving other copies. Process customers in order in O((n+q) log(n+1)) time.',
 r`int n, q;
cin >> n >> q;
multiset<int> tickets;
for (int i = 0; i < n; i++) {
    int price;
    cin >> price;
    tickets.insert(price);
}
for (int i = 0; i < q; i++) {
    int b;
    cin >> b;
    auto it = tickets.upper_bound(b);
    if (it == tickets.begin()) cout << -1 << "\n";
    else {
        --it;
        cout << *it << "\n";
        tickets.erase(it);
    }
}`);

L('18.3','每次只取最优先的一项|Take the highest-priority item',[
 S('不再按加入顺序取出|A different removal order',
 '三台机器分别在 9、3、7 分钟结束。来了新任务，我们只想知道最早空闲的是哪一台。更新它的结束时刻后，再找新的最小值。\n\n**优先队列**支持不断加入值，并查看或移除当前最优先的值。C++ 的默认优先级是最大值优先。|Three machines finish at minutes 9, 3 and 7. For a new job, we only need the earliest available machine. Update its finish time, then find the new minimum.\n\nA **priority queue** accepts new values and lets us inspect or remove the highest-priority value. C++ gives the largest value priority by default.',
 X(`priority_queue<int> q;
q.push(9); q.push(3); q.push(7);
cout << q.top() << " ";
q.pop();
cout << q.top();`,'9 7')),
 S('让最小值优先|Give the smallest value priority',
 '常用的实现叫**堆**。最小值总在顶部的叫**小根堆**。下面声明中的三个部分是元素类型、存放元素的向量，以及把较大值排在后面的比较规则。|The usual implementation is a **heap**. A **min-heap** keeps the smallest value at the top. The three parts below describe the value type, the storage vector, and a comparison that gives larger values lower priority.',
 X(`priority_queue<int, vector<int>, greater<int>> ready;
ready.push(9); ready.push(3); ready.push(7);
int t = ready.top();
ready.pop();
ready.push(t + 5);
cout << ready.top();`,7),
 '3 时空闲的机器做了 5 分钟，改成 8。现在 7 最早。`top()` 只读，O(1)；`push` 和 `pop` 调整顺序，通常按 O(log n) 计。读取或弹出前确保非空。|The machine available at 3 takes a five-minute job and becomes 8. Now 7 is earliest. `top()` only reads and takes O(1). Budget O(log n) per insertion or removal. Check for a nonempty heap before reading or removing.')
],Q('普通队列和优先队列都用 `pop()`。小根堆移除的是谁？|An ordinary queue and a priority queue both have `pop()`. Which item leaves a min-heap?', ['最早加入的|Earliest arrival','当前最小的|Current minimum'],1,'堆顶由比较规则决定。|The comparison rule decides the top.'));

L('18.4','同一时刻，谁先得到机会？|Who should get the next slot?',[
 S('先寻找反例|Look for a counterexample',
 '只有两个预约时刻，2 和 5。A 可以在 1 至 5 到，B 只能在 2 到。如果时刻 2 先给 A，B 就永远没有机会。|There are two appointment times, 2 and 5. A can come any time from 1 through 5. B can only come at 2. If A gets time 2, B loses the only chance.',
 T(['时刻|Time','先到先得|First arrival first','先到期优先|Earlier deadline first'],[[2,'A','B'],[5,'—','A']]),
 '只在已经开始、尚未过期的人中选择。给等待者按截止时刻排序，可以用上一课的小根堆。|Choose among people whose window has started and not yet expired. A min-heap can order waiting people by deadline.'),
 S('如果最优安排选了另一个人呢？|What if an optimal schedule chose someone else?',
 '假设现在给了 A，而截止更早的 B 在以后。交换两人的时刻。A 现在就有空，并且截止不早于 B，所以 B 原来的时刻对 A 也合适。若 B 原来根本没排上，用 B 替换 A 也不会减少人数。|Suppose A got the current time and B, who has an earlier deadline, got a later one. Swap them. A is already available and its deadline is no earlier than B’s, so B’s old time also suits A. If B was not scheduled, replacing A with B keeps the count.',
 X(`priority_queue<int, vector<int>, greater<int>> ends;
ends.push(2); ends.push(5); ends.push(6);
int now = 5;
while (!ends.empty() && ends.top() < now) {
    ends.pop();
}
if (!ends.empty()) cout << ends.top();`,5),
 '这里允许刚好在截止时刻使用机会，所以只删除严格过期的值。|An appointment exactly at the deadline is allowed, so discard only strictly expired entries.')
],Q('当前时间为 7，窗口 `[8, 9]` 要放入候选堆吗？|At time 7, should `[8, 9]` enter the candidate heap?', ['要|Yes','还不行|Not yet'],1,'开始时刻还没到。|The window has not opened yet.'),'helpcross');
D('helpcross','Why Did the Cow Cross the Road','每只鸡可以在一个指定时刻帮忙；每头牛有一个含两端的可行时间区间。若鸡的时刻在牛的区间内，就可以配成一对。每只动物最多参加一对。求最大配对数。|Each chicken can help at exactly one time. Each cow has an inclusive time window. A pair is possible when the chicken’s time is inside the cow’s window. Use each animal at most once. Maximize the number of pairs.',
 '第一行 c、n（各 1 到 20000）。接下来 c 行各有一个时刻，再接着 n 行各有 a、b（a ≤ b）。所有时刻是 0 到 10⁹ 的整数，可以重复。输出最大配对数。原题文件 `helpcross.in`、`helpcross.out`。|Read c and n (1 to 20000), then c lines with one time each, then n lines of a and b (a ≤ b). All times are integers from 0 to 10⁹ and may repeat. Print the maximum pair count. Archived files: `helpcross.in`, `helpcross.out`.',
 [['3 3\n5\n2\n9\n1 5\n2 2\n8 10',3],['1 1\n0\n0 0',1],['2 2\n1\n1\n1 1\n1 1',2],['3 2\n1\n2\n8\n3 7\n9 15',0],['4 3\n9\n2\n3\n9\n2 9\n2 2\n4 5',2],['2 3\n3\n4\n0 1\n0 3\n4 4',2]],
 ['按鸡的时刻排序。当前有哪些牛的区间已经开始？|Sort the chicken times. Which cow windows have opened by the current time?','已开始的牛中，先去掉过期的。剩下的哪一头最急？|Remove expired windows among those opened. Which remaining cow is most urgent?'],
 '按时间遍历鸡。把开始时间不晚于当前时刻的区间加入小根堆，堆里只存结束时刻。过期的逐个弹出，堆非空时再用掉最早结束的一头牛。\n\n在任一最优安排中，若当前鸡空闲，就把选中的牛提前或补入。若当前鸡已配其他牛，按本课的交换方法换过来。都不会减少总配对数。\n\n每头牛入堆一次，至多弹出一次。包含排序在内用时 O((c+n) log(c+n))。|Process chickens in time order. Insert every newly opened window, storing only deadlines in a min-heap. Pop expired entries, then take the earliest remaining deadline if possible.\n\nIf this chicken was unused in an optimum, move our chosen cow earlier or add it. If another cow got this chicken, exchange assignments as in the lesson. Neither reduces the count.\n\nEach cow is pushed once and popped at most once. Including sorting, time O((c+n) log(c+n)).',
 `int c, n;
cin >> c >> n;
vector<int> times(c);
for (int i = 0; i < c; i++) cin >> times[i];
vector<pair<int,int>> windows(n);
for (int i = 0; i < n; i++) cin >> windows[i].first >> windows[i].second;
sort(times.begin(), times.end());
sort(windows.begin(), windows.end());
priority_queue<int, vector<int>, greater<int>> ends;
int i = 0, answer = 0;
for (int t : times) {
    while (i < n && windows[i].first <= t) {
        ends.push(windows[i].second);
        i++;
    }
    while (!ends.empty() && ends.top() < t) ends.pop();
    if (!ends.empty()) {
        ends.pop();
        answer++;
    }
}
cout << answer;`,{syntax:X(`vector<pair<int,int>> a;
a.push_back({2, 8});
cout << a[0].second;`,8,''),official:714,season:'2017 年 2 月|February 2017'});

L('18.5','把两个方法接起来|Combine a simulation with a search',[
 S('固定一个规模，先手算结束时刻|Fix the capacity and trace finish times',
 '两台机器依次接收时长为 4、7、2、5 的任务。下一项总交给最早空闲的一台。两台起初都在 0 时刻可用。|Two machines receive tasks lasting 4, 7, 2 and 5, in order. Each task goes to the first machine available. Both start free at time 0.',
 W(['时长|Duration','开始|Start','更新后的结束时刻|Finish times after update'],[[4,0,'0, 4'],[7,0,'4, 7'],[2,4,'6, 7'],[5,6,'7, 11']]),
 '任务分配完时，最小的结束时刻不是所有任务完成的时刻。可以在过程中记录见过的最大结束时刻。|Once assignments finish, the smallest end time is not when all tasks are done. Track the largest finish you have seen.'),
 S('多一台机器一定不会更慢吗？|Can one extra machine hurt?',
 '逐项比较同一个任务在两种安排中的开始时刻。假设之前每项在大容量下都不会更晚开始，它们也都不会更晚结束。\n\n在小容量安排能启动下一项时，先前仍占用的机器数在大容量安排中只会更少或相同。因此大容量也已经有空位。第一项都在 0 开始，所以这个推理可以一直用下去。|Compare the start of each job under two capacities. Suppose all previous jobs started no later with more machines. They also finish no later.\n\nWhen the smaller capacity can begin the next job, no more earlier jobs are still busy under the larger capacity. A slot must already be free there too. The first job starts at 0 in both cases, so the argument continues through every job.',
 X(`priority_queue<int, vector<int>, greater<int>> freeAt;
freeAt.push(0); freeAt.push(0);
for (int d : {4, 7, 2}) {
    int t = freeAt.top();
    freeAt.pop();
    freeAt.push(t + d);
}
cout << freeAt.top();`,6),
 '知道这个性质后，回到第 15 章：什么量可以二分？|With that guarantee, return to Chapter 15. What quantity could you binary-search?')
],Q('两台机器从时刻 0 开始空闲。任务时长依次为 4、7、2、5，总交给最先空闲的机器。时刻 10 前能全部完成吗？|Two machines start free at time 0. Assign jobs of lengths 4, 7, 2 and 5 in order to the first free machine. Can they finish by time 10?', ['够|Yes','不够|No'],1,'最后一个任务在 11 才结束。|The last task finishes at 11.'),'dance');
D('dance','Cow Dance Show','奶牛按固定顺序登台，每头表演指定时长。舞台同时容纳 k 头。开始时让前 k 头登台，此后每空一个位置就让下一头立即登台。所有表演须在 t 时刻或之前结束。最小的 k 是多少？|Cows perform in a fixed order for specified durations. A stage holds k cows. Start the first k together, then start the next cow whenever a place opens. All performances must finish by time t. Find the smallest k.',
 '读 n、t（1 ≤ n ≤ 10000，1 ≤ t ≤ 10⁶）。接着 n 行各有一个 1 到 100000 的时长。保证 k=n 可行。输出最小 k。原题文件 `cowdance.in`、`cowdance.out`。|Read n, t (1 ≤ n ≤ 10000, 1 ≤ t ≤ 10⁶), followed by n durations (1 to 100000), one per line. Capacity n is guaranteed to work. Print the smallest k. Archived files: `cowdance.in`, `cowdance.out`.',
 [['4 10\n4\n7\n2\n5',3],['1 6\n6',1],['4 3\n3\n3\n3\n3',4],['5 8\n2\n2\n2\n2\n2',2],['5 15\n1\n2\n3\n4\n5',1],['6 7\n4\n2\n2\n2\n3\n4',4]],
 ['给定 k，先写一个判断能否按时完成的函数。|For fixed k, write a function testing the deadline.','把每个位置下次可用的时间放进小根堆。再观察哪些 k 一定可行。|Keep the next free time of each slot in a min-heap. Which capacities must work if k works?'],
 '把 k 个 0 放进堆。每来一头牛，就取出最早空闲时间，加上时长，放回新的结束时间。任何一个结束时间超过 t 就可以判失败。\n\n增加位置不会推迟任何一头牛的开始时刻，因此可行的舞台大小形成连续的后半段。在不可行的 0 与可行的 n 之间二分，返回第一个可行值。\n\n每次判断 O(n log(n+1))，总计 O(n log²(n+1))，占用 O(n) 空间。|Put k zeros in a min-heap. For each cow, remove the earliest free time, add its duration and put the finish back. Return failure immediately if any finish exceeds t.\n\nMore slots cannot delay any start. Working capacities form a suffix. Search between impossible 0 and possible n for the first working capacity.\n\nEach check takes O(n log(n+1)); total O(n log²(n+1)) time and O(n) space.',
 `int n, t;
cin >> n >> t;
vector<int> d(n);
for (int i = 0; i < n; i++) cin >> d[i];
int lo = 0, hi = n;
while (hi - lo > 1) {
    int mid = lo + (hi - lo) / 2;
    if (fits(d, mid, t)) hi = mid;
    else lo = mid;
}
cout << hi;`,{helpers:`bool fits(const vector<int>& d, int k, int t) {
    priority_queue<int, vector<int>, greater<int>> heap;
    for (int i = 0; i < k; i++) heap.push(0);
    for (int x : d) {
        int finish = heap.top() + x;
        heap.pop();
        if (finish > t) return false;
        heap.push(finish);
    }
    return true;
}`,syntax:X(`vector<int> a = {3, 1, 5};
int total = 0;
for (int d : a) total += d;
cout << total;`,9,''),official:690,season:'2017 年 1 月|January 2017'});
