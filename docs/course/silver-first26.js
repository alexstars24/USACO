import {X,D} from './cpp-model.js';
const r=String.raw;
const season='2025–26 赛季 · 第 1 场|2025–26 season · Contest 1';
export const first={id:'first26-silver',name:season,division:'Silver',ids:['line-queries','reactor','window-sum']};

D('line-queries','Lineup Queries','奶牛和位置都从 0 开始编号。时刻 0 只有牛 0 在排队。每个整数时刻 t ≥ 1，队首的牛先离开位置 0，再插入位置 ⌊t/2⌋。原来位置 1 至 ⌊t/2⌋ 的牛各往前挪一格，其余牛不动。接着牛 t 排到队尾，占据位置 t。⌊x⌋ 表示不大于 x 的最大整数。\n\n回答两类询问。`1 c t`：时刻 t 操作完成后，牛 c 在哪个位置？`2 p t`：此时位置 p 上是哪头牛？|Both cows and positions are numbered from 0. At time 0, only cow 0 is in line. At each integer time t ≥ 1, remove the front cow and reinsert her at position ⌊t/2⌋. Cows previously at positions 1 through ⌊t/2⌋ move one step toward the front. Other cows stay put. Then cow t joins the end at position t. The notation ⌊x⌋ means the greatest integer at most x.\n\nAnswer queries after the step at time t. `1 c t` asks for the position of cow c. `2 p t` asks which cow is at position p.',
 '读 q（1 到 100000），接着 q 行各为一条询问。0 ≤ t ≤ 10¹⁸，c 和 p 都是 0 至 t 的整数。每条询问输出一行。|Read q (1 to 100000), then q query lines. All values are integers with 0 ≤ t ≤ 10¹⁸ and each c or p between 0 and t. Print one answer per line.',
 [['4\n1 0 4\n2 0 4\n1 2 4\n2 4 4','2\n1\n1\n4'],['3\n1 0 0\n2 100 100\n1 0 1','0\n100\n0'],['4\n1 1 2\n2 1 2\n1 1 3\n2 0 3','0\n0\n1\n0'],['4\n1 2 10\n2 2 10\n1 5 10\n2 5 10','5\n1\n4\n2'],['4\n2 0 18\n2 9 18\n1 0 18\n1 2 18','4\n6\n7\n6'],['3\n1 1000000000000000000 1000000000000000000\n2 500000000000000001 1000000000000000000\n1 500000000000000000 1000000000000000000','1000000000000000000\n500000000000000001\n499999999999999999']],
 ['跟踪一头牛。它什么时候第一次前进？到队首前，能把连续的移动合并吗？|Track one cow. When does it first move? Can you combine the steps until it reaches the front?', '对第二类询问，若位置已经开始移动，考虑这头牛下一次到队首的时刻。逆推它上一次在队首的时刻。|For type 2, if the position is already moving, consider when its occupant will next be at the front. Work backward to the previous front time.'],
 '**从一个具体位置开始。** 牛 2 在时刻 4 第一次从 2 移到 1，时刻 5 到 0。时刻 6 被放到 3，然后 7、8、9 依次在 2、1、0。它一旦开始向前，在到队首之前每步都会前进，因为移动范围越来越大。\n\n**第一类。** 对 c>0，若 t<2c，它仍在 c。否则它第一次到队首的时刻为 `2c + c − 1 = 3c − 1`。牛 0 第一次在队首的时刻是 0。记到队首的时刻为 f。\n\n下一步 f+1，牛被放到 `(f+1)/2` 向下取整的位置。再走这么多步，到队首的新时刻为 `f+1 + (f+1)/2`（整数除法）。反复跳到 f ≥ t，此时再走 f−t 步就会到队首，所以当前位置等于 f−t。\n\n**第二类。** 若 t<2p，该位置从未动过。否则当前位置上的牛会在 `s=t+p` 时到队首。现在只要认出 s 时刻的队首牛。\n\n**怎样倒推？** 正数编号第一次到队首的时刻 3c−1 除以 3 余 2。再次到队首的时刻一定为 `u + u/2`，u 是上次离开队首的时刻。若 u=2k，结果为 3k；若 u=2k+1，结果为 3k+1。这两种情况都可用 `u=s−s/3` 还原，前一次到队首在 u−1。\n\n所以 s 余 2 时，牛的编号为 `s/3+1`。否则退回 `s−s/3−1`，直到余 2 或退到 0。两类都只需对数次跳跃，所有时刻用 `long long`。|**Track an example.** Cow 2 first moves from 2 to 1 at time 4, then reaches 0 at time 5. At 6 she goes to 3, then occupies 2, 1 and 0 at times 7, 8 and 9. Once moving forward she advances every step until reaching the front, because the moving range only grows.\n\n**Type 1.** For c>0 and t<2c she is still at c. Otherwise her first front time is `2c + c − 1 = 3c − 1`. Cow 0 begins at the front at time 0. Call a front time f.\n\nAt f+1 she is sent to floor((f+1)/2). She needs that many more steps to return. Her next front time is `f+1 + (f+1)/2` using integer division. Jump until f ≥ t. At t she has f−t steps left to go, so her position is f−t.\n\n**Type 2.** If t<2p the position is untouched. Otherwise its current cow reaches the front at `s=t+p`. We only need to identify the front cow at time s.\n\n**Reverse a jump.** First front times 3c−1 for positive cows leave remainder 2 modulo 3. A repeat front time has the form `u + u/2` where u is the time of leaving the front. If u=2k this is 3k. If u=2k+1 it is 3k+1. In both cases `u=s−s/3`, and the previous front time is u−1.\n\nWhen s has remainder 2, the ID is `s/3+1`. Otherwise step back to `s−s/3−1` until the remainder is 2 or we reach 0. Both queries use logarithmically many jumps. Store all times in `long long`.',
 r`int q;
cin >> q;
for (int i = 0; i < q; i++) {
    int type;
    long long x, t;
    cin >> type >> x >> t;
    if (t < 2*x) cout << x << "\n";
    else if (type == 1) {
        long long f = 0;
        if (x > 0) f = 3*x - 1;
        while (f < t) f = f + 1 + (f+1)/2;
        cout << f - t << "\n";
    } else {
        long long s = t + x;
        while (s > 0 && s % 3 != 2) s = s - s/3 - 1;
        if (s == 0) cout << 0 << "\n";
        else cout << s/3 + 1 << "\n";
    }
}`,{exam:true,season,official:1542,syntax:X('long long t = 900000000000000000LL;\ncout << t + 1;','900000000000000001'),sample:'时刻 4，队首五个编号依次是 1、2、0、3、4。|At time 4 the first five IDs are 1, 2, 0, 3, 4.'});

