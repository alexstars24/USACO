# USACO · Bronze to Gold

[Open the workbook](https://alexstars24.github.io/USACO/) · [Course outline](https://alexstars24.github.io/USACO/#home)

A self-paced programming course for desktop browsers. It starts after [PyForge Stage 1](https://alexstars24.github.io/PyForge/) or equivalent Python basics. The first visit opens lesson 0.1; returning visits resume the last lesson or problem. Choose **Language** for English or Simplified Chinese.

## Course

| Stage | Where to start | What you learn to do |
| --- | --- | --- |
| 0 · Competition foundations | [0.1](https://alexstars24.github.io/USACO/#learn/0.1) | Read a statement, write a complete Python program, estimate the work and find counterexamples. |
| 1 · Bronze → Silver | [1.1](https://alexstars24.github.io/USACO/#learn/1.1) | Simulate rules, search possibilities, count, sort, construct answers and explain why they work. Finish with unfamiliar Bronze problems. |
| 2 · Switching to C++ | [11.1](https://alexstars24.github.io/USACO/#learn/11.1) | Rebuild familiar ideas in C++17, starting with a complete program. Learn to compile, debug and submit it. |
| 3 · Silver → Gold | [13.1](https://alexstars24.github.io/USACO/#learn/13.1) | Solve larger problems with range sums, two pointers, binary search, graphs, trees, event processing and bit operations. Finish with unfamiliar Silver problems. |

The 108 lessons are self-paced. If you already know a topic, try its **Exercise** first. Predict one result by hand before running your code. Once you pass, answer the question in **Tests** before opening the explanation beneath it.

## Choosing a problem

- **Course** on [Home](https://alexstars24.github.io/USACO/#home) lists each exercise with its lesson. Open **Course outline** in the upper left while working to jump to another lesson or exercise. Some exercises are past USACO problems, such as Daisy Chains in [2.2](https://alexstars24.github.io/USACO/#learn/2.2).
- [Extra problems](https://alexstars24.github.io/USACO/#practice) lists 30 Bronze and 24 Silver problems outside lessons and mocks. Every title opens a workbook editor. **Start here** suggests a problem without revealing its technique. **Resume** brings unfinished work to the top. **Official problem** opens the original statement and practice judge.
- [Timed mock contests](https://alexstars24.github.io/USACO/#mock) reserves two complete papers per division. Try one, review your mistakes and save the other for a fresh attempt. The timer starts only after confirmation.

After [1.4](https://alexstars24.github.io/USACO/#learn/1.4), **Try an unseen problem** opens a problem from **Extra problems**. Both routes share the same draft and result. **Back to course** returns to the lesson or exercise you left. The last page of [0.9](https://alexstars24.github.io/USACO/#learn/0.9) links common difficulties to their lessons.

## Using the workbook

- **Playground** opens a full-width editor in the current lesson or problem language. Python and C++ each have a separate scratch draft and input. Running a snippet leaves your solution and test results untouched. Playground is unavailable during timed mocks.
- **Run** beside an example executes it as written. **Try** copies it to the editor. The editor’s **Run** uses the **Input** tab. **Step** traces Python, including the steps leading to an exception.
- **Check** runs the local tests. A failed test stays visible while you edit. Choose **Use failing input** to try it in **Run** or **Step**. Check again to grade your changes.
- **Syntax** illustrates the language on different data. **Reference** links unfamiliar terms to their first lessons. Using a hint, explanation or reference solution before passing marks the attempt as assisted. Click the filename to download your source, recover earlier versions or **Start again**. Opening an earlier attempt’s code before passing a retry also counts as help.
- There are 145 locally checked problems: 79 lesson exercises, 54 extra problems and 12 mock problems. These include 85 distinct USACO problems. All extra problems have bilingual statements, a worked sample, hints, a step-by-step explanation, reference code and a follow-up question.
- **Timed mock contests** offers two Bronze papers (January 2025 and the 2026 Second Contest) and two Silver papers (December 2024 and the 2026 First Contest). Each has three problems and one continuous four-hour clock. Closing the page does not pause it. **Submit** records the current version locally. Review compares the final submission with any later draft.
- **Progress and review** stores attempts, notes and mock reviews in the current browser. Use **Export** before changing browsers or clearing site data. **Import** replaces progress after confirmation. There is no account or cloud sync.

## Practice and official judging

This is an independent educational project. The course draws on the [USACO Guide Bronze](https://usaco.guide/bronze) and [Silver](https://usaco.guide/silver) syllabi, [How to Practice](https://usaco.guide/general/practicing) and [Contest Strategy](https://usaco.guide/general/contest-strategy). Past problems come from the [USACO archive](https://usaco.org/index.php?page=training). The workbook uses its own restatements, explanations, code and tests. Original problem links are available in practice and after a mock.

Use the original statement for exact requirements and the official practice judge to check your program on the full test data. The workbook uses standard input and output throughout; lesson 12.7 covers older file-based problems. Local test counts and timing do not predict an official score or promotion. Before competing, check the [current rules](https://usaco.org/index.php?page=instructions) and [schedule](https://usaco.org/). Close this workbook and other study aids during live contests.

For a past problem in lessons or **Extra problems**, record the result manually under **My notes** → **USACO practice result**. Find it in **Progress and review** → **USACO practice log**. Mock results have their own review page. The workbook does not submit to USACO or retrieve scores.

## Running and testing

GitHub Pages serves `main` → `/docs` directly. There is no build step. For a local copy:

```sh
python3 -B -m http.server 8246 --bind 127.0.0.1 --directory docs
```

Open `http://127.0.0.1:8246/`. The first run of each language loads its own WebAssembly tools (roughly 13 MiB for Python, 18 MiB for C++). A worker runs code in the browser; the workbook does not send code to a grading server. The C++ runner uses an older WebAssembly build of Clang and libc++, with a limited system library. Prefer standard headers. Some native extensions, memory limits and execution times differ from the competition environment.

From the repository root, use Python 3, a recent Node.js with ES module support and a C++17 compiler (`CXX` defaults to `c++`):

```sh
python3 -B tools/verify.py      # bilingual content, runnable examples, solutions and validators
python3 -B tools/crosscheck.py  # compare selected solutions with independent small-case programs
```

With the local server running, Chrome installed and Playwright available on the Node module path:

```sh
node tools/browser.cjs --all --flows
```

Omit `--all` for a shorter runtime check. `--flows` exercises the editor, practice, mocks, backups and both languages. Set `SITE` to a published root URL ending in `/` to test that deployment in a fresh profile.

## Files and credits

- `docs/course/` holds the lessons, problems, scoring conditions, glossary and tests. `docs/js/` handles navigation, editors, workers and local judging. The reading layout and serif webfont follow PyForge.
- [CodeMirror 5.65.16](https://github.com/codemirror/codemirror5/tree/5.65.16) · [MIT license](docs/vendor/cm/LICENSE).
- [Pyodide 0.27.5](https://github.com/pyodide/pyodide/tree/0.27.5) with Python 3.12.7 · [MPL 2.0](docs/vendor/python/LICENSE) · [Python license](docs/vendor/python/PSF-LICENSE).
- [wasm-clang](https://github.com/binji/wasm-clang/tree/648c4a89997a351eef75cdaec3ef5b89d4937dec) · [Apache 2.0](docs/vendor/cpp/LICENSE) · [LLVM notices](docs/vendor/cpp/LICENSE.llvm). The bundled loader separates standard output from diagnostics, compiles without optimization for interactive runs and links the supplied compiler builtins.
