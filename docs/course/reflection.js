// One question after passing. The learner can open it to compare their reasoning.
import {byTask} from './model.js';
function ask(id,question,answer){
  byTask(id).reflection={question,answer};
}

ask('rain','警戒值是 0，读数是 `−1, 0, −1`。哪两次要计入？|With threshold 0 and readings `−1, 0, −1`, which two readings count?',
 '第一和第三次各算一次。中间恰好等于警戒值，不算。|The first and third each count once. The middle reading equals the threshold, so it does not count.');
ask('minimum','若最低水位出现在第 2、5 天，哪种比较会错误地选中第 5 天？|If days 2 and 5 tie for the minimum, which comparison would accidentally pick day 5?',
 '从左往右看时，遇到 `<=` 就替换会把第 2 天覆盖。只在严格更低时替换，才能保留最早的一天。|Scanning left to right, replacing on `<=` overwrites day 2. Replace only on a strictly smaller value to keep the earliest day.');
ask('order','只有一个高度时，为什么答案是 `YES`？|Why is the answer `YES` for one height?',
 '违反要求需要相邻的两个高度，且后一个更低。一个高度没有相邻对，自然没有下降。|A violation needs two neighboring heights with the second lower. With no pair there can be no drop.');
ask('battery','电池已满，容量为 5。先充 3，再用 3，为什么没有回到原来的电量？|A battery is full at 5. Why does adding 3 and draining 3 not restore the starting charge?',
 '第一步多出的 3 被丢弃。第二步从 5 开始，剩下 2。每一步的上下限都会影响下一步。|The extra 3 is lost right away. The drain starts at 5, leaving 2. Enforcing the bounds after each change affects the next one.');
ask('lamps','`1000` 过一秒能否变成 `1111`？|Can `1000` turn into `1111` in one second?',
 '只能变成 `1100`。第三盏灯在这一秒开始时看到的左邻还是 0。用刚算出的 1 会让变化在一秒内传得太远。|Only `1100` is possible. The third lamp sees its left neighbor as 0 at the start. Using the new 1 would let the change travel too far.');
ask('marker','为什么只要试四个起点，而不用每一轮都猜标记在哪？|Why are four starts enough instead of four choices in every round?',
 '起点一旦固定，每次交换后的新位置就是确定的。每个起点只对应一种完整过程。|Once a start is fixed, each swap determines the next position. Each start gives exactly one complete history.');
ask('pairs','三张卡片都写 4，目标是 8。为什么答案是 3？|Three cards read 4 and the target is 8. Why is the answer 3?',
 '三对下标是 `(0,1)`、`(0,2)`、`(1,2)`。同样的数值可以来自不同卡片，交换同一对的顺序却没有选到新卡片。|The index pairs are `(0,1)`, `(0,2)` and `(1,2)`. Equal values can be on different cards. Reversing a pair selects no new cards.');
ask('daisy','花瓣数为 1、3 的两朵花拍在一起，平均值是整数。为什么这张不能保留？|Two flowers have 1 and 3 petals. The average is an integer. Why is the photo rejected?',
 '平均值是 2，照片里没有 2 片花瓣的花。只检查总数能否被长度整除会漏掉这个条件。|The average is 2, but neither flower has 2 petals. Checking only divisibility misses the requirement that the average actually occurs.');
ask('lineup','如果 A 必须同时挨着 B、C、D，能排出来吗？|Can A stand next to B, C and D all at once?',
 '一行中每个人最多只有左、右两个邻居。三条要求单独都能做到，合在一起没有解。|Each person has at most two neighbors in a row. Each requirement is possible alone, but the three together are impossible.');
ask('packs','只有一个重 4 的包，容量是 8。程序怎样防止拿两次？|One bag weighs 4 and capacity is 8. How does your program prevent taking it twice?',
 '为这只包生成新总重时，只能使用处理它之前的结果。原来只有 0，新增 4。刚生成的 4 不能再参与同一轮。|Build new totals from those available before this bag. Starting from 0 adds 4. The new 4 must not be used again in the same round.');
ask('codes','长为 3，恰有两个 A，且 A 不相邻。为什么只有一种方案？|Why is there only one valid length-3 string with exactly two nonadjacent A’s?',
 '两个 A 之间至少要一个 B，三个位置已经用完，只能排成 `ABA`。|The two A’s need a B between them. That uses all three positions, forcing `ABA`.');
