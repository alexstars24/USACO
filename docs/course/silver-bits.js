import {L,S,Q,T,W,K,X,D} from './cpp-model.js';
const r=String.raw;

L('19.1','二进制的位值表示|Binary place-value representation',[
 S('从个位向左读|Read place values from the right',
 '十进制的 305 表示 3 个 100、0 个 10、5 个 1。每往左一格，位值乘 10。\n\n**二进制**每格只有 0 和 1，往左一格位值乘 2。每一格叫一**位**（bit）。下表把二进制 `1101` 按位值拆开。|Decimal 305 means three hundreds, zero tens and five ones. Each position to the left multiplies the place value by 10.\n\n**Binary** uses only 0 and 1, doubling the place value with each step left. One such digit is a **bit**. The table below expands binary `1101` by place value.',
 T(['位值|Place value',8,4,2,1],[['数字|Digit',1,1,0,1],['贡献|Contribution',8,4,0,1]]),
 '8+4+1=13。把最右边的一位编号为 0，第 i 位的位值就是 2 的 i 次方。|8+4+1=13. Number the rightmost bit 0. Bit i then has place value 2 raised to the power i.'),
 S('把十进制数拆开|Take a number apart',
 '除以 2 的余数告诉我们最右位。再做整数除法去掉这一位，就可以读下一位。|The remainder after division by 2 gives the rightmost bit. Integer division by 2 removes that bit, exposing the next one.',
 X(`int x = 13;
while (x > 0) {
    cout << x % 2;
    x = x / 2;
}`,'1011'),
 '程序从右往左取位，所以按取出顺序打印出 `1011`。正常书写要反过来。数字 0 则直接写成 `0`。|The program extracts from right to left. In extraction order it prints `1011`. Reverse that for the conventional spelling. Write the number zero simply as `0`.',
 K(`while (x > 0) {
    int bit = x % 2; // rightmost bit (0 or 1)
    x /= 2;          // drop rightmost bit
}`,'重复取模 2、整除 2 可从低位到高位依次拆出二进制的每一位。|Repeatedly take `x % 2` and `x /= 2` to extract binary bits from right to left.'))
],Q('二进制 1010 表示多少？|Which number does binary 1010 represent?', ['5','10','12'],1,'8+2=10。|8+2=10.'));

