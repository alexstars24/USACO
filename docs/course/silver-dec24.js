// Reserved for a complete mock. Only the paper name is listed before a sitting.
import {X,D} from './cpp-model.js';
const r=String.raw;
const season='2024–25 赛季 · 第 1 场|2024–25 season · Contest 1';
export const december={id:'dec24-silver',name:season,division:'Silver',ids:['cake','forest','belts']};

D('cake','Cake Game','一排偶数个蛋糕。Bessie、Elsie 交替行动，Bessie 先手。Bessie 每次把两个相邻蛋糕合成一个，大小等于二者之和。Elsie 每次拿走最左或最右的一个蛋糕，归自己所有。\n\n一旦只剩一个蛋糕，Bessie 立刻拿走它，游戏结束。双方都想让自己拿到的总量最大，且都采用最优策略。求二人的最终总量。|There is an even number of cakes in a row. Bessie and Elsie alternate, Bessie first. On her turn Bessie merges two adjacent cakes into one with their combined size. On her turn Elsie takes and keeps the leftmost or rightmost cake.\n\nAs soon as only one cake remains, Bessie takes it and the game ends. Both players maximize their own total and play optimally. Find both final amounts.',
 '- 第 1 行读入 T（1 ≤ T ≤ 10）。\n- 每组先读偶数 n（2 ≤ n ≤ 500000，总和 ≤ 10⁶），再读 n 个蛋糕大小（1 到 10⁹）。\n- 每组输出一行，依次为 Bessie 与 Elsie 的最终总量。|- Line 1: T (1 ≤ T ≤ 10).\n- Each case: even n (2 ≤ n ≤ 500,000, total ≤ 10⁶) followed by n cake sizes (1 to 10⁹).\n- Output: one line per case with Bessie’s total followed by Elsie’s.',
 [['2\n4\n3 9 1 6\n6\n8 1 2 3 9 7','13 6\n14 16'],['1\n2\n1 4','5 0'],['1\n6\n10 1 1 1 1 10','4 20'],['1\n8\n1 1 1 1 1 1 1 1','5 3'],['1\n4\n1000000000 1000000000 1000000000 1000000000','3000000000 1000000000'],['1\n6\n4 5 1 2 3 7','11 11']],
 ['Elsie 一共行动 `n / 2 - 1` 次；若她决定从左拿 `l` 次、从右拿 `r` 次（`l + r = n / 2 - 1`），她至少能保底拿到原数组最左 `l` 块与最右 `r` 块蛋糕。|Elsie takes exactly `n / 2 - 1` turns; by choosing `l` takes from the left and `r` from the right (`l + r = n / 2 - 1`), she guarantees at least the first `l` and last `r` original cakes.', 'Bessie 每次合并正中央两块可以把 Elsie 限制到这个保底值，因此 Bessie 最终拿到长度 `n / 2 + 1` 的连续段中总和最小的一段；用 64 位前缀和扫描即可。|Merging the middle two cakes every turn limits Elsie to that guarantee, leaving Bessie with the minimum-sum contiguous subarray of length `n / 2 + 1`; scan with 64-bit prefix sums.'],
 '**先数回合。** 每轮合并、取走各使数量减 1。最后从 2 个合成 1 个时直接结束。因此 Elsie 恰好取 n/2−1 次。\n\n**Elsie 的保证。** 设她从左拿 l 次，从右拿 r 次。每次取到的都包含至少一个原蛋糕。她至少拿到了原来的前 l 个和后 r 个。她可以预先选使这个和最大的 l、r。\n\n**Bessie 能把她限制在保底值。** 每次合并当前的正中两块。合并后，较大的合并块正处中央。Elsie 从任一端拿一块，合并块就成为下一轮正中两块之一。下一次继续把它合在里面。最后一轮直接结束。\n\n这样所有被拿走的都是单独的原蛋糕。Elsie 恰能拿到上面的保证值，无法更多。Bessie 留下连续的 n/2+1 个原蛋糕，她得到的是所有这种区间和的最小值。\n\n样例第二组中，右边两块 9 和 7 是能拿到的最大总量，留下 14。用前缀和逐段检查，时间 O(n)，总量用 64 位整数。|**Count turns.** A merge and a removal each reduce the length by one. The last merge from two to one ends play immediately. Elsie gets exactly n/2−1 turns.\n\n**What Elsie can guarantee.** Suppose she takes l times from the left and r from the right. Each removal contains at least one original cake. She gets at least the original first l and last r cakes. She can choose l and r to maximize this guarantee.\n\n**Bessie can limit her to this guarantee.** Always merge the two center cakes. The merged cake is now exactly central. After Elsie takes either end it is one of the two centers again. Merge it again next round. The last merge ends the game.\n\nConsequently every cake Elsie takes is a single original cake. Her guarantee is attainable and she cannot do better. Bessie gets a continuous block of n/2+1 originals, with the smallest possible sum of that length.\n\nIn the second sample case, the last two cakes 9 and 7 give Elsie her best total, leaving 14. Check all blocks with prefix sums in O(n) time. Use 64-bit sums.',
 r`int tests;
cin >> tests;
for (int t = 0; t < tests; t++) {
    int n;
    cin >> n;
    vector<long long> p(n+1);
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;
        p[i] = p[i-1] + x;
    }
    int keep = n/2 + 1;
    long long best = p[n];
    for (int i = keep; i <= n; i++) {
        best = min(best, p[i] - p[i-keep]);
    }
    cout << best << " " << p[n]-best << "\n";
}`,{exam:true,season,official:1446,syntax:X('long long x = 3000000000LL;\ncout << x + 17;',3000000017),sample:'第一组可以把中间的 9 和 1 合成 10。Elsie 从右侧拿 6，Bessie 把剩余的两块合成 13。|In case one Bessie can combine the middle 9 and 1 into 10. Elsie takes 6 from the right, and Bessie merges the last two into 13.'});

