import {extra} from './extra-model.js';

extra(572, "2015 年 12 月|December 2015",
  "队列中每头牛的品种为 1、2 或 3。每次询问一个连续区间，按品种顺序统计各有多少头。|Each cow has breed 1, 2 or 3. For each consecutive interval count the cows of each breed in that order.",
  "读 N Q（各 1 到 10⁵），N 行品种，再读 Q 行 a b（1 ≤ a ≤ b ≤ N）。每行输出三个空格分隔的计数，包含两端。 本站使用标准输入输出，原题文件为 `bcount.in` 和 `bcount.out`。|Read N Q (each 1–10⁵), one breed per line for N cows, then Q pairs a b (1 ≤ a ≤ b ≤ N). Print three space-separated counts per inclusive interval. Use standard streams here. Original files: `bcount.in` and `bcount.out`.",
  [
    ["4 2\n1\n3\n1\n2\n2 4\n1 3","1 1 1\n2 0 1"],
    ["1 1\n2\n1 1","0 1 0"],
    ["3 1\n3\n3\n3\n1 3","0 0 3"],
    ["2 1\n2\n1\n2 2","1 0 0"]
  ],
  "第 2 到 4 头依次是 3、1、2，每种各一头。|Positions 2–4 hold 3, 1 and 2, one of each.",
  "前 b 头中，有哪些不属于区间？|Which cows among the first b lie outside the interval?",
  [
    "把前 i 头的三个累计数放在第 i 行。第 0 行表示空队列。|Row i stores the three totals among the first i cows. Row zero represents no cows.",
    "抄上行，只给当前品种加一。准备 N 行只需扫描一次。|Copy the preceding row and increment the current breed. One pass fills the table.",
    "从第 b 行减去第 a−1 行，留下 a 到 b 的贡献，每次只做三次减法。|Subtract row a−1 from row b. Only cows a through b remain, using three subtractions per query."
  ],
  "因为前零头的累计数全为零，a 为 1 时刚好减零。|Row zero contains all zeros, so a query starting at one subtracts nothing.",
  ["array<int,3> a{4,6,8};\nauto b = a;\nb[0]++;\ncout << a[0];","4","复制 array 后修改副本不改变原数组。|Copying an array gives independent entries."],
  String.raw`int n,q;
cin >> n >> q;
vector<array<int,4>> pref(n+1);
for(int i=1;i<=n;i++){
    int breed;
    cin >> breed;
    pref[i]=pref[i-1];
    pref[i][breed]++;
}
while(q--){
    int a,b;
    cin >> a >> b;
    for(int k=1;k<=3;k++)
        cout << pref[b][k]-pref[a-1][k] << (k==3?'\n':' ');
}`);

extra(835, "2018 年美国公开赛|US Open 2018",
  "牛逐头到达，全部到达后才开始服务。若已有排队数不超过自己的耐心值，牛就一定加入，否则离开。可以安排到达顺序。求最少入队数。|Cows arrive individually before service starts. A cow joins exactly when the current line length is at most its patience. Otherwise it leaves. Choose an arrival order minimizing the final line length.",
  "读 N（1 到 10⁵），再读一行 N 个耐心值（0 到 10⁹）。输出最小值。 本站使用标准输入输出，原题文件为 `lemonade.in` 和 `lemonade.out`。|Read N (1–10⁵), then N patience values from 0 to 10⁹ on one line. Print the minimum. Use standard streams here. Original files: `lemonade.in` and `lemonade.out`.",
  [
    ["4\n0 2 0 1","2"],
    ["1\n0","1"],
    ["3\n0 0 0","1"],
    ["4\n5 5 5 5","4"]
  ],
  "让 2、1 先来，两头都入队。剩下两头看到两头在排队就离开。|Let 2 and 1 arrive first. Both join. The two zeros now see two waiting and leave.",
  "如果有 k 头牛都愿意等至少 k−1 头，最后可能不到 k 头吗？|If k cows tolerate at least k−1 others, can the line finish shorter than k?",
  [
    "耐心从大到小排序。只要下一头愿意加入，就更新长度。|Order by decreasing patience. Grow the line while the next cow will join.",
    "第一头拒绝后，剩下的更没耐心，也都会离开。设此时有 k 头入队。|Once one refuses, the rest also refuse. Suppose k cows joined.",
    "前 k 头的耐心都至少为 k−1。若最终少于 k，整个过程中它们都不会拒绝，矛盾。所以这个顺序最优。|All k tolerate at least k−1. If the final line were shorter than k, none of these cows could ever refuse. That contradicts a shorter line."
  ],
  "目标是最短队伍。把注定很难拒绝的牛先放进去，才能让没耐心的牛离开。|We want the shortest line. The first k cows force a lower bound of k in every order, and putting them first achieves it.",
  ["vector<int> v{3,8,2};\nsort(v.rbegin(),v.rend());\ncout << v[0];","8","逆向迭代器让排序后最大值排在开头。|Sorting through reverse iterators puts the largest value first."],
  String.raw`int n;
cin >> n;
vector<int> patience(n);
for(int &x:patience) cin >> x;
sort(patience.rbegin(),patience.rend());
int waiting=0;
for(int x:patience){
    if(x<waiting) break;
    waiting++;
}
cout << waiting;`);

extra(666, "2016 年 12 月|December 2016",
  "数轴上有 N 个位置不同的草捆。对每个闭区间，统计落在里面的草捆数。|N haybales occupy distinct points along a line. Count the bales in each closed interval.",
  "先读 N Q（各 1 到 10⁵），再读一行 N 个坐标。随后 Q 行 A B，A ≤ B。所有坐标在 0 到 10⁹。每行输出一个计数。 本站使用标准输入输出，原题文件为 `haybales.in` 和 `haybales.out`。|Read N Q (each 1–10⁵), one row of N coordinates, then Q pairs A B with A ≤ B. Coordinates range from 0 to 10⁹. Print one count per query. Use standard streams here. Original files: `haybales.in` and `haybales.out`.",
  [
    ["3 2\n8 1 4\n4 8\n5 7","2\n0"],
    ["1 1\n0\n0 0","1"],
    ["2 1\n3 9\n1 10","2"],
    ["2 2\n7 5\n8 9\n0 4","0\n0"]
  ],
  "4 和 8 都包含在第一个区间，第二个区间没有草捆。|Both 4 and 8 count for the first interval. The second is empty.",
  "把第一个不再属于区间的位置当成终点，该怎样算长度？|How do you measure length when the end points just beyond the interval?",
  [
    "排序后所有符合条件的坐标连成一段。只要找出两个分界点即可。|Sorting puts the matching coordinates together. Only the two boundaries matter.",
    "lower_bound 找第一个不小于 A 的位置，upper_bound 找第一个大于 B 的位置。|lower_bound finds the first position at least A. upper_bound finds the first position greater than B.",
    "两位置相减给出长度。空区间的两个位置重合。每次查询用两次二分查找。|Subtract the positions. They coincide for an empty result. Each query takes two binary searches."
  ],
  "若只有位置 4 一个草捆，区间 [4,4] 答案为 1，而 [5,5] 为 0。|With just one bale at 4, the queries [4,4] and [5,5] return one and zero.",
  ["vector<int> v{2,4,8};\ncout << v.end()-v.begin();","3","同一 vector 中的迭代器相减得到距离。|Subtracting iterators in one vector gives their distance."],
  String.raw`int n,q;
cin >> n >> q;
vector<int> x(n);
for(int &v:x) cin >> v;
sort(x.begin(),x.end());
while(q--){
    int a,b;
    cin >> a >> b;
    auto first=lower_bound(x.begin(),x.end(),a);
    auto end=upper_bound(x.begin(),x.end(),b);
    cout << end-first << '\n';
}`);

