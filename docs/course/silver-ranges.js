import {L,S,Q,T,W,K,X,D} from './cpp-model.js';
const r=String.raw;

L('13.1','按位置反复求和|Sum the same sequence many times',[
 S('用前缀和避免重复加法|Avoid repeated addition with prefix sums',
 '给定数组 `[4, 8, 2, 5]`，如果反复询问不同连续区间的和（最多 20 万次），每次从头累加会重复大量运算。\n\n沿用第 6 章的前缀和思路：把 `p[i]` 定义为**前 i 项**的和，并规定空前缀 `p[0] = 0`。先一次线性扫描建表，再逐步对照下表观察每一项的累加过程。|Given `[4, 8, 2, 5]`, answering up to 200,000 range-sum queries by summing from scratch repeats the same additions.\n\nFollowing Chapter 6, define `p[i]` as the sum of the **first i items**, with empty prefix `p[0] = 0`. Build the table in one linear pass and trace each step below.',
 W(['i','新读入|New item','p[i]'],[[0,'—',0],[1,4,4],[2,8,12],[3,2,14],[4,5,19]]),
 '',
 K(`vector<long long> pref(n + 1, 0);
for (int i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + a[i];
}`,'0 下标数组 `a` 对应 1 下标前缀和 `pref`，预留 `pref[0] = 0`。|0-indexed array `a` maps to 1-indexed `pref` with `pref[0] = 0`.')),
 S('用两个前缀相减求区间和|Subtract two prefixes for a range sum',
 '第 2 到第 4 项全部包含在 `p[4]` 中，多算的只有第 1 项，因此区间和等于 `p[4] - p[1]`。一般地，按 1 开始编号的闭区间 `[l, r]` 只需用 `p[r]` 减去**前 l−1 项**。|Items 2 through 4 all lie inside `p[4]`, with only item 1 extra, so their sum is `p[4] - p[1]`. In general, for a 1-indexed inclusive range `[l, r]`, subtract the **first l−1 items** from `p[r]`.',
 X(`vector<int> a = {4, 8, 2, 5};
vector<long long> p(5, 0);
for (int i = 1; i <= 4; i++) {
    p[i] = p[i - 1] + a[i - 1];
}
cout << p[4] - p[1];`,15),
 '第 i 项存在 `a[i-1]`。多留一个 `p[0]`，从第 1 项开始的询问就能使用同一个公式。建表 O(n)，每次询问 O(1)。|Item i lives at `a[i-1]`. The extra entry `p[0]` makes the same formula work for ranges starting at item 1. Build in O(n), answer each question in O(1).',
 K(`// 1-indexed inclusive range [l, r]
long long rangeSum = pref[r] - pref[l - 1];`,'预留 `pref[0] = 0` 使 `l = 1` 与一般区间共用同一公式；建表 O(n)，单次询问 O(1)。|Keeping `pref[0] = 0` lets `l = 1` share the same formula; O(n) build, O(1) query.'))
],Q('已知 `p[i]` 是前 i 项的和。哪一个式子只留下第 3 项？|`p[i]` sums the first i items. Which expression gives just the third item?', ['p[3] − p[1]','p[3] − p[2]','p[4] − p[3]'],1,'只留下第 3 项，必须减去前两项。|Remove the first two items to keep just the third.'),'ledger');
D('ledger','区间收支|Balances by interval','一份账单按时间记录收入（正数）和支出（负数）。每次询问一段连续记录的净收入。账单保持不变。|A ledger lists income as positive numbers and spending as negative numbers. Each query asks for the net change over consecutive records. The ledger never changes.',
 '- 第一行：两个整数 n、q（1 ≤ n, q ≤ 200000）。\n- 第二行：n 个整数，绝对值至多 10⁹。\n- 接下来 q 行：每行两个整数 l、r（1 ≤ l ≤ r ≤ n）。\n- 输出：共 q 行，每行输出闭区间 `[l, r]` 内的元素之和。|- Line 1: two integers n and q (1 ≤ n, q ≤ 200000).\n- Line 2: n integers, each with magnitude at most 10⁹.\n- Next q lines: two integers l and r (1 ≤ l ≤ r ≤ n).\n- Output: q lines, each containing the inclusive sum on `[l, r]`.',
 [['5 3\n3 -2 7 -4 2\n1 3\n2 4\n5 5','8\n1\n2'],['1 1\n-8\n1 1',-8],['3 2\n1000000000 1000000000 1000000000\n1 3\n2 2','3000000000\n1000000000'],['3 2\n1 -1 0\n1 2\n2 3','0\n-1'],['4 1\n-1 -2 -3 -4\n2 4',-9]],
 ['预处理长度为 n+1 的前缀和数组 `p`，令 `p[i]` 表示前 i 条记录的净收入总和（`p[0] = 0`）。|Precompute a prefix sum array `p` of length n+1 where `p[i]` holds the net sum of the first i records (`p[0] = 0`).','闭区间 `[l, r]` 的和等于 `p[r] - p[l - 1]`；元素绝对值可达 10⁹，必须用 `long long` 存储前缀和避免溢出。|The inclusive sum on `[l, r]` is `p[r] - p[l - 1]`; values reach 10⁹, so store prefix sums in `long long` to prevent overflow.'],
 '按顺序读入，把前 i 条的净收入存在 p[i]。负数也能相减。\n\n前 r 条分成前 l−1 条和所求区间，所以相减得到答案。样例第二问是 4−3=1。\n\n用 `long long` 保存总和。共 O(n+q) 时间，O(n) 额外空间。|Read in order, storing the net change of the first i records at p[i]. Subtraction works with negative values too.\n\nThe first r records split into the first l−1 and exactly the requested range. Subtract. Query two in the sample gives 4−3=1.\n\nStore sums in `long long`. This takes O(n+q) time and O(n) extra space.',
 r`int n, q;
cin >> n >> q;
vector<long long> p(n + 1, 0);
for (int i = 1; i <= n; i++) {
    int x;
    cin >> x;
    p[i] = p[i - 1] + x;
}
for (int t = 0; t < q; t++) {
    int l, r;
    cin >> l >> r;
    cout << p[r] - p[l - 1] << "\n";
}`,{sample:'第 1–3 项之和为 `3 + (−2) + 7 = 8`，第 2–4 项为 `(−2) + 7 + (−4) = 1`，第 5 项单独为 `2`。|Items 1–3 sum to `3 + (−2) + 7 = 8`, items 2–4 sum to `(−2) + 7 + (−4) = 1`, and item 5 alone is `2`.'});

