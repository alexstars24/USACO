import {L,S,Q,T,W,X,D} from './cpp-model.js';
const r=String.raw;
const roads=`int n, m;
cin >> n >> m;
vector<vector<int>> adj(n+1);
for (int i = 0; i < m; i++) {
    int a, b;
    cin >> a >> b;
    adj[a].push_back(b);
    adj[b].push_back(a);
}`;

L('16.1','从道路清单得到邻居|From roads to neighbors',[
 S('站在 2 号镇，能直接去哪？|Where can you go directly from town 2?',
 '有 4 个镇。双向道路是 1–2、1–3、2–3。如果每到一个镇都重读整张清单，会重复检查很多无关道路。\n\n把镇当作**顶点**，道路当作**边**。这些顶点和边组成一个**图**。为每个顶点列出一步能到的邻居，这些列表合起来就是**邻接表**。|Four towns have two-way roads 1–2, 1–3 and 2–3. Reading the entire list at every town would check many unrelated roads again.\n\nA town is a **vertex**. A road is an **edge**. Together they form a **graph**. List the neighbors reachable in one step from each vertex. These lists form an **adjacency list**.',
 T(['镇|Town','邻居|Neighbors'],[[1,'2, 3'],[2,'1, 3'],[3,'1, 2'],[4,'无|None']])),
 S('每个镇有自己的向量|Give each town its own vector',
 '用一个外层向量装这些列表。`adj[2]` 本身就是一个向量。为方便使用题目编号，预留不用的第 0 项。|An outer vector holds the lists. `adj[2]` is itself a vector. Leave index 0 unused so town numbers match the input.',
 X(roads+'\nfor (int v : adj[2]) cout << v << " ";','1 3','4 3\n1 2\n1 3\n2 3'),
 '双向道路要各加一次。单向道路 a → b 只把 b 写进 `adj[a]`。有 n 个顶点、m 条双向边时，一共有 n 张表和 2m 个邻居记录，空间 O(n+m)。|Add a two-way road in both directions. For a one-way a → b, add b only to `adj[a]`. With n vertices and m undirected edges there are n lists and 2m neighbor entries, using O(n+m) space.')
],Q('只有道路 2 → 3。`adj[3]` 里应该有 2 吗？|There is only a road 2 → 3. Should `adj[3]` include 2?', ['有|Yes','没有|No'],1,'邻居表记录从这里出发能走到哪里。|The list records where one can go from here.'),'inbox');
D('inbox','直接收件人|Direct recipients','n 个人发送了 m 条单向消息。每条消息只有一个发件人和收件人。对每个人统计收到和发出的消息各有多少条。重复消息分别计数。|There are n people and m one-way messages. Each message has one sender and one recipient. Count the messages received and sent by each person, including repetitions.',
 '第一行 n、m（1 ≤ n ≤ 100000，0 ≤ m ≤ 200000）。接着 m 行，每行给发件人和收件人编号（1 到 n）。按编号顺序每人一行，先输出收到数，再输出发出数。|Read n, m (1 ≤ n ≤ 100000, 0 ≤ m ≤ 200000), then m lines of sender and receiver IDs (1 to n). Print one line per person in order, received count before sent count.',
 [['3 3\n1 2\n1 3\n2 3','0 2\n1 1\n2 0'],['2 0','0 0\n0 0'],['2 2\n2 1\n2 1','2 0\n0 2'],['1 2\n1 1\n1 1','2 2']],
 ['每条消息会改变哪两个计数？|Which two counts change for one message?','只问数目时，一定要存完整的邻居表吗？|Do we need a full adjacency list to answer counts alone?'],
 '把 a 到 b 看成一条有方向的边。发件人 a 的出边数加 1，收件人 b 的入边数加 1。它们分别叫出度和入度。\n\n只需两列计数器。没发过消息的人也要打印。时间 O(n+m)，空间 O(n)。|Treat a to b as a directed edge. Increase the number of outgoing edges at a and incoming edges at b. These counts are called the outdegree and indegree.\n\nWe need only two vectors of counts. Print people who sent nothing too. Time O(n+m), space O(n).',
 r`int n, m;
cin >> n >> m;
vector<int> received(n+1), sent(n+1);
for (int i = 0; i < m; i++) {
    int a, b;
    cin >> a >> b;
    sent[a]++;
    received[b]++;
}
for (int i = 1; i <= n; i++) cout << received[i] << " " << sent[i] << "\n";`);

