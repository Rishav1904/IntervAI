// Only used when the room has no assigned problem.
export const DEFAULT_PROBLEM = {
  title: 'Sum two integers',
  difficulty: 'Easy',
  description: 'Read two space-separated integers from standard input and print their sum.',
  examples: [
    { input: '3 5', output: '8' },
    { input: '-4 1', output: '-3' },
  ],
  constraints: ['Both integers are between -10000 and 10000.'],
};

export const DEFAULT_CODE = {
  javascript: "const input = require('fs').readFileSync(0, 'utf8').trim();\n// Write your solution here\n",
  typescript: "const input = require('fs').readFileSync(0, 'utf8').trim();\n// Write your solution here\n",
  python: "import sys\ntext = sys.stdin.read().strip()\n# Write your solution here\n",
  cpp: "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    return 0;\n}\n",
};