L('13.2','前缀和同余与整除区间|Matching prefix remainders',[
 S('同余前缀相减可被整除|Equal remainders cancel in a difference',
 '如果题目要求在数组里找出一段连续区间，使其总和能被 4（或任意 `k`）整除，枚举所有起止点需要 `O(n²)`，大数据会超时。\n\n换个角度看两个前缀和 `p[l]` 与 `p[r]` 的差：例如 `9 = 2×4 + 1`、`21 = 5×4 + 1`，两者除以 4 的余数都是 `1`，相减时多余的 `1` 互相抵消，差 `21 − 9 = 12` 正好能被 4 整除。|Suppose you need a contiguous range whose sum is divisible by 4 (or any `k`), without checking all `O(n²)` pairs.\n\nLook at the difference between two prefix sums `p[l]` and `p[r]`: `9 = 2×4 + 1` and `21 = 5×4 + 1` share remainder `1` mod 4. When you subtract them, the two `1`s cancel, leaving `21 − 9 = 12`, a multiple of 4.',
 T(['前缀和|Prefix sums','除以 4 的余数|Remainders mod 4','差|Difference'],[['9, 21','1, 1','12'],['9, 22','1, 2','13']]),
 '不同的余数相差 1 到 3，消不掉。因此两段前缀的差是 4 的倍数，当且仅当它们的余数相同。|Distinct remainders differ by 1 to 3 in magnitude, so they cannot cancel. A difference is divisible by 4 exactly when the remainders match.'),
 S('记录每个余数最早出现的位置|Record the first position of each remainder',
 '对 `[5, 2, 2, 4]` 逐项求和并只保留除以 4 的余数。末尾位置 4 的余数是 1，这个余数最早在位置 1 已经出现过。|Accumulate `[5, 2, 2, 4]` and keep only the remainders modulo 4. The final remainder 1 at length 4 first appeared earlier at length 1.',
 W(['前缀长度|Prefix length','和|Sum','余数|Remainder'],[[0,0,0],[1,5,1],[2,7,3],[3,9,1],[4,13,1]]),
 '结尾固定在 4 时，选最早的 1，长度为 `4−1=3`。要找最长，只需保留每个余数第一次出现的位置。|With the end fixed at 4, choose the earliest 1, giving length `4−1=3`. For the longest range, keep the first position of each remainder.'),
 S('初始化空前缀与同余计数模板|Initialize the empty prefix and remainder counts',
 '看 `[6, 2]`：整段之和为 8，要与长度 0 的空前缀配对。用 `−1` 表示尚未见过，`0` 就可以表示空前缀的位置。|Consider `[6, 2]`: its total is 8, which must pair with the empty prefix at length 0. Using `−1` for unseen leaves `0` available as the empty prefix position.',
 X(`vector<int> first(4, -1);
first[0] = 0;
int sum = 6 + 2;
cout << 2 - first[sum % 4];`,2),
 '',
 K(`vector<int> first(k, -1);
vector<long long> cnt(k, 0);
first[0] = 0; cnt[0] = 1;
long long rem = 0, pairs = 0;
for (int i = 1; i <= n; i++) {
    rem = ((rem + a[i - 1]) % k + k) % k;
    if (first[rem] == -1) first[rem] = i;
    else best = max(best, i - first[rem]);
    pairs += cnt[rem]++;
}`,'记录 `first[rem]` 可求最长整除区间；累加 `cnt[rem]` 可统计整除区间个数；`((x % k) + k) % k` 兼容负数。|Track `first[rem]` for the longest divisible subarray or accumulate `cnt[rem]` to count all divisible subarrays; `((x % k) + k) % k` handles negative values safely.'))
],Q('余数 2 已在长度 3、9、10 出现。当前长度 15 也得到 2，最长是多少？|Remainder 2 appeared at lengths 3, 9 and 10. At length 15 it appears again. What is the longest length ending here?', ['5','6','12'],2,'15 减最早的 3。|Subtract the earliest length, 3, from 15.'),'sevens');
D('sevens','Subsequences Summing to Sevens','一排奶牛的编号互不相同。选连续的一段，使其编号之和是 7 的倍数。求最多能选几头。如果不存在，输出 0。|Cows stand in a line. Each cow has a different integer ID. Find the largest number of consecutive cows whose IDs sum to a multiple of 7. Print 0 if there is no such group.',
 '- 第一行：整数 n（1 ≤ n ≤ 50000）。\n- 接下来 n 行：每行一个 0 到 10⁶ 的整数编号。\n- 输出：一个整数，表示最长合法连续段的长度。\n- 说明：本页使用标准输入输出；原题文件名为 `div7.in` 与 `div7.out`。|- Line 1: integer n (1 ≤ n ≤ 50000).\n- Next n lines: one cow ID per line (0 to 10⁶).\n- Output: a single integer, the length of the longest valid contiguous group.\n- Note: use standard I/O here; archived files are `div7.in` and `div7.out`.',
 [['5\n2\n3\n4\n7\n1',3],['1\n7',1],['3\n1\n8\n15',0],['4\n1\n6\n7\n14',4],['4\n2\n7\n14\n3',2],['1\n0',1],['3\n1000000\n6\n7',3]],
 ['区间 `(j, i]` 的和是 7 的倍数，当且仅当前缀和 `p[i]` 与 `p[j]` 除以 7 的余数相同。|The sum on `(j, i]` is divisible by 7 if and only if prefix sums `p[i]` and `p[j]` share the same remainder modulo 7.','开大小为 7 的数组 `first`（初值 `-1`，并设 `first[0] = 0`）只保留每个余数首次出现的位置；之后再遇同一余数时用 `i - first[rem]` 更新最大值，绝不覆盖首次位置。|Initialize `first[7]` to `-1` with `first[0] = 0` and store only the earliest index of each remainder; on repeats, update the best length with `i - first[rem]` without overwriting `first[rem]`.'],
 '设前 i 项的和为 p[i]。p[i]−p[j] 是 7 的倍数，等价于 p[i] 和 p[j] 除以 7 余数相同。\n\n样例余数依次为 0、2、5、2、2、3。长度 1 和 4 配对，对应 3、4、7。若覆盖最早位置，就会漏掉这个长度。\n\n每次只保留新余数 `(rem+x)%7`。数组 `first` 只有 7 格。时间 O(n)，额外空间 O(1)。|Let p[i] sum the first i IDs. The difference p[i]−p[j] is divisible by 7 precisely when their remainders match.\n\nThe sample gives 0, 2, 5, 2, 2, 3. Prefix lengths 1 and 4 surround 3, 4, 7. Overwriting the earliest position would lose this length.\n\nUpdate just the remainder with `(rem+x)%7`. The array `first` has seven entries. Time O(n), extra space O(1).',
 `int n;
cin >> n;
vector<int> first(7, -1);
first[0] = 0;
int rem = 0, best = 0;
for (int i = 1; i <= n; i++) {
    int x;
    cin >> x;
    rem = (rem + x) % 7;
    if (first[rem] == -1) first[rem] = i;
    else best = max(best, i - first[rem]);
}
cout << best;`,{syntax:X(`int value = 0;
cin >> value;
cout << value % 5;`,3,'18'),official:595,season:'2016 年 1 月|January 2016',sample:'连续段 `3, 4, 7` 之和为 14（7 的倍数），长度 3 是最长合法连续段。|The contiguous group `3, 4, 7` sums to 14 (a multiple of 7), giving maximum length 3.'});