L('16.2','沿道路寻找所有能到达的镇|Reach every possible town',[
 S('还需要检查哪些镇？|Which towns still need checking?',
 '从 1 出发，遇到新镇就记下，稍后检查它的邻居。每次优先取最后记下的镇。这样会先沿一条路向深处找，这种搜索叫**深度优先搜索**，简称 DFS。\n\n用三个镇做例子，1、2、3 互相有路。第 4 个镇独立。|Start at 1. When you discover a town, put it aside to check its neighbors later. Always take the most recently added town first. This explores deeper along a route and is a form of **depth-first search**, or DFS.\n\nSuppose 1, 2 and 3 all have roads to one another. Town 4 stands alone.',
 W(['取出|Take','新发现|New','待检查，右端先取|Pending, last first'],[['—',1,'1'],[1,'2, 3','2, 3'],[3,'—','2'],[2,'—','空|Empty']]),
 '3 找到 2 时，2 已经在等待。发现时立即标记，就不会重复加入。|By the time 3 sees 2, town 2 is already waiting. Mark a town when discovered so you never add it twice.'),
 S('用向量当栈|Use a vector as a stack',
 '最后放入、最先取出的结构叫**栈**。`back()` 读取最后一项，`pop_back()` 将它删除。先保存它的值，再删除。`empty()` 检查是否为空。|A **stack** removes the last item added. `back()` reads the last item and `pop_back()` removes it. Save the value before removing it. `empty()` tests whether anything remains.',
 X(`vector<int> todo = {2, 3};
while (!todo.empty()) {
    int u = todo.back();
    todo.pop_back();
    cout << u << " ";
}`,'3 2')),
 S('只把未发现的邻居放进去|Add only undiscovered neighbors',
 '这里下标 0 的邻居表留空。`seen[v]` 为 1 表示 v 已被发现。先自己推一遍 3 的两个邻居会发生什么。|The list at index 0 is unused. `seen[v]` equals 1 once v has been discovered. Predict what happens at the two neighbors of 3.',
 X(`vector<vector<int>> adj = {
    {}, {2,3}, {1,3}, {1,2}, {}
};
vector<int> seen(5);
vector<int> todo = {1};
seen[1] = 1;
while (!todo.empty()) {
    int u = todo.back();
    todo.pop_back();
    cout << u << " ";
    for (int v : adj[u]) {
        if (!seen[v]) {
            seen[v] = 1;
            todo.push_back(v);
        }
    }
}`,'1 3 2'),
 '若仍有可达的镇没被发现，沿一条通往它的路找出第一个遗漏的镇。它的前一站已经被发现。检查前一站的邻居时一定会发现这个镇，因此不可能遗漏。每个镇至多入栈一次，总时间 O(n+m)。|Suppose a reachable town were missed. Follow a road sequence to it. The first missed town has a discovered predecessor. Processing that predecessor would have found the town, a contradiction. Each town enters the stack at most once. Total time O(n+m).')
],Q('刚把 v 加入待处理的栈。现在 `seen[v]` 应是多少？|You just put v on the stack. What should `seen[v]` be?', ['0','1'],1,'等待中的顶点也是已发现的顶点。|A waiting vertex has already been discovered.'));

