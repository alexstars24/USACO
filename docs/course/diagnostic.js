// Pre-course Python diagnostic check (4 short sections, 12 questions).
// Every code snippet is executed and checked against `output` by tools/verify.py.
export const diagnosticSections=[
  {
    id:'A',
    title:'A · 变量、条件与整数运算|A · Variables, conditionals, and integer math',
    note:'读题后把规则写成条件判断和算式，离不开分支顺序、整除取余和变量更新。|Turning problem rules into code relies on branch order, integer division/remainders, and how variables update.',
    reviewTip:'如果这一组有做错的题，复习一下 `if`/`elif`/`else` 的执行顺序、`//` 与 `%` 的含义，以及变量按行依次赋值的过程。|If you missed anything here, briefly review `if`/`elif`/`else` branch order, `//` vs `%`, and how assignments evaluate top to bottom.',
    questions:[
      {
        id:'A1',
        prompt:'下面这段代码会输出什么？|What does this snippet print?',
        code:'x = 8\nif x >= 10:\n    tag = "A"\nelif x >= 5:\n    tag = "B"\nelif x >= 8:\n    tag = "C"\nelse:\n    tag = "D"\nprint(tag)',
        output:'B',
        options:['`B`','`C`','`BC`'],
        correct:0,
        explain:'`if / elif / else` 只会执行**第一个**条件为真的分支。`x = 8` 先不满足 `>= 10`，接着命中 `x >= 5`，把 `tag` 设为 `"B"` 后就会跳过后面的 `elif x >= 8`。|An `if / elif / else` chain runs only the **first** branch whose condition is true. With `x = 8`, `x >= 10` is false, `x >= 5` matches first (`tag = "B"`), and the later `elif x >= 8` is skipped.'
      },
      {
        id:'A2',
        prompt:'整数除法 `//` 与取余 `%` 的输出结果是什么？|What do integer division `//` and remainder `%` print here?',
        code:'print(17 // 5, 17 % 5)',
        output:'3 2',
        options:['`3.4 2`','`3 2`','`3 3`'],
        correct:1,
        explain:'`17 = 3 × 5 + 2`。`//` 求商的整数部分得到 `3`，`%` 求余数得到 `2`（不会带小数）。|`17 = 3 × 5 + 2`. `//` gives the integer quotient `3`, and `%` gives the remainder `2` (no decimals).'
      },
      {
        id:'A3',
        prompt:'修改 `a` 之后，`b` 会跟着变吗？这段代码输出什么？|After `a` changes, does `b` change too? What is printed?',
        code:'a = 4\nb = a + 3\na = 10\nprint(a, b)',
        output:'10 7',
        options:['`10 13`','`10 7`','`4 7`'],
        correct:1,
        explain:'执行 `b = a + 3` 时，`b` 立刻算出并保存数值 `7`，而不是记住“永远等于 `a + 3`”。后面把 `a` 改成 `10`，`b` 依然是 `7`。|When `b = a + 3` runs, `b` stores the computed value `7`—not a live formula tied to `a`. Reassigning `a = 10` leaves `b` at `7`.'
      }
    ]
  },
  {
    id:'B',
    title:'B · 循环与下标范围|B · Loops and ranges',
    note:'竞赛题几乎每题都要遍历数据或枚举组合，看准循环的起止边界能避开大量越界和少算一次的错误。|Nearly every contest problem iterates over data or pairs; reading loop bounds accurately prevents off-by-one bugs.',
    reviewTip:'如果这一组有做错的题，重点练一下 `range(start, stop)` 不含终点、`while` 退出时机，以及两层循环如何枚举无序对 `(i, j)`。|If you missed anything here, practice `range(start, stop)` (stop excluded), tracing `while` loop exits, and nested loops over pairs `(i, j)`.',
    questions:[
      {
        id:'B1',
        prompt:'下面循环结束后，`total` 是多少？|What is `total` after this loop finishes?',
        code:'total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)',
        output:'10',
        options:['`10`','`15`','`6`'],
        correct:0,
        explain:'`range(1, 5)` 从 `1` 开始、在 `5` 之前停下，所以 `i` 依次取 `1, 2, 3, 4`，总和是 `1 + 2 + 3 + 4 = 10`。|`range(1, 5)` starts at `1` and stops before `5`, so `i` visits `1, 2, 3, 4`, giving `1 + 2 + 3 + 4 = 10`.'
      },
      {
        id:'B2',
        prompt:'下面这段 `while` 循环最终输出什么？|What does this `while` loop print?',
        code:'n = 1\nsteps = 0\nwhile n < 10:\n    n *= 2\n    steps += 1\nprint(n, steps)',
        output:'16 4',
        options:['`8 3`','`16 4`','`16 3`'],
        correct:1,
        explain:'逐步追踪：`1 → 2`（第 1 步）、`2 → 4`（第 2 步）、`4 → 8`（第 3 步）；此时 `8 < 10` 仍成立，再做一步变成 `16`（第 4 步），`16 < 10` 为假才停下。|Trace step by step: `1 → 2` (1), `2 → 4` (2), `4 → 8` (3). Since `8 < 10` is still true, one more step gives `16` (4), and then `16 < 10` stops the loop.'
      },
      {
        id:'B3',
        prompt:'两层循环结束后，`count` 是多少？|What is `count` after these nested loops finish?',
        code:'count = 0\nfor i in range(4):\n    for j in range(i + 1, 4):\n        count += 1\nprint(count)',
        output:'6',
        options:['`6`','`12`','`16`'],
        correct:0,
        explain:'当 `i = 0` 时 `j` 取 `1, 2, 3`（3 次）；`i = 1` 时 `j` 取 `2, 3`（2 次）；`i = 2` 时 `j` 取 `3`（1 次）；`i = 3` 时 `range(4, 4)` 为空。共 `3 + 2 + 1 = 6` 对。|For `i = 0`, `j` takes `1, 2, 3` (3); for `i = 1`, `2, 3` (2); for `i = 2`, `3` (1); for `i = 3`, none. Total: `3 + 2 + 1 = 6` pairs.'
      }
    ]
  },
  {
    id:'C',
    title:'C · 列表、字符串与引用|C · Lists, strings, and aliasing',
    note:'读入一行输入、按位置取字符、以及模拟状态更新，都依赖列表与字符串的基本行为。|Reading input lines, indexing text, and updating state in simulation all depend on list and string basics.',
    reviewTip:'如果这一组有做错的题，复习一下 0 起始下标与负下标、`.split()` 返回的是字符串列表，以及列表赋值 `b = a` 与复制 `a.copy()` 的区别。|If you missed anything here, review 0-based and negative indices, why `.split()` produces strings, and the difference between `b = a` and `a.copy()`.' ,
    questions:[
      {
        id:'C1',
        prompt:'这段字符串下标代码会输出什么？|What does this string indexing snippet print?',
        code:'word = "USACO"\nprint(word[1] + word[-1])',
        output:'SO',
        options:['`UO`','`SO`','`SA`'],
        correct:1,
        explain:'下标从 `0` 开始，所以 `word[1]` 是第 2 个字符 `"S"`；负下标 `-1` 表示最后一个字符 `"O"`，拼起来是 `"SO"`。|Indexing starts at `0`, so `word[1]` is the second character `"S"`, and `-1` refers to the last character `"O"`, giving `"SO"`.'
      },
      {
        id:'C2',
        prompt:'注意数据类型：下面会输出什么？|Watch the data type: what does this print?',
        code:'parts = "12 5 30".split()\nprint(parts[0] + parts[1])',
        output:'125',
        options:['`17`','`125`','`12 5`'],
        correct:1,
        explain:'`.split()` 拆出来的是字符串列表 `["12", "5", "30"]`，不是整数。字符串相加是拼接，所以 `"12" + "5"` 得到 `"125"`；要做加法必须先用 `int(...)` 转换。|`.split()` returns strings `["12", "5", "30"]`, not integers. Adding strings concatenates them (`"12" + "5" == "125"`). Convert with `int(...)` before doing math.'
      },
      {
        id:'C3',
        prompt:'改了 `b[1]` 之后，`a[1]` 是多少？|After modifying `b[1]`, what is `a[1]`?',
        code:'a = [3, 6, 9]\nb = a\nb[1] = 0\nprint(a[1])',
        output:'0',
        options:['`6`','`0`','报错|Error'],
        correct:1,
        explain:'`b = a` 并没有新建列表，只是让 `a` 和 `b` 指向**同一个**列表，所以改 `b[1]` 会同步改掉 `a[1]`。想独立备份一份，要写 `b = a.copy()`。|`b = a` does not copy the list—both names refer to the **same** list, so changing `b[1]` also changes `a[1]`. Use `b = a.copy()` when you want an independent copy.'
      }
    ]
  },
  {
    id:'D',
    title:'D · 字典、集合与函数|D · Dictionaries, sets, and functions',
    note:'Bronze 中后段会频繁用字典计数、用集合去重查重，以及把重复逻辑拆成带返回值的函数。|Later Bronze chapters rely heavily on dictionaries for counting, sets for uniqueness, and helper functions that return values.',
    reviewTip:'如果这一组有做错的题，复习一下 `dict.get(key, 0)`、集合自动去重和 `in` 查询，以及 `return` 如何把结果交回调用处。|If you missed anything here, review `dict.get(key, 0)`, how sets deduplicate and test membership with `in`, and how `return` passes values back to the caller.',
    questions:[
      {
        id:'D1',
        prompt:'下面这段用字典统计频数的代码输出什么？|What does this dictionary frequency snippet print?',
        code:'counts = {}\nfor ch in "abac":\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts["a"], counts.get("z", 0))',
        output:'2 0',
        options:['`2 0`','`1 0`','报错|Error'],
        correct:0,
        explain:'`"a"` 出现两次所以 `counts["a"]` 是 `2`；`"z"` 不在字典里，但 `counts.get("z", 0)` 会安全返回默认值 `0` 而不会报 `KeyError`。|`"a"` appears twice so `counts["a"]` is `2`. `"z"` is missing, and `counts.get("z", 0)` safely returns the fallback `0` instead of raising `KeyError`.'
      },
      {
        id:'D2',
        prompt:'把列表转成集合后，输出是什么？|What is printed after converting this list to a set?',
        code:'nums = [4, 2, 4, 7, 2]\nseen = set(nums)\nprint(len(seen), 4 in seen)',
        output:'3 True',
        options:['`5 True`','`3 True`','`3 False`'],
        correct:1,
        explain:'集合只保留互不相同的元素，所以 `seen` 里只有 `{2, 4, 7}` 共 `3` 个元素，且 `4 in seen` 为 `True`。|A set keeps only distinct elements, leaving `{2, 4, 7}` of length `3`, and `4 in seen` is `True`.'
      },
      {
        id:'D3',
        prompt:'下面调用自定义函数后输出什么？|What does calling this function print?',
        code:'def double(x):\n    return x * 2\n\nprint(double(3) + double(5))',
        output:'16',
        options:['`16`','`6 10`','报错|Error'],
        correct:0,
        explain:'`return` 会把计算结果交回调用位置：`double(3)` 得到 `6`，`double(5)` 得到 `10`，相加后打印 `16`。如果函数里只写了 `print` 没写 `return`，返回值是 `None`，相加会报错。|`return` hands the computed value back to the caller: `double(3)` gives `6` and `double(5)` gives `10`, summing to `16`. Printing without `return` would return `None` and fail to add.'
      }
    ]
  }
];