extra(944, "2019 年美国公开赛|US Open 2019",
  "牛之间有双向联系。直接或间接相连的牛属于同一个群体。用边平行于坐标轴的矩形完整圈住至少一个群体，边上也算，宽或高可为零。求最小周长。|Undirected links join cows into groups by direct or indirect contact. Enclose at least one whole group in an axis-aligned rectangle. Boundary points count, and zero width or height is allowed. Minimize perimeter.",
  "读 N M（2 ≤ N ≤ 10⁵，1 ≤ M < 10⁵），N 行不同坐标 x y（0 到 10⁸），M 行不同的联系 a b，编号从 1 开始，每头至少有一条联系。输出周长。 本站使用标准输入输出，原题文件为 `fenceplan.in` 和 `fenceplan.out`。|Read N M (2 ≤ N ≤ 10⁵, 1 ≤ M < 10⁵), N distinct points x y in 0–10⁸, then M different linked pairs a b (1-based). Every cow has a link. Print the perimeter. Use standard streams here. Original files: `fenceplan.in` and `fenceplan.out`.",
  [
    ["4 2\n0 0\n4 3\n9 1\n9 3\n1 2\n3 4","4"],
    ["2 1\n1 1\n1 2\n1 2","2"],
    ["3 2\n0 0\n2 2\n5 1\n1 2\n2 3","14"],
    ["2 1\n9 0\n0 4\n2 1","26"]
  ],
  "第二组宽 0，高 2，周长是 4。|The second group has width zero and height two, giving four.",
  "从一头未访问的牛出发，把沿联系找到的所有牛一起处理。|Start from an unvisited cow and collect everyone reachable from it.",
  [
    "按联系建立邻接表。队列里放已发现但还没检查邻居的牛，入队时标记，避免重复。|Build neighbor lists. Queue discovered cows whose neighbors remain unchecked. Mark them when queued to avoid repeats.",
    "队列清空时，整个群体都已访问。用最左、最右、最高、最低的坐标确定最紧的矩形。|An empty queue completes one group. Its four coordinate extremes give the tightest enclosing rectangle.",
    "任何可行围栏至少要覆盖某组的这两个跨度。逐组取最小周长，每条联系只看两遍。|Any valid fence spans both coordinate ranges of some group. Minimize across groups, inspecting each link twice."
  ],
  "水平或竖直共线时，一个跨度为零，另一个跨度仍要计算两次。|For horizontal or vertical alignment one span vanishes. The other still counts twice.",
  ["queue<int> q;\nq.push(5); q.push(9);\nq.pop(); cout << q.front();","9","pop 移除队首，front 读取新的队首。|pop removes the front and front reads its successor."],
  String.raw`int n,m;
cin >> n >> m;
vector<int> x(n),y(n),seen(n);
vector<vector<int>> adj(n);
for(int i=0;i<n;i++) cin >> x[i] >> y[i];
while(m--){
    int a,b;
    cin >> a >> b;
    --a; --b;
    adj[a].push_back(b);
    adj[b].push_back(a);
}
int best=INT_MAX;
for(int s=0;s<n;s++) if(!seen[s]){
    queue<int> q;
    q.push(s);
    seen[s]=1;
    int l=x[s],r=l,b=y[s],t=b;
    while(!q.empty()){
        int u=q.front(); q.pop();
        l=min(l,x[u]); r=max(r,x[u]);
        b=min(b,y[u]); t=max(t,y[u]);
        for(int v:adj[u]) if(!seen[v]){
            seen[v]=1;
            q.push(v);
        }
    }
    best=min(best,2*(r-l+t-b));
}
cout << best;`);

extra(691, "2017 年 1 月|January 2017",
  "已知对手的完整手势序列。H 胜 S，S 胜 P，P 胜 H。你可以任选初始手势，在两局之间最多换一次。最多赢几局？|You know the opponent’s entire sequence. H beats S, S beats P and P beats H. Choose an initial gesture and change it at most once between games. Maximize wins.",
  "读 N（1 到 10⁵），再读 N 行手势，每行 H、P 或 S。输出最多胜局。 本站使用标准输入输出，原题文件为 `hps.in` 和 `hps.out`。|Read N (1–10⁵) then N gestures H, P or S, one per line. Print the maximum wins. Use standard streams here. Original files: `hps.in` and `hps.out`.",
  [
    ["4\nH\nH\nP\nS","3"],
    ["1\nS","1"],
    ["3\nP\nP\nP","3"],
    ["6\nS\nH\nS\nH\nS\nH","4"]
  ],
  "前两局用 P 全赢，后两局用 S 赢一局。|P wins the first two. S wins one of the remaining two.",
  "固定一段只出一种手势，最多能赢几次？|How many wins can one constant gesture earn in a segment?",
  [
    "一种手势只克制另一种。该段中出现最频繁的对手手势决定了能赢的最多次数。|Each gesture beats exactly one opposing gesture. Its most common opposing target gives the best win count.",
    "把分界点从开头移向结尾。每步把一种手势从右段的统计表转到左段。|Slide a boundary from start to finish. Each step transfers one gesture from the right counts to the left.",
    "左右各取最大频数再相加。比较所有分界点，包含一段为空的情形。|Add the largest frequency on each side. Compare every boundary, including an empty side."
  ],
  "包含。把所有局都放在同一侧就只用一种手势。|Yes. Put every round on one side for a single gesture.",
  ["array<int,3> a{5,3,9};\ncout << *max_element(a.begin(),a.end());","9","max_element 返回位置，星号读取该处的值。|max_element returns a position. Dereference it to read the value."],
  String.raw`int n;
cin >> n;
string moves="HPS";
vector<int> a(n);
array<int,3> left{},right{};
for(int &x:a){
    char c;
    cin >> c;
    x=moves.find(c);
    right[x]++;
}
auto best=[](array<int,3> v){ return max({v[0],v[1],v[2]}); };
int ans=best(right);
for(int x:a){
    left[x]++;
    right[x]--;
    ans=max(ans,best(left)+best(right));
}
cout << ans;`);

extra(764, "2017 年 12 月|December 2017",
  "初始每个位置站一头牛。每轮所有牛同时从当前位置 i 移到 aᵢ，同一位置可有多头牛。无论进行多少轮，始终有牛的位置有几个？|Initially every position contains one cow. Each round all cows move simultaneously from their current position i to aᵢ. Cows can share positions. How many positions remain occupied after every possible number of rounds?",
  "读 N（1 到 10⁵），再读一行 N 个目的地（1 到 N）。输出位置数。 本站使用标准输入输出，原题文件为 `shuffle.in` 和 `shuffle.out`。|Read N (1–10⁵), then N destinations in 1 through N. Print one count. Use standard streams here. Original files: `shuffle.in` and `shuffle.out`.",
  [
    ["4\n2 3 2 1","2"],
    ["1\n1","1"],
    ["3\n2 3 1","3"],
    ["5\n3 3 3 3 3","1"]
  ],
  "4 先空，1 下一轮也空。2 和 3 每轮互相补充。|4 empties first and 1 next. Positions 2 and 3 keep supplying each other.",
  "没有任何位置指向的点会怎样？去掉它又会影响谁？|What happens to a position nobody points to? Who depends on it?",
  [
    "把每个位置连向目的地。没有入边的位置一轮后永远为空，先把它们入队。|Draw an arrow to each destination. A point without incoming arrows stays empty after round one. Queue these points.",
    "删除一个点时，给它的目的地减一条入边。若入边归零，说明所有来源最终都会消失。|Removing a point deletes one incoming arrow at its destination. If the count reaches zero, every source eventually disappears.",
    "剩下每个点都有一个来源，初始又都有牛，逐轮都能保持有牛。每个点最多入队一次。|Every survivor has a surviving source. Since all start occupied, that remains true each round. Each point enters the queue at most once."
  ],
  "链首失去来源以后，下一格也会失去来源。环则可以不断从前一个环上位置得到牛。|Once the head loses its supply, the loss propagates down the chain. A cycle keeps supplying itself.",
  ["int x=2;\nif(--x==1) cout << x;","1","前置减一先更新变量，再参与比较。|Prefix decrement changes the variable before comparing it."],
  String.raw`int n;
cin >> n;
vector<int> to(n),in(n);
for(int &v:to){
    cin >> v;
    --v;
    in[v]++;
}
queue<int> q;
for(int i=0;i<n;i++) if(!in[i]) q.push(i);
int left=n;
while(!q.empty()){
    int u=q.front(); q.pop();
    left--;
    if(--in[to[u]]==0) q.push(to[u]);
}
cout << left;`);

extra(894, "2019 年 1 月|January 2019",
  "N 块地由 N−1 条双向路连成树。每块地种一种草。相距一条或两条路的地块必须不同。最少需要几种草？|N fields form a tree with N−1 undirected roads. Plant one grass type per field. Fields one or two roads apart must differ. Minimize the number of types.",
  "读 N（1 到 10⁵），再读 N−1 行边的两个端点，编号 1 到 N。输出最少种类数。 本站使用标准输入输出，原题文件为 `planting.in` 和 `planting.out`。|Read N (1–10⁵), then N−1 pairs of endpoints numbered 1 to N. Print the minimum number of types. Use standard streams here. Original files: `planting.in` and `planting.out`.",
  [
    ["4\n1 2\n1 3\n1 4","4"],
    ["1","1"],
    ["2\n1 2","2"],
    ["5\n1 2\n2 3\n3 4\n4 5","3"]
  ],
  "三块外围地之间都只隔两条路，还都与中心相邻。四块必须各不相同。|All three outer fields are two roads apart and adjacent to the center. All four must differ.",
  "若一个点有 d 个邻居，包含它自己一共需要几种？|For d neighbors, how many types are needed including the center?",
  [
    "邻居之间相距两条边。所以度数最大的点和它的邻居至少用最大度数加一种。|Neighbors are two edges apart. A vertex of maximum degree and its neighbors need at least that degree plus one types.",
    "任选根，先给根和孩子不同的颜色。再逐层处理每个父节点。|Choose a root and assign different colors to it and its children. Process parents level by level.",
    "孩子只需避开父亲、祖父和兄弟的颜色。父亲的邻居包括祖父和孩子，因此之前的种数总够。|Children avoid their parent, grandparent and siblings. The grandparent and children are all neighbors of the parent, so the same palette always suffices."
  ],
  "不同父亲的同层孩子相距至少四条边，可重复用色。|Children at the same depth with different parents are at least four edges apart, so they can reuse colors.",
  ["vector<int> v(4);\nv[2]++; cout << v[2];","1","用长度构造的整数 vector 初始各项为零。|A vector of integers constructed with just a size starts at zero."],
  String.raw`int n;
cin >> n;
vector<int> degree(n+1);
int best=0;
for(int i=1;i<n;i++){
    int a,b;
    cin >> a >> b;
    degree[a]++;
    degree[b]++;
    best=max({best,degree[a],degree[b]});
}
cout << best+1;`);