ask('herdle','同位置的绿色已经用掉了唯一的 A。其他位置猜到 A 还能变黄吗？|A green match uses the only target A. Can a different guess of A be yellow?',
 '不能。每格只能用一次。绿色匹配过后，两边对应的格子都必须从可配对的范围里去掉。|No. Each cell can be used once. Remove both cells in every green match before finding any yellow pairs.');
ask('visits','如果先把本次站号加入集合，再查它是否出现过，会发生什么？|What happens if you add a stop to the set before checking whether you have seen it?',
 '第一次到站也会查到自己。判断时集合应恰好包含本次之前去过的站。|Even the first visit finds itself. At the moment of the test the set must contain only earlier stops.');
ask('badges','最后一枚 A 被换成 B，原来已经有人戴 B。种类数怎么变？|The last A becomes a B and someone already wears B. What happens to the number of types?',
 'A 的数量从 1 变成 0，少一种。B 从正数变成更大的正数，没有新增种类。总数减 1。|A goes from 1 to 0, losing one type. B goes from positive to positive, adding none. The total falls by one.');
ask('relay','球回到同一位球员，为什么不用继续传来验证？|Once the ball returns to the same player, why can you stop?',
 '每个人下一次传球的对象固定。从这个位置开始，后续顺序必定和上次一样。若此前没到过终点，重复这一段也到不了。|The next recipient is fixed. The sequence from this point must repeat. If the target was absent on the first pass, it will still be absent.');
ask('college','上限只有 2 和 4 时，价格 2 和 4 的收入相同。应输出什么？|With limits 2 and 4, both prices earn the same revenue. What should you print?',
 '输出 `4 2`。两个人各付 2 和一个人付 4 都收入 4，并列时取较低的价格。|Print `4 2`. Two people paying 2 and one paying 4 both yield 4. The lower price wins the tie.');
ask('trips','如果最短的三次远足加起来也超时，还有其他三次能选吗？|If even the three shortest walks exceed the budget, can any other three fit?',
 '不能。把任意三次按时长排好，第一、第二、第三次都不会比全体中对应的前三次更短。|No. Sort any chosen three by duration. Each of the three is at least as long as the corresponding member of the shortest three.');
ask('shows','演出 12:00 结束，要求休息 5 分钟。12:05 开始的下一场能看吗？|A show ends at 12:00 and the required rest is five minutes. Can you watch a show starting at 12:05?',
 '可以。休息时长恰好达到下限。下一场的开始时间只需大于或等于上一场结束时间加休息时长。|Yes. The gap exactly meets the minimum. The next start can equal the previous end plus the required rest.');
ask('cycle','为什么第 1 天要从起点移动 0 步？|Why do you move zero places on day 1?',
 '第 1 天已经轮到起点 s。轮到第 d 天时只发生了 d−1 次交接。|The starting person s already serves on day 1. By day d there have been d−1 handovers.');
ask('undo','最后一个操作是加倍，结果却是 9。为什么可以立刻停止？|The last operation doubles the number, but the result is 9. Why can you stop?',
 '整数加倍必为偶数。最后一步已经无解，前面任何操作都无法改变这一点。|Doubling an integer always gives an even result. No earlier choice can make that last step possible.');
ask('tiles','面积为 36，为什么检查因数时不能跳过 6？|For area 36, why must you include 6 when checking divisors?',
 '6 × 6 的周长是 24。若只查小于平方根的因数，会漏掉这个最短的围栏。|The 6 × 6 square has perimeter 24. Stopping strictly before the square root would miss the shortest fence.');
ask('runs','用 `BAAA` 检查程序。最后三个 A 后面没有新字母，答案会更新吗？|Try `BAAA`. No new letter follows the last three A’s. Is the answer updated?',
 '应得到 3。若只在字母改变时更新最长长度，就要在循环后再处理一次最后一段。|The answer is 3. If you update the best length only on a letter change, process the last run once more after the loop.');
ask('pattern','`AAA` 中找 `AA`，找到第一处后应向右移几位？|After the first `AA` in `AAA`, how far should the next search advance?',
 '只移一位。下一个匹配从第 2 个字符开始，它和前一个匹配共用一个 A。|One position. The next match begins at character 2 and shares an A with the first match.');
ask('rainfall','只查第 1 天时，要减去哪一项？|If the query asks for day 1 alone, which prefix should you subtract?',
 '减去前 0 天的和，也就是 0。这样第一天和其他天就用同一个公式。|Subtract the sum of the first zero days, which is 0. The formula then works unchanged for the first day.');
