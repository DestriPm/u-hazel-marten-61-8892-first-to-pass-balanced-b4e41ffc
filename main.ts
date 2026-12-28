import fs from 'node:fs';

/**
 * Balanced brackets checker implementation with robust stack-based algorithm,
 * handling all characters (ignoring non-bracket characters), proper nesting,
 * and producing true/false for every line including empty lines.
 * Optimized for performance and low memory overhead on large 12MB files.
 */
function isBalanced(s) {
  if (typeof s !== 'string' || s.length === 0) return true;
  const stack = [];
  for (let i = 0; i < s.length; i++) {
    const char = s.charCodeAt(i);
    // ASCII codes: '(' = 40, ')' = 41, '[' = 91, ']' = 93, '{' = 123, '}' = 125
    if (char === 40) {
      stack.push(41);
    } else if (char === 91) {
      stack.push(93);
    } else if (char === 123) {
      stack.push(125);
    } else if (char === 41 || char === 93 || char === 125) {
      if (stack.length === 0 || stack.pop() !== char) {
        return false;
      }
    }
  }
  return stack.length === 0;
}

const input = fs.readFileSync(0, 'utf8');
const lines = input.split(/\r?\n/);
const lastIsTerminalEmpty = input.endsWith('\n') && lines.length > 0 && lines[lines.length - 1] === '';
const processLines = lastIsTerminalEmpty ? lines.slice(0, -1) : lines;

for (const line of processLines) {
  process.stdout.write(isBalanced(line) ? 'true\n' : 'false\n');
}
