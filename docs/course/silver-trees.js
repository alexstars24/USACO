import {L,S,Q,T,W,K,X,D} from './cpp-model.js';
const r=String.raw;
const rootOrder=`vector<int> parent(n+1), order = {1};
for (int i = 0; i < order.size(); i++) {
    int u = order[i];
    for (int v : adj[u]) {
        if (v != parent[u]) {
            parent[v] = u;
            order.push_back(v);
        }
    }
}`;
const smallTree=`int n = 5;
vector<vector<int>> adj = {
    {}, {2,3}, {1,4,5}, {1}, {2}, {2}
};
`+rootOrder;

L('17.1','只有一条路的图|When the route is unique',[
 S('树是无环的连通图|A tree is a connected graph with no cycles',
 '一张双向图中，从某点出发，沿不同的边绕一圈回到原点，中途顶点不重复，就得到一个**环**。如果所有顶点都相连，而且没有环，这张图就叫**树**。|In an undirected graph, go from a vertex back to itself along distinct edges without repeating intermediate vertices. This forms a **cycle**. A connected undirected graph with no cycles is a **tree**.',
 T(['边|Edges','从 4 到 3|From 4 to 3'],[['1–2, 1–3, 2–4, 2–5','4 → 2 → 1 → 3'],['再加 4–3|Add 4–3','另有 4 → 3|Also 4 → 3']]),
 '树上两点间不重复顶点的路只有一条。如果有两条，从第一次分开到再次相遇就会形成环。因此删去任意一条边，树就断成两部分。|A tree has exactly one path without repeated vertices between any two vertices. Two different ones would form a cycle between where they diverge and meet again. Removing any edge therefore splits the tree in two.'),
 S('选定一个起点|Choose a root',
 '选 1 为**根**。每个其他顶点通往根的路上，下一个点就是它的**父节点**。反过来称为**子节点**。没有子节点的点是叶子。|Choose 1 as the **root**. From any other vertex, the next vertex on the route to the root is its **parent**. In the opposite direction we say **child**. A vertex with no children is a leaf.',
 T(['顶点|Vertex','父节点|Parent','子节点|Children'],[[1,'—','2, 3'],[2,1,'4, 5'],[3,1,'—'],[4,2,'—'],[5,2,'—']]),
 '除根外，每点恰好对应一条连向父节点的边。n 个顶点就有 n−1 条边。|Every vertex except the root accounts for exactly one edge to its parent. A tree with n vertices has n−1 edges.'),
 S('只避开来路就够了|Skip only the parent',
 '在树上，从 u 走向不是父节点的邻居，一定是走向未见过的子节点。否则就出现了环。下面用向量保存发现次序，i 每次前进一步，新点加在末尾。|In a tree, every neighbor of u except its parent is a new child. Any other case would give a cycle. Keep discovery order in a vector. Advance i one step at a time and append new vertices at the end.',
 X(smallTree+'\nfor (int u : order) cout << parent[u] << " ";','0 1 1 2 2'),
 '根的父节点记成 0。一般的图可能有环，要回到上一章的 `seen` 写法。|Use 0 as the parent of the root. General graphs may contain cycles, so return to `seen` from the previous chapter.',
 K(`void dfs(int u, int parent) {
    for (int v : adj[u]) {
        if (v == parent) continue;
        dfs(v, u);
    }
}`,'在树上避开父节点 `parent` 就不会走回头路，无需 `seen` 数组；一般有环图仍需 `seen`。|On a tree, skipping `parent` avoids backtracking without a `seen` array; general cyclic graphs still need `seen`.'))
],Q('一棵树有四条边：1–2、1–3、2–4、2–5。选 5 为根，2 的父节点是谁？|A tree has edges 1–2, 1–3, 2–4 and 2–5. With 5 as the root, who is the parent of 2?', ['1','4','5'],2,'从 2 到新根的唯一路径直接到 5。|The unique path from 2 to the new root goes directly to 5.'));

