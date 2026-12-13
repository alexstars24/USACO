// Small, unrelated inputs let the learner check Python syntax without revealing a plan.
import {byTask} from './model.js';
function example(id,code,output,note){
  Object.assign(byTask(id),{syntax:code,syntaxOutput:String(output),syntaxNote:note});
}
example('rain',`line = "8 12"
a, b = map(int, line.split())
print(a + b)`,20,
  '`split()` 得到两段文本。`map` 依次把它们转成整数，再分给两个名字。|`split()` gives two pieces of text. `map` applies `int` to each piece. The two names receive the two numbers.');
example('minimum',`names = ["Lin", "Jo", "Sam"]
for i in range(len(names)):
    print(i, names[i])`,'0 Lin\n1 Jo\n2 Sam',
  '`i` 是下标，`names[i]` 才是对应的名字。|`i` is the index. `names[i]` is the name at that index.');
example('order',`for n in [6, 4, 1]:
    if n == 4:
        break
    print(n)`,6,
  '`break` 立即退出所在循环。因此 4 和 1 都不打印。|`break` immediately leaves its loop. Neither 4 nor 1 is printed.');
example('battery',`x = -4
print(min(x, 2))
print(max(x, 2))`,'-4\n2',
  '`min` 取较小值，`max` 取较大值。它们不会改变 x。|`min` returns the smaller value and `max` the larger. Neither changes x.');
example('lamps',`text = "ant"
letters = list(text)
letters[0] = "i"
print(text, "".join(letters))`,'ant int',
  '可以修改列表里的单个字符。`join` 把字符拼回一串。原字符串保持不变。|A list lets you replace a character. `join` puts the characters back together. The original string stays unchanged.');
example('marker',`points = [(4, 8), (6, 1)]
for x, y in points:
    print(x - y)`,'-4\n5',
  '每次循环取出一对值。第一个交给 x，第二个交给 y。|Each iteration unpacks one pair. The first value goes to x and the second to y.');
example('pairs',`for i in range(2):
    for j in range(2, 4):
        print(i, j)`,'0 2\n0 3\n1 2\n1 3',
  '外层每走一步，内层都要从头跑完。|For each outer value, the inner loop runs from its beginning to its end.');
example('lineup',`from itertools import permutations
for item in permutations("xy"):
    print("".join(item))`,'xy\nyx',
  '`permutations` 逐个产生排列。`join` 把每个排列里的字符拼在一起。|`permutations` yields one ordering at a time. `join` combines the letters in that ordering.');
example('packs',`sizes = [5, 8]
more = [x + 1 for x in sizes]
sizes.extend(more)
print(sizes)`,'[5, 8, 6, 9]',
  '先生成一个新列表。`extend` 把里面的值逐个追加到原列表。|Make a separate list first. `extend` appends its individual values to the original list.');
example('codes',`def first(text):
    if not text:
        return "empty"
    return text[0]

print(first(""), first("jet"))`,'empty j',
  '`return` 交回结果，也立即结束这次函数调用。|`return` sends a result back and immediately ends this call.');
example('visits',`colors = set()
colors.add("blue")
colors.add("blue")
print(len(colors), "red" in colors)`,'1 False',
  '集合中同一个值只保留一份。`in` 检查是否存在。|A set keeps just one copy of a value. `in` checks membership.');
example('badges',`stock = {"pear": 2}
stock["pear"] -= 1
stock["plum"] = stock.get("plum", 0) + 1
print(stock["pear"], stock["plum"])`,'1 1',
  '查不到键时，`get` 返回给定的默认值。只有赋值才会写入字典。|For a missing key, `get` returns the default. Assignment is what writes the new entry.');
example('relay',`score = [0, 42, 67, 58]
print(score[1], score[3])`,'42 58',
  '这里故意空出下标 0。编号 1 的分数可以直接用下标 1 读取。|Index 0 is unused here. The score for label 1 is at index 1.');
example('trips',`ages = [8, 3, 9]
small_first = sorted(ages)
print(ages)
print(small_first)`,'[8, 3, 9]\n[3, 8, 9]',
  '`sorted` 返回新列表，旧列表不变。|`sorted` returns a new list and leaves the original alone.');
example('shows',`items = [(8, "p"), (3, "b"), (3, "a")]
for number, name in sorted(items):
    print(number, name)`,'3 a\n3 b\n8 p',
  '元组按第一项比较。第一项相同时，才看第二项。|Tuples compare their first items first. The second items break ties.');
example('cycle',`print(17 // 5)
print(17 % 5)`,'3\n2',
  '17 可以分成 3 个 5，还剩 2。|Seventeen contains three complete groups of five, with two left over.');
