import {L,S,Q,T,W,X,D} from './cpp-model.js';
const r=String.raw;

L('13.1','按位置反复求和|Sum the same sequence many times',[
 S('先算一遍就够吗？|Can one pass be enough?',
 '给你 `[4, 8, 2, 5]`。有人问第 2 到第 4 项的和，接着又问前 3 项的和。同一批数可以被问 20 万次。每次重算会重复大量加法。\n\n沿用第 6 章的前缀和。把 `p[i]` 定义为**前 i 项**的和。先猜 `p[0]` 和 `p[2]`，再逐步展开。|Take `[4, 8, 2, 5]`. Someone asks for the sum of items 2 through 4, then the first 3 items. There may be 200,000 questions about the same numbers. Adding from scratch repeats work.\n\nRecall prefix sums from Chapter 6. Define `p[i]` as the sum of the **first i items**. Predict `p[0]` and `p[2]` before stepping through.',
 W(['i','新读入|New item','p[i]'],[[0,'—',0],[1,4,4],[2,8,12],[3,2,14],[4,5,19]])),
 S('哪一段要减掉？|Which part do you remove?',
 '第 2 到第 4 项都在 `p[4]` 里。多算的是第 1 项，所以用 `p[4] - p[1]`。一般地，从 1 开始编号，包含两端的 l 到 r 要减去**前 l−1 项**。|Items 2 through 4 are all in `p[4]`. Only item 1 is extra, so use `p[4] - p[1]`. For positions l through r, numbered from 1 and including both ends, subtract the **first l−1 items**.',
 X(`vector<int> a = {4, 8, 2, 5};
vector<long long> p(5, 0);
for (int i = 1; i <= 4; i++) {
    p[i] = p[i - 1] + a[i - 1];
}
cout << p[4] - p[1];`,15),
 '第 i 项存在 `a[i-1]`。多留一个 `p[0]`，从第 1 项开始的询问就能使用同一个公式。建表 O(n)，每次询问 O(1)。|Item i lives at `a[i-1]`. The extra entry `p[0]` makes the same formula work for ranges starting at item 1. Build in O(n), answer each question in O(1).')
],Q('已知 `p[i]` 是前 i 项的和。哪一个式子只留下第 3 项？|`p[i]` sums the first i items. Which expression gives just the third item?', ['p[3] − p[1]','p[3] − p[2]','p[4] − p[3]'],1,'只留下第 3 项，必须减去前两项。|Remove the first two items to keep just the third.'),'ledger');
D('ledger','区间收支|Balances by interval','一份账单按时间记录收入（正数）和支出（负数）。每次询问一段连续记录的净收入。账单保持不变。|A ledger lists income as positive numbers and spending as negative numbers. Each query asks for the net change over consecutive records. The ledger never changes.',
 '第一行 n、q，各为 1 到 200000。第二行 n 个整数，绝对值至多 10⁹。接下来 q 行各有 l、r（1 ≤ l ≤ r ≤ n）。每行输出对应区间含两端的和。|Read n and q (1 to 200000), then n integers of magnitude at most 10⁹. Each of the next q lines has l and r (1 ≤ l ≤ r ≤ n). Print each inclusive sum on its own line.',
 [['5 3\n3 -2 7 -4 2\n1 3\n2 4\n5 5','8\n1\n2'],['1 1\n-8\n1 1',-8],['3 2\n1000000000 1000000000 1000000000\n1 3\n2 2','3000000000\n1000000000'],['3 2\n1 -1 0\n1 2\n2 3','0\n-1'],['4 1\n-1 -2 -3 -4\n2 4',-9]],
 ['对第一个询问，算到第几条就够？|How far do you need to add for the first query?','如果第 2 条开始才需要，前面要扣掉几条？|If your range starts at record 2, how many earlier records do you remove?'],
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
}`);

L('13.2','两个前缀何时余数相同？|When do two prefixes have the same remainder?',[
 S('先看一个差|Look at one difference',
 '3 加 5 的和是 8。后来总和变成 20。新加入的部分是 12，可以被 4 整除。换成 9 和 21 也可以，因为 `9 = 2×4 + 1`，`21 = 5×4 + 1`。相减后两个 1 抵消。|After 3 and 5 the total is 8. Later it reaches 20. The new part totals 12, divisible by 4. The same happens for 9 and 21: `9 = 2×4 + 1` and `21 = 5×4 + 1`. The two ones cancel in the difference.',
 T(['前缀和|Prefix sums','除以 4 的余数|Remainders mod 4','差|Difference'],[['9, 21','1, 1','12'],['9, 22','1, 2','13']]),
 '不同的余数相差 1 到 3，消不掉。因此两段前缀的差是 4 的倍数，当且仅当它们的余数相同。|Distinct remainders differ by 1 to 3 in magnitude, so they cannot cancel. A difference is divisible by 4 exactly when the remainders match.'),
 S('怎样找到最长的一段？|How can you find the longest range?',
 '对 `[5, 2, 2, 4]` 逐项求和。只看除以 4 的余数。最后一个余数 1，前面在哪里出现过？|Accumulate `[5, 2, 2, 4]`. Keep just the remainders modulo 4. Where else did the final remainder 1 occur?',
 W(['前缀长度|Prefix length','和|Sum','余数|Remainder'],[[0,0,0],[1,5,1],[2,7,3],[3,9,1],[4,13,1]]),
 '结尾固定在 4 时，选最早的 1，长度为 `4−1=3`。要找最长，只需保留每个余数第一次出现的位置。|With the end fixed at 4, choose the earliest 1, giving length `4−1=3`. For the longest range, keep the first position of each remainder.'),
 S('空前缀放在哪里？|Where does the empty prefix go?',
 '看 `[6, 2]`。整段之和是 8，要和长度 0 的前缀比较。用 −1 表示没见过，0 就可以表示真实的位置。|Consider `[6, 2]`. Its total is 8. We need to compare with the prefix of length zero. Using −1 to mean unseen leaves 0 available as a real position.',
 X(`vector<int> first(4, -1);