ask('islands','两棵树只在对角线上相邻。它们各自算孤立吗？|Two trees touch only diagonally. Is each isolated?',
 '是。只检查共边的四个方向。对角线上的另一棵树不在其中。|Yes. Only the four directions sharing a side are checked. A diagonal tree is in none of them.');
ask('route','为什么刚好多出两秒时一定可以把时间用完？|Why can you always use exactly two extra seconds?',
 '选一个相邻格，走过去再走回来。题目允许重访，两步后的位置不变。|Step into any neighboring cell and back. Revisits are allowed, so the extra two steps leave your position unchanged.');
ask('boards','两块展板只共用一条边，要减去多少面积？|Two posters share just one edge. How much area should you subtract?',
 '减 0。共有部分至少有一个方向的长度为 0，面积也是 0。|Subtract 0. The overlap has zero length in at least one direction, so its area is zero.');
ask('colors','放 4 个互不相邻的 A，至少要几个位置？|How many positions are necessary for four nonadjacent A’s?',
 '至少 7 个。四个 A 之间有三个空隙，每个都要一个 B。`ABABABA` 正好用七个位置。|At least 7. The three gaps between four A’s each need a B. `ABABABA` fits in seven positions.');
ask('arrange','n = 4 时，为什么 `1 3 2 4` 不行？|For n = 4, what breaks in `1 3 2 4`?',
 '中间的 3 和 2 只差 1。检查两组的连接处也很重要。换成 `2 4 1 3`，中间的差是 3。|The middle 3 and 2 differ by only one. The join matters too. In `2 4 1 3` the middle difference is three.');
ask('cheese','移走一个单位方块时，为什么最多只要检查三条直线？|Why can removing one cube affect at most three lines?',
 '新空出的空间只有一个位置。新放法必须经过它，方向只能沿 x、y 或 z 轴。|Only one cell becomes empty. Every new placement must use that cell and follow the x, y or z axis.');
ask('largepairs','目标为 10，只有一张写着 5 的卡片。怎样避免它和自己配对？|One card reads 5 and the target is 10. How do you prevent a self-pair?',
 '先在已经见过的卡片里查 5，再把手中这张计入。第一次查询时此前没有卡片。|Look up 5 among earlier cards before recording this card. The first lookup then finds no partner.');
ask('total','三个数中，位于中间的数会被加几次？|In a list of three numbers, how many times is the middle value added?',
 '左端可以是第 1 或第 2 项，右端可以是第 2 或第 3 项。一共 2 × 2 = 4 次。|The left endpoint can be item 1 or 2. The right endpoint can be item 2 or 3. Those choices give 2 × 2 = 4 additions.');
ask('splits','为什么 n 为奇数时不能把所有字母删光？|Why is it impossible to delete every letter when n is odd?',
 '每步删掉两个相同的半串，所以每个字母被删去的数量都是偶数。原串中每种字母正好有 n 个。|Each move deletes two equal halves, removing an even number of each letter. The original contains exactly n copies of each letter.');
ask('splits-full','什么情况下，一次删除就够了？|When is a single deletion sufficient?',
 '要一次清空就得按原顺序选中全部字符。只有原串前后两半相同，整串才是合法的一步。|Clearing everything in one move forces you to select every character in order. The two halves of the original must be identical.');
ask('palin','为什么对手不能从 20 颗石子直接走到 10 颗？|Why can your opponent not move directly from 20 stones to 10?',
 '这需要拿走 10 颗。10 倒过来是 01，不能作为正回文数取走。|That would require removing 10. Its digits reverse to 01, so it is not a legal palindrome.');
ask('dice','A 与 B 胜出的次数相等，第三枚骰子能补出胜负环吗？|Can a third die complete a cycle if A and B win equally often against each other?',
 '不能。A 与 B 之间没有胜负关系，A 就只能跟 C 比出胜负，无法既赢一枚又输一枚。|No. A has no win or loss against B, leaving only C. A cannot then beat one die and lose to another.');
ask('chips','为何只试“全部都是 A”和“全部都是 B”可能漏掉最差情况？|Why can checking only all-A and all-B gifts miss the worst case?',
 '从零开始，用 3 个 B 换 3 个 A，目标是 3 个 A。给 3 个同类筹码都能达到目标，给 1 个 A 和 2 个 B 却无法交易。|Start empty, trade 3 B for 3 A and aim for 3 A. Three gifts of either single type work. One A and two B leave too few B for a trade.');