example('undo',`for c in reversed("abc"):
    print(c)`,'c\nb\na',
  '`reversed` 让循环从末尾走向开头。|`reversed` lets the loop visit items from last to first.');
example('tiles',`for size in [2, 3]:
    print(size, 14 // size, 14 % size)`,'2 7 0\n3 4 2',
  '最后一列是余数。余数为 0 表示正好分完。|The last column is the remainder. Zero means the division is exact.');
example('runs',`s = "plane"
print(s[0], s[-1], len(s))`,'p e 5',
  '下标 0 是第一个字符，−1 是最后一个。|Index 0 selects the first character; −1 selects the last.');
example('pattern',`text = "winter"
print(text[1:4])`,'int',
  '`[1:4]` 取下标 1、2、3，不取 4。|`[1:4]` takes indices 1, 2 and 3, excluding 4.');
example('rainfall',`lines = ["9 3", "7 1"]
for line in lines:
    x, y = map(int, line.split())
    print(x - y)`,'6\n6',
  '每一行都要单独拆成两个整数。|Split each line into its own pair of integers.');
example('islands',`letters = ["cat", "fox"]
r, c = 1, 0
print(letters[r][c])`,'f',
  '先选行，再选这一行中的字符。|Select the row first, then a character in that row.');
example('route',`print(abs(-7), abs(2))`,'7 2',
  '`abs` 给出一个数到 0 的距离。|`abs` gives the distance from a number to zero.');
example('boards',`data = "8 2 7 1"
a, b, c, d = map(int, data.split())
print(a, c)`,'8 7',
  '用四个名字按输入顺序接收四个数。|Four names receive four numbers in the given order.');
example('colors',`letters = ["x"] * 4
letters[2] = "y"
print("".join(letters))`,'xxyx',
  '列表可以逐项修改。空字符串作为分隔符时，字符之间没有空格。|Edit a list one position at a time. An empty separator joins without spaces.');
example('arrange',`numbers = list(range(3, 11, 3))
print(*numbers)`,'3 6 9',
  '`range` 第三个数是步长。`print(*numbers)` 把列表拆成几个参数，用空格分隔。|The third argument of `range` is the step. The star passes separate arguments to `print`, which puts spaces between them.');
example('largepairs',`points = {"red": 6}
print(points.get("red", 0))
print(points.get("blue", 0))`,'6\n0',
  '`get` 查到键就返回对应的值，查不到就返回第二个参数。|`get` returns the stored value, or the second argument when the key is missing.');
example('total',`scores = [6, 2, 9]
for index, score in enumerate(scores):
    print(index, score)`,'0 6\n1 2\n2 9',
  '`enumerate` 同时给出下标和对应的值。|`enumerate` supplies each index alongside its value.');
example('herdle',`rows = ["SUN", "DAY"]
word = "".join(rows)
print(word, word[3])`,'SUNDAY D',
  '拼接保留原顺序。下标从 0 开始数。|Joining preserves order. Indices start at zero.');
example('daisy',`a = [8, 3, 4, 7]
part = a[1:3]
print(len(part), sum(part))`,'2 7',
  '切片包含左端，下标到达右端就停止。|A slice includes its left index and stops before its right index.');
example('college',`values = [50, 20, 20]
print(sorted(values))
print(4 * 10 ** 9)`,'[20, 20, 50]\n4000000000',
  '`sorted` 保留重复项。Python 的整数可以表示很大的乘积。|`sorted` keeps duplicates. Python integers can hold large products.');
example('cheese',`visits = {}
square = (2, 8)
visits[square] = 7
print(visits[(2, 8)])`,7,
  '两个整数构成的元组可以作为字典的一个键。|A pair of integers in a tuple works as a single dictionary key.');
example('splits',`labels = [3, 5, 3]
print(len(labels))
print(*labels)`,'3\n3 5 3',
  '两个 `print` 分别输出两行。第二行打印列表各项，不带方括号。|The two calls print separate lines. The second prints the items without brackets.');
example('palin',`ticket = "00072"
print(len(ticket))
print(ticket[0])`,'5\n0',
  '用字符串保存数字时，可以逐个查看字符。字符 `"0"` 与整数 `0` 不相等。|Digits stored as a string can be inspected individually. The character `"0"` is different from the integer `0`.');
example('dice',`row = [7, 6, 5, 4, 3, 2]
print(row[:3])
print(row[3:])`,'[7, 6, 5]\n[4, 3, 2]',
  '两个切片在下标 3 处分开。下标 3 属于后一段。|The slices meet at index 3. The item at index 3 is in the second slice.');