L('17.2','从叶子往回计算|Compute from leaves toward the root',[
 S('子树大小由子节点汇总而来|Subtree sizes combine from children',
 '一个顶点和它以下的所有后代构成一棵**子树**。求每棵子树的大小。顶点 2 的子树含 2、4、5。它的大小等于自己这一个，加上每个子节点的子树大小。|A vertex and all its descendants form its **subtree**. Find each subtree’s size. The one at 2 contains 2, 4 and 5. Its size is one for itself plus the sizes at its children.',
 W(['处理|Process','加到|Add to','新的大小|New size'],[['5','2','1+1=2'],['4','2','2+1=3'],['3','1','1+1=2'],['2','1','2+3=5']]),
 '不同孩子的子树互不重叠，否则会有两条路通往同一个点。|Different children’s subtrees cannot overlap, since that would give two paths to the same vertex.'),
 S('倒过来读上节的顺序|Reverse the previous order',
 '发现顺序里父节点总在子节点之前。倒着处理，轮到一个点时，所有孩子的贡献都已经送到了。下面直接用上一节得到的两列数据。|Parents always precede children in discovery order. Process that order backward. When a vertex gets its turn, every child’s contribution has already arrived. Here are the two lists from the previous lesson.',
 X(`vector<int> parent = {0, 0, 1, 1, 2, 2};
vector<int> order = {1, 2, 3, 4, 5};
vector<int> size(6, 1);
for (int i = 4; i >= 1; i--) {
    int u = order[i];
    size[parent[u]] += size[u];
}
cout << size[2] << " " << size[1];`,'3 5'),
 '循环停在 i=1，让根保留总数，不再向上送。即使树是一条很长的链，也不需要深层递归。|Stop after i=1. The root keeps the final sum and never sends it upward. Even a long chain needs no deep recursion.',
 K(`vector<int> sz(n + 1, 1);
for (int i = n - 1; i >= 1; i--) {
    int u = order[i];
    sz[parent[u]] += sz[u];
}`,'按发现序倒序遍历（跳过根），每个节点将子树大小累加到父节点。|Walk discovery order backward (skipping the root) to accumulate each subtree size into its parent.'))
],Q('每个顶点先记下本地人数。从叶子向上，每个点把当前总数加给父节点。每个点最后记下的是什么？|Each vertex starts with its local population. Working up from the leaves, add each total to its parent. What does each vertex now hold?', ['子树的总人数|Total population of its subtree','离根的距离|Distance to the root'],0,'相加的区域不变，只有每个点的贡献变了。|The regions summed are unchanged. Only each vertex’s contribution changes.'),'branches');
D('branches','断开一条线|Cut one link','n 个站由一棵树连接。恰好移除一条边，留下两组。求两组站数之差的绝对值最小可以是多少。|A tree connects n stations. Remove exactly one edge to form two groups. Minimize the absolute difference between their sizes.',
 '- 第 1 行读入 n（2 ≤ n ≤ 200000）。\n- 接下来 n−1 行每行两个相连站的编号（1 到 n）。\n- 输出切去一条边后两组站数之差的最小绝对值。|- Line 1: n (2 ≤ n ≤ 200,000).\n- Next n−1 lines: two connected station IDs from 1 to n.\n- Output: the minimum absolute difference between the two group sizes.',
 [['5\n1 2\n1 3\n2 4\n2 5',1],['2\n1 2',0],['4\n1 2\n2 3\n3 4',0],['6\n2 1\n2 3\n2 4\n5 2\n6 2',4],['7\n1 2\n1 3\n2 4\n2 5\n3 6\n3 7',1]],
 ['任选 1 为根后，每条边都对应唯一一个非根节点 u 的父边；删去该边后，其中一侧恰好是 u 的子树。|Root the tree at 1 so every edge corresponds to the parent edge of a unique non-root vertex u; cutting it separates u’s subtree as one side.','先建立父节点与发现序，再倒序累加子树大小 `s`；两侧差值为 `abs(s - (n - s))`，对每个非根节点取最小值。|Build `parent` and discovery `order`, then accumulate subtree sizes `s` backward; take the minimum of `abs(s - (n - s))` over all non-root vertices.'],
 '以 1 为根。每条边都唯一对应它较远的端点 u。切掉这条边，下面一组恰好是 u 的子树。\n\n倒序累加子树大小 s，顺便比较 `abs(s - (n - s))`。`abs` 取绝对值。根没有父边，不能作为切点。\n\n正着发现顶点，倒着加一次，每条边都考虑到了。用时和空间均为 O(n)。|Root at 1. Each edge corresponds uniquely to its endpoint u farther from the root. Removing that edge separates exactly the subtree of u.\n\nAccumulate subtree sizes s backward and minimize `abs(s - (n - s))`. The function `abs` gives absolute value. Skip the root, which has no parent edge.\n\nOne forward discovery pass and one backward pass consider every edge. Time and space O(n).',
 `int n;
cin >> n;
vector<vector<int>> adj(n+1);
for (int i = 1; i < n; i++) {
    int a, b;
    cin >> a >> b;
    adj[a].push_back(b);
    adj[b].push_back(a);
}
`+rootOrder+`
vector<int> size(n+1, 1);
int answer = n;
for (int i = n-1; i >= 1; i--) {
    int u = order[i];
    answer = min(answer, abs(size[u] - (n-size[u])));
    size[parent[u]] += size[u];
}
cout << answer;`,{sample:'断开边 `1–2` 后分为 `{1, 3}`（2 站）和 `{2, 4, 5}`（3 站），大小之差为 `3 − 2 = 1`，是最小可能值。|Cutting edge `1–2` splits the tree into `{1, 3}` (size 2) and `{2, 4, 5}` (size 3), giving minimum difference `3 − 2 = 1`.'});