// Mixed practice.
ask('uddered','如果把字母表反过来，连续听到 `aa` 和 `ab` 各需要几遍？为什么？|With the usual alphabet reversed, how many performances do `aa` and `ab` each need? Why?',
 '都要两遍。每一遍里只有一个 a，而且 b 在 a 前面。反过来听到 `ba` 就只需要一遍。|Both take two performances. There is only one a per performance, and b comes before a. In contrast, `ba` needs just one.');
ask('abcs','给出一个 A 和 B 相等的例子。若先去掉重复值，哪一步会出错？|Choose A equal to B. Which step would fail if you removed duplicates?',
 '若 A = B = 2，C = 5，排序后前两项都应是 2。去重后第二项变成了 4，也就是 A+B。|With A = B = 2 and C = 5, the first two sorted entries should both be 2. Removing duplicates makes the second entry 4, the sum A+B.');
ask('liars','如果所有人都说 `G`，为什么仍然可以在某个给定位置找到最优答案？|If every claim begins with `G`, why is there still an optimal answer at a listed position?',
 '最大的给定位置至少等于所有人的下限，所有说法都成立。错误数是 0，已经不能再小。|The largest listed point meets every lower bound. All claims are true, and zero false claims is the best possible count.');
ask('hungry','若唯一一批货恰好在第 T 天送到，你的程序会算几顿晚饭？|If the only delivery comes on day T, how many dinners does your program count?',
 '牛能吃一顿。干草早晨送到，第 T 天的晚饭也包含在要求里。|One dinner. The hay arrives in the morning and the evening of day T is included.');
ask('productive','如果到达时恰好关门也算成功，哪一个比较需要改变？|If arriving exactly at closing were allowed, which comparison would change?',
 '到达时刻可以等于关门时刻。把 `s < limits[v - 1]` 改成 `s <= limits[v - 1]`，排序和下标都不变。|Arrival may equal closing. Change `s < limits[v - 1]` to `s <= limits[v - 1]`. The order and index stay the same.');
ask('mex','如果目标是 n，改完后还有空间存放重复的数吗？这和最后一行答案有什么关系？|For target n, is there room for duplicates in the final list? How does that explain the last answer?',
 '没有。0 到 n−1 各要一份，恰好占满 n 个位置。每缺一种就要改一项，重复的数或等于 n 的数正好提供这些位置。|No. One copy of each value from 0 to n−1 fills all n positions. Each missing value requires one edit. Duplicates and copies of n supply exactly the required slots.');
ask('stamp-grid','如果 `.` 会把纸重新涂白，你的哪一步推理就不再成立？|If a dot painted the paper white, which step of your argument would fail?',
 '后一次盖章可能擦掉前一次涂黑的格子。所有单独安全的放法不能再随意叠加，顺序也会影响结果。|A later impression could erase earlier ink. Placements safe in isolation could no longer be freely combined, and order could matter.');
ask('lonely','如果照片允许恰好两头牛，`GH` 会被数几次？原来哪一步保证了不会重复？|If two-cow photos were allowed, how many times might `GH` be counted? Which part of the original argument prevented that?',
 '会数两次。一张只有 G 和 H 的照片里，两头牛都是自己品种的唯一一头。原题至少有三头，排除了这种情况。|Twice. Each of the two cows would be the only one of its breed. The original minimum length of three rules this out.');

// Available only after the mock, in the review workspace.
ask('stars','两张照片之间位移为零。一个黑格至少需要几颗初始的星？|With no displacement, how many initial stars does a black pixel need?',
 '一颗就够。同一颗星两次都留在原地，就会在叠加图中产生一个黑格。|One is enough. The same star can remain at that location in both pictures, producing a black pixel.');
ask('moos','列表 `1 1 2 2` 中，`1 2 2` 计几次？|How often does `1 2 2` count in `1 1 2 2`?',
 '只算一次。开头可以选两个位置，但两种选法得到的三个数完全相同。|Once. There are two choices of starting position, but both produce the same triple of values.');
ask('checkups','把所有输出行相加，应该得到什么数？|What should the sum of all output lines be?',
 '每个区间恰好落入一个匹配数类别。从长度 1 到 n，一共有 `n + (n−1) + … + 1 = n(n+1)/2` 个区间。|Every interval contributes to exactly one match count. Lengths 1 through n give `n + (n−1) + … + 1 = n(n+1)/2` intervals.');