first[0] = 0;
int sum = 6 + 2;
cout << 2 - first[sum % 4];`,2))
],Q('余数 2 已在长度 3、9、10 出现。当前长度 15 也得到 2，最长是多少？|Remainder 2 appeared at lengths 3, 9 and 10. At length 15 it appears again. What is the longest length ending here?', ['5','6','12'],2,'15 减最早的 3。|Subtract the earliest length, 3, from 15.'),'sevens');
D('sevens','Subsequences Summing to Sevens','一排奶牛的编号互不相同。选连续的一段，使其编号之和是 7 的倍数。求最多能选几头。如果不存在，输出 0。|Cows stand in a line. Each cow has a different integer ID. Find the largest number of consecutive cows whose IDs sum to a multiple of 7. Print 0 if there is no such group.',
 '先读 n（1 到 50000），接着 n 行各有一个 0 到 10⁶ 的编号。输出一个整数。本页用标准输入输出；旧题文件名为 `div7.in` 和 `div7.out`。|Read n (1 to 50000), then n IDs (0 to 10⁶), one per line. Print one integer. Use standard input and output here; the archived files are `div7.in` and `div7.out`.',
 [['5\n2\n3\n4\n7\n1',3],['1\n7',1],['3\n1\n8\n15',0],['4\n1\n6\n7\n14',4],['4\n2\n7\n14\n3',2],['1\n0',1],['3\n1000000\n6\n7',3]],
 ['用两个前缀表示一段。两端各自除以 7 会发生什么？|Express one range with two prefixes. What happens when each prefix is divided by 7?','固定右端，想让区间最长，左边的前缀应尽早还是尽晚？|For a fixed right end, do you want the earlier prefix as early or as late as possible?'],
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
cout << value % 5;`,3,'18'),official:595,season:'2016 年 1 月|January 2016'});