example('chips',`lines = ["1 3 2 4 6", "2 4 3 5 8"]
for line in lines:
    x, y, z, w, v = map(int, line.split())
    print(x, v)`,'1 6\n2 8',
  '每次进入循环时，这五个名字会接收新一组数。|On each pass these five names receive a new set of numbers.');
example('stars',`table = [[0] * 3 for _ in range(2)]
table[0][1] = 5
print(table)`,'[[0, 5, 0], [0, 0, 0]]',
  '每轮创建独立的新行，所以改第一行不会改到第二行。|Each iteration creates a distinct row. Editing the first row leaves the second one alone.');
example('moos',`data = [3, 2, 3]
counts = [0] * 4
for value in data:
    counts[value] += 1
print(counts)`,'[0, 0, 1, 2]',
  '数值可以直接当下标，前提是列表足够长。|A value can be an index if the list has enough entries.');
example('checkups',`words = ["up", "up", "down"]
print(sum(word == "up" for word in words))`,2,
  '在求和时，真值按 1 计算，假值按 0 计算。|In a sum, a true comparison counts as 1 and a false one as 0.');
example('typing',`for i in range(3, -1, -1):
    print(i)`,'3\n2\n1\n0',
  '步长 −1 表示倒着走。终点 −1 不包含在内。|A step of −1 counts downward. The stop value −1 is excluded.');
example('hunt',`scores = [5, 2, 5, 4]
print(max(scores), scores.count(5))`,'5 2',
  '`count` 统计给定值在列表中出现的次数。|`count` returns the number of occurrences of a given value.');
example('milk',`print(2 ** 3)
print(19 // 8, 19 % 8)`,'8\n2 3',
  '`**` 计算幂。第二行同时打印整数商和余数。|`**` raises a number to a power. The second line prints the integer quotient and remainder.');
example('splits-full',`word = "PEN"
print(word.index("E"))
print(word.replace("E", ""))`,'1\nPN',
 '已知字母存在时，`index` 给出它第一次出现的下标。`replace` 返回替换后的新字符串，原字符串不变。|For a letter known to be present, `index` returns its first position. `replace` returns a modified string without changing the original.');

example('uddered',`word = "sky"
print(word.index("k"))`,1,
  '`index` 从 0 开始数，返回第一次找到的位置。这里已经知道字符一定存在。|`index` returns the first matching position, counting from zero. Here we know the character exists.');
example('abcs',`items = [6, 2, 6]
items.sort()
print(items[0], items[-1])`,'2 6',
  '`sort()` 把原列表从小到大排列。下标 `-1` 取最后一项。|`sort()` puts the original list in increasing order. Index `-1` reads the last item.');
example('liars',`label, size = "S 12".split()
items = [(label, int(size)), ("M", 15)]
for _, number in items:
    print(number)`,'12\n15',
  '`split()` 得到的两项都是文本。只把第二项转成整数。循环中的 `_` 是普通变量名，表示这次用不到第一项。|`split()` gives two strings. Convert just the second one to an integer. The loop uses `_` as a name for the first item, which we do not need here.');
example('hungry',`hours = [4, 6]
for h in hours:
    print(min(h, 5))`,'4\n5',
  '`min` 返回两个参数中较小的值。如果两者相等，就返回这个共同的值。|`min` returns the smaller of two values. If they are equal, it returns that shared value.');
example('productive',`scores = [5, 8, 5, 2]
scores.sort(reverse=True)
print(scores)`,'[8, 5, 5, 2]',
  '`reverse=True` 让 `sort` 按降序排列。两个 5 都保留。|`reverse=True` requests descending order. Both copies of 5 remain.');
example('mex',`bins = [0] * 4
for item in [3, 1, 3]:
    bins[item] += 1
print(bins)`,'[0, 1, 0, 2]',
  '四个位置的下标是 0、1、2、3。每次只修改 `item` 指定的那个位置。|Four positions have indices 0, 1, 2 and 3. Each update changes only the position named by `item`.');
example('stamp-grid',`points = {(2, 0)}
points.update([(1, 3), (2, 0)])
print(len(points))`,2,
  '`update` 把列表里的各个坐标加入集合。已有坐标再次加入时不会增加集合大小。|`update` adds the coordinates from the list to the set. A repeated coordinate does not increase its size.');
example('lonely',`text = "item42"
j = len(text) - 1
while j >= 0 and text[j].isdigit():
    j -= 1
print(text[:j + 1])`,'item',
  '`isdigit()` 判断一个字符是不是数字。先检查下标，`j` 小于零时 `and` 右边就不会求值。|`isdigit()` tests for a digit. Check the index first. Once `j` is negative, Python skips the right side of `and`.');
