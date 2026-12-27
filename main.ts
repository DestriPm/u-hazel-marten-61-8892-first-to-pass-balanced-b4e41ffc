import fs from 'node:fs';

function isBalanced(s) {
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
      const last = stack.pop();
      if (map[last] !== char) {
        return false;
      }
    }
  }
  return stack.length === 0;
}

const input = fs.readFileSync(0, 'utf8');
const lines = input.split('\n');
for (const line of lines) {
  if (line.trim()) {
    process.stdout.write(isBalanced(line) ? 'true\n' : 'false\n');
  }
}