ask('typing','只看屏幕最后一个字母，能否确定最后按的是哪个键？|Can the last letter on the screen tell you the final key pressed?',
 '能。两个按键都会在最后加上自己。即使按 O 发生了翻转，它也只影响先前已有的字符。|Yes. Each key appends itself. Even when O flips letters, it flips only the letters that were there before.');
ask('hunt','有一个位置从未被任何操作用到。它怎样影响最高分和最优方案数？|One position never appears in any move. How does it affect the best score and the number of best boards?',
 '把这个位置固定成 M 或 O，最高分相同。其他位置每有一种最优填法，这里都有两种选法，所以方案数翻倍。|The best score is the same with that cell fixed to M or O. Every best assignment of the other cells has two extensions, doubling the count.');
ask('milk','如果 1、2、4 桶分别卖 3、5、6，需要 3 桶时最少花多少？|Suppose deals of 1, 2 and 4 buckets cost 3, 5 and 6. How much do you need to spend for 3 buckets?',
 '花 6 买 4 桶。恰好买 3 桶最少要 3 + 5 = 8，但题目允许多买。|Spend 6 on four buckets. Exactly three would cost at least 3 + 5 = 8, but extra milk is allowed.');

// C++ bridge.
ask('cpp-time','读到 `2 5` 时，为什么答案是 125？|Why does input `2 5` give 125?',
 '把两小时换成 120 分钟，再加已经以分钟为单位的 5。只有第一个数要乘 60。|Two hours give 120 minutes. The extra 5 is already in minutes. Only the first number needs a factor of 60.');
ask('cpp-packs','两个 `int` 相乘后才存入 `long long`，大数就安全吗？|Is it safe to multiply two large `int` values and then store the result in a `long long`?',
 '乘法发生在赋值之前，可能已经超出 `int` 的范围。先把一个因子转成 `long long`，例如 `1LL * n * m`。|Multiplication happens before assignment and can already overflow an `int`. Make one factor a `long long` first, as in `1LL * n * m`.');
ask('cpp-range','当 a 和 b 都等于 6 时，哪些读数应该算进去？|When a and b both equal 6, which readings count?',
 '恰好等于 6 的每一次读数都算。两个端点重合，闭区间仍然包含这个值。|Every occurrence of 6 counts. A closed interval with equal endpoints still contains that value.');
ask('cpp-neighbors','n = 2 时，循环体应该执行几次？|How many times should the loop checking both neighbors run for n = 2?',
 '零次。两个位置都是端点。先在循环条件中确认两边的下标存在，再访问元素。|Zero. Both entries are endpoints. Check that both neighboring indices exist before accessing either one.');
ask('cpp-word','两个字符串完全相同，应该打印什么？|What should you print for identical strings?',
 '打印 `NO`。题目要求刚好一个位置不同，零处不同也不符合。|Print `NO`. Exactly one mismatch is required. Zero is too few.');
ask('cpp-func','每个分数都能放入 `int`，为什么总和仍可能需要 `long long`？|Why can the sum need `long long` even if each score fits in `int`?',
 '500 个 10⁹ 的和是 5 × 10¹¹。累加变量和返回值都要能表示这个总和。|Five hundred copies of 10⁹ sum to 5 × 10¹¹. Both the accumulator and the return type must hold that total.');
ask('cpp-ranking','计时结果全相同，3 名选手的顺序应该是什么？|In what order should three runners finish if all times tie?',
 '输出 `3 2 1`。时间相等时比较编号，编号大者在前。|Print `3 2 1`. At equal times the larger ID comes first.');
ask('cpp-freq','为什么不能直接返回映射中键的个数？|Why is the number of keys in the map not enough?',
 '在 `4 4 7` 中有两个键，只有 7 出现一次。还要检查各键对应的次数。|In `4 4 7` there are two keys. Only 7 occurs once. Check the count stored for each key.');
ask('cpp-grid','两行、五列的网格，答案要有几个数？|How many answers does a grid with two rows and five columns need?',
 '每列一个，共五个。每次读完一行，都把这一行的标记加到对应的列。|Five, one per column. Each new row adds its marks to the corresponding columns.');
ask('cpp-gate','四件同价商品有多少对？为什么不算 12 对？|Four items share one price. How many pairs are there, and why not 12?',
 '选第一件有 4 种，第二件有 3 种。每对都以相反的两种顺序出现，所以有 4 × 3 ÷ 2 = 6 对。|There are four choices for the first item and three for the second. Both orders describe the same pair, giving 4 × 3 ÷ 2 = 6.');

