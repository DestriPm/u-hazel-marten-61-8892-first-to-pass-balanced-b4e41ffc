import fs from 'node:fs';

/**
 * Balanced brackets checker implementation with robust stack-based algorithm,
 * clean processing, and edge case support (such as empty stack on closing bracket).
 */
function isBalanced(s) {
  if (typeof s !== 'string') return false;
  const stack = [];
  const map = {
    '(': ')',
    '[': ']',
    '{': '}'
  };
  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    if (map[char]) {
      stack.push(char);
    } else if (char === ')' || char === ']' || char === '}') {
      if (stack.length === 0) return false;
      const last = stack.pop();
      if (map[last] !== char) {
        return false;
      }
    }
  }
  return stack.length === 0;
}

const input = fs.readFileSync(0, 'utf8');
const lines = input.split(/\r?\n/);
for (const line of lines) {
  const trimmed = line.trim();
  if (trimmed.length > 0) {
    process.stdout.write(isBalanced(trimmed) ? 'true\n' : 'false\n');
  }
}