L('19.2','读取指定的一位|Read one chosen bit',[
 S('移动二进制位|Shift binary digits',
 '把正整数 5 的二进制 `101` 左移两位，右边补两个 0，得到 `10100`，即 20。在两个整数之间写 `<<` 表示左移。`>>` 右移会去掉最右边的若干位。|Shift binary `101` (5) left twice, filling two zeros on the right. That gives `10100`, or 20. Between two integers, `<<` shifts left and `>>` shifts right, discarding low bits.',
 X(`cout << (5 << 2) << " ";
cout << (13 >> 2) << " ";
cout << (1LL << 35);`,'20 3 34359738368'),
 '括号把数字的移位和 `cout` 的输出分开。`1LL` 是 long long 类型的 1。本章只对非负数移位，`1LL << i` 的 i 限在 0 至 62，保证结果能表示。|Parentheses separate numerical shifts from `cout` output. `1LL` is a long long value of 1. Here we shift only nonnegative numbers and use `1LL << i` for i from 0 to 62 so the result fits.',
 K(`int a = x << i;         // shift left by i (x * 2^i)
int b = x >> i;         // shift right by i (floor(x / 2^i))
long long p = 1LL << i; // 2^i in 64-bit (0 <= i <= 62)`,'位移写入 `cout` 时必须加括号；当 `i >= 31` 时务必用 `1LL << i` 避免 32 位 `int` 溢出。|Always parenthesize shifts inside `cout`; use `1LL << i` for `i >= 31` to avoid 32-bit `int` overflow.')),
 S('只留下最低位|Keep just the low bit',
 '整数之间的单个 `&` 叫**按位与**。它逐位比较，两个数对应位都为 1，结果那一位才是 1。和数字 1 做按位与，只有最右边可能保留下来。|A single `&` between integers means **bitwise AND**. A result bit is 1 only when both corresponding input bits are 1. AND with the number 1 can preserve only the rightmost bit.',
 T(['运算|Operation','8','4','2','1'],[['13',1,1,0,1],['1',0,0,0,1],['13 & 1',0,0,0,1]])),
 S('先移到最右边，再读取|Shift to the right edge, then read',
 '要读第 i 位，把它右移 i 格后再与 1 做按位与。试着把 i 改为 1。|To read bit i, shift it right i places and AND with 1. Try changing i to 1.',
 X(`long long x = 13;
int i = 2;
int bit = (x >> i) & 1;
cout << bit;`,1),
 '在判断语句中也保留括号，例如 `if (((x >> i) & 1) == 1)`。|Keep the parentheses in tests too, for example `if (((x >> i) & 1) == 1)`.',
 K(`int bit = (x >> i) & 1;         // 0 or 1 at bit i
if (((x >> i) & 1) == 1) { ... } // true iff bit i is 1`,'先右移 `i` 位再按位与 `1` 即可取出第 `i` 位；`==` 优先级高于 `&`，括号不可省略。|Shift right by `i` and AND with `1` to read bit `i`; keep parentheses because `==` binds tighter than `&`.'))
],Q('整数 8 的二进制是 1000。哪一位为 1？|8 is binary 1000. Which bit is set?', ['0','3','4'],1,'最右是第 0 位，最左这个 1 是第 3 位。|Counting from bit zero at the right, the 1 is bit three.'),'bits');
D('bits','哪些灯亮着？|Which lights are on?','一个非负整数的二进制位记录一排灯。第 i 位是 1 就表示第 i 盏灯亮着。按查询顺序回答每盏灯的状态。|The binary digits of a nonnegative integer describe a row of lights. Light i is on when bit i is 1. Answer queries about their states in order.',
 '- 第 1 行读入 x（0 ≤ x < 2⁶²）和 q（1 ≤ q ≤ 200000）。\n- 第 2 行读入 q 个 0 到 61 的位编号。\n- 按查询顺序输出 q 个用空格分隔的 `0` 或 `1`。|- Line 1: x (0 ≤ x < 2⁶²) and q (1 ≤ q ≤ 200,000).\n- Line 2: q bit indices from 0 to 61.\n- Output: q space-separated `0`s or `1`s in query order.',
 [['22 4\n1 2 3 4','1 1 0 1'],['0 3\n0 1 61','0 0 0'],['1 2\n0 0','1 1'],['2305843009213693952 3\n61 60 0','1 0 0'],['4611686018427387903 3\n61 33 0','1 1 1']],
 ['由于 `x` 可达 `2⁶² - 1`、超出 32 位 `int` 范围，必须用 `long long` 读入并保存 `x`。|Since `x` can reach `2⁶² - 1` and exceed 32-bit `int`, read and store `x` in a `long long`.','对每个查询位 `i`，直接计算并输出 `((x >> i) & 1)`，无需改动原数 `x`。|For each queried index `i`, compute and print `((x >> i) & 1)` directly without modifying `x`.'],
 '用 `long long` 存 x。每次右移 i 位，原来的第 i 位现在处于最低位。与 1 做按位与即可。\n\n只对临时结果做运算，保留原 x 供下一次查询。每个查询 O(1)，总时间 O(q)。|Store x in `long long`. Shifting right i places moves the chosen bit to the lowest position. AND with one keeps it alone.\n\nUse a temporary result, leaving x unchanged for later queries. Each query costs O(1), for O(q) total time.',
 `long long x;
int q;
cin >> x >> q;
for (int j = 0; j < q; j++) {
    int i;
    cin >> i;
    cout << ((x >> i) & 1) << " ";
}`,{sample:'22 的二进制是 `10110`（第 0 位起依次为 0, 1, 1, 0, 1），因此查询第 1、2、3、4 位依次输出 `1 1 0 1`。|22 is binary `10110` (bits 0..4 are 0, 1, 1, 0, 1), so queries 1, 2, 3, 4 print `1 1 0 1`.'});