D('forest','Deforestation','数轴上有 n 棵树，坐标可以重复。有 k 条保护规定。每条给出闭区间 `[l,r]` 和要求 t：砍伐结束后，区间内至少要留下 t 棵树。开始时所有规定都成立。最多能砍多少棵？|There are n trees on a line, possibly sharing coordinates. Each of k conservation rules specifies a closed interval `[l,r]` and a required number t. At least t trees in that interval must remain. All rules hold initially. Find the maximum number that can be cut.',
 '- 第 1 行读入 T（1 ≤ T ≤ 10）。\n- 每组先读 n、k（1 ≤ n, k ≤ 100000，总和各自 ≤ 300000），再读 n 个树坐标，接着 k 行 `l r t`（l ≤ r，1 ≤ t ≤ n，坐标与端点在 −10⁹ 到 10⁹）。\n- 每组输出一行最多砍伐数。|- Line 1: T (1 ≤ T ≤ 10).\n- Each case: n, k (1 ≤ n, k ≤ 100,000, sums ≤ 300,000), n tree positions, then k lines `l r t` (l ≤ r, 1 ≤ t ≤ n, positions in [−10⁹, 10⁹]).\n- Output: one line per case with the maximum cut count.',
 [['1\n5 2\n7 1 6 4 8\n1 6 2\n4 8 2',3],['1\n1 1\n-4\n-4 -4 1',0],['1\n4 2\n0 0 0 1\n0 0 2\n0 1 2',2],['1\n7 3\n1 2 3 4 5 6 7\n1 3 2\n3 5 2\n5 7 2',3],['2\n3 1\n3 2 1\n0 4 1\n4 2\n0 1 3 4\n0 1 2\n3 4 2','2\n0'],['1\n5 1\n-1000000000 0 -4 0 1000000000\n-1000000000 1000000000 4',1]],
 ['排序树坐标后，用 `lower_bound(l)` 与 `upper_bound(r)` 把每条规则转为左闭右开下标 `[a, b)`，并将“至少保留 `t` 棵”改写为“该区间内最多砍 `b - a - t` 棵”。|Sort tree coordinates, map each rule to half-open index range `[a, b)` using `lower_bound(l)` and `upper_bound(r)`, and rewrite “keep at least `t`” as “allow at most `b - a - t` cuts”.', '从左向右扫描树：在下标 `a` 处把 `{total + allowed, b}` 压入小根堆表示全局砍伐上限，弹出所有 `end <= i` 的过期规则后，若堆空或 `total < limits.top().first` 就贪心砍掉当前树。|Sweep left to right: at index `a` push `{total + allowed, b}` into a min-heap of global cut caps, pop expired rules with `end <= i`, and cut tree `i` whenever the heap is empty or `total < limits.top().first`.'],
 '**化为下标。** 坐标排序。用 `lower_bound(l)` 和 `upper_bound(r)` 得到一段左闭右开的下标 `[a,b)`，相同坐标的树也都算进去。区间里最多砍 `b−a−t` 棵。\n\n**能砍就砍。** 从小到大扫描。若现在砍一棵不会超出任何已开始且未结束的限额，就砍它。为什么不用留到以后？\n\n考虑与目前所有决定相同的最优方案。如果它没砍当前树，把它下一次砍伐移到现在。包含两处的规定数量不变。只包含现在的规定会在那次砍伐前结束，因为这是下一次砍伐，中间不会再增加，刚才已检查可行。只包含以后的规定要求更容易满足。若以后都不砍，直接多砍一棵反而更好。因此这个决定安全。\n\n**用小根堆快速检查。** 进入区间前若已砍 total 棵，区间有效期间全局砍伐数至多 `total + b−a−t`。把 (上限,结束下标) 放到小根堆中。每次把堆顶过期的区间删除，剩下的堆顶给出最严格的限制。\n\n允许相等，因此当前总数严格小于上限时可以再砍一棵。每个限制只进出一次，时间 O((n+k) log(n+k))。|**Convert to indices.** Sort coordinates. Use `lower_bound(l)` and `upper_bound(r)` to obtain indices `[a,b)`, including all duplicates. The interval permits `b−a−t` cuts.\n\n**Cut when possible.** Scan from left to right. Cut a tree if this would respect every active limit. Why not save the cut for later?\n\nConsider an optimal plan agreeing with all earlier decisions. If it skips this tree, move its next cut here. Rules covering both places are unchanged. Rules covering only the current tree end before that next cut. There are no intervening cuts, so our check suffices. Rules covering only the later place get easier. Without a later cut we could improve the plan by adding this one. The greedy decision is safe.\n\n**Check efficiently.** If total trees were cut before the interval starts, the global count must stay at most `total + b−a−t` while it is active. Push (cap, excluded end) into a min-heap. Pop expired rules while they are on top. The remaining top gives the tightest cap.\n\nWe may make one more cut when strictly below that cap. Each rule enters and leaves at most once. Time O((n+k) log(n+k)).',
 r`int tests;
cin >> tests;
for (int t = 0; t < tests; t++) {
    int n, k;
    cin >> n >> k;
    vector<int> x(n);
    for (int i = 0; i < n; i++) cin >> x[i];
    sort(x.begin(), x.end());
    vector<vector<pair<int,int>>> starts(n);
    for (int i = 0; i < k; i++) {
        int l, r, need;
        cin >> l >> r >> need;
        int a = lower_bound(x.begin(), x.end(), l) - x.begin();
        int b = upper_bound(x.begin(), x.end(), r) - x.begin();
        starts[a].push_back({b-a-need, b});
    }
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> limits;
    int total = 0;
    for (int i = 0; i < n; i++) {
        for (auto [allowed, end] : starts[i]) {
            limits.push({total + allowed, end});
        }
        while (!limits.empty() && limits.top().second <= i) limits.pop();
        if (limits.empty() || total < limits.top().first) total++;
    }
    cout << total << "\n";
}`,{exam:true,season,official:1447,syntax:X('pair<int,int> span = {-6, 1};\ncout << span.second - span.first;',7),sample:'保留坐标 4 和 6 的两棵树，就同时满足两条要求。|Keeping the trees at 4 and 6 satisfies both rules.'});