// Silver practice.
ask('ledger','有负数时，为什么两个前缀相减仍然有效？|Why does subtracting two prefixes work with negative entries?',
 '区间之前的每一笔都在两个前缀里出现一次。相减时它们各自抵消，无论正负。|Every transaction before the range appears in both prefixes. Subtraction cancels it regardless of its sign.');
ask('sevens','同一个余数出现三次，想要最长一段，应保留哪一次的位置？|A remainder appears three times. Which position should you keep to find the longest range?',
 '保留最早的位置。对每个新的右端点，它能给出最大的距离。余数 0 还要考虑长度为 0 的前缀。|Keep the earliest occurrence. It gives the largest distance to any later endpoint. For remainder 0, include the empty prefix.');
ask('plots','减掉矩形上方和左方之后，为什么要把左上角加回来？|Why restore the upper-left corner after subtracting the top and left strips?',
 '那个区域同时属于两条带，在原总数里只有一份，却被减了两次。补回一份，它对答案的贡献才是零。|That area lies in both strips. It was counted once but removed twice. Restoring one copy makes its contribution zero.');
ask('shifts','一组人只在第 4 时段工作。在哪个时段撤销这次增加？|If a group works only in slot 4, where should its increase be cancelled?',
 '第 5 时段。第 4 时段仍要算上他们。若第 4 时段已经是最后一个，可以多留一个位置记录撤销。|Slot 5. Slot 4 still includes them. If 4 is the last slot, reserve one extra entry for the cancellation.');
ask('coats','从网格线 x = 2 涂到 x = 5，涂了几列？|How many columns lie between grid lines x = 2 and x = 5?',
 '3 列。左边界分别是 2、3、4，到了 5 这条线就结束。|Three. Their left boundaries are 2, 3 and 4. The paint stops at line 5.');
ask('events','`[1,4)` 和 `[4,6)` 能否都选？|Can you accept both `[1,4)` and `[4,6)`?',
 '可以。第一个区间在 4 之前结束占用，时刻 4 只属于第二个区间。|Yes. The first booking excludes time 4, which belongs only to the second.');
ask('at-most','最轻和最重的两个包能一起拿时，为什么能一次数出多对？|If the lightest and heaviest remaining bags fit, why can you count several pairs at once?',
 '把最重的换成中间任意一个都不会变重。最轻的包能和剩下的每一个包配对。|Replacing the heaviest with any bag between them cannot increase the sum. The lightest can pair with every other remaining bag.');
ask('types','左端移走一颗珠子，颜色数一定会减 1 吗？|Does removing the leftmost bead always lose one color?',
 '只有移走的是这种颜色的最后一颗时才会少一种。否则只是该颜色的数量减少。|Only if it was the last bead of that color. Otherwise its frequency drops but the color remains.');
ask('paired','最后只剩同一组的 6 头牛，每头用时 8。还要算多久？|Six cows remain in a single group with time 8 each. How long do their pairs take?',
 '它们组成三对，同时开始。每对用时 16，所以只需拿 16 和前面各对的最长时间比较。|The three pairs start together. Each takes 16, so compare 16 with the longest time among earlier pairs.');
ask('score-band','区间 `[5,5]` 中有三份 5，两个查找边界应该落在哪里？|For range `[5,5]` with three copies of 5, where do the two search boundaries belong?',
 '左边界是第一个 5，右边界是最后一个 5 的下一个位置。两个前缀相减得到 15。|Start at the first 5 and stop just past the last 5. Subtracting the corresponding prefixes gives 15.');
ask('factory','若第 12 分钟已经做够，第 13 分钟还有可能不够吗？|If enough parts are ready at minute 12, can there be too few at minute 13?',
 '已经完成的零件不会消失。时间增加，完成数只会保持或增加，所以可以查找第一个够用的时刻。|Finished parts remain finished. The count never decreases, so we can search for the first sufficient time.');
ask('sensors','间距至少 7 的方案可行，间距至少 6 呢？|If a minimum spacing of 7 works, what about 6?',
 '原方案直接满足较小的要求。可行的最小间距要求从小到大连成一段，可以找它的右端点。|The same arrangement satisfies the weaker requirement. Feasible spacing thresholds form an initial interval, so search for its right end.');