extra(594, "2016 年 1 月|January 2016",
  "数轴上有一组草捆。你可选至多 K 个中心，每个中心 x 覆盖从 x−R 到 x+R 的所有草捆，含两端。求覆盖全部草捆的最小非负整数半径 R。|Choose at most K centers on a number line. A center x covers every bale from x−R through x+R inclusive. Find the smallest nonnegative integer radius R covering all bales.",
  "读 N K（1 ≤ N ≤ 50000，1 ≤ K ≤ 10），再读 N 行互异坐标（0 到 10⁹）。输出 R。 本站使用标准输入输出，原题文件为 `angry.in` 和 `angry.out`。|Read N K (1 ≤ N ≤ 50,000, 1 ≤ K ≤ 10), then N distinct coordinates from 0 to 10⁹, one per line. Print R. Use standard streams here. Original files: `angry.in` and `angry.out`.",
  [
    ["4 2\n1\n5\n9\n12","2"],
    ["1 1\n4","0"],
    ["2 1\n0\n9","5"],
    ["3 3\n5\n10\n3","0"]
  ],
  "中心 3 覆盖 1 和 5，中心 10 覆盖 9 和 12。半径 1 时连第一对也无法同时覆盖。|Centers 3 and 10 cover the first and last pairs. Radius one cannot even cover the first pair together.",
  "把第一个待覆盖点放在区间左端，右端能到哪？|Put the first uncovered point at the left endpoint. How far does the interval reach?",
  [
    "按位置排序。若最左未覆盖点是 p，任何覆盖它的区间右端最多到 p+2R。|Sort the points. For the first uncovered point p, no interval covering it can reach beyond p+2R.",
    "选择这个最远右端不会漏掉左边的点。不断跳过已覆盖点，得到固定半径下最少的区间数。|Choosing that farthest endpoint misses nothing earlier. Repeating gives the fewest intervals for this radius.",
    "能用 K 个区间覆盖时，更大的半径也行。二分第一个可行的整数。|If K intervals suffice, larger radii also work. Binary search for the first feasible integer."
  ],
  "半径零时每段覆盖一个点。两端距离正好是 2R 也能同时覆盖。|Radius zero covers one point per center. A gap of exactly 2R fits one interval.",
  ["int a=3;\nauto add=[&](int x){return a+x;};\ncout << add(4);","7","方括号内的 & 允许函数使用外面的变量本身。|The ampersand lets the lambda use surrounding variables by reference."],
  String.raw`int n,k;
cin >> n >> k;
vector<int> a(n);
for(int &x:a) cin >> x;
sort(a.begin(),a.end());
auto fits=[&](int radius){
    int used=0;
    long long end=-1;
    for(int x:a) if(x>end){
        used++;
        end=x+2LL*radius;
    }
    return used<=k;
};
int lo=0,hi=1000000000;
while(lo<hi){
    int mid=lo+(hi-lo)/2;
    if(fits(mid)) hi=mid;
    else lo=mid+1;
}
cout << lo;`);

extra(919, "2019 年 2 月|February 2019",
  "在平面上涂 N 个边平行于坐标轴的矩形，每涂一次给该区域加一层。求恰好被涂 K 层的面积。|Paint N axis-aligned rectangles. Each adds one coat throughout its area. Find the area with exactly K coats.",
  "读 N K（1 ≤ K ≤ N ≤ 10⁵），再读 N 行 x₁ y₁ x₂ y₂，给出左下角与右上角，坐标为 0 到 1000 的整数，面积为正。输出面积。 本站使用标准输入输出，原题文件为 `paintbarn.in` 和 `paintbarn.out`。|Read N K (1 ≤ K ≤ N ≤ 10⁵). Each rectangle gives its lower-left and upper-right coordinates x₁ y₁ x₂ y₂ from 0 to 1000 with positive area. Print the area. Use standard streams here. Original files: `paintbarn.in` and `paintbarn.out`.",
  [
    ["2 2\n0 0 3 2\n1 1 4 4","2"],
    ["1 1\n999 999 1000 1000","1"],
    ["2 1\n0 0 2 2\n1 1 3 3","6"],
    ["2 2\n0 0 1 1\n1 1 2 2","0"]
  ],
  "重叠部分横向从 1 到 3，纵向从 1 到 2，面积为 2。|The overlap spans x from 1 to 3 and y from 1 to 2, for area two.",
  "在左下角加一会影响右上整片。要在哪两条边撤销？|A plus one at the lower left affects the entire upper right. Where should it stop?",
  [
    "先想一行：左端加一，右端减一，累加后就只在区间内部多一层。|In one row add one at the start and subtract one at the end. Accumulation adds a coat only inside.",
    "在底边做这两个标记，再在顶边做完全相反的标记。于是沿纵向累加时，影响在顶边停止。|Put those two marks on the bottom edge and their opposites on the top. Vertical accumulation cancels the effect at the top.",
    "先按行再按列累加。每个单位格得到层数，等于 K 的每格面积加一。|Accumulate across rows and then columns. Each unit square with count K adds one to the answer."
  ],
  "坐标是格线。右上角为 (2,2) 的矩形不会涂到左下角为 (2,2) 的格子。|Coordinates are grid lines. A rectangle ending at (2,2) does not paint the square starting there.",
  ["vector<vector<int>> a(3,vector<int>(4));\ncout << a[1].size();","4","外层有三行，每行是长度四的整数数组。|The outer vector holds three rows, each with four integers."],
  String.raw`int n,k;
cin >> n >> k;
vector<vector<int>> d(1001,vector<int>(1001));
while(n--){
    int a,b,c,e;
    cin >> a >> b >> c >> e;
    d[a][b]++; d[c][b]--;
    d[a][e]--; d[c][e]++;
}
for(int x=0;x<1000;x++)
    for(int y=1;y<1000;y++) d[x][y]+=d[x][y-1];
int area=0;
for(int x=0;x<1000;x++){
    for(int y=0;y<1000;y++){
        if(x) d[x][y]+=d[x-1][y];
        if(d[x][y]==k) area++;
    }
}
cout << area;`);

extra(860, "2018 年 12 月|December 2018",
  "棋盘有 N 行、10 列，0 是空格，1 到 9 代表颜色。每一轮同时消去所有大小至少 K 的同色非零连通块，只能上下左右相连。之后各列向下落紧。重复到无法消除。|A board has N rows and 10 columns. Zero means empty. Digits 1–9 are colors. Simultaneously remove all same-color nonzero groups of at least K cells connected through sides. Let each column fall, and repeat until stable.",
  "读 N K（1 ≤ N ≤ 100，1 ≤ K ≤ 10N）和从上到下的 N 行数字，初始无悬空格。输出最终 N 行。 本站使用标准输入输出，原题文件为 `mooyomooyo.in` 和 `mooyomooyo.out`。|Read N K (1 ≤ N ≤ 100, 1 ≤ K ≤ 10N), then N rows of digits from top to bottom, already settled. Print the final N rows. Use standard streams here. Original files: `mooyomooyo.in` and `mooyomooyo.out`.",
  [
    ["2 2\n1200000000\n1100000000","0000000000\n0200000000"],
    ["1 1\n1000000000","0000000000"],
    ["1 3\n1100000000","1100000000"],
    ["2 2\n2000000000\n1120000000","0000000000\n2020000000"],
    ["2 2\n2000000000\n1122000000","0000000000\n2000000000"]
  ],
  "三个 1 消去，第二列的 2 落到底部。|The three ones vanish. The two in the second column drops.",
  "这一轮的连通性应该根据下落之前还是之后的棋盘判断？|Which board determines the groups for this round: before or after falling?",
  [
    "从每个未访问的有色格出发，只沿相同颜色扩展。把整组坐标存起来，结束后就知道组大小。|Start from each unvisited colored cell and expand only through matching colors. Keep the coordinates to measure group size.",
    "达到门槛就清零。不同块互不连通，因此只要暂时不下落，清零不影响其他块的判定。|Clear qualifying groups. Separate groups cannot affect each other’s membership as long as nothing falls yet.",
    "每列从底向上把非零格紧排到底部。只要本轮删除过就再扫描；每轮都减少格数，必然终止。|Pack each column downward from the bottom. Scan again if anything was removed. Each productive round reduces the count, so the loop ends."
  ],
  "K 为 2，上行 020、下行 112。若先消 11 就下落，两个 2 会在下一轮才连上。若下行为 1122，则右端的 22 本轮也必须清除，不能在下落后带走上面的 2。|For K=2, take 0200 above 1122. Both bottom pairs must vanish together. Clearing 11 and dropping first would wrongly attach the top 2 to the other pair.",
  ["string row(4,'0');\nrow[2]='5'; cout << row;","0050","字符用单引号，字符串下标从零开始。|Single quotes denote characters. String indices start at zero."],
  String.raw`int n,k;
cin >> n >> k;
vector<string> grid(n);
for(auto &row:grid) cin >> row;
int dr[]={-1,1,0,0}, dc[]={0,0,-1,1};
while(true){
    vector<vector<int>> seen(n,vector<int>(10));
    bool changed=false;
    for(int r=0;r<n;r++) for(int c=0;c<10;c++){
        char color=grid[r][c];
        if(color=='0' || seen[r][c]) continue;
        vector<pair<int,int>> group{{r,c}};
        seen[r][c]=1;
        for(int p=0;p<(int)group.size();p++){
            for(int t=0;t<4;t++){
                int i=group[p].first+dr[t],j=group[p].second+dc[t];
                if(i<0 || j<0 || i>=n || j>=10) continue;
                if(!seen[i][j] && grid[i][j]==color){
                    group.push_back({i,j});
                    seen[i][j]=1;
                }
            }
        }
        if((int)group.size()>=k){
            changed=true;
            for(auto cell:group) grid[cell.first][cell.second]='0';
        }
    }
    if(!changed) break;
    for(int c=0;c<10;c++){
        int write=n-1;
        for(int r=n-1;r>=0;r--)
            if(grid[r][c]!='0') grid[write--][c]=grid[r][c];
        while(write>=0) grid[write--][c]='0';
    }
}
for(auto &row:grid) cout << row << '\n';`);