L('17.3','当边也带有数值|When edges carry values',[
 S('路上的最小值|The smallest value on a path',
 '道路旁标着 8、3、6，表示各段的限重。整条路允许通过的最大重量由最小的 3 决定，因此重 4 的车无法走完全程。\n\n给定限重要求 k 时，“沿途最小值至少是 k”等价于“沿途每条边的数值都至少是 k”。|A route has weight limits 8, 3 and 6. The smallest limit, 3, sets the maximum weight for the whole route, so a vehicle weighing 4 cannot complete it.\n\nFor a requirement k, “the minimum on the path is at least k” is equivalent to “every edge on the path has value at least k.”',
 T(['要求|Required','可走的边|Allowed edges','能否走完全程|Passable'],[[4,'8, 6','否|No'],[3,'8, 3, 6','是|Yes']])) ,
 S('为某一个问题临时忽略一些边|Temporarily ignore edges for one query',
 '邻接表中的每一项改为 (邻居,数值)。遍历时只走满足要求的边，保留原图，供下一次不同的询问使用。|Each adjacency entry now holds (neighbor, value). Traverse only edges meeting the requirement, keeping the original graph for the next query.',
 X(`vector<pair<int,int>> neighbors = {
    {2,8}, {3,3}, {4,6}
};
int k = 4;
for (auto [v, limit] : neighbors) {
    if (limit >= k) cout << v << " ";
}`,'2 4'),
 '若 n 和询问数都至多 5000，逐个询问遍历树，最多约 2500 万次顶点访问。两个上限都变成 20 万时就应另想办法。|With at most 5000 vertices and 5000 queries, one tree traversal per query visits at most about 25 million vertices. At 200000 each, this approach needs rethinking.',
 K(`vector<vector<pair<int, int>>> adj(n + 1);
for (auto [v, w] : adj[u]) {
    if (!seen[v] && w >= k) { /* visit v */ }
}`,'带权图在邻接表中存 `{邻居, 权值}`，遍历时用 `auto [v, w]` 过滤边权。|Store `{neighbor, weight}` in `adj` and filter edges with `auto [v, w]` during traversal.'))
],Q('边值 8、3、6，要求至少 3。能通过值为 3 的边吗？|With values 8, 3, 6 and a minimum of 3, can we cross the edge of value 3?', ['不能|No','能|Yes'],1,'这里允许相等。|Equality is allowed.'),'mootube');
D('mootube','MooTube','n 个视频之间有 n−1 条带相关度的连接，形成一棵树。两个视频的相关度等于唯一路径上最小的边值。每次给出 k、v，求除 v 本身之外有几个视频和 v 的相关度至少为 k。|A tree of n videos has n−1 connections with relevance values. The relevance between two videos is the minimum edge value on their unique path. For each k and v, count the other videos with relevance at least k to v.',
 '- 第 1 行读入 n、q（1 ≤ n, q ≤ 5000）。\n- 接下来 n−1 行每行 a、b、r，连接视频 a 和 b，相关度为 r（1 ≤ r ≤ 10⁹）。\n- 接下来 q 行每行 k、v（1 ≤ k ≤ 10⁹，1 ≤ v ≤ n）。\n- 每行输出一个答案；原题文件为 `mootube.in`、`mootube.out`。|- Line 1: n and q (1 ≤ n, q ≤ 5000).\n- Next n−1 lines: a, b, r giving an edge of relevance r (1 ≤ r ≤ 10⁹).\n- Next q lines: k and v (1 ≤ k ≤ 10⁹, 1 ≤ v ≤ n).\n- Output one count per line. Archived files: `mootube.in`, `mootube.out`.',
 [['5 3\n1 2 7\n2 3 4\n2 4 6\n4 5 3\n4 1\n7 1\n5 5','3\n1\n0'],['1 1\n1 1',0],['2 2\n1 2 8\n8 2\n9 1','1\n0'],['4 2\n1 2 1\n2 3 1\n3 4 1\n1 2\n1 4','3\n3'],['3 1\n1 3 2\n2 3 3\n3 2',1]],
 ['路径最小值至少为 k 等价于路径上每条边的相关度都至少为 k，因此所有小于 k 的边都可以直接忽略。|A path minimum of at least k means every edge on that path has relevance at least k, so all edges below k can be ignored.','每次询问从 v 开始做 DFS 或 BFS，只沿 `r >= k` 的边扩展；将起点 v 标为已访问但不计入答案，只统计新到达的其他视频。|For each query, run DFS or BFS from v traversing only edges with `r >= k`; mark v visited initially and count only the other reached vertices.'],
 '固定一次询问。删去所有小于 k 的边。若某视频仍能从 v 到达，树上唯一的路径全都合格；若不能，路径必经过被删的边。\n\n因此做一次搜索即可。把起点标为已见，只有发现新顶点时才加一。每次询问独立初始化。总时间 O(nq)，额外空间 O(n)。|For one query, drop edges below k. If a video is still reachable, the unique path from v consists of qualifying edges. Otherwise that path must use a removed edge.\n\nSearch once. Mark the starting vertex and count only newly reached vertices. Initialize fresh state for each query. Total time O(nq), extra space O(n).',
 r`int n, q;
cin >> n >> q;
vector<vector<pair<int,int>>> adj(n+1);
for (int i = 1; i < n; i++) {
    int a, b, r;
    cin >> a >> b >> r;
    adj[a].push_back({b,r});
    adj[b].push_back({a,r});
}
for (int i = 0; i < q; i++) {
    int k, s;
    cin >> k >> s;
    vector<int> seen(n+1), todo = {s};
    seen[s] = 1;
    int count = 0;
    while (!todo.empty()) {
        int u = todo.back();
        todo.pop_back();
        for (auto [v,r] : adj[u]) {
            if (!seen[v] && r >= k) {
                seen[v] = 1;
                count++;
                todo.push_back(v);
            }
        }
    }
    cout << count << "\n";
}`,{syntax:X(`vector<pair<int,int>> a = {{2,4}, {1,5}};
for (auto [u,v] : a) cout << u + v << " ";`,'6 6',''),official:788,season:'2018 年 1 月|January 2018',sample:'从视频 1 出发，只走权值 ≥ 4 的边可达 2、3、4（共 3 个）；要求 ≥ 7 时只可达 2（1 个）；从视频 5 出发连第一条边权 3 都小于 5（0 个）。|From video 1, edges ≥ 4 reach 2, 3, 4 (3 videos) and edges ≥ 7 reach only 2 (1 video); from video 5, its only edge has weight 3 < 5 (0 videos).'});