ask('convention','所有牛同时到达，为什么最多等待时间可以是 0？|Why can the maximum wait be zero if all cows arrive together?',
 '总座位数保证足够。把牛分到各辆车后，最早与最晚到达的时间都相同，每辆车都可以立刻出发。|Total capacity is sufficient. On each bus the first and last arrival times agree, so every bus can leave immediately.');
ask('inbox','把所有人的收到数相加，应该等于什么？|What should the sum of all received counts equal?',
 '正好是 m。每条消息只有一个接收者，即使相同的发送者重复发送也要逐次计算。|Exactly m. Each message has one recipient, including every repeated message.');
ask('connect','四个互不连通的区域，最少要几条新路？为什么？|Four separate regions remain. How many new roads are necessary, and why?',
 '一条新路最多把区域数减 1，所以至少要 3 条。把另外三个区域分别连到第一个区域，3 条就够。|One road reduces the count by at most one, so at least three are necessary. Connect each other region to the first to attain three.');
ask('multi-source','为什么要在搜索开始前把全部起点放进队列？|Why put every source into the queue before starting the search?',
 '它们都在第 0 分钟收到消息。先处理全部第 0 分钟的城镇，再扩展第 1 分钟的城镇，才能按最早到达时间处理。|All sources receive the message at minute zero. Processing every minute-zero town before minute-one towns keeps the search in arrival order.');
ask('icy','3 × 3 的冰块只有中心为空，周长是多少？|A 3 × 3 block of ice has only its center missing. What is its perimeter?',
 '外边界有 12 条单位边，中心空洞又露出 4 条，总周长为 16。|There are 12 unit edges outside and 4 more along the hole. The perimeter is 16.');
ask('teams','三个人两两都要求不同队，为什么无法分组？|Three people each require a different team from both others. What goes wrong?',
 '第一人在哪队都一样。其余两人都只能在另一队，却又被要求不同队。|Whichever team the first person joins, both others must join the opposite team. That violates the requirement between them.');
ask('branches','切掉一条边后，一侧有 s 个点，为什么只需知道 s 和 n？|After cutting one edge, one side has s vertices. Why are s and n enough?',
 '另一侧恰有 n−s 个点，大小差就是 `abs(n−2s)`。不用再遍历另一侧。|The other side contains n−s vertices. The difference is `abs(n−2s)`, so a second traversal is unnecessary.');
ask('mootube','一条边的值恰好等于 k，搜索可以走过去吗？|Can the search cross an edge whose value equals k?',
 '可以。题目要求路径上的最小值至少为 k。只有低于 k 的边才使通过它的路径全部失效。|Yes. The minimum along the path must be at least k. Only a value below k disqualifies every path through that edge.');
ask('visits-silver','一头牛轮到过了，后来者还可能成功拜访它吗？|Can a later visitor succeed after the host has already taken a turn?',
 '可能。若它想去的农场主人已经离开，它就会留在家中。轮到过和已经出发是两件事。|Yes. If its own host had already left, it stayed home. Having taken a turn does not imply having departed.');
ask('overlap','同一时刻有机器启动也有机器停止，这一瞬间本身贡献多少时长？|Some machines start at the exact time others stop. How much duration does that instant contribute?',
 '0。先用旧数量结算到这一刻为止的时间段，再合并这一刻的所有变化，得到下一个时间段的数量。|Zero. Use the old count for the interval ending here. Apply all changes at this instant to get the count for the next interval.');
ask('tickets','两张同价票售出一张后，为什么要按位置删除？|Why erase by iterator after selling one of two equal-price tickets?',
 '在 `multiset` 中按值删除会把相同价格的票全部删掉。按迭代器删除只移走选中的一张。|Erasing a value from a `multiset` removes every copy of that price. Erasing an iterator removes only the selected ticket.');
ask('helpcross','一只鸡能帮两头牛，为什么优先帮更早结束等待的那头？|If a chicken can help two cows now, why prefer the earlier deadline?',
 '若把这只鸡留给较晚截止的牛，而较早截止的牛在之后还能匹配，就可以交换两次匹配。较晚截止的牛也一定能等到那个时刻。|Suppose this chicken helps the later deadline and a later chicken helps the earlier one. Swap the two matches. The later deadline can still use that later chicken.');
ask('dance','模拟分配时，最后一头牛上台的时刻就是结束时刻吗？|Is the performance over when the last cow steps onto the stage?',
 '还要等所有台上的牛表演完。最后结束的时间是台上各位置结束时间的最大值。|All remaining performances must finish. The end time is the maximum finish time across the occupied places.');