extra(643, "2016 年美国公开赛|US Open 2016",
  "可把部分钻石放入两个展示柜，每颗最多用一次。同一柜中任意两颗的大小差不能超过 K。最多展示多少颗？|Choose diamonds for two displays, using each at most once. Within each display no two sizes may differ by more than K. Maximize the total displayed.",
  "读 N K（1 ≤ N ≤ 50000，0 ≤ K ≤ 10⁹），再读 N 行大小，均为不超过 10⁹ 的正整数。输出最大总数。 本站使用标准输入输出，原题文件为 `diamond.in` 和 `diamond.out`。|Read N K (1 ≤ N ≤ 50,000, 0 ≤ K ≤ 10⁹), then N positive sizes up to 10⁹, one per line. Print the maximum. Use standard streams here. Original files: `diamond.in` and `diamond.out`.",
  [
    ["5 1\n1\n2\n4\n5\n9","4"],
    ["1 0\n3","1"],
    ["4 0\n1\n2\n2\n3","3"],
    ["4 4\n1\n3\n4\n5","4"]
  ],
  "一柜放 1、2，另一柜放 4、5，9 无法再加入。|Use 1 and 2 in one case, 4 and 5 in the other. There is no room for 9 within the allowed spread.",
  "固定入选的最小值，把所有与它差不超过 K 的入选钻石归到同一柜会有问题吗？|Can all selected diamonds within K of the smallest selected one share its case?",
  [
    "排序后，把能和最小入选值同柜的全部入选项移到第一柜。第二柜只会减少，仍然合法。于是可以用一个分界点隔开两柜。|Sort. Move all selected items fitting with the smallest selected size into its case. The other case only shrinks. Now a boundary separates the cases.",
    "对每个左端点，把右端延伸到最大合法位置。左端向右移动时右端无需回退。|For each left endpoint extend the right endpoint as far as valid. Moving the left end right never forces the right end backward.",
    "从后向前记录每段后缀能放进一柜的最大数量。选完第一柜后，从它的右端之后查询第二柜。|Scan backward to store the best single display in each suffix. After filling the first, look up the best display beyond its last item."
  ],
  "第一段含左端、不含右端，第二段从右端或更后开始，两个区间不会共用钻石。|The first interval excludes its right endpoint. The second starts there or later, so no item appears twice.",
  ["vector<int> v{1,6,3};\ncout << v.back();","3","back 读取最后一个元素。|back reads the last element."],
  String.raw`int n,k;
cin >> n >> k;
vector<int> a(n),end(n),best(n+1);
for(int &x:a) cin >> x;
sort(a.begin(),a.end());
int r=0;
for(int l=0;l<n;l++){
    while(r<n && a[r]-a[l]<=k) r++;
    end[l]=r;
}
int ans=0;
for(int i=n-1;i>=0;i--){
    best[i]=max(best[i+1],end[i]-i);
    ans=max(ans,end[i]-i+best[end[i]]);
}
cout << ans;`);

extra(896, "2019 年 1 月|January 2019",
  "每座山是底边在 x 轴、两腰与底边成 45 度的三角形。若山峰落在另一座山内部或边界上，就看不见。数可见的山峰。|Mountains are triangles based on the x-axis with 45-degree base angles. A peak inside or on another mountain is hidden. Count visible peaks.",
  "读 N（1 到 10⁵），再读 N 行互异山峰坐标 x y（0 ≤ x ≤ 10⁹，1 ≤ y ≤ 10⁹）。输出数量。 本站使用标准输入输出，原题文件为 `mountains.in` 和 `mountains.out`。|Read N (1–10⁵) then N distinct peaks x y (0 ≤ x ≤ 10⁹, 1 ≤ y ≤ 10⁹). Print the count. Use standard streams here. Original files: `mountains.in` and `mountains.out`.",
  [
    ["3\n4 4\n2 2\n8 3","2"],
    ["1\n0 2","1"],
    ["2\n4 1\n4 3","1"],
    ["3\n2 2\n4 2\n6 2","3"]
  ],
  "(2,2) 落在 (4,4) 的左坡上，另两峰可见。|The peak (2,2) lies on the left slope of (4,4). The other two remain visible.",
  "把山写成区间后，怎样让可能遮挡它的山都先出现？|How can you order intervals so a possible covering mountain appears first?",
  [
    "坡度是正负一，底边就是 [x−y,x+y]。另一座山的峰在这座山内或边上，恰好等价于它的底边被包含。|Slopes of plus or minus one give a base [x−y,x+y]. The same slopes make peak coverage equivalent to containment of the whole base.",
    "按左端递增排序。左端相同时右端较大的先来，用负右端作为第二排序键。|Sort by increasing left endpoint. For ties put the larger right endpoint first by sorting on its negative.",
    "扫描中若右端没超过之前最远右端，它已被覆盖。否则计入答案并刷新记录。|An interval ending no farther than the previous maximum is covered. Otherwise count it and extend the maximum."
  ],
  "较长者先来。否则较短者会在遮挡它的山出现之前被误计。|Process the longer one first. Otherwise the shorter one would count before its cover arrives.",
  ["pair<int,int> p{7,9};\ncout << p.second;","9","pair 的第二个值通过 second 读取。|second accesses the second value in a pair."],
  String.raw`int n;
cin >> n;
vector<pair<int,int>> base;
for(int i=0;i<n;i++){
    int x,y;
    cin >> x >> y;
    base.push_back({x-y,-(x+y)});
}
sort(base.begin(),base.end());
int far=-1,visible=0;
for(auto p:base){
    int right=-p.second;
    if(right>far){
        far=right;
        visible++;
    }
}
cout << visible;`);

extra(859, "2018 年 12 月|December 2018",
  "一块草地同时只能接待一头牛，中途不能打断。空闲时，从已经到达的牛中选输入顺序最靠前的，包括恰好此刻到达的牛。求从到达到开始吃草的最长等待时间。|One cow eats at a time without interruption. Whenever the pasture is free, choose the earliest in input order among cows already present, including arrivals at that exact time. Find the maximum wait before starting.",
  "读 N（1 到 10⁵），再按优先顺序读 N 行到达时刻和用时，均为正整数，分别不超过 10⁹、10⁴。输出最长等待时间。 本站使用标准输入输出，原题文件为 `convention2.in` 和 `convention2.out`。|Read N (1–10⁵), then N arrival times and durations in priority order, one pair per line. Values are positive and at most 10⁹ and 10⁴ respectively. Print the longest wait. Use standard streams here. Original files: `convention2.in` and `convention2.out`.",
  [
    ["3\n5 2\n1 4\n2 1","5"],
    ["1\n7 4","0"],
    ["2\n9 3\n1 2","0"],
    ["3\n1 1\n1 3\n1 2","4"]
  ],
  "第二头从 1 吃到 5。第一头在 5 到达，优先于第三头，所以第三头从 2 等到 7。|Cow two eats from 1 to 5. Cow one arrives at 5 with priority over cow three, who waits from 2 until 7.",
  "等待队列用输入编号排序，未到达的牛应该按什么排序？|Waiting cows use input priority. How should you order future arrivals?",
  [
    "给牛保留输入编号，再按到达时刻排一份顺序表。维护当前草地空闲的时刻。|Keep input indices and sort a separate list by arrival time. Track when the pasture next becomes free.",
    "把到达时间不晚于此刻的全部编号放进小根堆。堆顶就是编号最小的等待者。|Insert every arrival up to that time into a min-heap of indices. The smallest index has priority.",
    "取出堆顶，等待时间是当前时刻减到达时刻。把时钟推进它的用时，重复直到处理完毕。|Pop the minimum. Its wait is current time minus arrival time. Advance by its duration and repeat."
  ],
  "没人等时直接跳到下次到达，再把该时刻所有到达者一起放入堆中。|If nobody waits, jump to the next arrival and add everyone arriving then before choosing.",
  ["priority_queue<int,vector<int>,greater<int>> q;\nq.push(7); q.push(4); cout << q.top();","4","greater 让最小值排在堆顶。|greater makes the smallest item the top."],
  String.raw`int n;
cin >> n;
vector<int> start(n),duration(n),order(n);
for(int i=0;i<n;i++){
    cin >> start[i] >> duration[i];
    order[i]=i;
}
sort(order.begin(),order.end(),[&](int a,int b){return start[a]<start[b];});
priority_queue<int,vector<int>,greater<int>> waiting;
int next=0;
long long now=0,answer=0;
while(next<n || !waiting.empty()){
    if(waiting.empty()) now=max(now,(long long)start[order[next]]);
    while(next<n && start[order[next]]<=now)
        waiting.push(order[next++]);
    int i=waiting.top(); waiting.pop();
    answer=max(answer,now-start[i]);
    now+=duration[i];
}
cout << answer;`);