D('reactor','Mooclear Reactor','有 n 个装置。给每个装置设置一个整数 aᵢ，它可以为负，也可以超出工作范围。若 `lᵢ ≤ aᵢ ≤ rᵢ`，它就处于工作状态。另有 m 条必须满足的等式，每条为 `aₓ + aᵧ = z`，允许 x 和 y 相同。\n\n要求满足全部等式，且让尽量多的装置处于工作状态。即使装置没在工作，也要满足涉及它的等式。若等式无整数解，输出 −1。|Assign each of n devices an integer aᵢ. It may be negative or outside its working range. Device i is active if `lᵢ ≤ aᵢ ≤ rᵢ`. There are m mandatory equations of the form `aₓ + aᵧ = z`; x and y may be equal.\n\nSatisfy all equations while maximizing the number of active devices. Even inactive devices must satisfy their equations. Print −1 if no integer assignment exists.',
 '先读 T（1 到 10）。每组读 n、m（1 ≤ n ≤ 200000，m 为等式数）。接着一行 n 个左界、一行 n 个右界，然后 m 行各有 x、y、z。1 ≤ x,y ≤ n，−10⁹ ≤ lᵢ ≤ rᵢ ≤ 10⁹，z 的绝对值 ≤ 10⁹。所有 n 之和、m 之和均至多 400000。每组输出一行。|Read T (1 to 10). Each case begins with n, m (1 ≤ n ≤ 200000, m is the equation count), then a line of n lower bounds and a line of n upper bounds. Each of m lines has x, y, z. Here 1 ≤ x,y ≤ n, −10⁹ ≤ lᵢ ≤ rᵢ ≤ 10⁹ and the magnitude of z is at most 10⁹. Total n and total m are each at most 400000. Print one answer per case.',
 [['2\n3 2\n0 0 0\n2 2 2\n1 2 3\n2 3 6\n1 1\n0\n3\n1 1 5','2\n-1'],['1\n3 0\n0 4 -3\n0 5 -1',3],['1\n3 3\n1 2 3\n1 2 3\n1 2 3\n2 3 5\n3 1 4',3],['1\n2 2\n0 0\n5 5\n1 2 4\n1 2 5',-1],['1\n4 3\n0 0 0 0\n2 2 2 2\n1 2 2\n3 3 10\n4 4 -4',2],['1\n2 2\n0 0\n1 1\n1 1 2\n1 1 4',-1],['1\n3 2\n-1 -1 0\n0 0 0\n1 2 -2\n2 3 -1',3],['1\n4 4\n0 0 0 0\n0 0 0 0\n1 2 0\n2 3 1\n3 4 0\n4 1 -1',2],['1\n4 4\n0 0 0 0\n0 0 0 0\n1 2 0\n2 3 1\n3 4 0\n4 1 0',-1]],
 ['把一条等式看成一条边。若某个起点的值写成未知数 x，它的邻居、再下一个邻居分别是什么形式？|Treat an equation as an edge. If a start has unknown value x, what form do its neighbors and their neighbors take?', '同一点有两种表达式时，把它们相等的条件写下来。若 x 仍然自由，把每个装置激活的条件转成 x 的一个区间。|Equate the two expressions when revisiting a vertex. If x remains free, rewrite each activation condition as an interval for x.'],
 '**每组只留一个未知数。** 没有等式相连的部分可以分别选择。对一个连通分量，令起点为 x。若 `a₁+a₂=5`，则 a₂=5−x。再有 `a₂+a₃=8`，则 a₃=3+x。每个点都能写成 `s×x+b`，其中 s 只会是 1 或 −1。\n\n**传播。** 用队列访问每个连通分量。通过值为 z 的边，从 u 到 v 时，v 的符号是 −sᵤ，常数是 z−bᵤ。第一次访问就存下来。\n\n**检查重复访问。** 两端都已知时，原等式变成 `(sᵤ+sᵥ)×x = z−bᵤ−bᵥ`。左边系数是 0，右边也必须是 0。否则系数是 2 或 −2，右边必须能整除，才能得到一个整数 x。所有这样的边推出的 x 都要相同，包括自环。\n\n**把工作条件写成区间。** 若该点是 x+b，就要求 x 在 `[l−b,r−b]` 中。若是 b−x，就要求 x 在 `[b−r,b−l]` 中。只要已经固定了 x，直接数包含它的区间就行。\n\n**若 x 仍自由。** 每个区间左端记 +1，右端加 1 的位置记 −1，按顺序累加，取最大覆盖数。每个分量独立取最优并相加。常数可能沿长链累积，使用 64 位整数。时间 O(m+n log(n+1))，空间 O(n+m)。|**One variable per component.** Parts with no equations between them can choose independently. Call a starting value x. From `a₁+a₂=5` we get a₂=5−x. From `a₂+a₃=8` we get a₃=3+x. Every device has the form `s×x+b`, with s either 1 or −1.\n\n**Propagate.** Traverse each connected component with a queue. On an edge of value z from u to v, the new sign is −sᵤ and the constant is z−bᵤ. Store these on the first visit.\n\n**Check revisits.** When both ends are known, the equation is `(sᵤ+sᵥ)×x = z−bᵤ−bᵥ`. If the coefficient is zero the right side must be zero. Otherwise the coefficient is 2 or −2. Division must be exact to give an integer x. Every fixed value in this component must agree, including those from self-loops.\n\n**Translate activation.** For x+b, the working interval for x is `[l−b,r−b]`. For b−x it is `[b−r,b−l]`. If x is fixed, count the intervals containing it.\n\n**When x is free.** Mark +1 at each left end and −1 one beyond each right end. Sweep in order and take maximum overlap. Add the independent component optima. Constants can accumulate along long paths, so use 64-bit integers. Time O(m+n log(n+1)), space O(n+m).',
 r`int tests;
cin >> tests;
for (int t = 0; t < tests; t++) cout << solve() << "\n";`,{exam:true,season,official:1543,helpers:`int solve() {
    int n, m;
    cin >> n >> m;
    vector<long long> l(n+1), r(n+1), offset(n+1);
    for (int i = 1; i <= n; i++) cin >> l[i];
    for (int i = 1; i <= n; i++) cin >> r[i];
    vector<vector<pair<int,int>>> adj(n+1);
    for (int i = 0; i < m; i++) {
        int u, v, z;
        cin >> u >> v >> z;
        adj[u].push_back({v,z});
        adj[v].push_back({u,z});
    }
    vector<int> sign(n+1);
    int answer = 0;
    for (int start = 1; start <= n; start++) {
        if (sign[start] != 0) continue;
        sign[start] = 1;
        vector<int> group = {start};
        bool fixedValue = false;
        long long x = 0;
        for (int i = 0; i < group.size(); i++) {
            int u = group[i];
            for (auto [v,z] : adj[u]) {
                if (sign[v] == 0) {
                    sign[v] = -sign[u];
                    offset[v] = z - offset[u];
                    group.push_back(v);
                } else {
                    int coef = sign[u] + sign[v];
                    long long rhs = z - offset[u] - offset[v];
                    if (coef == 0) {
                        if (rhs != 0) return -1;
                    } else {
                        if (rhs % coef != 0) return -1;
                        if (fixedValue && x != rhs / coef) return -1;
                        fixedValue = true;
                        x = rhs / coef;
                    }
                }
            }
        }
        int best = 0;
        map<long long,int> change;
        for (int u : group) {
            long long low = l[u] - offset[u], high = r[u] - offset[u];
            if (sign[u] < 0) {
                low = offset[u] - r[u];
                high = offset[u] - l[u];
            }
            if (fixedValue) {
                if (low <= x && x <= high) best++;
            } else {
                change[low]++;
                change[high+1]--;
            }
        }
        int active = 0;
        for (auto [where, delta] : change) {
            active += delta;
            best = max(best, active);
        }
        answer += best;
    }
    return answer;
}`,syntax:X('vector<long long> a = {-7, 9};\ncout << a[0]+a[1];',2),sample:'第一组取 1、2、4，两个等式都成立，前两个装置工作。第二组要求两倍的整数等于 5。|In case one, the values 1, 2, 4 satisfy both equations and activate the first two devices. Case two requires twice an integer to equal 5.'});