L('16.3','找到彼此隔开的区域|Find separate groups',[
 S('换一个还没见过的起点|Start again at an unseen vertex',
 '双向图中，能互相到达的一整组顶点称为一个**连通分量**。从任何一个成员出发，刚才的搜索恰好找到整组。\n\n现在有 6 个镇，道路为 1–2、2–4、3–5。先预测需要几次搜索。|In an undirected graph, a complete group of mutually reachable vertices is a **connected component**. Starting at any member, our search finds exactly its group.\n\nSix towns have roads 1–2, 2–4 and 3–5. Predict how many searches you will need.',
 W(['新起点|New start','找到的镇|Towns found','累计组数|Groups so far'],[[1,'1, 2, 4',1],[3,'3, 5',2],[6,'6',3]]),
 '同一个 `seen` 一直留着，不能每次都清空。一个没有道路的镇自己构成一个分量。|Keep the same `seen` throughout. A town with no roads forms its own component.'),
 S('把一次搜索写成函数|Make one search a function',
 '调用 `visit` 时传入共享的 `seen`。`&` 让函数里的标记保留到下一次调用。邻接表只读，用 `const`。|Pass the shared `seen` to `visit`. The reference `&` keeps its changes for the next call. The adjacency list is read-only, so use `const`.',
 X(`vector<vector<int>> adj = {{}, {2}, {1}, {}};
vector<int> seen(4);
for (int u = 1; u <= 3; u++) {
    if (!seen[u]) {
        cout << u << " ";
        visit(u, adj, seen);
    }
}`,'1 3','',`void visit(int s, const vector<vector<int>>& adj,
           vector<int>& seen) {
    vector<int> todo = {s};
    seen[s] = 1;
    while (!todo.empty()) {
        int u = todo.back();
        todo.pop_back();
        for (int v : adj[u]) {
            if (!seen[v]) {
                seen[v] = 1;
                todo.push_back(v);
            }
        }
    }
}`),
 '虽然外层循环看起来又套了搜索，每个顶点仍然只处理一次，总时间仍是 O(n+m)。|Despite the search inside a loop, we process each vertex just once overall. Total time is still O(n+m).')
],Q('有 5 个镇，只有一条双向边 2–4。有几个连通分量？|Five towns have only one two-way road, 2–4. How many components?', ['1','3','4'],2,'2 和 4 一组，其他三个各自一组。|Towns 2 and 4 form one group. The other three each form their own.'),'connect');
D('connect','新增道路|New roads','给定 n 个镇和 m 条双向道路。允许任意两镇间新建道路。最少增加几条，才能让任意两镇互相到达？|There are n towns and m undirected roads. A new road may join any two towns. Find the fewest additions needed so every pair can reach one another.',
 '第一行 n、m（1 ≤ n ≤ 200000，0 ≤ m ≤ 200000）。接着 m 行各给两个不同镇的编号（1 到 n）。输出最少条数。|Read n and m (1 ≤ n ≤ 200000, 0 ≤ m ≤ 200000), then m lines each giving two different town numbers (1 to n). Print the minimum number of new roads.',
 [['6 3\n1 2\n2 4\n3 5',2],['1 0',0],['5 0',4],['3 3\n1 2\n2 3\n3 1',0],['5 4\n1 2\n2 3\n3 1\n4 5',1]],
 ['先忽略每个连通分量内部的道路。|Ignore the roads inside each connected component.','新建一条路，最多让分量数减少多少？能一直做到吗？|How much can one new road reduce the component count? Can you always achieve that reduction?'],
 '每遇到未访问的镇就开始一次搜索并增加分量数。记最后的数量为 c。\n\n一条路至多合并两个分量，所以至少要 c−1 条。选第一组中的任意一个镇，向其余每组各连一条，正好 c−1 条。\n\n邻接表和遍历都只需 O(n+m) 时间和空间。|Start a search at each unseen town and count these starts. Let the final count be c.\n\nOne road joins at most two components, so we need at least c−1. Connect any town in the first group to one town in every other group. This uses exactly c−1 roads.\n\nThe adjacency list and traversal take O(n+m) time and space.',
 roads+`
vector<int> seen(n+1);
int groups = 0;
for (int s = 1; s <= n; s++) {
    if (!seen[s]) {
        groups++;
        vector<int> todo = {s};
        seen[s] = 1;
        while (!todo.empty()) {
            int u = todo.back();
            todo.pop_back();
            for (int v : adj[u]) {
                if (!seen[v]) {
                    seen[v] = 1;
                    todo.push_back(v);
                }
            }
        }
    }
}
cout << groups - 1;`);

