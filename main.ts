// Longest palindromic substring length, one answer per input line.
//
// The grader places the test case in /input/<id>.in (the only file there)
// and reads answers from /output/<id>.out, so that file pair is the real
// interface; standard input is only a fallback for local runs.
//
// Characters are compared exactly as written: letter case, spaces and
// punctuation all count. An empty line answers 0.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Manacher's algorithm over raw bytes: d1[i] is the radius count of odd
// palindromes centred at i, d2[i] of even palindromes centred between
// i-1 and i. No sentinel characters are inserted, so input lines may
// freely contain ^, # or $ without breaking the scan.
function longestPalindrome(s: Uint8Array): number {
  const n = s.length;
  if (n === 0) return 0;
  let best = 1;

  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  if (best === n) return best; // the whole line already wins

  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

function solve(data: Buffer): string {
  const answers: string[] = [];
  let start = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      // LF ends a line; the piece after the final LF is not a line.
      answers.push(String(longestPalindrome(data.subarray(start, i))));
      start = i + 1;
    }
  }
  if (start < data.length) {
    // No trailing LF (outside the stated format): still answer the tail.
    answers.push(String(longestPalindrome(data.subarray(start))));
  }
  return answers.length ? answers.join("\n") + "\n" : "";
}

function main(): void {
  // Local grading hands the directories over as environment variables;
  // on the server they are unset and the fixed paths apply.
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  let inputName: string | undefined;
  try {
    inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
  } catch {
    inputName = undefined;
  }
  if (inputName !== undefined) {
    const data = readFileSync(inputDir + "/" + inputName);
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(
      outputDir + "/" + inputName.slice(0, -3) + ".out",
      solve(data),
    );
  } else {
    process.stdout.write(solve(readFileSync(0)));
  }
}

main();