extra(1038, "2020 年美国公开赛|US Open 2020",
  "数轴上有 M 段互不相交的草地。在其中 N 个不同的整数位置各放一头牛。最大化最近两头牛的距离，端点也可用。|Place N cows at distinct integer positions in M disjoint grass intervals on a line. Endpoints are allowed. Maximize the distance between the closest pair.",
  "读 N M（2 ≤ N ≤ 10⁵，1 ≤ M ≤ 10⁵），再读 M 行 a b（0 ≤ a ≤ b ≤ 10¹⁸）。保证可放下。输出最大距离。 本站使用标准输入输出，原题文件为 `socdist.in` 和 `socdist.out`。|Read N M (2 ≤ N ≤ 10⁵, 1 ≤ M ≤ 10⁵), then M pairs a b (0 ≤ a ≤ b ≤ 10¹⁸). Placement is guaranteed. Print the greatest minimum distance. Use standard streams here. Original files: `socdist.in` and `socdist.out`.",
  [
    ["3 2\n0 2\n6 9","3"],
    ["2 1\n4 5","1"],
    ["3 1\n0 10","5"],
    ["2 2\n100 100\n0 0","100"]
  ],
  "可放在 0、6、9。若间隔至少 4，两段都只能放一头。|Use 0, 6 and 9. At a gap of four each interval fits just one cow.",
  "上一头在 x，这段左端是 a。满足间隔 d 的最早位置是多少？|The last cow is at x and the interval starts at a. Where can the next cow first sit with gap d?",
  [
    "把区间排序。下一头放在 a 和 x+d 中较大的位置，若已超出右端就换一段。|Sort the intervals. Start at the larger of a and x+d. Skip the interval if this exceeds its right end.",
    "每次尽量靠左不会减少后续空间。从起点 p 到右端 b 可放 1 加上 (b−p) 除以 d 向下取整头。|Moving each cow left leaves at least as much room later. From p through b, fit one plus floor((b−p)/d) cows.",
    "若能放下 N 头，更小的正间距也行。二分最后一个可行间距。|If N fit, any smaller positive gap also works. Binary search the largest feasible gap."
  ],
  "跨段也要满足距离。上一头通常不在区间最右端，所以要保留真实位置。|The gap still applies across intervals. The last cow need not occupy the endpoint, so preserve its actual coordinate.",
  ["long long n=1000000000000LL;\ncout << n/1000000;","1000000","LL 指明整数字面量使用 long long。|LL makes the literal a long long."],
  String.raw`int n,m;
cin >> n >> m;
vector<pair<long long,long long>> land(m);
for(auto &p:land) cin >> p.first >> p.second;
sort(land.begin(),land.end());
auto fits=[&](long long d){
    long long next=0,count=0;
    for(auto p:land){
        long long first=max(next,p.first);
        if(first>p.second) continue;
        long long add=1+(p.second-first)/d;
        count+=add;
        if(count>=n) return true;
        next=first+add*d;
    }
    return false;
};
long long lo=1,hi=1000000000000000000LL;
while(lo<hi){
    long long mid=lo+(hi-lo+1)/2;
    if(fits(mid)) lo=mid;
    else hi=mid-1;
}
cout << lo;`);

extra(968, "2019 年 12 月|December 2019",
  "农场由双向路连成树，每个农场只有 H 或 G 一种牛。每位访客沿两点间的唯一路径行走，若沿途含想要的品种就满意，起终点都算。|Farms form a tree. Each has one breed, H or G. A visitor follows the unique path between two farms and is satisfied if it contains the desired breed, endpoints included.",
  "读 N M（各 1 到 10⁵）、长度 N 的品种串和 N−1 行道路端点。编号从 1 开始。随后 M 行 a b c 表示从 a 到 b 想见品种 c。按顺序输出连续 M 位，满意为 1，否则 0。 本站使用标准输入输出，原题文件为 `milkvisits.in` 和 `milkvisits.out`。|Read N M (each 1–10⁵), the N breeds as a string, then N−1 roads with 1-based endpoints. Each of M queries a b c requests breed c between a and b. Print one unspaced string with 1 for satisfied and 0 otherwise. Use standard streams here. Original files: `milkvisits.in` and `milkvisits.out`.",
  [
    ["3 3\nHHG\n1 2\n2 3\n1 2 G\n1 3 G\n3 3 G","011"],
    ["1 2\nG\n1 1 H\n1 1 G","01"],
    ["2 1\nHG\n1 2\n2 1 H","1"],
    ["3 1\nHGH\n1 2\n2 3\n1 3 G","1"]
  ],
  "前两座只有 H，走到第三座才看到 G。|The first two farms have only H. Farm three supplies G.",
  "同色连通块内部两点之间，还能有一条经过别种牛的路吗？|Inside a single-breed component, could a second path visit another breed?",
  [
    "先只保留同品种之间的边。遍历得到若干同色块，给每个点记下块编号。|Keep only edges between identical breeds. Traverse the resulting components and label each vertex.",
    "若两端属于同一块，树上的唯一路径就是块内路径，只需检查起点品种。|Within one component the unique tree path stays inside. Check just the starting breed.",
    "若块不同，路径中至少有一条边改变品种，因此两种都能见到。每次查询只比较编号和字符。|Different components force a breed change along the path. Both breeds occur, giving a constant-time test."
  ],
  "若有第三种牛，路径上的一次换色不能保证出现所求的第三种。|With three breeds, one change need not include the third breed you seek.",
  ["string s=\"xy\";\ncout << (s[1]=='y');","1","默认输出布尔值时真显示为 1，假为 0。|By default a true comparison prints 1 and a false one prints 0."],
  String.raw`int n,m;
string breed;
cin >> n >> m >> breed;
vector<vector<int>> adj(n);
for(int i=1;i<n;i++){
    int a,b;
    cin >> a >> b;
    --a; --b;
    if(breed[a]==breed[b]){
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
}
vector<int> group(n,-1);
for(int i=0;i<n;i++) if(group[i]<0){
    queue<int> q;
    q.push(i); group[i]=i;
    while(!q.empty()){
        int u=q.front(); q.pop();
        for(int v:adj[u]) if(group[v]<0){
            group[v]=i;
            q.push(v);
        }
    }
}
while(m--){
    int a,b;
    char c;
    cin >> a >> b >> c;
    cout << (group[a-1]!=group[b-1] || breed[a-1]==c);
}`);

extra(992, "2020 年 1 月|January 2020",
  "牛 i 起初在位置 pᵢ。每次可用一条通道交换其两端的牛。要让每头牛回到自己的编号位置，使使用过的最窄通道尽可能宽。|Cow i starts at position pᵢ. Each move swaps the occupants at the ends of one passage. Return every cow to its own numbered position while maximizing the narrowest passage used.",
  "读 N M（各不超过 10⁵），排列 p（1 到 N），再读 M 行 a b w 表示双向通道及宽度（1 到 10⁹）。保证可排序。输出最优宽度，已排好则输出 −1。 本站使用标准输入输出，原题文件为 `wormsort.in` 和 `wormsort.out`。|Read N M (each up to 10⁵), permutation p of 1 through N, then M undirected passages a b w of width 1–10⁹. Sorting is possible. Print the optimal width, or −1 if already sorted. Use standard streams here. Original files: `wormsort.in` and `wormsort.out`.",
  [
    ["3 3\n3 2 1\n1 2 7\n2 3 6\n1 3 4","6"],
    ["2 1\n1 2\n1 2 9","-1"],
    ["2 1\n2 1\n1 2 8","8"],
    ["3 2\n2 3 1\n1 2 8\n2 3 1","1"]
  ],
  "直接交换只能用宽度 4。沿 1、2、3 这条路径可以只用宽度至少 6 的通道。|A direct swap uses width four. The path through position two allows swaps using only widths of at least six.",
  "把所有窄于下限的边删掉，再给各连通块编号。|Discard narrower edges and label the remaining connected components.",
  [
    "固定宽度 w。牛只能在保留边的连通块内移动，因此 pᵢ 与 i 必须同块。|Fix width w. A cow cannot leave its component, so pᵢ and i must belong together.",
    "沿路径可以交换任意两端而恢复中间位置。于是同块内可以任意重排，条件也充分。|Path swaps can exchange endpoints and restore the interior. That permits any rearrangement inside a component, so the test is sufficient.",
    "提高门槛只会删边。二分仍可行的最大宽度，每次重新搜索连通块。|Higher thresholds only delete edges. Binary search for the greatest feasible width, rebuilding components at each test."
  ],
  "沿路径一路交换到末端，再从倒数第二个位置往回交换。中间元素回到原处，两个端点互换。|Swap forward along a path, then retrace from the penultimate position. Interior items return and endpoints exchange.",
  ["vector<pair<int,int>> v;\nv.push_back({2,8}); cout << v[0].first;","2","花括号把两个整数放进同一个 pair。|Braces construct a single pair from two integers."],
  String.raw`int n,m;
cin >> n >> m;
vector<int> p(n);
bool sorted=true;
for(int i=0;i<n;i++){
    cin >> p[i];
    if(--p[i]!=i) sorted=false;
}
vector<vector<pair<int,int>>> adj(n);
while(m--){
    int a,b,w;
    cin >> a >> b >> w;
    --a; --b;
    adj[a].push_back({b,w});
    adj[b].push_back({a,w});
}
if(sorted){ cout << -1; return 0; }
auto fits=[&](int width){
    vector<int> group(n,-1);
    for(int i=0;i<n;i++) if(group[i]<0){
        queue<int> q;
        q.push(i); group[i]=i;
        while(!q.empty()){
            int u=q.front(); q.pop();
            for(auto edge:adj[u]){
                int v=edge.first;
                if(edge.second>=width && group[v]<0){
                    q.push(v); group[v]=i;
                }
            }
        }
    }
    for(int i=0;i<n;i++) if(group[i]!=group[p[i]]) return false;
    return true;
};
int lo=1,hi=1000000000;
while(lo<hi){
    int mid=lo+(hi-lo+1)/2;
    if(fits(mid)) lo=mid;
    else hi=mid-1;
}
cout << lo;`);