L('13.3','把前缀扩展到矩形|Extend a prefix to a rectangle',[
 S('先逐行累加，再逐列累加|Sum across rows, then down columns',
 '对下面的网格，要反复求不同矩形的和。先让每格保存自己这一行从左边到这里的和，然后在新表中对每一列从上往下求和。|We want repeated rectangle sums on this grid. First replace each cell with the sum along its row from the left through that cell, then sum down each column from the top.',
 T(['原行|Original row','行前缀|Row prefixes','再按列累加|After summing down'],[['1  2  3','1  3  6','1  3  6'],['4  5  6','4  9  15','5  12  21']]),
 '例如第二行第二列的 12 是 3+9，正是左上角 2×2 的和。用 `p[i][j]` 表示前 i 行与前 j 列相交区域的总和。|For example, the 12 at row 2, column 2 is 3+9, exactly the top-left 2×2 sum. Write `p[i][j]` for the sum where the first i rows meet the first j columns.',
 K(`vector<vector<long long>> p(h + 1, vector<long long>(w + 1));
for (int i = 1; i <= h; i++)
    for (int j = 1; j <= w; j++)
        p[i][j] = a[i][j]+p[i-1][j]+p[i][j-1]-p[i-1][j-1];`,'也可以先逐行求前缀和、再逐列累加，两种建表方式等价，时间均为 O(hw)。|Equivalently, compute row prefixes first and column prefixes second; both build the 2D table in O(hw).')),
 S('用容斥公式提取子矩形|Extract a subrectangle by inclusion–exclusion',
 '要只留下 5 和 6，先取整个矩形 `p[2][3]`，再减去上面一行 `p[1][3]` 和左边一列 `p[2][1]`。左上角的 1 被重复减了两次，因此最后加回一次 `p[1][1]`。|To keep only 5 and 6, start with the whole rectangle `p[2][3]`, then subtract the top row `p[1][3]` and the left column `p[2][1]`. The top-left 1 was subtracted twice, so add `p[1][1]` back once.',
 W(['步骤|Step','计算|Calculation','剩下|Total'],[['全部|All','p[2][3]',21],['减上面|Remove top','− p[1][3]',15],['减左边|Remove left','− p[2][1]',10],['加回交叠处|Restore overlap','+ p[1][1]',11]]),
 '这种“减掉多余部分、再修正重复”的方法叫**容斥**。|This method of correcting for an overlap after subtracting unwanted regions is called **inclusion–exclusion**.'),
 S('零边界与二维区间查询|Zero borders and 2D range queries',
 '第 0 行和第 0 列表示空矩形，全部填 0。无论查询区域是否贴着上边界或左边界（例如把 `top` 设为 1），都可以直接套用同一条容斥公式，无需任何边界 `if` 判断。|Row 0 and column 0 represent empty rectangles and hold zeros. Even when a query touches the top or left border (such as `top = 1`), the exact same formula works with no border `if` checks.',
 X(`vector<vector<int>> p = {
    {0, 0, 0, 0},
    {0, 1, 3, 6},
    {0, 5, 12, 21}
};
int top = 2, left = 2, bottom = 2, right = 3;
cout << p[bottom][right] - p[top-1][right]
      - p[bottom][left-1] + p[top-1][left-1];`,11),
 '',
 K(`// 1-indexed inclusive rectangle (r1, c1) to (r2, c2)
long long ans = p[r2][c2] - p[r1 - 1][c2]
              - p[r2][c1 - 1] + p[r1 - 1][c1 - 1];`,'预留全 0 的第 0 行与第 0 列，单次矩形求和 O(1)。|Zero-filled row 0 and column 0 let every rectangle query run in O(1).'))
],Q('上边界为第 1 行，要减去几行？|If the rectangle starts at row 1, how many rows do we remove?', ['0','1'],0,'第 0 行代表空的上方区域。|Row 0 represents an empty region above the rectangle.'),'plots');
D('plots','果园中的树|Trees in an orchard','每格或有树（`T`），或为空（`.`）。回答多个问题：指定矩形内有多少棵树？|Each cell contains a tree (`T`) or is empty (`.`). Answer repeated questions about the number of trees inside rectangles.',
 '- 第一行：三个整数 h、w、q（1 ≤ h, w ≤ 1000，1 ≤ q ≤ 200000）。\n- 接下来 h 行：每行 w 个字符（`T` 或 `.`）。\n- 接下来 q 行：每行四个 1 下标坐标 `r1 c1 r2 c2`，表示左上角与右下角（含边界）。\n- 输出：共 q 行，每行输出对应矩形内的树的数量。|- Line 1: three integers h, w, q (1 ≤ h, w ≤ 1000, 1 ≤ q ≤ 200000).\n- Next h lines: w characters each (`T` or `.`).\n- Next q lines: four 1-indexed coordinates `r1 c1 r2 c2` for top-left and bottom-right (inclusive).\n- Output: q lines, each giving the number of trees in that rectangle.',
 [['2 3 3\nT.T\n.TT\n2 2 2 3\n1 1 2 3\n1 2 1 2','2\n4\n0'],['1 1 1\nT\n1 1 1 1',1],['1 4 1\n....\n1 1 1 4',0],['3 2 2\nTT\nTT\n.T\n2 2 3 2\n1 1 2 1','2\n2'],['3 3 1\nT.T\n.T.\nT.T\n2 2 3 3',2]],
 ['把 `T` 视为 1、`.` 视为 0，构造二维前缀和表 `p[i][j]` 表示左上角 `(1, 1)` 到 `(i, j)` 内的树的总数。|Map `T` to 1 and `.` to 0, then build a 2D prefix sum table `p[i][j]` counting trees from `(1, 1)` to `(i, j)`.','先逐行求前缀和、再逐列累加建表（O(hw)），询问 `(r1, c1)` 到 `(r2, c2)` 时直接套用 `p[r2][c2] - p[r1-1][c2] - p[r2][c1-1] + p[r1-1][c1-1]`。|Build with row prefixes followed by column prefixes in O(hw), then answer each query with `p[r2][c2] - p[r1-1][c2] - p[r2][c1-1] + p[r1-1][c1-1]`.'],
 '一棵树记 1，空格记 0。行前缀记录从第一列到当前列的树数。对行前缀按列累加，就得到每个左上矩形的总数。\n\n询问时，先取到右下角的总数。去掉上方和左方，再补回两者的交叠处。样例第一问得到 4−2−1+1=2。\n\n预处理 O(hw)，回答 q 次询问共 O(q)，空间 O(hw)。|Use 1 for a tree and 0 for an empty cell. Each row prefix counts trees up to this column. Summing those prefixes down the column gives every top-left rectangle total.\n\nFor a query, take the total up to its bottom right, remove the top and left strips, then add their overlap back. The first query gives 4−2−1+1=2.\n\nPreprocessing takes O(hw), queries take O(q) total and space is O(hw).',
 r`int h, w, q;
cin >> h >> w >> q;
vector<vector<int>> p(h + 1, vector<int>(w + 1));
for (int i = 1; i <= h; i++) {
    string row;
    cin >> row;
    for (int j = 1; j <= w; j++) {
        p[i][j] = p[i][j-1] + (row[j-1] == 'T');
    }
}
for (int j = 1; j <= w; j++) {
    for (int i = 1; i <= h; i++) p[i][j] += p[i-1][j];
}
for (int t = 0; t < q; t++) {
    int a, b, c, d;
    cin >> a >> b >> c >> d;
    cout << p[c][d] - p[a-1][d] - p[c][b-1] + p[a-1][b-1] << "\n";
}`,{sample:'子矩形 `(2,2)–(2,3)` 含第 2 行后两格 `TT`（2 棵树）；整张图 `(1,1)–(2,3)` 共 4 棵树；`(1,2)–(1,2)` 是 `.`（0 棵树）。|Rectangle `(2,2)–(2,3)` covers `TT` (2 trees); the full grid `(1,1)–(2,3)` has 4 trees; `(1,2)–(1,2)` is `.` (0 trees).' });