L('17.4','每个点只有一个去处|One outgoing edge per vertex',[
 S('函数图沿出边走必会进入环|Following arrows in a functional graph reaches a cycle',
 '假设每个顶点都恰好选定**唯一一个**去处，记作 `to[u]`（例如每个人固定把消息传给下一个人）。这种每点恰有一条出边的有向图叫**函数图（functional graph）**。\n\n因为顶点总数有限且每一步都有出边，沿 `to[u]` 一直走下去必定会在某个点第一次重复，进入一个环。|Suppose every vertex has **exactly one** outgoing destination `to[u]` (for example, each person always passes a message to one fixed recipient). A directed graph with outdegree 1 at every vertex is a **functional graph**.\n\nBecause there are finitely many vertices and always a next step, following `to[u]` must eventually repeat a vertex and enter a cycle.',
 W(['步数|Steps',0,1,2,3,4,5],[['所在位置|Vertex',1,2,3,4,3,4]]),
 '第一次重复的点是 3。这个例子中，3 和 4 在环上，1 和 2 只负责通向环。|The first repeated vertex is 3. Here 3 and 4 are on the cycle. The route through 1 and 2 only leads into it.',
 K(`// vis[u]: 0 = unvisited, 1 = on stack, 2 = done
int u = start;
while (vis[u] == 0) { vis[u] = 1; u = to[u]; }
// If vis[u] == 1, u is the entry of a newly found cycle`,'三态 `vis`（0 未访问、1 在当前路径上、2 已处理完）可在线性时间内识别首次重复的环入口。|Three-state `vis` (0 unvisited, 1 on stack, 2 done) identifies the entry of a newly found cycle in linear time.')),
 S('入度为 0 的点不在任何环上|Vertices with indegree zero cannot lie on a cycle',
 '环上的每个点都有前一个点指向它。所以入度为 0 的点不可能在环上。移除它，目标点的入度就减 1。新的 0 可以继续移除。|Every cycle vertex has a predecessor on the cycle. A vertex with no incoming edge therefore cannot lie on a cycle. Remove it and decrease its destination’s indegree by one. Remove any new zeros too.',
 W(['移除|Remove','入度 1,2,3,4|Indegrees 1,2,3,4','下一个 0|Next zero'],[['—','0 1 2 1',1],[1,'— 0 2 1',2],[2,'— — 1 1','无|None']]),
 '结束时，留下的点各有一条出边，入度都至少是 1。入度总和等于边数，也等于点数，因此每个入度都正好为 1。剩下的一定是互不相交的环。|At the end, each remaining vertex has one outgoing edge and at least one incoming edge. Total indegree equals the edge count and hence the vertex count. Each indegree must be exactly one. Only disjoint cycles remain.'),
 S('用队列记录刚变成 0 的点|Queue the new zeros',
 '先统计全部入度，将开始时的 0 都放进队列。每删一个点，只会影响它指向的那一个点。|Compute indegrees and queue every initial zero. Removing a vertex affects only its own destination.',
 X(`vector<int> to = {0, 2, 3, 4, 3};
vector<int> deg(5);
queue<int> q;
for (int u = 1; u <= 4; u++) deg[to[u]]++;
for (int u = 1; u <= 4; u++) {
    if (deg[u] == 0) q.push(u);
}
while (!q.empty()) {
    int v = to[q.front()];
    q.pop();
    deg[v]--;
    if (deg[v] == 0) q.push(v);
}
for (int u = 1; u <= 4; u++) {
    if (deg[u] > 0) cout << u << " ";
}`,'3 4'),'',
 K(`for (int u = 1; u <= n; u++) if (deg[u] == 0) q.push(u);
while (!q.empty()) {
    int v = to[q.front()]; q.pop();
    if (--deg[v] == 0) q.push(v);
} // Remaining vertices with deg[u] > 0 form all cycles`,'反复剥离入度为 0 的顶点后，剩余 `deg[u] > 0` 的顶点恰好组成所有互不相交的环。|Repeatedly peeling indegree-zero vertices leaves `deg[u] > 0` on exactly the disjoint cycles.'))
],Q('点 u 指向自己，没有别人指向它。初始入度是多少？|Vertex u points to itself and nobody else points to it. What is its initial indegree?', ['0','1','2'],1,'自己的一条箭头也会计入。它形成长度 1 的环。|Its own arrow counts. This is a cycle of length one.'));