L('16.4','最少经过几条边？|What is the fewest number of edges?',[
 S('先走一步，再走两步|One step before two',
 '从 1 到 4 有两条路：1–2–3–4 和 1–5–4。沿一条路走到底可能先走三步。要保证步数最少，可以先检查所有一步能到的镇，再检查两步能到的。这个顺序叫**广度优先搜索**，简称 BFS。|From 1 to 4, routes include 1–2–3–4 and 1–5–4. Following one route deeply might take three steps first. To minimize steps, check all towns one step away before any two steps away. This order is **breadth-first search**, or BFS.',
 W(['处理|Process','新发现|New','等待队列|Waiting'],[[1,'2, 5','2, 5'],[2,'3','5, 3'],[5,'4','3, 4'],[3,'—','4'],[4,'—','空|Empty']])),
 S('先放入，先取出|First in, first out',
 '这种按加入顺序处理的结构叫**队列**。`queue<int>` 用 `push` 排到末尾，`front` 读取队首，`pop` 移除队首。|A **queue** processes items in arrival order. In `queue<int>`, `push` adds at the back, `front` reads the first item, and `pop` removes it.',
 X(`queue<int> q;
q.push(2);
q.push(5);
cout << q.front() << " ";
q.pop();
q.push(3);
cout << q.front();`,'2 5')),
 S('第一次到达就是最短距离|First discovery gives the shortest distance',
 '用 −1 表示还未发现。起点距离为 0。处理距离 d 的点时，新邻居得到 d+1。若有更短的路，它的前一个点就应当更早出队，我们早就发现它了。|Use −1 for unseen and 0 at the start. Processing a vertex at distance d gives new neighbors distance d+1. A shorter path would have a predecessor removed from the queue earlier, discovering that neighbor already.',
 X(`vector<vector<int>> adj = {
    {}, {2,5}, {1,3}, {2,4}, {3,5}, {1,4}
};
vector<int> dist(6, -1);
queue<int> q;
q.push(1);
dist[1] = 0;
while (!q.empty()) {
    int u = q.front();
    q.pop();
    for (int v : adj[u]) {
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.push(v);
        }
    }
}
cout << dist[4];`,2),
 '每条边的代价相同时，最少步数才等价于最小代价。若道路用时不同，不能直接这样求最短时间。|Fewest steps means least cost when every edge has the same cost. This procedure cannot directly minimize travel time if roads take different times.')
],Q('两条路：一条 1 步用时 8，另一条 2 步各用时 1。BFS 按边数会选哪条？|One route takes one step of cost 8. Another takes two steps of cost 1 each. What does BFS by edge count prefer?', ['一步|One step','两步|Two steps'],0,'BFS 在这里最小化步数，不知道每条边的用时。|BFS minimizes step count here and has no information about travel times.'),'multi-source');
D('multi-source','同时出发|Simultaneous starts','一些镇在第 0 分钟同时收到通知。此后每过一分钟，已经收到的镇会把通知送到所有直接相连的镇。求每座镇第一次收到的分钟数；收不到则记 −1。|Some towns receive a message at minute 0. Each minute, every informed town sends it along every adjacent road. Find each town’s first arrival time, or −1 if unreachable.',
 '第一行 n、m、k（1 ≤ k ≤ n ≤ 200000，0 ≤ m ≤ 200000）。第二行 k 个不同的起点编号。接着 m 行双向道路，每行两个编号，范围 1 至 n。按编号顺序输出 n 个整数。|Read n, m, k (1 ≤ k ≤ n ≤ 200000, 0 ≤ m ≤ 200000). The next line lists k distinct starting towns. Then m lines give pairs of towns on undirected roads. Town numbers range from 1 to n. Print n integers in town order.',
 [['6 4 2\n1 5\n1 2\n2 3\n3 4\n4 5','0 1 2 1 0 -1'],['1 0 1\n1',0],['4 1 1\n4\n2 3','-1 -1 -1 0'],['3 3 2\n1 2\n1 2\n2 3\n1 3','0 0 1'],['4 3 1\n3\n1 2\n2 3\n3 4','2 1 0 1']],
 ['第 0 层有多少个顶点？|How many vertices belong to layer zero?','能在第一次出队前就把所有起点放入同一队列吗？|Can all starting towns enter one queue before you process the first town?'],
 '把所有起点的距离设为 0 并入队。接下来照常 BFS，仍然按到达时间分层。\n\n第一次发现某个镇，说明当前的起点之一用最少步数到达了它。留在 −1 的镇无法从任何起点到达。时间和空间均为 O(n+m)。|Initialize all sources at distance 0 and enqueue them together. Ordinary BFS still processes layers in arrival order.\n\nA town’s first discovery is the shortest route from any source. Entries left at −1 were unreachable from all sources. Both time and space are O(n+m).',
 `int n, m, k;
cin >> n >> m >> k;
vector<int> dist(n+1, -1);
queue<int> q;
for (int i = 0; i < k; i++) {
    int s;
    cin >> s;
    dist[s] = 0;
    q.push(s);
}
vector<vector<int>> adj(n+1);
for (int i = 0; i < m; i++) {
    int a, b;
    cin >> a >> b;
    adj[a].push_back(b);
    adj[b].push_back(a);
}
while (!q.empty()) {
    int u = q.front();
    q.pop();
    for (int v : adj[u]) {
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.push(v);
        }
    }
}
for (int i = 1; i <= n; i++) cout << dist[i] << " ";`);

