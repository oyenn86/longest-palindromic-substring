# longest-palindromic-substring

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/oyenn86/longest-palindromic-substring/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/oyenn86/longest-palindromic-substring/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

For each input line, writes the length of its longest palindromic
substring. Characters are compared exactly as written — letter case,
spaces and punctuation all count — and an empty line answers `0`.

The grader interface is file-based: the program reads the single
`/input/<id>.in` file and writes one integer per line to
`/output/<id>.out`. When `/input` is absent it falls back to standard
input and output, which is handy for local runs.

The scan is Manacher's algorithm over the raw bytes, linear in the size
of each line, with separate odd/even radius arrays and no sentinel
characters, so lines containing `^`, `#` or `$` are handled correctly.

## Run it

```sh
printf 'babad\ncbbd\nforgeeksskeegfor\na\n\n' | node main.ts
# 3
# 2
# 10
# 1
# 0
```

Requires Node.js 22.18 or later (TypeScript runs as-is).