extra(1015, "2020 年 2 月|February 2020",
  "从平面上的点中选三个顶点，使三角形有一条水平边和一条竖直边。求所有这种三角形的面积之和的两倍，对 10⁹+7 取余。|Choose triples of points forming triangles with a horizontal side and a vertical side. Sum twice their areas modulo 10⁹+7.",
  "读 N（3 到 10⁵），再读 N 行不同整数坐标 x y，各坐标在 −10000 到 10000。输出一个整数。 本站使用标准输入输出，原题文件为 `triangles.in` 和 `triangles.out`。|Read N (3–10⁵) and N distinct integer points x y with coordinates from −10,000 to 10,000. Print one integer. Use standard streams here. Original files: `triangles.in` and `triangles.out`.",
  [
    ["4\n0 0\n2 0\n0 3\n2 3","24"],
    ["3\n0 0\n1 1\n2 2","0"],
    ["3\n0 0\n1 0\n0 1","1"],
    ["4\n0 0\n1 0\n3 0\n0 2","8"]
  ],
  "矩形的每个角都能作直角顶点，各贡献 2×3。|Each corner of the rectangle contributes 2×3 as the right angle.",
  "固定直角顶点，把每个底长与每个高相乘再求和，能否提取公因式？|For one right angle, can you factor the sum of all base times height products?",
  [
    "每个三角形的直角唯一。这个点的贡献是同行距离之和乘以同列距离之和，展开就是所有合法搭配。|Each triangle has one right angle. Multiply the sum of horizontal distances there by the sum of vertical ones. Expanding gives every pairing.",
    "同行的横坐标排序。先算最左点的距离和，再向右移动。左侧距离增加，右侧距离减少。|Sort x coordinates in a row. Compute the first sum from the leftmost point, then move right. Distances to the left grow and those to the right shrink.",
    "若跨过的间隔左侧有 j 个点，右侧有 m−j 个，距离和改变 (2j−m) 乘间隔。列同理，按原编号合并。|With j of m points left of a gap, the sum changes by (2j−m) times the gap. Repeat for columns and combine by original index."
  ],
  "只需用左右点数之差乘移动距离加到旧结果上，不用重新遍历整行。|Add the difference in side counts times the gap to the old sum. No rescan is needed.",
  ["map<int,vector<int>> a;\na[5].push_back(17); cout << a[5][0];","17","不存在的键会先得到空 vector。|A missing map key here creates an empty vector."],
  String.raw`int n;
cin >> n;
using Group = map<int,vector<pair<int,int>>>;
Group rows,cols;
for(int i=0;i<n;i++){
    int x,y;
    cin >> x >> y;
    rows[y].push_back({x,i});
    cols[x].push_back({y,i});
}
auto distances=[&](Group &groups){
    vector<long long> result(n);
    for(auto &entry:groups){
        auto &a=entry.second;
        sort(a.begin(),a.end());
        int m=a.size();
        long long sum=0;
        for(auto p:a) sum+=p.first-a[0].first;
        for(int j=0;j<m;j++){
            if(j>0) sum+=(2LL*j-m)*(a[j].first-a[j-1].first);
            result[a[j].second]=sum;
        }
    }
    return result;
};
auto x=distances(rows),y=distances(cols);
long long answer=0,mod=1000000007;
for(int i=0;i<n;i++) answer=(answer+(x[i]%mod)*(y[i]%mod))%mod;
cout << answer;`);

extra(1159, "2021 年 12 月|December 2021",
  "有 N 块地和 M 条双向路。最多新建两条路，使 1 与 N 连通。连接 i 与 j 花费 (i−j)²。求最低总费用。|Given N fields and M undirected roads, add at most two roads to connect 1 to N. A new road between i and j costs (i−j)². Minimize total cost.",
  "读 T（1 到 20）。每组读 N M（1 ≤ N ≤ 10⁵，0 ≤ M ≤ 10⁵），再读 M 行不同边的端点。所有组 N+M 合计 ≤ 5×10⁵。每组输出一行。|Read T (1–20). Each case has N M (1 ≤ N ≤ 10⁵, 0 ≤ M ≤ 10⁵), then M distinct endpoint pairs. Total N+M ≤ 500,000. Print one cost per case.",
  [
    ["1\n5 0","8"],
    ["1\n3 1\n1 3","0"],
    ["1\n2 0","1"],
    ["2\n6 1\n2 5\n1 0","2\n0"]
  ],
  "在 3 中转，费用 2²+2²。单独直连要 4²。|Going through 3 costs 2²+2². Direct connection costs 4².",
  "先求每个点到起点所在连通块的最小编号差，再按所在块取最小值。|Find each vertex’s nearest label in the starting component, then minimize per component.",
  [
    "先标记连通块。新路径最多经过一个中间块，因为只有两条新边。|Label components. Two new roads allow at most one intermediate component.",
    "对每个块分别求连到起点块和终点块的最小费用。块内已有路，两条新边可选不同端点。|Find each component’s cheapest connections to the start and end components. Internal roads allow different entry and exit vertices.",
    "从左向右和从右向左各扫一次编号，就能找到最近的目标编号。每块两项费用之和取最小值。|Sweep labels in both directions to find nearest target labels. Minimize the sum of both costs over intermediate components."
  ],
  "选起点块作中间块时，第一笔费用为零。若起终点同块，两笔都为零。|Use the starting component as the intermediate one for a zero first cost. Both costs vanish if the ends are connected.",
  ["vector<long long> a(3,99);\ncout << a[1];","99","构造时的第二个参数给出每个元素的初值。|The second constructor argument initializes every element."],
  String.raw`int tests;
cin >> tests;
while(tests--){
    int n,m;
    cin >> n >> m;
    vector<vector<int>> adj(n);
    while(m--){
        int a,b;
        cin >> a >> b;
        --a; --b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    vector<int> group(n,-1);
    for(int i=0;i<n;i++) if(group[i]<0){
        queue<int> q;
        q.push(i); group[i]=i;
        while(!q.empty()){
            int u=q.front(); q.pop();
            for(int v:adj[u]) if(group[v]<0){
                group[v]=i; q.push(v);
            }
        }
    }
    auto cost=[&](int target){
        vector<long long> best(n,1LL*n*n);
        for(int step:{1,-1}){
            long long gap=n;
            for(int i=step==1?0:n-1;i>=0 && i<n;i+=step){
                gap=group[i]==target ? 0 : gap+1;
                best[group[i]]=min(best[group[i]],gap*gap);
            }
        }
        return best;
    };
    auto start=cost(group[0]),finish=cost(group[n-1]);
    long long ans=1LL*n*n;
    for(int i:group) ans=min(ans,start[i]+finish[i]);
    cout << ans << '\n';
}`);