L('19.3','合并和切换状态|Combine or toggle bits',[
 S('按位与、按位或与按位异或的真值表|Truth table for AND, OR, and XOR',
 '两份记录表示两天各有哪些灯亮过。想知道至少亮过一次的位置，用**按位或**（OR）。只想知道两天状态不同的位置，用**按位异或**（XOR）。|Two records show which lights were on each day. To find lights on at least once, use **bitwise OR**. To find lights whose states differ, use **exclusive OR**, shortened to **XOR**.',
 T(['A','B','AND','OR','XOR'],[[0,0,0,0,0],[0,1,0,1,1],[1,0,0,1,1],[1,1,1,1,0]]),
 '异或 0 保持原值，异或 1 把这一位翻转。翻转两次又回到原值。|XOR with 0 leaves a bit unchanged. XOR with 1 flips it. Two flips restore the original.'),
 S('在 C++ 里写出运算|Write the operations in C++',
 '6 是 `110`，5 是 `101`。先逐列预测与、或、异或的结果。代码中单竖线是或，`^` 表示异或。|6 is `110`, and 5 is `101`. Predict AND, OR and XOR column by column. The single vertical bar denotes OR; `^` denotes XOR.',
 X(`int a = 6, b = 5;
cout << (a & b) << " ";
cout << (a | b) << " ";
cout << (a ^ b);`,'4 7 3'),
 '异或可以调整顺序，因为每一位只关心 1 是奇数个还是偶数个。`x ^ x` 得 0。若某个数出现偶数次，它对总异或没有影响。|XOR can be reordered because each bit only depends on whether the count of ones is odd or even. `x ^ x` is zero. A value appearing an even number of times has no effect on the total XOR.',
 K(`int both = a & b;        // bitwise AND
int either = a | b;      // bitwise OR
int diff = a ^ b;        // bitwise XOR
x |= (1LL << i);         // set bit i to 1
x ^= (1LL << i);         // toggle bit i
x &= ~(1LL << i);        // clear bit i to 0`,'按位或用于置 1，按位异或用于翻转，按位与配合按位取反 `~` 用于清零；`x ^ x == 0`。|Bitwise OR sets a bit, XOR toggles it, and AND with bitwise NOT `~` clears it; `x ^ x == 0`.'))
],Q('`8 ^ 3 ^ 8` 是多少？|What is `8 ^ 3 ^ 8`?', ['0','3','11'],1,'两个 8 抵消，留下 3。|The two eights cancel, leaving 3.'),'flips');
D('flips','连续按开关|Switch presses','一排 n 盏灯，最初各有自己的状态。按一次编号 i 的开关，恰好翻转第 i 盏灯。按完所有开关后输出灯的状态。|A row of n lights has given initial states. Pressing switch i flips exactly light i. Print their states after all presses.',
 '- 第 1 行读入 n、q（1 ≤ n ≤ 60，0 ≤ q ≤ 200000）。\n- 第 2 行读入非负整数 `state`，最低 n 位记录初始状态，其余位为 0。\n- 第 3 行读入 q 个 0 到 n−1 的开关编号。\n- 输出最终状态对应的十进制整数。|- Line 1: n and q (1 ≤ n ≤ 60, 0 ≤ q ≤ 200,000).\n- Line 2: nonnegative integer `state` holding initial light states in its lowest n bits.\n- Line 3: q switch indices from 0 to n−1.\n- Output: the final state as a decimal integer.',
 [['4 3\n5\n1 0 1',4],['1 1\n1\n0',0],['3 0\n3',3],['60 1\n0\n59','576460752303423488'],['3 3\n0\n0 1 2',7]],
 ['用 `1LL << i` 构造只在第 `i` 位为 1、其余位为 0 的 64 位掩码（`n` 最大 60，不可用 `1 << i`）。|Build a 64-bit mask with only bit `i` set using `1LL << i` (`n` reaches 60, so `1 << i` would overflow).','按位异或 1 会翻转该位、异或 0 则保持不变，因此每次按键执行 `state ^= (1LL << i)` 即可。|XOR with 1 flips a bit while XOR with 0 leaves it unchanged, so update each press with `state ^= (1LL << i)`.'],
 '`1LL << i` 只有目标位为 1。把当前状态与它异或，目标位翻转，其他位保持原样。\n\n只需存当前数值。每次直接更新，总时间 O(q)，额外空间 O(1)。|Only bit i is set in `1LL << i`. XOR the current state with this value. The target flips and every other bit stays as it was.\n\nOnly the current state is needed. Update once per press. Time O(q), extra space O(1).',
 `int n, q;
long long state;
cin >> n >> q >> state;
for (int j = 0; j < q; j++) {
    int i;
    cin >> i;
    state = state ^ (1LL << i);
}
cout << state;`,{sample:'初始 `5` 的二进制是 `0101`。依次翻转第 1、0、1 位后变为 `0100`，即十进制 `4`。|Initial `5` is binary `0101`. Flipping bits 1, 0, and 1 leaves `0100`, which is `4`.'});