L('13.3','把前缀扩展到矩形|Extend a prefix to a rectangle',[
 S('先逐行，再逐列|Across, then down',
 '对下面的网格，要反复求不同矩形的和。先让每格保存自己这一行从左边到这里的和。然后在新表中对每一列从上往下求和。|We want repeated rectangle sums on this grid. First replace each cell with the sum along its row from the left through that cell. In this new table, sum down each column from the top.',
 T(['原行|Original row','行前缀|Row prefixes','再按列累加|After summing down'],[['1  2  3','1  3  6','1  3  6'],['4  5  6','4  9  15','5  12  21']]),
 '例如第二行第二列的 12 是 3+9，正是左上角 2×2 的和。用 `p[i][j]` 表示前 i 行与前 j 列相交区域的总和。|For example, the 12 at row 2, column 2 is 3+9, exactly the top-left 2×2 sum. Write `p[i][j]` for the sum where the first i rows meet the first j columns.'),
 S('只留下 5 和 6|Keep only 5 and 6',
 '先取整个矩形。减去上面一行，再减掉左边一列。注意左上角的 1 被减去了几次。|Start with the whole rectangle. Remove the top row and then the left column. How often did you subtract the top-left 1?',
 W(['步骤|Step','计算|Calculation','剩下|Total'],[['全部|All','p[2][3]',21],['减上面|Remove top','− p[1][3]',15],['减左边|Remove left','− p[2][1]',10],['加回交叠处|Restore overlap','+ p[1][1]',11]]),
 '这种“减掉多余部分、再修正重复”的方法叫**容斥**。|This method of correcting for an overlap after subtracting unwanted regions is called **inclusion–exclusion**.'),
 S('让边界也有含义|Give the borders a meaning',
 '第 0 行和第 0 列表示空矩形，都填 0。下面直接从上页算好的表读取。把上边界 `top` 改成 1，先预测结果。|Row 0 and column 0 represent empty rectangles and contain zeros. This code uses the finished table. Predict the result if `top` becomes 1.',
 X(`vector<vector<int>> p = {
    {0, 0, 0, 0},
    {0, 1, 3, 6},
    {0, 5, 12, 21}
};
int top = 2, left = 2, bottom = 2, right = 3;
cout << p[bottom][right] - p[top-1][right]
      - p[bottom][left-1] + p[top-1][left-1];`,11))
],Q('上边界为第 1 行，要减去几行？|If the rectangle starts at row 1, how many rows do we remove?', ['0','1'],0,'第 0 行代表空的上方区域。|Row 0 represents an empty region above the rectangle.'),'plots');
D('plots','果园中的树|Trees in an orchard','每格或有树（`T`），或为空（`.`）。回答多个问题：指定矩形内有多少棵树？|Each cell contains a tree (`T`) or is empty (`.`). Answer repeated questions about the number of trees inside rectangles.',
 '第一行 h、w、q（高宽各为 1 到 1000，询问数为 1 到 200000）。接下来 h 行各 w 个字符。再读 q 行，每行给出左上和右下的行列 `r1 c1 r2 c2`。从 1 编号，包含边界。每行输出一个答案。|Read h, w, q (height and width 1 to 1000; queries 1 to 200000), then h rows of w characters. Each of q lines gives the top-left and bottom-right row and column as `r1 c1 r2 c2`. Coordinates start at 1. Include the boundary. Print one answer per line.',
 [['2 3 3\nT.T\n.TT\n2 2 2 3\n1 1 2 3\n1 2 1 2','2\n4\n0'],['1 1 1\nT\n1 1 1 1',1],['1 4 1\n....\n1 1 1 4',0],['3 2 2\nTT\nTT\n.T\n2 2 3 2\n1 1 2 1','2\n2'],['3 3 1\nT.T\n.T.\nT.T\n2 2 3 3',2]],
 ['能否把每格换成一个数？|Can you replace each cell with a number?','试着先给每一行做前缀和，再对结果的每一列做一次。|Try row prefixes, then a prefix pass down each resulting column.'],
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
}`);

L('13.4','一次改动一整段|Change a whole interval at once',[
 S('什么时候开始加，什么时候停？|Where does a change start and stop?',
 '五格最初都是 0。给第 2 至第 4 格各加 3。最后才需要知道每一格的值。若走到第 2 格时开始加 3，到哪一格才应该取消？|Five positions start at zero. Add 3 to positions 2 through 4. Only the final values matter. If you start adding 3 at position 2, where should you cancel it?',
 W(['位置|Position','与上一格之差|Change from previous','累加后的值|Running total'],[[1,0,0],[2,'+3',3],[3,0,3],[4,0,3],[5,'−3',0]]),
 '第 4 格仍需要加 3，所以在第 5 格取消。这列变化量叫**差分数组**。|Position 4 still needs the 3, so cancel it at position 5. The changes form a **difference array**.'),
 S('区间可以重叠|Overlapping updates',
 '现在再给第 4、5 格各加 2。第 4 格同时收到两次修改。先写下所有开始和取消的位置，最后统一累加。|Now also add 2 to positions 4 and 5. Position 4 receives both changes. Record all starts and cancellations before taking a single running total.',
 X(`vector<int> d(7, 0);
d[2] += 3; d[5] -= 3;
d[4] += 2; d[6] -= 2;
int value = 0;
for (int i = 1; i <= 5; i++) {
    value += d[i];
    cout << value << " ";
}`,'0 3 3 5 2'),
 '预留了下标 6，让最后一格的修改也能写结束标记。如果每次修改后就要求回答，反复重建整行可能太慢。|Index 6 lets even an update ending at the last position write its cancellation. If answers are needed after every update, rebuilding the whole row each time might be too slow.')
],Q('给含两端的 `[3, 7]` 加 5，在哪里记 −5？|Add 5 to the inclusive range `[3, 7]`. Where does −5 go?', ['3','7','8'],2,'第 8 格是第一个不受影响的位置。|Position 8 is the first unaffected position to the right.'),'shifts');
D('shifts','值班人数|Staff on duty','有 n 个连续时段，初始无人值班。每组人会在连续的若干时段值班。求同时值班人数的最大值，以及最早达到该值的时段。|There are n consecutive time slots, initially empty. Each group works a continuous range of slots. Report the maximum number on duty and the earliest slot reaching it.',
 '读 n、m，各为 1 到 200000。接下来 m 行各有 l、r、x（1 ≤ l ≤ r ≤ n，1 ≤ x ≤ 10⁹），表示第 l 到第 r 时段增加 x 人，包含两端。输出最大人数和最早时段。|Read n and m (1 to 200000). Each of m lines gives l, r and x (1 ≤ l ≤ r ≤ n, 1 ≤ x ≤ 10⁹): add x workers to slots l through r inclusive. Print the maximum followed by the earliest slot.',
 [['5 2\n2 4 3\n4 5 2','5 4'],['1 1\n1 1 7','7 1'],['4 2\n1 2 1\n3 4 1','1 1'],['2 3\n1 2 1000000000\n1 2 1000000000\n2 2 1000000000','3000000000 2'],['8 3\n5 5 4\n4 6 2\n7 7 6','6 5']],
 ['一组人只在哪两处改变值班人数？|At which two positions does one group change the total?','并列时，用大于还是大于等于更新答案？|Should a tie replace the earlier answer?'],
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
cout << best << " " << when;`);