extra(1303, "2023 年 2 月|February 2023",
  "已知同一头牛可以按时到达所有事件。每头候选牛另有一条确切的行踪记录。牛的速度最多每单位时间走一个单位的直线距离。有多少头牛无法兼顾自己的记录和全部事件？|One cow could attend all events on time. Each candidate cow also has a verified sighting. Travel speed is at most one distance unit per time unit in the plane. How many cows could not fit their sighting into the event schedule?",
  "读 G N（各 1 到 10⁵），接着 G 行事件、N 行行踪，每行 x y t，坐标在 −10⁹ 到 10⁹，时间在 0 到 10⁹。输出排除的牛数。|Read G N (each 1–10⁵), then G events and N sightings, each given as x y t. Coordinates range from −10⁹ to 10⁹ and times from 0 to 10⁹. Print the number excluded.",
  [
    ["2 2\n0 0 0\n4 0 4\n2 0 2\n2 1 2","1"],
    ["1 1\n0 0 7\n0 0 7","0"],
    ["1 1\n0 0 5\n3 4 0","0"],
    ["1 2\n1 1 3\n2 1 3\n1 3 4","2"]
  ],
  "第一条行踪正好在中点。第二条离起点的距离超过 2，两单位时间赶不到。|The first sighting is halfway. The second is farther than two units from the start, too far in two time units.",
  "把证词插入时间序列，原来的哪些相邻行程需要换掉？|Which consecutive trips change when a sighting is inserted?",
  [
    "按时间把事件排序。原先的相邻行程都可行，插入一条记录只会新增前后两段。|Sort events by time. Original consecutive trips were possible. Inserting one sighting creates at most two new trips.",
    "用二分查找第一条时间不早于记录的事件。检查它和它的前一条，忽略不存在的一侧。|Binary search for the first event at or after the sighting. Check it and its predecessor when present.",
    "比较距离平方与时间差平方，避免开根号。相同时间只有同一地点才可行。|Compare squared distance with squared elapsed time to avoid rounding. At equal times the locations must match."
  ],
  "坐标差最多 2×10⁹，两项平方和最多 8×10¹⁸。先用 long long 存差再乘。|Differences reach 2×10⁹. The sum of squares reaches 8×10¹⁸, so form each difference as long long before multiplying.",
  ["long long x=80000;\ncout << x*x;","6400000000","两个操作数已经是 long long，乘法也用该类型。|The operands are long long before multiplication, so the product uses that type."],
  String.raw`struct Event{ long long x,y,t; };
int g,n;
cin >> g >> n;
vector<Event> events(g);
for(auto &e:events) cin >> e.x >> e.y >> e.t;
sort(events.begin(),events.end(),[](Event a,Event b){return a.t<b.t;});
int excluded=0;
while(n--){
    Event s;
    cin >> s.x >> s.y >> s.t;
    auto it=lower_bound(events.begin(),events.end(),s.t,
        [](Event a,long long t){return a.t<t;});
    auto far=[&](Event e){
        long long dx=e.x-s.x,dy=e.y-s.y,dt=e.t-s.t;
        return dx*dx+dy*dy>dt*dt;
    };
    if((it!=events.end() && far(*it)) ||
       (it!=events.begin() && far(*(it-1)))) excluded++;
}
cout << excluded;`);

extra(1063, "2020 年 12 月|December 2020",
  "用一个边平行于坐标轴的矩形选出其中全部点。不同矩形若选出相同的点，只算一种。求可以选出的点集数，包括空集。|Select all points inside an axis-aligned rectangle. Rectangles selecting the same points count once. Count possible subsets, including the empty set.",
  "读 N（1 到 2500）和 N 行坐标 x y（0 到 10⁹）。所有横坐标互异，纵坐标也互异。输出总数。|Read N (1–2500) then N points x y in 0–10⁹. All x coordinates are distinct and so are all y coordinates. Print the count.",
  [
    ["3\n1 1\n2 2\n3 3","7"],
    ["1\n0 0","2"],
    ["2\n2 0\n1 1","4"],
    ["3\n1 2\n2 3\n3 1","8"]
  ],
  "除了只选首尾两点以外，所有子集都能得到。包含首尾的矩形一定包含中点。|Only the subset containing just the two extremes fails. A rectangle containing both must include the middle point.",
  "固定最低点和最高点后，最左点必须在这两点的左边或与其中一点重合。最右点呢？|Once the bottom and top are fixed, how far right may the leftmost point be? Where can the rightmost point lie?",
  [
    "按高度排序，枚举上下两点，可重合。只看这两个高度之间的点。把非空矩形缩紧，让每条边都贴住选中的点。|Sort by height. Pick bottom and top points, possibly identical. Consider their inclusive height band. Tighten the rectangle until each side touches a selected point.",
    "左端可选横坐标不超过两点较小横坐标的任一点。右端对称处理。两个选择独立，每种搭配确定一个点集。|The left extreme can be any band point at or left of both fixed points. The right extreme works symmetrically. Each independent pair determines one subset.",
    "横坐标改为排名。预存前 i 个高度中横排名不超过 j 的点数，两行相减就能得到带内计数。每对只需常数次查询，共 O(N²)。|Rank x coordinates. Store how many of the first i points by height have x rank at most j. Subtract rows for band counts. Each pair costs constant time, O(N²) total."
  ],
  "四个极值点唯一，缩紧后不会重复。初值 1 单独计空集。|The four extreme points are unique, so tight rectangles never duplicate a set. Start the total at one for the empty set.",
  ["pair<int,int> p{3,5};\nswap(p.first,p.second); cout << p.first;","5","swap 交换两个变量的内容。|swap exchanges the two values."],
  String.raw`int n;
cin >> n;
vector<pair<int,int>> points(n);
vector<int> xs(n);
for(int i=0;i<n;i++){
    int x,y;
    cin >> x >> y;
    points[i]={y,x};
    xs[i]=x;
}
sort(points.begin(),points.end());
sort(xs.begin(),xs.end());
vector<int> rank(n);
vector<vector<int>> pref(n+1,vector<int>(n+1));
for(int i=0;i<n;i++){
    rank[i]=1+(lower_bound(xs.begin(),xs.end(),points[i].second)-xs.begin());
    for(int j=1;j<=n;j++)
        pref[i+1][j]=pref[i][j]+(rank[i]<=j);
}
long long answer=1;
for(int i=0;i<n;i++) for(int j=i;j<n;j++){
    int l=min(rank[i],rank[j]),r=max(rank[i],rank[j]);
    int left=pref[j+1][l]-pref[i][l];
    int right=j-i+1-(pref[j+1][r-1]-pref[i][r-1]);
    answer+=1LL*left*right;
}
cout << answer;`);

extra(1302, "2023 年 2 月|February 2023",
  "每份饼干耗时 C，每份松饼耗时 M，一次只做一份。每次升级把一种耗时减一，不能减到零。所有订单共用升级后的耗时，每单独立计时。求使每单都不超时的最少升级次数。|A cookie takes C time and a muffin M. Bake one item at a time. Each upgrade reduces either time by one, keeping both positive. All orders share the upgraded times but have separate deadlines. Minimize upgrades so every order fits.",
  "读 T（1 到 100）。每组读 N C M，再读 N 行 a b c：要 a 份饼干、b 份松饼，用时至多 c。N ≤ 100，C、M、a、b 在 1 到 10⁹，a+b ≤ c ≤ 2×10¹⁸。每组输出一行。|Read T (1–100). Each case gives N C M then N orders a b c requiring a cookies and b muffins in at most c time. N ≤ 100. C, M, a and b are 1–10⁹, and a+b ≤ c ≤ 2×10¹⁸. Print one minimum per case.",
  [
    ["1\n2 3 3\n2 1 7\n1 2 7","2"],
    ["1\n1 1 1\n1 1 2","0"],
    ["1\n1 5 2\n1 1 2","5"],
    ["2\n1 4 4\n3 1 13\n1 2 4\n1 3 8","1\n2"]
  ],
  "总耗时分别从 9 降到 7 以下或等于 7。只改一种一次会让另一单仍需 8。两种各减一就够。|Each order starts at nine. One upgrade leaves one order at eight. Reducing both times once brings both to six.",
  "给定剩余耗时总和 S，若饼干用时为 x，松饼就用时 S−x。|For a fixed remaining time sum S, cookie time x forces muffin time S−x.",
  [
    "升级次数为 k 时 S=C+M−k。由两种耗时的上下限，x 最小为 max(1,S−M)，最大为 min(C,S−1)。|For k upgrades S=C+M−k. Bounds on both times give x from max(1,S−M) to min(C,S−1).",
    "订单变成 (a−b)x ≤ c−bS。a 大时收紧上界，b 大时收紧下界。相等时直接检查 bS。|Each order becomes (a−b)x ≤ c−bS. Larger a sets an upper bound, larger b a lower bound. For equal coefficients check bS directly.",
    "所有区间还有交集就存在共同方案。升级更多不会使订单变慢，所以二分最小的可行 k。|A nonempty intersection gives a common choice. More upgrades cannot slow any order, so binary search the minimum feasible k."
  ],
  "改写为 (b−a)x ≥ bS−c，用正数除并向上取整。若右边非正，x 至少为 1 已经满足。|Rewrite as (b−a)x ≥ bS−c. Divide by the positive coefficient and round up. A nonpositive right side already holds for positive x.",
  ["long long a=17,b=5;\ncout << (a+b-1)/b;","4","对正整数，除之前加上除数减一可实现向上取整。|For positive integers adding the divisor minus one before division rounds upward."],
  String.raw`int tests;
cin >> tests;
while(tests--){
    int n;
    long long C,M;
    cin >> n >> C >> M;
    vector<array<long long,3>> orders(n);
    for(auto &o:orders) cin >> o[0] >> o[1] >> o[2];
    auto fits=[&](long long k){
        long long s=C+M-k;
        long long left=max(1LL,s-M),right=min(C,s-1);
        for(auto o:orders){
            long long a=o[0],b=o[1],c=o[2];
            long long rhs=c-b*s;
            if(a>b){
                if(rhs<0) return false;
                right=min(right,rhs/(a-b));
            }else if(b>a){
                if(rhs<0) left=max(left,(-rhs+b-a-1)/(b-a));
            }else if(rhs<0) return false;
        }
        return left<=right;
    };
    long long lo=0,hi=C+M-2;
    while(lo<hi){
        long long mid=(lo+hi)/2;
        if(fits(mid)) hi=mid;
        else lo=mid+1;
    }
    cout << lo << '\n';
}`);