L('19.4','用一个整数记录选了哪些项|Store a selection as one integer',[
 S('一项对应一位|One bit per item',
 '有 A、B、C 三项，每项可以选或不选。用第 0、1、2 位分别表示 A、B、C。这样的整数叫**位掩码**。看表时从右向左对应 A、B、C。|Each of A, B and C can be chosen or omitted. Use bits 0, 1 and 2 for A, B and C. An integer used this way is called a **bitmask**. Read the bits from right to left for A, B and C.',
 T(['数值|Value','C B A','选择|Selection'],[[0,'000','无|None'],[1,'001','A'],[2,'010','B'],[3,'011','A, B'],[4,'100','C'],[5,'101','A, C'],[6,'110','B, C'],[7,'111','A, B, C']]),
 'n 项各有两种选择，所有 2ⁿ 个子集和 0 到 2ⁿ−1 这些整数一一对应。|With n independent yes-or-no choices, the 2ⁿ subsets correspond exactly to integers 0 through 2ⁿ−1.'),
 S('枚举一个小集合的所有子集|Enumerate every subset of a small set',
 '每次用不同的 mask，取出其中值为 1 的位。试着预测 mask=5 时会打印的字母。|For each mask, inspect the bits that are 1. Predict the letters printed for mask=5.',
 X(r`string names = "ABC";
for (int mask = 0; mask < (1 << 3); mask++) {
    cout << mask << ":";
    for (int i = 0; i < 3; i++) {
        if ((mask >> i) & 1) cout << names[i];
    }
    cout << "\n";
}`,'0:\n1:A\n2:B\n3:AB\n4:C\n5:AC\n6:BC\n7:ABC'),
 '2²⁰ 约一百万，2⁴⁰ 约一万亿。换成位表示可以方便地枚举，仍然需要估算 2ⁿ 是否可行。|2²⁰ is about one million and 2⁴⁰ about one trillion. Bits make enumeration convenient. Always check whether 2ⁿ is small enough.',
 K(`for (int mask = 0; mask < (1 << n); mask++) {
    for (int i = 0; i < n; i++) {
        if ((mask >> i) & 1) { /* item i is chosen */ }
    }
}`,'外层枚举 `0` 到 `(1 << n) - 1` 的全部 2ⁿ 个子集，内层用 `(mask >> i) & 1` 检查第 `i` 项是否被选。|The outer loop visits all 2ⁿ subsets from `0` to `(1 << n) - 1`; the inner check `(mask >> i) & 1` tests whether item `i` is selected.'))
],Q('若不允许空集，枚举的第一个 mask 应是多少？|If the empty set is excluded, which mask should come first?', ['0','1','2'],1,'只有 0 表示一项都没选。|Only zero represents no chosen items.'),'subsets');
D('subsets','恰好达到目标|Hit the target','有 n 张正整数卡片。每张至多取一次，有多少种选择使数字之和正好等于 x？卡片按位置区分，允许一张都不选。|There are n positive integer cards. Use each at most once. How many selections have sum exactly x? Cards at different positions are distinct. Choosing none is allowed.',
 '- 第 1 行读入 n（1 ≤ n ≤ 20）和目标和 x（0 ≤ x ≤ 10¹²）。\n- 第 2 行读入 n 个正整数卡片值（1 到 10⁹）。\n- 输出和恰好等于 x 的选择方案数。|- Line 1: n (1 ≤ n ≤ 20) and target sum x (0 ≤ x ≤ 10¹²).\n- Line 2: n positive card values (1 to 10⁹).\n- Output: the number of selections summing to x.',
 [['4 5\n2 3 3 5',3],['1 0\n4',1],['3 10\n1 2 3',0],['5 2\n1 1 1 1 1',10],['4 3000000000\n1000000000 1000000000 1000000000 1000000000',4]],
 ['用第 `i` 位对应第 `i` 张卡片是否被选，这样即使两张卡片数值相同，不同位置也对应不同的 `mask`。|Assign bit `i` to card `i` so even equal-valued cards at different positions produce distinct `mask` values.','从 `mask = 0` 枚举到 `(1 << n) - 1`（包含空集 `0`），每次重置 `long long sum = 0` 后累加选中的卡片值，若 `sum == x` 则计数加一。|Loop `mask` from `0` to `(1 << n) - 1` (including empty set `0`), reset `long long sum = 0` per mask, add chosen cards, and increment the count when `sum == x`.'],
 '每个位置占一位，因此即使数值相同，不同位置也对应不同选择。遍历所有 mask，为它单独算和，等于目标就加一。\n\n0 也要枚举，这样目标为 0 时空集会被算上。时间 O(n·2ⁿ)，空间 O(n)。|Give each position a bit, distinguishing even equal values. Visit every mask, compute its own sum from scratch and count matches.\n\nInclude mask 0 so the empty selection counts for target 0. Time O(n·2ⁿ), space O(n).',
 `int n;
long long x;
cin >> n >> x;
vector<int> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
int count = 0;
for (int mask = 0; mask < (1 << n); mask++) {
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        if ((mask >> i) & 1) sum += a[i];
    }
    if (sum == x) count++;
}
cout << count;`,{sample:'卡片 `2, 3, 3, 5` 凑出 5 有 3 种选法：选第 1 与第 2 张（2+3）、第 1 与第 3 张（2+3），或只选第 4 张（5）。|Cards `2, 3, 3, 5` sum to 5 in 3 ways: `{card 1, card 2}`, `{card 1, card 3}`, or `{card 4}`.'});