L('16.5','网格中的连通块和周长|Regions and perimeters on a grid',[
 S('不用把每条边存下来|Generate neighbors when you need them',
 '每个有冰的格子是一个顶点。上下左右相邻的冰格之间有边。直接从行列算邻居，在某格开始，找出同一整块冰，这种遍历叫 **flood fill**。|Treat an ice cell as a vertex. Two ice cells share an edge if they touch horizontally or vertically. Compute neighbors from the row and column and explore one connected region from a starting cell. This is **flood fill**.',
 X(r`int row = 2, col = 5;
vector<int> dr = {-1, 1, 0, 0};
vector<int> dc = {0, 0, -1, 1};
for (int i = 0; i < 4; i++) {
    cout << row+dr[i] << " " << col+dc[i] << "\n";
}`,'1 5\n3 5\n2 4\n2 6'),
 '向上时行号减 1，列号不变。先检查新坐标是否越界，再读那一格。|Moving up reduces the row by 1 and keeps the column. Check the new coordinates before reading that cell.'),
 S('一条边怎样计入周长？|Which sides count toward perimeter?',
 '一个冰格先贡献 1 点面积。再看四条边。越界或邻格是空的，这条边才贡献 1 点周长。另一个冰格即使已经访问过，也不产生边界。|An ice cell contributes one unit of area. Inspect all four sides. A side adds one unit of perimeter only if it faces the outside or an empty cell. A neighboring ice cell creates no boundary, even if already visited.',
 T(['格子|Cells','面积|Area','周长|Perimeter'],[['#',1,4],['##',2,6],['## / #.',3,8],['## / ##',4,8]]),
 '表中 `/` 分隔两行。不要把访问过的冰改成空格，否则后来处理它的邻格时会多算周长。|A slash separates rows. Keep visited ice distinct from empty cells or a neighbor will count a false boundary.'),
 S('并列时由谁决定？|Which tie matters?',
 '下一题先比面积，只有面积相同才比周长。用纸画一块 2×2 和一条 1×4。它们面积相同，哪一个应该胜出？|The next problem compares area first, using perimeter only for equal areas. Sketch a 2×2 block and a 1×4 strip. They cover the same area. Which one should win?')
],Q('2×2 方块和 1×4 长条，哪个周长更小？|Which has smaller perimeter: 2×2 or 1×4?', ['1×4','2×2','相同|Same'],1,'方块为 8，长条为 10。|The block has perimeter 8, the strip 10.'),'icy');
D('icy','Icy Perimeter','在 n×n 网格中，`#` 是冰，`.` 是空格。共边的冰相连，只碰角不算。找到面积最大的连通块。若并列，取周长最小的。周长包含与外界和内部空洞相邻的所有边。|In an n×n grid, `#` is ice and `.` is empty. Ice cells connect along shared sides, not corners. Find the largest connected area. Break ties by smaller perimeter. Count sides facing either the outside or a hole.',
 '先读 n（1 到 1000），再读 n 行，每行 n 个字符。至少有一个冰格。按顺序输出面积和周长。原题文件 `perimeter.in`、`perimeter.out`。|Read n (1 to 1000) and n rows of n characters. There is at least one ice cell. Print area and perimeter in that order. Archived files: `perimeter.in`, `perimeter.out`.',
 [['4\n##..\n#..#\n..##\n...#','4 10'],['1\n#','1 4'],['2\n#.\n.#','1 4'],['3\n###\n#.#\n###','8 16'],['5\n####.\n.....\n..##.\n..##.\n.....','4 8'],['3\n###\n###\n###','9 12']],
 ['一块冰的面积和周长能在同一次搜索里得到吗？|Can you measure area and perimeter during one search?','区分空格、没访问过的冰、已经访问过的冰。|Distinguish empty cells, unseen ice and visited ice.'],
 '遇到未标记的冰就开始一次搜索。队列中放数对 (行,列)，在入队时标记，保证每格只计算一次。\n\n处理一格，面积加 1。四个方向分别检查：越界就加周长，空格也加周长，未见过的冰则入队。已访问的冰什么也不做。这样也会计算孔洞边缘。\n\n每块结束后按面积优先、周长次优更新。每格只有四个方向，总时间和空间为 O(n²)。|Start a search at each unmarked ice cell. Queue pairs of row and column. Mark on insertion so a cell is counted once.\n\nAdd 1 to area when processing a cell. For each direction, count a side if outside or empty. Enqueue unseen ice. Ignore already visited ice. This includes hole boundaries.\n\nCompare completed regions by larger area, then smaller perimeter. Each cell has only four directions. Time and space O(n²).',
 `int n;
cin >> n;
vector<string> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
vector<vector<int>> seen(n, vector<int>(n));
vector<int> dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
int best = 0, edge = 0;
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (a[i][j] != '#' || seen[i][j]) continue;
        queue<pair<int,int>> q;
        q.push({i, j});
        seen[i][j] = 1;
        int area = 0, perimeter = 0;
        while (!q.empty()) {
            auto [r, c] = q.front();
            q.pop();
            area++;
            for (int k = 0; k < 4; k++) {
                int y = r + dr[k], x = c + dc[k];
                if (y < 0 || y >= n || x < 0 || x >= n) perimeter++;
                else if (a[y][x] == '.') perimeter++;
                else if (!seen[y][x]) {
                    seen[y][x] = 1;
                    q.push({y, x});
                }
            }
        }
        if (area > best || (area == best && perimeter < edge)) {
            best = area;
            edge = perimeter;
        }
    }
}
cout << best << " " << edge;`,{syntax:X(`vector<string> a = {"xx.", ".x."};
cout << a[0][2];`,'.',''),official:895,season:'2019 年 1 月|January 2019'});