L('13.5','用四个角记录一块区域|Mark a rectangle with four corners',[
 S('先看一行会怎样变化|Start with one row',
 '矩形覆盖第 1、2 行，第 2、3 列。只看一行，需要在第 2 列写 +1，在第 4 列写 −1。每一行都写一遍还是太慢。\n\n把每个列标记看作沿行号持续的一次变化。到第 3 行，两种标记都要取消。|Cover rows 1 and 2, columns 2 and 3. One row needs +1 at column 2 and −1 at column 4. Repeating that for every row could still be slow.\n\nLet each column mark persist down the rows. At row 3, cancel both marks.',
 T(['位置|Row','列 2|Column 2','列 4|Column 4'],[['行 1 开始|Start at row 1','+1','−1'],['行 3 取消|Cancel at row 3','−1','+1']]),
 '右下角要加 1，因为取消的是一个 −1。|The bottom-right mark is +1 because it cancels a −1.'),
 S('分两次还原|Recover in two passes',
 '先沿每一列往下加。这会生成每行该有的差分。再从左到右加，得到覆盖次数。运行这段代码，找出四个值为 1 的格子。|Sum down each column first. This produces the correct difference marks for each row. Then add from left to right to get coverage counts. Run this and locate the four ones.',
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
}`,'0110\n0110\n0000')),
 S('坐标是格线还是格子？|Grid lines or cells?',
 '若题目给的是两条竖线 x=2 与 x=5，它们之间有三个单位格，左边界依次是 2、3、4。习惯上写作 `[2, 5)`，表示包含 2，不包含 5。|If vertical lines x=2 and x=5 bound the paint, they enclose three unit cells with left edges 2, 3 and 4. We write `[2, 5)` to include 2 and exclude 5.',
 T(['含义|Meaning','开始|Start','取消|Cancel'],[['第 2 至 5 格|Cells 2 through 5',2,6],['线 2 到线 5|Lines 2 to 5',2,5]]))
],Q('矩形角是 (0,0) 和 (2,3)。有多少个单位格？|A rectangle has corners (0,0) and (2,3). How many unit cells?', ['6','12','5'],0,'两列，每列 3 格。|Two columns of three cells each.'),'coats');
D('coats','给瓷砖上色|Coats of paint','地面由 w 列、h 行单位瓷砖组成。每次给一个矩形内的瓷砖多刷一层。全部结束后，有多少块瓷砖恰好刷了 k 层？|A floor has w columns and h rows of unit tiles. Each rectangle adds one coat of paint to every tile inside it. How many tiles finish with exactly k coats?',
 '第一行 w、h（1 到 1000）、n（1 到 100000）、k（0 到 n）。接下来 n 行给出两角的格线坐标 x1、y1、x2、y2，满足 0 ≤ x1 < x2 ≤ w，0 ≤ y1 < y2 ≤ h。打印瓷砖数。|Read w and h (1 to 1000), n (1 to 100000), k (0 to n). Each of n lines gives grid-line coordinates x1, y1, x2, y2 with 0 ≤ x1 < x2 ≤ w and 0 ≤ y1 < y2 ≤ h. Print the tile count.',
 [['4 3 2 2\n0 0 3 2\n1 1 4 3',2],['1 1 1 1\n0 0 1 1',1],['5 3 1 0\n1 0 4 2',9],['2 2 2 1\n0 0 2 2\n0 0 2 2',0],['5 1 2 1\n0 0 1 1\n1 0 5 1',5]],
 ['用每块砖左下角的坐标表示它。x2 那一列要涂吗？|Name a tile by its lower-left corner. Does column x2 receive paint?','先对纵向变化做一次累加，再逐行还原。|Accumulate vertical changes first, then recover each row.'],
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
cout << answer;`);