L('17.5','把一个顺序要求画成箭头|Turn an ordering requirement into an arrow',[
 S('用有向边表示先后依赖|Represent ordering requirements as directed edges',
 '当题目要求“对象 A 必须排在对象 B 之前”时（例如拜访别人前对方得还在家，或先修课必须先上），画一条有向边 `A → B` 表示这个先后约束。能否把所有对象排成一列，让每条箭头都从前指向后？先试着排列 `A → B`、`B → C`、`C → A`：|When a problem requires “A must come before B” (such as visiting a host before they leave, or finishing a prerequisite first), draw a directed edge `A → B`. Can you line up all items so every arrow points forward? Try ordering `A → B`, `B → C`, and `C → A`:',
 T(['顺序|Order','没满足的要求|Unmet requirement'],[['A B C','C → A'],['B C A','A → B'],['C A B','B → C']]),
 '沿环的要求全部满足，就得让 A 排在自己前面。至少要放弃一个要求。|Satisfying the entire cycle would require A to precede itself. At least one requirement must be given up.'),
 S('无环有向图一定存在拓扑序|Every acyclic directed graph has a topological order',
 '没有入边的点没有必须排在它前面的人，可以最先安排。安排完就删除它的出边。在没有环的有限图中，一定有这样的点：否则一直反向沿入边走会重复，形成环。\n\n这种让每条箭头都从前指向后的排列叫**拓扑序**。|A vertex with no incoming edge has no one required before it. Place it first and remove its outgoing edges. A finite nonempty graph without cycles always has such a vertex: otherwise we could follow incoming edges backward until a cycle appeared.\n\nAn order in which every arrow points forward is a **topological order**.',
 X(`vector<int> value = {8, 3, 6};
int smallest = value[0];
for (int x : value) smallest = min(smallest, x);
cout << smallest;`,3),
 '下一题中，不同要求的价值不同。先自己判断冲突时应该放弃什么，再试着证明保留的要求都能满足。|In the next problem the requirements have different values. Decide what to give up in a conflict, then prove you can satisfy everything you kept.',
 K(`// Kahn's topological sort (DAG)
queue<int> q;
for (int u = 1; u <= n; u++) if (indeg[u] == 0) q.push(u);
vector<int> topo;
while (!q.empty()) {
    int u = q.front(); q.pop();
    topo.push_back(u);
    for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
}`,'每次弹出入度为 0 的顶点并删除其出边；若最终 `topo.size() == n`，则全图无环且 `topo` 为合法拓扑序。|Pop indegree-0 vertices and decrement neighbors; if `topo.size() == n` at the end, the graph is acyclic and `topo` is a valid topological order.'))
],Q('两个互不相交的环，至少要放弃几条要求？|For two disjoint cycles, how many requirements must be dropped at a minimum?', ['1','2','所有要求|All of them'],1,'每个环都得至少断开一处。|Each cycle needs its own break.'),'visits-silver');
D('visits-silver','Visits','每头牛从自己的农场出发。你把所有牛排成一个顺序，每头牛轮到一次。轮到牛 i 时，如果牛 aᵢ 还在家，牛 i 就出发去拜访它，获得 vᵢ 点快乐。如果牛 aᵢ 已经离开，牛 i 就留在家中，获得 0 点快乐。\n\n离开的牛不会回来。留在家里的牛仍能接待后来者。求最大的快乐总和。|All cows start at home. Choose an order in which each cow takes one turn. On cow i’s turn, if cow aᵢ is still home, i leaves to visit her and earns vᵢ happiness. If aᵢ has already left, i stays home and earns zero.\n\nCows that leave never return. A cow that stays home can still receive later visitors. Maximize the total happiness.',
 '- 第 1 行读入 n（2 ≤ n ≤ 100000）。\n- 接下来 n 行，第 i 行给出 `aᵢ`、`vᵢ`（1 ≤ aᵢ ≤ n，aᵢ ≠ i，0 ≤ vᵢ ≤ 10⁹）。\n- 输出最大快乐总和。|- Line 1: n (2 ≤ n ≤ 100,000).\n- Next n lines: `aᵢ` and `vᵢ` for cow i (1 ≤ aᵢ ≤ n, aᵢ ≠ i, 0 ≤ vᵢ ≤ 10⁹).\n- Output: the maximum total happiness.',
 [['4\n2 8\n3 3\n1 6\n3 2',16],['2\n2 10\n1 10',10],['4\n2 1\n1 4\n4 7\n3 3',11],['5\n2 1\n3 2\n4 4\n5 8\n4 8',15],['4\n2 1000000000\n3 1000000000\n4 1000000000\n1 1000000000',3000000000],['3\n2 0\n1 8\n1 3',11],['2\n2 0\n1 0',0]],
 ['从每头牛 i 向 `a[i]` 连一条有向边形成函数图；在任意环中，最后轮到的牛必定扑空，因此每个环至少要放弃一条边。|Draw a directed edge from each cow i to `a[i]` to form a functional graph; on every cycle the last cow to move always finds her host gone, so each cycle must drop at least one edge.', '用队列剥离所有入度为 0 的点后，剩下的全是互不相交的环；沿每个环走一圈找出最小 `v[u]`，从 `long long` 总和中减去即可。|Peel all indegree-zero vertices with a queue to leave only disjoint cycles; walk each cycle to find its minimum `v[u]` and subtract it from the `long long` total.'],
 '**先看两头互相拜访的牛。** 第一头成功出发，第二头扑空，留在家里。后来者仍然能拜访第二头。因此，排在主人之前能保证访问成功，排在主人之后也有可能成功。\n\n**每个环都必然损失一次。** 假设环上每头牛都能成功出发。轮到环中最后一头时，它的主人也在这个环中，已经离开了。矛盾。每个环至少损失环上最小的一项。不同环没有公共点，所以从总和减去每个环的最小值，就是一个上界。\n\n**拓扑序可以达到这个上界。** 从 i 画箭头指向 aᵢ，表示希望把 i 排在主人之前。每个环去掉价值最小的一条箭头后，剩下的图没有环。按拓扑序安排，所有保留的箭头都能保证访问成功，因此上界可以达到。\n\n**用入度剥离找出所有环。** 先从总和开始。反复移去没有入边的点，它们不在环上。剩下的点都有一条出边，且至少有一条入边。入边总数和出边总数相同，因此每点恰有一条入边，只剩互不相交的环。沿各环走一圈，标记访问并减去一个最小值。时间和空间都是 O(n)。|**Try two cows who want to visit each other.** The first leaves. The second cannot visit and stays home. Later cows can still visit the second cow. Going before a host guarantees success, but going later can sometimes work too.\n\n**Every cycle must lose one visit.** Suppose every cow on a cycle succeeds. When the last one on the cycle takes her turn, her host is also on the cycle and has already left. That is impossible. Each cycle loses at least its smallest value. Cycles are disjoint, so subtracting each minimum from the total gives an upper bound.\n\n**A topological order reaches this bound.** Draw an arrow from i to aᵢ to request that i go before her host. Remove a least valuable arrow from each cycle. The remaining graph has no cycle. A topological order puts every remaining visitor before her host, guaranteeing every retained reward. This reaches the bound.\n\n**Find the cycles.** Start with the sum of all rewards. Repeatedly remove vertices with no incoming edges. They cannot be on cycles. Each remaining vertex has one outgoing edge and at least one incoming edge. The two totals agree, so each vertex has exactly one incoming edge. Only disjoint cycles remain. Walk each once, marking vertices and subtracting one minimum. Time and space are O(n).',
 `int n;
cin >> n;
vector<int> to(n+1), value(n+1), deg(n+1);
long long total = 0;
for (int u = 1; u <= n; u++) {
    cin >> to[u] >> value[u];
    total += value[u];
    deg[to[u]]++;
}
queue<int> q;
for (int u = 1; u <= n; u++) {
    if (deg[u] == 0) q.push(u);
}
while (!q.empty()) {
    int v = to[q.front()];
    q.pop();
    deg[v]--;
    if (deg[v] == 0) q.push(v);
}
for (int s = 1; s <= n; s++) {
    if (deg[s] > 0) {
        int smallest = value[s], u = s;
        while (deg[u] > 0) {
            smallest = min(smallest, value[u]);
            deg[u] = 0;
            u = to[u];
        }
        total -= smallest;
    }
}
cout << total;`,{syntax:X(`vector<int> a = {0, 4, 1};
int i = 2;
cout << a[a[i]];`,4,''),official:1230,season:'2022 年美国公开赛|2022 US Open',sample:'按顺序 `4 → 3 → 1 → 2`：牛 4 拜访 3（+2）、牛 3 拜访 1（+6）、牛 1 拜访 2（+8），最后牛 2 的目标 3 已离开（+0），总计 `2 + 6 + 8 = 16`。|In order `4 → 3 → 1 → 2`: cow 4 visits 3 (+2), cow 3 visits 1 (+6), cow 1 visits 2 (+8), and cow 2 finds 3 gone (+0), totaling `16`.'});
