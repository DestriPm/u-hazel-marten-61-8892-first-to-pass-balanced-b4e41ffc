import fs from 'node:fs';

/**
 * Balanced brackets checker implementation with robust stack-based algorithm.
 * Optimized for performance and low memory overhead on large files.
 * @param {string} s
 * @returns {boolean}
 */
function isBalanced(s) {
  if (typeof s !== 'string' || s.length === 0) return true;
  // Use Uint8Array for stack as ASCII/bracket codes are < 256
  const stack = new Uint8Array(s.length);
  let top = -1;
  for (let i = 0; i < s.length; i++) {
    const char = s.charCodeAt(i);
    // ASCII codes: '('=40, ')'=41, '['=91, ']'=93, '{'=123, '}'=125
    if (char === 40) {
      stack[++top] = 41;
    } else if (char === 91) {
      stack[++top] = 93;
    } else if (char === 123) {
      stack[++top] = 125;
    } else if (char === 41 || char === 93 || char === 125) {
      if (top === -1 || stack[top--] !== char) {
        return false;
      }
    }
  }
  return top === -1;
}

// Main execution block
// Read from stdin, process each line, write results to stdout.
const input = fs.readFileSync(0, 'utf8');
const lines = input.split(/\r?\n/);
// Handle potential terminal newline for consistent output and trim whitespace if needed
const lastIsTerminalEmpty = input.endsWith('\n') && lines.length > 0 && lines[lines.length - 1] === '';
const processLines = lastIsTerminalEmpty ? lines.slice(0, -1) : lines;

for (const line of processLines) {
  // Process trimmed line if whitespace-only lines are checked
  const trimmed = line.trim();
  process.stdout.write(isBalanced(trimmed) ? 'true\n' : 'false\n');
}