L('16.6','能否分成两组？|Can we split into two groups?',[
 S('一条边会强制一个决定|An edge can force a choice',
 '每条边两端都必须在不同组。先随便把起点放进 0 组，邻居就只能在 1 组。邻居的邻居又必须是 0。能以两种颜色满足所有边的图叫**二分图**。|Every edge must join different groups. Put a starting vertex in group 0. Its neighbors must be in group 1, and their neighbors in group 0 again. A graph that allows such a two-coloring is **bipartite**.',
 W(['检查的边|Edge','要求|Requirement','结果|Result'],[['1–2','1: 0','2: 1'],['2–3','2: 1','3: 0'],['3–1','3: 0','冲突：1 已是 0|Conflict: 1 is already 0']]),
 '把第一种颜色反过来，只会让整组顶点同时换色。相同的两端仍然相同，冲突不会消失。|Reversing the first color only flips every color in that component. Equal endpoints stay equal, so the conflict remains.'),
 S('已访问的邻居仍然要检查|Still check visited neighbors',
 '用 −1 表示未分组，0 和 1 表示两组。`1 - color[u]` 会把 0 换成 1、1 换成 0。第一次遇到就赋值，之后再遇到时验证。|Use −1 for unassigned, 0 and 1 for the two groups. `1 - color[u]` switches between 0 and 1. Assign a neighbor on first discovery and verify it on later visits.',
 X(`vector<int> color = {-1, 0, 1, -1};
color[3] = 1 - color[2];
cout << color[3] << " " << (color[1] != color[3]);`,'0 0'),
 '遍历多个连通分量时，每个新起点都能独立选为 0。|When there are several connected components, each new starting vertex can independently use 0.')
],Q('正方形的四个顶点能分成两组，使每条边的两端都在不同组吗？|Can you split the corners of a square into two groups so that each side connects different groups?', ['可以|Yes','不可以|No'],0,'绕一周依次标 0、1、0、1，最后一条边也满足。|Use 0, 1, 0, 1 around the square. The last edge works too.'),'teams');
D('teams','分组要求|Team requirements','把每人分入 A 或 B 组，允许某组为空。每个要求指定两个人必须同组（S）或不同组（D）。判断能否同时满足所有要求。|Assign each person to team A or B. A team may be empty. Each requirement says two people must be on the same team (S) or different teams (D). Decide whether all requirements can hold together.',
 '读 n、m（1 ≤ n ≤ 100000，0 ≤ m ≤ 200000）。接下来 m 行是 `S a b` 或 `D a b`，编号 1 到 n。输出 `YES` 或 `NO`。|Read n and m (1 ≤ n ≤ 100000, 0 ≤ m ≤ 200000). The next m lines have `S a b` or `D a b`, with IDs 1 through n. Print `YES` or `NO`.',
 [['4 3\nS 1 2\nD 2 3\nS 3 4','YES'],['3 3\nD 1 2\nD 2 3\nD 3 1','NO'],['5 3\nD 4 5\nS 1 2\nS 4 5','NO'],['1 0','YES'],['3 3\nS 1 2\nD 2 3\nD 1 3','YES'],['1 1\nD 1 1','NO']],
 ['记录邻居时，还要记住这条边要求什么。|Store the rule together with the neighbor on each edge.','若邻居已有组号，当前要求它属于哪一组？|If the neighbor already has a team, which team does this edge demand?'],
 '邻接表中保存 (邻居,规则)。每个分量任选起点为 0。S 传递原值，D 传递 1 减原值。\n\n遇到已确定的点，检查与要求是否一致。冲突时反转整个分量仍冲突；无冲突时每条边都检查过，当前分组就是一个解。用时 O(n+m)。|Store (neighbor, rule) pairs. In each component choose a start with color 0. An S edge copies the color and a D edge requires one minus that color.\n\nCheck already assigned vertices for agreement. A conflict survives flipping the entire component. Without conflicts every edge has been checked and the current assignment works. Time O(n+m).',
 `int n, m;
cin >> n >> m;
vector<vector<pair<int,char>>> adj(n+1);
for (int i = 0; i < m; i++) {
    char rule;
    int a, b;
    cin >> rule >> a >> b;
    adj[a].push_back({b, rule});
    adj[b].push_back({a, rule});
}
vector<int> color(n+1, -1);
for (int s = 1; s <= n; s++) {
    if (color[s] != -1) continue;
    color[s] = 0;
    queue<int> q;
    q.push(s);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (auto [v, rule] : adj[u]) {
            int want = color[u];
            if (rule == 'D') want = 1 - want;
            if (color[v] == -1) {
                color[v] = want;
                q.push(v);
            } else if (color[v] != want) {
                cout << "NO";
                return 0;
            }
        }
    }
}
cout << "YES";`);