extra(1327, "2023 年美国公开赛|US Open 2023",
  "每队由长度 C 的 G、H 字符串表示。两队的差异是对应位置字母不同的个数。对每队求它与任意另一队之间的最大差异。|Each team is a string of C letters G and H. Difference counts positions where two strings disagree. For each team find its greatest difference from another team.",
  "读 C N（1 ≤ C ≤ 18，2 ≤ N ≤ 10⁵），再读 N 行队伍。按输入顺序每行输出一个整数。|Read C N (1 ≤ C ≤ 18, 2 ≤ N ≤ 10⁵), then one team per line. Print one answer per team in input order.",
  [
    ["3 3\nGGG\nGGH\nHHH","3\n2\n3"],
    ["1 2\nG\nG","0\n0"],
    ["1 2\nH\nG","1\n1"],
    ["3 2\nGHG\nHHG","1\n1"]
  ],
  "第一队与第三队所有位置都不同，第二队与第三队前两位不同。|Teams one and three differ everywhere. The middle team differs from the third in its first two positions.",
  "把所有 G 和 H 对换后，原先相同的位置变成什么？|Swap every G and H in one team. What happens at matching positions?",
  [
    "把 G 记为 0、H 记为 1。每个可能串是图上的一个点，翻转一位是一条边。最短路就是不同位数。|Encode G as zero and H as one. Connect strings that differ by one bit. A shortest path flips exactly the positions that differ.",
    "把所有输入串同时以距离零入队。广度优先搜索依次到达距离一、二等的点，因此记录的是到最近输入串的距离。|Queue all input strings at distance zero. Breadth-first search reaches distance one, then two and so on, recording the nearest input string for every point.",
    "查当前串取反后的最近距离，再用 C 减去它。最多处理 2 的 C 次方个状态，每个检查 C 个邻居。|Look up the nearest distance from the complement and subtract from C. Visit at most 2 to the power C states with C neighbors each."
  ],
  "对任一队，原串距离与取反串距离相加恰为 C。所以对取反串取最小就对应原串的最大。|For every candidate the two distances sum to C. Minimizing distance to the complement maximizes distance to the original.",
  ["int x=6;\ncout << (x ^ (1<<1));","4","异或一个只有单个 1 的数，会翻转对应的位。|XOR with a single set bit toggles that position."],
  String.raw`int c,n;
cin >> c >> n;
int states=1<<c;
vector<int> team(n),dist(states,-1);
queue<int> q;
for(int &mask:team){
    string s;
    cin >> s;
    for(char ch:s) mask=2*mask+(ch=='H');
    if(dist[mask]<0){
        dist[mask]=0;
        q.push(mask);
    }
}
while(!q.empty()){
    int u=q.front(); q.pop();
    for(int i=0;i<c;i++){
        int v=u^(1<<i);
        if(dist[v]<0){
            dist[v]=dist[u]+1;
            q.push(v);
        }
    }
}
for(int mask:team) cout << c-dist[mask^(states-1)] << '\n';`);

extra(1350, "2023 年 12 月|December 2023",
  "把牛叠成至多 M 座塔。每头牛最多参与一次。相邻两头中，下方至少要重 K。求最多能用多少头牛。|Build at most M towers. Each cow may appear once. Each cow supporting another must weigh at least K more than the cow immediately above. Maximize the number used.",
  "读 N M K（1 ≤ N ≤ 2×10⁵），再读 N 行互异重量 w 和数量 a。M、K、w、a 均为 1 到 10⁹ 的整数。输出总头数。|Read N M K (1 ≤ N ≤ 200,000), then N distinct weights with counts as pairs w a. M, K, w and a are integers from 1 to 10⁹. Print the total.",
  [
    ["3 2 3\n8 2\n6 2\n5 2","4"],
    ["1 3 1\n7 9","3"],
    ["2 1 5\n4 3\n9 3","2"],
    ["3 5 2\n1 1\n2 1\n3 1","3"]
  ],
  "两座塔都可以让 8 支撑 5。三个重量不可能同时进入同一塔。|Each tower can place a five above an eight. No tower fits all three weights.",
  "刚放过重量 w 的塔，要等到当前重量降到多少才能再次使用？|After placing weight w, when can that tower accept a new cow?",
  [
    "重量从大到小处理。初始 M 个空位。放入重量 w 后，塔在处理到 w−K 或更轻时才重新可用。|Process decreasing weights. Start with M available towers. A tower used at w becomes available again at w−K or below.",
    "有位置就尽量放。若某个最优方案把一个可用位置留给更轻的牛，把那头替换成当前较重的牛，下面能承受，上面也仍然可放。|Fill as many slots as possible. If an optimum saves a usable slot for a lighter cow, replace that cow by the current heavier one. The base can support it and anything above still fits.",
    "用队列按批记下恢复使用的重量和数量。阈值依次下降，因此每批只进出一次。|Queue the next allowed weight and number of towers for each batch. Thresholds decrease, so each batch enters and leaves once."
  ],
  "同重的牛一次放入一批，数量只参与加减。排序后每个重量组只需处理一次。|Handle equal weights in one batch. Counts enter only arithmetic, so each group is processed once after sorting.",
  ["queue<pair<int,int>> q;\nq.push({5,8}); cout << q.front().second;","8","队首是一个数对，可以直接取第二项。|The queue front is a pair, so its second field is accessible directly."],
  String.raw`int n;
long long available,k;
cin >> n >> available >> k;
vector<pair<long long,long long>> groups(n);
for(auto &p:groups) cin >> p.first >> p.second;
sort(groups.rbegin(),groups.rend());
queue<pair<long long,long long>> busy;
long long answer=0;
for(auto p:groups){
    long long w=p.first;
    while(!busy.empty() && busy.front().first>=w){
        available+=busy.front().second;
        busy.pop();
    }
    long long use=min(available,p.second);
    available-=use;
    answer+=use;
    if(use) busy.push({w-k,use});
}
cout << answer;`);

extra(1471, "2025 年 1 月|January 2025",
  "每步任选一项加一或减一。目标是让所有数除以 M 的余数相同，目标余数可以自选。求最少步数。|Add or subtract one from a single entry per move. Make all entries agree modulo M. You choose their common residue. Find the minimum number of moves.",
  "读 T（1 到 10）。每组读 N M，然后一行 N 个 0 到 10⁹ 的数。1 ≤ N ≤ 2×10⁵，1 ≤ M ≤ 10⁹，N 合计 ≤ 5×10⁵。每组输出一行。|Read T (1–10). For each case read N M and a row of N numbers in 0–10⁹. Limits: 1 ≤ N ≤ 200,000, 1 ≤ M ≤ 10⁹, total N ≤ 500,000. Print one answer per case.",
  [
    ["1\n3 10\n9 0 1","2"],
    ["1\n1 1\n7","0"],
    ["2\n2 8\n2 6\n3 4\n1 5 9","4\n0"],
    ["1\n4 6\n0 0 3 3","6"]
  ],
  "把 9 加到 10，把 1 减到 0。三项现在都能被 10 整除。|Increase 9 to 10 and decrease 1 to 0. All three are divisible by ten.",
  "目标固定时，每个余数都可以平移若干个 M。应该用离目标最近的哪一份？|For a fixed target, which copy of each residue shifted by whole multiples of M is nearest?",
  [
    "把余数排成圆。固定目标，选与它相距至多半圈的各个代表，正好半圈时统一选同一侧。展开后得到连续的一圈。|Place residues on a circle. For a fixed target choose each representative within half a turn, breaking ties toward the same side. Unrolling gives one consecutive turn.",
    "排序后把整列加 M 再接在末尾。每段连续 N 项恰好代表所有数。对这一段，距离和在中位数最小，因为左右配对后中间任一点使每对距离和最小。|Append a sorted copy shifted by M. Each window of N represents all entries. On the line a median minimizes total distance: pair outer points inward, and the median lies between both ends of every pair.",
    "枚举窗口涵盖最优展开方式。任何窗口的直线代价都不会低于允许绕圈的最优代价。前缀和分别计算中位数左右两侧的距离和。|The windows include an optimal unrolling. No linear cost beats the true circular minimum since circular travel can only shorten it. Use prefix sums for distances on each side of the median."
  ],
  "例如 M=10 时，9、0、1 可以展开成 9、10、11。跨零的一步现在就是相邻整数的一步。|For M=10 the sequence 9,0,1 becomes 9,10,11. Crossing zero now takes one ordinary step.",
  ["vector<int> v{2,6,8};\nv.push_back(v.front()+10); cout << v.back();","12","front 读取首项，push_back 在末尾添加一个元素。|front reads the first element and push_back appends one."],
  String.raw`int tests;
cin >> tests;
while(tests--){
    int n;
    long long m;
    cin >> n >> m;
    vector<long long> a(2*n),pref(2*n+1);
    for(int i=0;i<n;i++){
        cin >> a[i];
        a[i]%=m;
    }
    sort(a.begin(),a.begin()+n);
    for(int i=0;i<n;i++) a[i+n]=a[i]+m;
    for(int i=0;i<2*n;i++) pref[i+1]=pref[i]+a[i];
    long long best=LLONG_MAX;
    for(int l=0;l<n;l++){
        int r=l+n,mid=l+n/2;
        long long left=a[mid]*(mid-l)-(pref[mid]-pref[l]);
        long long right=pref[r]-pref[mid]-a[mid]*(r-mid);
        best=min(best,left+right);
    }
    cout << best << '\n';
}`);