L('13.4','一次改动一整段|Change a whole interval at once',[
 S('用差分标记区间的起止|Mark interval starts and ends with a difference array',
 '五格最初都是 0，要给第 2 至第 4 格各加 3，且只需知道最终结果。在起点第 2 格记 `+3`，在终点后一格第 5 格记 `−3` 取消增量，最后从左到右做一次累加即可还原每格的值。|Five positions start at zero, and we add 3 to positions 2 through 4 when only final values matter. Record `+3` at position 2 and cancel it with `−3` at position 5, then take one running sum from left to right.',
 W(['位置|Position','与上一格之差|Change from previous','累加后的值|Running total'],[[1,0,0],[2,'+3',3],[3,0,3],[4,0,3],[5,'−3',0]]),
 '第 4 格仍需要加 3，所以在第 5 格取消。这列变化量叫**差分数组**。|Position 4 still needs the 3, so cancel it at position 5. The changes form a **difference array**.'),
 S('合并重叠区间更新|Combine overlapping updates',
 '现在再给第 4、5 格各加 2。第 4 格同时收到两次修改。先写下所有开始和取消的位置，最后统一累加。|Now also add 2 to positions 4 and 5. Position 4 receives both changes. Record all starts and cancellations before taking a single running total.',
 X(`vector<int> d(7, 0);
d[2] += 3; d[5] -= 3;
d[4] += 2; d[6] -= 2;
int value = 0;
for (int i = 1; i <= 5; i++) {
    value += d[i];
    cout << value << " ";
}`,'0 3 3 5 2'),
 '预留了下标 6，让最后一格的修改也能写结束标记。如果每次修改后就要求回答，反复重建整行可能太慢。|Index 6 lets even an update ending at the last position write its cancellation. If answers are needed after every update, rebuilding the whole row each time might be too slow.',
 K(`vector<long long> diff(n + 2, 0);
// add x to inclusive range [l, r]
diff[l] += x;
diff[r + 1] -= x;
// recover final values in one pass
for (int i = 1; i <= n; i++) diff[i] += diff[i - 1];`,'数组开到 `n + 2` 防止 `r = n` 时 `diff[r + 1]` 越界；全部修改完成后一次前缀和 O(n + m) 还原。|Size `n + 2` keeps `diff[r + 1]` in bounds when `r = n`; one final prefix pass recovers all values in O(n + m).'))
],Q('给含两端的 `[3, 7]` 加 5，在哪里记 −5？|Add 5 to the inclusive range `[3, 7]`. Where does −5 go?', ['3','7','8'],2,'第 8 格是第一个不受影响的位置。|Position 8 is the first unaffected position to the right.'),'shifts');
D('shifts','值班人数|Staff on duty','有 n 个连续时段，初始无人值班。每组人会在连续的若干时段值班。求同时值班人数的最大值，以及最早达到该值的时段。|There are n consecutive time slots, initially empty. Each group works a continuous range of slots. Report the maximum number on duty and the earliest slot reaching it.',
 '- 第一行：两个整数 n、m（1 ≤ n, m ≤ 200000）。\n- 接下来 m 行：每行三个整数 l、r、x（1 ≤ l ≤ r ≤ n，1 ≤ x ≤ 10⁹），表示第 l 到第 r 时段（含两端）各增加 x 人。\n- 输出：两个整数，依次为最大同时值班人数与最早达到该值的时段编号。|- Line 1: two integers n and m (1 ≤ n, m ≤ 200000).\n- Next m lines: l, r, x (1 ≤ l ≤ r ≤ n, 1 ≤ x ≤ 10⁹), adding x workers to inclusive slots l through r.\n- Output: the maximum staff count followed by the earliest slot reaching it.',
 [['5 2\n2 4 3\n4 5 2','5 4'],['1 1\n1 1 7','7 1'],['4 2\n1 2 1\n3 4 1','1 1'],['2 3\n1 2 1000000000\n1 2 1000000000\n2 2 1000000000','3000000000 2'],['8 3\n5 5 4\n4 6 2\n7 7 6','6 5']],
 ['对每组 `[l, r]` 的增员，只需在差分数组执行 `d[l] += x` 和 `d[r + 1] -= x`，再做一次前缀和即可还原每个时段的人数。|Apply `d[l] += x` and `d[r + 1] -= x` for each group `[l, r]`, then take one prefix sum pass to recover every slot’s count.','差分数组需用 `long long` 且开 `n + 2` 大小防越界；从 1 到 n 扫描时只在严格大于 `>` 时更新最优值，即可自动保留最早时段。|Use `long long` with size `n + 2` so `r + 1` stays in bounds; update the best answer only on strict `>` while scanning 1 to n to keep the earliest slot on ties.'],
 '每组只需在 l 加人，在 r+1 减人。走到位置 i 时，已经开始且尚未结束的组恰好留在累加和中。\n\n从左到右，只在人数严格增大时更新最优值和位置。并列时保留较早的位置。总时间 O(n+m)。|Add the group at l and remove it at r+1. At slot i, exactly the groups that have started and not yet ended remain in the running total.\n\nScan left to right. Update the best count and position only on a strict increase, keeping the earlier slot on ties. Total time O(n+m).',
 `int n, m;
cin >> n >> m;
vector<long long> d(n + 2);
for (int t = 0; t < m; t++) {
    int l, r, x;
    cin >> l >> r >> x;
    d[l] += x;
    d[r + 1] -= x;
}
long long now = 0, best = -1;
int when = 0;
for (int i = 1; i <= n; i++) {
    now += d[i];
    if (now > best) {
        best = now;
        when = i;
    }
}
cout << best << " " << when;`,{sample:'时段 1–5 的值班人数依次为 `0, 3, 3, 5, 2`，最大人数 5 最早出现在第 4 时段。|Staff counts on slots 1–5 are `0, 3, 3, 5, 2`; the peak of 5 first occurs at slot 4.'});