L('19.5','异或前缀和|XOR prefix sums',[
 S('把相同的部分消掉|Cancel a shared part',
 '如果题目反复询问任意连续区间 `[l, r]` 的异或值，每次从头算太慢。普通前缀和用减法去掉多余的开头；异或满足 `x ^ x = 0`，因此再异或一次公共前缀就能把它成对消掉。下表展开 `(a ^ b ^ c ^ d) ^ (a ^ b)`：|Suppose a problem repeatedly asks for the XOR of contiguous ranges `[l, r]`. Regular prefix sums subtract away the unwanted prefix; because `x ^ x = 0`, applying XOR a second time cancels the shared prefix in pairs. Below, we expand `(a ^ b ^ c ^ d) ^ (a ^ b)`:',
 W(['步骤|Step','表达式|Expression'],[['展开|Expand','a ^ b ^ c ^ d ^ a ^ b'],['同类放一起|Regroup','a ^ a ^ b ^ b ^ c ^ d'],['成对抵消|Cancel pairs','c ^ d']]),
 '若 `p[i]` 是前 i 项的异或，那么第 l 至 r 项（从 1 编号）的异或就是 `p[r] ^ p[l-1]`。|If `p[i]` is the XOR of the first i items, the XOR from l through r (positions starting at 1) is `p[r] ^ p[l-1]`.',
 K(`vector<int> px(n + 1, 0);
for (int i = 1; i <= n; i++) px[i] = px[i - 1] ^ a[i];
int range_xor = px[r] ^ px[l - 1]; // XOR of a[l..r]`,'因为 `x ^ x = 0`，区间 `[l, r]` 的异或等于 `px[r] ^ px[l - 1]`，且该区间异或为 0 当且仅当 `px[r] == px[l - 1]`。|Because `x ^ x = 0`, the XOR over `[l, r]` is `px[r] ^ px[l - 1]`, which equals 0 iff `px[r] == px[l - 1]`.')),
 S('相同前缀又出现了|A repeated prefix appears again',
 '一段异或为 0 当且仅当两端的前缀相等。与 13.2 找最长区间不同，本题统计所有合法区间数，因此要用 `map` 记录每个前缀异或值此前出现的次数。|A range has XOR zero exactly when its two bounding prefixes are equal. Unlike 13.2’s longest-range task, counting all qualifying ranges requires a `map` storing how many times each prefix XOR has occurred so far.',
 X(`int p = 0;
for (int x : {3, 3, 5, 5}) {
    p = p ^ x;
    cout << p << " ";
}`,'3 0 5 0'),
 '别忘了空前缀也是 0。最后一个 0 可以与之前两个 0 分别配对。|The empty prefix is also zero. The final zero can pair with each of two earlier zeros.')
],Q('某个前缀异或值一共出现 4 次。用这 4 个前缀能得到几个异或为 0 的非空区间？|One prefix XOR occurs 4 times. How many nonempty ranges with XOR zero do these four prefixes give?', ['3','4','6'],2,'选两个不同前缀，早的是左边，晚的是右边。共有 3+2+1 对。|Choose two distinct prefixes, earlier on the left. There are 3+2+1 pairs.'),'xor-zero');
D('xor-zero','异或为零|Zero XOR','给定一列非负整数，求有多少个非空连续区间的异或为 0。区间按左右端点区分。|Given nonnegative integers, count nonempty consecutive ranges with XOR zero. Distinguish ranges by their two endpoints.',
 '- 第 1 行读入 n（1 ≤ n ≤ 200000）。\n- 第 2 行读入 n 个非负整数（0 到 10⁹）。\n- 输出异或和为 0 的非空连续区间总数。|- Line 1: n (1 ≤ n ≤ 200,000).\n- Line 2: n nonnegative integers (0 to 10⁹).\n- Output: the number of nonempty contiguous ranges with XOR zero.',
 [['4\n3 3 5 5',3],['1\n7',0],['1\n0',1],['3\n1 2 3',1],['4\n0 0 0 0',10],['5\n1 1 1 1 1',6],['70000\n'+'0 '.repeat(69999)+'0',2450035000]],
 ['区间 `[l, r]` 的异或为 0 等价于前缀异或满足 `px[r] == px[l - 1]`，因此只需统计此前出现过多少个与当前前缀相等的位置。|Range `[l, r]` has XOR zero iff `px[r] == px[l - 1]`, so at each step you only need the count of earlier equal prefixes.','用 `map<int, int> freq` 并先设 `freq[0] = 1` 表示空前缀；每读入 `x` 更新 `p ^= x`，先把 `freq[p]` 累加到 `long long` 答案中，再执行 `freq[p]++`。|Initialize `map<int, int> freq` with `freq[0] = 1` for the empty prefix; for each `x`, update `p ^= x`, add `freq[p]` to a `long long` answer, then increment `freq[p]`.'],
 '记录每个前缀的出现次数。先把空前缀 0 记一次。\n\n当前前缀为 p 时，之前每个相同的前缀都对应唯一一个以当前位置结尾的非空区间。先把次数加入答案，再把当前前缀计入。\n\n用 map 时总时间 O(n log n)。全为 0 时答案是 n(n+1)/2，因此用 `long long`。|Store frequencies of prefix values. Record one empty prefix zero first.\n\nAt current prefix p, every earlier copy defines one nonempty range ending here. Add its old frequency before counting this occurrence.\n\nA map gives O(n log n) total time. With all zeros the answer is n(n+1)/2, requiring `long long`.',
 `int n;
cin >> n;
map<int,int> freq;
freq[0] = 1;
long long answer = 0;
int p = 0;
for (int i = 0; i < n; i++) {
    int x;
    cin >> x;
    p = p ^ x;
    answer += freq[p];
    freq[p]++;
}
cout << answer;`,{sample:'在 `3 3 5 5` 中，异或为 0 的非空连续区间有 `[1, 2]`（`3^3`）、`[3, 4]`（`5^5`）和整段 `[1, 4]`，共 3 个。|In `3 3 5 5`, the nonempty ranges with XOR 0 are `[1, 2]`, `[3, 4]`, and `[1, 4]`—3 in total.'});