D('window-sum','Sliding Window Summation','有一个未知的长度为 n 的二进制串 b。依次查看所有长度为 k 的连续窗口，记下窗口内 1 的个数是奇数还是偶数。奇数记 1，偶数记 0，得到串 r。\n\n给你 n、k、r，求所有能产生 r 的 b 中，1 的总数最少是多少，最多是多少。|An unknown binary string b has length n. Slide a window of length k from left to right by one position at a time. Record 1 when it contains an odd number of ones, 0 when even. The results form a string r.\n\nGiven n, k and r, find the fewest and the most ones among strings b that produce r.',
 '先读 T（1 到 1000）。每组先读 n、k（1 ≤ k ≤ n ≤ 200000），接着一行是长度 n−k+1 的二进制串 r。所有 n 之和至多 10⁶。每组输出最小值和最大值。|Read T (1 to 1000). Each case gives n and k (1 ≤ k ≤ n ≤ 200000), then a binary string r of length n−k+1. Total n is at most 10⁶. Print the minimum then maximum per case.',
 [['2\n6 3\n0111\n4 2\n000','1 5\n0 4'],['1\n5 1\n10110','3 3'],['2\n6 6\n1\n6 6\n0','1 5\n0 6'],['1\n7 2\n111111','3 4'],['2\n8 4\n01110\n7 3\n11001','2 6\n2 5'],['1\n6 2\n11010','3 3'],['2\n1 1\n0\n1 1\n1','0 0\n1 1']],
 ['相邻两个窗口共享 k−1 个字符。它们结果相同或不同时，移出和移入的两个字符有什么关系？|Two consecutive windows share k−1 characters. When the results match or differ, what must be true of the outgoing and incoming characters?', '选定最初 k 个字符后，后面会被迫确定。先让每一条相隔 k 的链独立最优，再检查第一个窗口。|Once the first k bits are chosen, later bits are forced. Optimize each chain of positions k apart independently, then check the first window.'],
 '**比较相邻两窗。** 1 的个数的奇偶性就是窗口中所有位的异或。相邻结果异或，重叠的 k−1 位都抵消。用从 0 开始的下标，得到 `b[i+k] = b[i] ^ r[i] ^ r[i+1]`。\n\n**只剩第一窗。** 一旦给定前 k 位，公式决定后面所有位。若第一窗奇偶性正确，上式就保证第二窗正确，再保证第三窗，依次类推。\n\n**分成 k 条链。** 每条链从第一窗的一位开始，向后每次跳 k。若起点为 0，按公式数出链内有 a 个 1；若改成 1，整条链都会翻转，变成长度减 a 个 1。\n\n**先求最小值。** 各链先选 1 较少的方向，累加并记下所选起点的异或值。若它和 r[0] 不同，就必须翻转奇数条链。每条链的代价非负，翻转代价最小的一条就足够且最优。\n\n**再求最大值。** 同样的方法改为最少化 0 的数量，再用 n 减去它。代码中的 `target` 表示当前要最少化的那种字符。每个位置只被访问常数次，时间 O(n)，除输入外 O(1) 空间。|**Compare adjacent windows.** The parity of a window is the XOR of its bits. XOR neighboring results and the shared k−1 bits cancel. With zero-based indexing, `b[i+k] = b[i] ^ r[i] ^ r[i+1]`.\n\n**Only the first window remains.** The first k bits determine all later ones. When the first window has the right parity, the relation gives the correct second parity, then the third, and so on.\n\n**Split into k chains.** Each chain starts at one position of the first window and jumps by k. Start with 0 and count a ones using the relation. Starting instead with 1 complements the entire chain and gives length minus a ones.\n\n**Minimize first.** Choose the cheaper orientation of every chain and record the XOR of those starting bits. If it differs from r[0], we must flip an odd number of chains. All costs are nonnegative. Flipping one cheapest chain is sufficient and optimal.\n\n**Maximize next.** Minimize the number of zeros by the same method and subtract from n. The code uses `target` for the bit being minimized. Each position is visited a constant number of times. Time O(n), extra space O(1) beyond input.',
 r`int tests;
cin >> tests;
for (int t = 0; t < tests; t++) {
    int n, k;
    string s;
    cin >> n >> k >> s;
    cout << least(n, k, s, 1) << " " << n - least(n, k, s, 0) << "\n";
}`,{exam:true,season,official:1544,helpers:`int least(int n, int k, const string& s, int target) {
    int total = 0, parity = 0, extra = n;
    for (int start = 0; start < k; start++) {
        int bit = 0, cost0 = 0, len = 0;
        for (int i = start; i < n; i += k) {
            len++;
            if (bit == target) cost0++;
            if (i+k < n && s[i] != s[i+1]) bit = 1 - bit;
        }
        int cost1 = len - cost0;
        total += min(cost0, cost1);
        if (cost1 < cost0) parity = 1 - parity;
        extra = min(extra, abs(cost0-cost1));
    }
    if (parity != s[0] - '0') total += extra;
    return total;
}`,syntax:X(`string s = "101";
cout << s[0] - '0';`,1),sample:'第一组可以取 `000100`。四个窗口里 1 的个数依次为 0、1、1、1。|In case one, `000100` works. Its four windows contain 0, 1, 1 and 1 ones.'});