D('belts','2D Conveyor Belt','一个 n×n 网格最初每格都是 `?`。每天把一个空格永久填成 `U`、`D`、`L`、`R` 之一，分别指上、下、左、右。\n\n每天结束时，假想给其余每个 `?` 各填一个方向。从任意格出发，每步按所在格的方向走一格。如果永远走不出网格，起点就算坏格。当天怎样填才能使坏格数最少？输出这个最小值。假想填写不保留到第二天。|An n×n grid starts with `?` in every cell. Each day one empty cell is permanently assigned `U`, `D`, `L` or `R`, pointing up, down, left or right.\n\nAfter each day, imagine assigning one direction to every remaining `?`. Starting at any cell, follow the arrows one step at a time. A starting cell is bad if it never leaves the grid. Minimize the number of bad cells under a single completion for that day. The imaginary choices do not carry over to the next day.',
 '- 第 1 行读入 n、q（1 ≤ n ≤ 1000，1 ≤ q ≤ 200000）。\n- 接下来 q 行每行 `r c d`，表示将此前为空的 `(r, c)` 永久设为方向 `d`（左上角为 `(1, 1)`，行向下、列向右）。\n- 输出 q 行，每行为当天结束时的最少坏格数。|- Line 1: n and q (1 ≤ n ≤ 1000, 1 ≤ q ≤ 200,000).\n- Next q lines: `r c d` assigning direction `d` to previously empty cell `(r, c)` (1-based from top-left `(1, 1)`).\n- Output: q lines giving the minimum bad-cell count after each day.',
 [['2 4\n1 1 R\n1 2 D\n2 2 L\n2 1 U','0\n0\n0\n4'],['1 1\n1 1 D',0],['2 3\n1 1 R\n1 2 L\n2 1 U','0\n2\n3'],['3 5\n2 2 R\n2 3 L\n1 2 D\n3 2 U\n1 1 L','0\n2\n3\n4\n4'],['3 4\n1 2 D\n2 1 R\n2 3 L\n3 2 U','0\n0\n0\n5'],['2 4\n2 1 D\n1 1 D\n1 2 L\n2 2 U','0\n0\n0\n0']],
 ['固定某一天时，直接出界的格子是好格；若邻居是未固定方向的问号格，或其固定方向恰好指向某个好格，则该邻居也能逃出，可用队列从边界向内反向扩展。|On a fixed day, cells exiting the grid are good; any unassigned question-mark neighbor or fixed arrow pointing into a good cell also escapes, so propagate backward from the border with a queue.', '先把全部 `q` 天的固定箭头都放上网格并做一次反向搜索，再从第 `q` 天倒序撤销：记录当天坏格数，将该格改回问号格，若它现在能走向网格外或好格就将其入队并继续向四周传播。|Apply all `q` assignments and run one initial backward BFS, then undo days in reverse: record `bad`, reset the cell to an unassigned question-mark cell, and if it can now reach outside or a good cell, enqueue it and propagate.'],
 '**先解决一天。** 边界上能直接走出去的格子是好的。若一个格子能走到好格，它也是好的。问号只需存在一个可行方向；固定格只能用写定的方向。用队列从出口反向传播。\n\n**这些选择可以同时成立。** 每次标好一个问号，就选指向更早标好的邻居或网格外的方向。沿箭头标记顺序严格变早，所以不会成环。反过来，若剩下某格能出去，沿途从终点倒推，它也应已被标好。\n\n**正向修改很难。** 固定一个格子可能同时破坏很多路径。先放好最后一天的全部箭头，再从后往前撤销。固定格变成问号只会增加选择，已经有的好路径仍然有效。\n\n**每次撤销。** 先保存当天坏格数，再把当前格改回问号。若它新增了出去的路径，标好并向邻居传播。其余格子的箭头没有变，新的路径必须经过这格，因此只用从这里开始。\n\n每个格子最多进队一次。检查一个格子只看四个方向。时间和空间都是 O(n²+q)。参考程序中 `tryCell` 负责发现好格，`spread` 处理所有新发现的好格。|**Solve one day.** Border cells that can exit directly are good. A cell able to step to a good one is also good. A question mark needs one valid choice; a fixed arrow must use its assigned direction. Propagate backward from exits with a queue.\n\n**One completion achieves all of them.** When a question mark becomes good, point it outside or to an earlier good neighbor. Following arrows goes strictly backward in discovery order, so no cycle forms. Conversely, any escape path would be marked by going backward from its exit.\n\n**Forward changes are hard.** Fixing one cell can break many paths. Instead install all final arrows, then undo days in reverse. Turning an arrow into a question mark only adds choices. Every existing escape remains valid.\n\n**Undo one day.** Save that day’s bad count before undoing. Turn its cell into a question mark. If it now has an escape, mark it and propagate to its neighbors. All other rules stayed fixed, so any newly possible escape must pass through this cell.\n\nEach cell enters the queue at most once. Checking a cell takes four directions. Time and space O(n²+q). The solution uses `tryCell` to discover escapes and `spread` to process the new ones.',
 r`int q;
cin >> n >> q;
grid.assign(n, string(n, '?'));
good.assign(n, vector<int>(n));
vector<int> row(q), col(q), answers(q);
for (int i = 0; i < q; i++) {
    char direction;
    cin >> row[i] >> col[i] >> direction;
    row[i]--; col[i]--;
    grid[row[i]][col[i]] = direction;
}
bad = n*n;
for (int y = 0; y < n; y++) {
    for (int x = 0; x < n; x++) tryCell(y, x);
}
spread();
for (int i = q-1; i >= 0; i--) {
    answers[i] = bad;
    grid[row[i]][col[i]] = '?';
    tryCell(row[i], col[i]);
    spread();
}
for (int x : answers) cout << x << "\n";`,{exam:true,season,official:1448,helpers:`int n, bad;
vector<string> grid;
vector<vector<int>> good;
queue<pair<int,int>> work;
string dirs = "UDLR";
vector<int> dy = {-1, 1, 0, 0}, dx = {0, 0, -1, 1};

bool outside(int y, int x) {
    return y < 0 || y >= n || x < 0 || x >= n;
}

void tryCell(int y, int x) {
    if (outside(y, x) || good[y][x]) return;
    for (int d = 0; d < 4; d++) {
        if (grid[y][x] != '?' && grid[y][x] != dirs[d]) continue;
        int r = y + dy[d], c = x + dx[d];
        if (outside(r, c) || good[r][c]) {
            good[y][x] = 1;
            bad--;
            work.push({y, x});
            return;
        }
    }
}

void spread() {
    while (!work.empty()) {
        auto [y, x] = work.front();
        work.pop();
        for (int d = 0; d < 4; d++) tryCell(y+dy[d], x+dx[d]);
    }
}`,syntax:X(`vector<string> grid(2, string(3, '?'));
grid[1][0] = 'L';
cout << grid[1];`,'L??'),sample:'第 3 天左下角仍可指向网格外。第 4 天四个箭头围成一圈。|On day three the bottom-left cell can still point outside. On day four the arrows form a loop.'});