L('13.5','用四个角记录一块区域|Mark a rectangle with four corners',[
 S('将单行差分推广到矩形四角|Extend row differences to four corners',
 '如果要在二维网格上反复给成千上万个矩形区域各加 1，逐格修改每个矩形需要 `O(hw)`，很快会超时。以覆盖第 1–2 行、第 2–3 列的矩形为例：单看一行是在第 2 列记 `+1`、第 4 列记 `−1`，但逐行写仍不够快。\n\n把这两个列标记看作从第 1 行向下一直生效，到第 3 行时同时写相反的标记取消它们，整个矩形就只需改四个角。|Updating thousands of rectangles on a 2D grid cell by cell takes `O(hw)` each and times out. For a rectangle on rows 1–2, columns 2–3, one row needs `+1` at column 2 and `−1` at column 4, yet repeating that on every row is still too slow.\n\nInstead, let those two column marks apply from row 1 downward and cancel both at row 3, so each rectangle updates only four corners.',
 T(['位置|Row','列 2|Column 2','列 4|Column 4'],[['行 1 开始|Start at row 1','+1','−1'],['行 3 取消|Cancel at row 3','−1','+1']]),
 '右下角要加 1，因为取消的是一个 −1。|The bottom-right mark is +1 because it cancels a −1.'),
 S('二维差分模板与两遍还原|2D difference pattern and two-pass recovery',
 '先沿每一列从上往下累加，生成每一行应有的行差分；再沿每一行从左往右累加，还原出每个格子的最终覆盖次数。下方示例还原出第 1、2 行第 2、3 列的四个 `1`。|Sum down each column first to produce each row’s difference marks, then sum left to right along each row to recover the final coverage counts. The example below recovers the four `1`s in rows 1–2, columns 2–3.',
 X(r`vector<vector<int>> d(5, vector<int>(6));
d[1][2]++; d[1][4]--;
d[3][2]--; d[3][4]++;
for (int c = 1; c <= 4; c++) {
    for (int i = 1; i <= 3; i++) {
        d[i][c] += d[i-1][c];
    }
}
for (int i = 1; i <= 3; i++) {
    int x = 0;
    for (int c = 1; c <= 4; c++) {
        x += d[i][c];
        cout << x;
    }
    cout << "\n";
}`,'0110\n0110\n0000'),
 '',
 K(`// add v to half-open rectangle [r1, r2) x [c1, c2)
d[r1][c1] += v;  d[r1][c2] -= v;
d[r2][c1] -= v;  d[r2][c2] += v;
// recover: prefix sum down columns, then across rows
for (int i = 1; i < H; i++)
    for (int j = 0; j < W; j++) d[i][j] += d[i - 1][j];
for (int i = 0; i < H; i++)
    for (int j = 1; j < W; j++) d[i][j] += d[i][j - 1];`,'半开区间 `[r1, r2) × [c1, c2)` 直接在 `r2`、`c2` 取消；若为闭区间格子 `[r1, r2] × [c1, c2]`，取消下标改为 `r2 + 1`、`c2 + 1`。|For half-open `[r1, r2) × [c1, c2)`, cancel at `r2` and `c2`; for inclusive cells `[r1, r2] × [c1, c2]`, cancel at `r2 + 1` and `c2 + 1`.')),
 S('区分格线坐标与单位格子|Grid-line coordinates vs. unit cells',
 '若题目给的是两条竖线 x=2 与 x=5，它们之间有三个单位格，左边界依次是 2、3、4。习惯上写作 `[2, 5)`，表示包含 2，不包含 5。|If vertical lines x=2 and x=5 bound the paint, they enclose three unit cells with left edges 2, 3 and 4. We write `[2, 5)` to include 2 and exclude 5.',
 T(['含义|Meaning','开始|Start','取消|Cancel'],[['第 2 至 5 格|Cells 2 through 5',2,6],['线 2 到线 5|Lines 2 to 5',2,5]]))
],Q('矩形角是 (0,0) 和 (2,3)。有多少个单位格？|A rectangle has corners (0,0) and (2,3). How many unit cells?', ['6','12','5'],0,'两列，每列 3 格。|Two columns of three cells each.'),'coats');
D('coats','给瓷砖上色|Coats of paint','地面由 w 列、h 行单位瓷砖组成。每次给一个矩形内的瓷砖多刷一层。全部结束后，有多少块瓷砖恰好刷了 k 层？|A floor has w columns and h rows of unit tiles. Each rectangle adds one coat of paint to every tile inside it. How many tiles finish with exactly k coats?',
 '- 第一行：四个整数 w、h（1 ≤ w, h ≤ 1000）、n（1 ≤ n ≤ 100000）、k（0 ≤ k ≤ n）。\n- 接下来 n 行：每行四个格线坐标 `x1 y1 x2 y2`（0 ≤ x1 < x2 ≤ w，0 ≤ y1 < y2 ≤ h）。\n- 输出：一个整数，表示恰好刷了 k 层的瓷砖数。|- Line 1: four integers w, h (1 ≤ w, h ≤ 1000), n (1 ≤ n ≤ 100000), k (0 ≤ k ≤ n).\n- Next n lines: grid-line coordinates `x1 y1 x2 y2` (0 ≤ x1 < x2 ≤ w, 0 ≤ y1 < y2 ≤ h).\n- Output: the number of tiles with exactly k coats.',
 [['4 3 2 2\n0 0 3 2\n1 1 4 3',2],['1 1 1 1\n0 0 1 1',1],['5 3 1 0\n1 0 4 2',9],['2 2 2 1\n0 0 2 2\n0 0 2 2',0],['5 1 2 1\n0 0 1 1\n1 0 5 1',5]],
 ['用左下角 `(x, y)` 标识每块单位瓷砖，格线输入 `(x1, y1, x2, y2)` 对应半开矩形 `[y1, y2) × [x1, x2)`，直接在四个角更新二维差分数组即可。|Index each unit tile by its lower-left corner `(x, y)` so grid lines `(x1, y1, x2, y2)` map to half-open `[y1, y2) × [x1, x2)` with four corner updates in a 2D difference array.','把差分数组开成 `(h + 1) × (w + 1)` 承接边界上的取消标记；先按列再按行累加还原后，只统计 `0 ≤ y < h` 且 `0 ≤ x < w` 内等于 k 的格子。|Allocate `(h + 1) × (w + 1)` so cancellations at `h` or `w` stay in bounds; recover down columns then across rows, and count only real tiles in `0 ≤ y < h`, `0 ≤ x < w` equal to k.'],
 '横向在 x1 加一，x2 减一。标记从 y1 开始生效，在 y2 取消。一个矩形因此只需四次改动。\n\n沿列再沿行累加。每个矩形在内部贡献 1，外部贡献 0。数出最终值等于 k 的格子。边界多留的行和列不属于地板。用时 O(wh+n)。|Add one at x1 and subtract one at x2. These marks start at y1 and are cancelled at y2, so each rectangle needs four changes.\n\nSum down columns and then along rows. Each rectangle contributes 1 inside and 0 outside. Count cells equal to k. Exclude the extra border row and column. Time O(wh+n).',
 `int w, h, n, k;
cin >> w >> h >> n >> k;
vector<vector<int>> d(h+1, vector<int>(w+1));
for (int t = 0; t < n; t++) {
    int a,b,c,e;
    cin >> a >> b >> c >> e;
    d[b][a]++; d[b][c]--;
    d[e][a]--; d[e][c]++;
}
for (int y = 1; y < h; y++) {
    for (int x = 0; x < w; x++) d[y][x] += d[y-1][x];
}
int answer = 0;
for (int y = 0; y < h; y++) {
    int layers = 0;
    for (int x = 0; x < w; x++) {
        layers += d[y][x];
        if (layers == k) answer++;
    }
}
cout << answer;`,{sample:'两块矩形的重叠区域为格线 `1..3` × `1..2`，包含 2 块恰好刷了 2 层的单位瓷砖。|The two rectangles overlap on grid lines `1..3` × `1..2`, giving 2 unit tiles with exactly 2 coats.'});