ask('bits','检查第 0 位，实际上是在判断什么？|What does checking bit 0 tell you?',
 '它决定奇偶性。更高位的值都是 2 的倍数，只有最低位可以多贡献 1。|It gives parity. Every higher bit contributes a multiple of two. Only the lowest bit can add one.');
ask('flips','同一个开关连续按两次，为什么其他灯和这盏灯都没有净变化？|Why does pressing one switch twice leave the entire row unchanged?',
 '两次操作都只翻转同一位。第一次取反，第二次恢复，其他位始终没动。|Both presses flip only that bit. The second restores its previous value. No other bit ever changes.');
ask('subsets','若目标是 0，为什么答案一定是 1？|Why is the answer always 1 for target 0?',
 '每张卡都是正数。只要至少选一张，总和就大于 0。唯一的选择是空集。|Every card is positive. Taking any card makes the sum positive. Only the empty selection works.');
ask('xor-zero','为什么要在扫描之前记一次值为 0 的前缀？|Why record one zero prefix before scanning?',
 '它代表空前缀。若前几项的异或刚好为 0，它们和空前缀匹配，才能数到从第一项开始的这一段。|It represents the empty prefix. When the first few entries have XOR zero, matching against it counts the range starting at the first item.');
ask('milk-sum','连续两次收到完全相同的询问，输出一定相同吗？|Must two identical consecutive queries give the same output?',
 '一定相同。替换只对当前询问生效。下一次仍从原数组开始。|Yes. A replacement only lasts for one query. The next starts with the original array.');
ask('best-line','两个结果分别为 `3 2` 和 `3 2 1`，哪一个更大？|Which result is greater: `3 2` or `3 2 1`?',
 '共同部分完全相同。第一个是第二个的前缀，按题意较长的 `3 2 1` 更大。|The shared part is identical. The first is a prefix of the second, so the longer `3 2 1` wins.');
ask('silver-checkups','若两行共 3 个位置，全部都是 1，答案是多少？|Both rows have three entries, all 1. What is the answer?',
 '6 种区间都不会改变序列。每次有 3 处匹配，所以总和为 18。|All six reversals leave the row unchanged. Each gives three matches, for a total of 18.');

// Silver mock reviews.
ask('cake','只有两块蛋糕时，Elsie 能拿到多少？|With only two cakes, how much does Elsie receive?',
 '0。Bessie 第一次合并后只剩一块，游戏立刻结束，全部归 Bessie。|Zero. Bessie’s first merge leaves one cake, ending the game immediately. Bessie takes it all.');
ask('forest','两条保护规则的区间有重叠。一棵保留的树可以同时计入两条吗？|Can one retained tree help satisfy two overlapping conservation rules?',
 '可以，只要它在两个区间内。规则统计最后剩下的树，不会消耗这棵树。|Yes, if it lies inside both intervals. The rules count surviving trees without using them up.');
ask('belts','倒着撤销一天的设置，原来能走出去的格子会突然出不去吗？|Can undoing one day’s placement make a previously escapable cell impossible to escape from?',
 '不会。刚空出的格子始终能重新选原来的方向，因此之前那套完整的方向仍是一个可行选择。|No. The newly free cell can still take its old direction. The previous complete assignment remains available.');
ask('line-queries','新来的牛 t 在时刻 t 刚结束时在哪个位置？|Where is the newly arrived cow t just after step t?',
 '在位置 t。队首移动完成以后，新牛才加入队尾。它不会参与这一轮前移。|At position t. It joins the end only after the front move, so it does not shift forward in that step.');
ask('reactor','若一条等式是 `a₁ + a₁ = 7`，能否让装置 1 停用来解决？|Could you deactivate device 1 to handle `a₁ + a₁ = 7`?',
 '不能。等式始终要满足。两倍整数不可能等于 7，因此这组输入无解。|No. Every equation remains mandatory. Twice an integer cannot equal 7, so the instance is impossible.');
ask('window-sum','相邻两扇窗口的奇偶性不同。移出的位和移入的位能相同吗？|Adjacent windows have different parities. Can the departing and entering bits be equal?',
 '不能。中间的位完全重合。如果移出的位和移入的位一样，1 的个数也相同，奇偶性就不会变。|No. All the interior bits are shared. Equal departing and entering bits leave the number of ones unchanged and preserve parity.');
