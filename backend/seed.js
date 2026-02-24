const mongoose = require('mongoose');
const { Challenge } = require('./database');
require('dotenv').config();

const challenges = [
    {
        id: 'comp_001',
        title: 'Move Zeroes',
        description: 'Given an array `nums`, move all `0`\'s to the end of it while maintaining the relative order of the non-zero elements.\n\n**Example:**\nInput: `[0, 1, 0, 3, 12]`\nOutput: `[1, 3, 12, 0, 0]`\n\n**Note:** Minimize operations.',
        difficulty: 'easy',
        coins: 70,
        category: 'Algorithms',
        supportedLanguages: ['javascript', 'python', 'c', 'java'],
        starterTemplates: {
            javascript: `function moveZeroes(nums) {\n    // Write your code here\n    \n    return nums;\n}`,
            python: `def move_zeroes(nums):\n    # Write your code here\n    \n    return nums`,
            c: `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n// Write your function here\nvoid moveZeroes(int* nums, int numsSize) {\n    // Your logic\n}\n\nint main() {\n    // Helper to read simple array input like [0, 1, 0...]\n    // For competitive coding in C, use scanf\n    int nums[100];\n    int size = 0;\n    int val;\n    // Simple parser for [a, b, c] format\n    char c;\n    while (scanf("%d%c", &val, &c) == 2) {\n        nums[size++] = val;\n        if (c == ']') break;\n    }\n    \n    moveZeroes(nums, size);\n    \n    // Print output\n    printf("[");\n    for(int i=0; i<size; i++) {\n        printf("%d%s", nums[i], i==size-1 ? "" : ", ");\n    }\n    printf("]");\n    return 0;\n}`,
            java: `import java.util.*;\n\npublic class Main {\n    public static void moveZeroes(int[] nums) {\n        // Write your code here\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String input = scanner.nextLine(); // Read [0, 1, ...]\n        input = input.replace("[", "").replace("]", "");\n        String[] parts = input.split(", ");\n        int[] nums = new int[parts.length];\n        for(int i=0; i<parts.length; i++) nums[i] = Integer.parseInt(parts[i]);\n        \n        moveZeroes(nums);\n        \n        System.out.println(Arrays.toString(nums));\n    }\n}`
        },
        driverTemplates: {
            javascript: `
                const input = __TEST_INPUT__; // Injected by backend
                // USER_CODE_HERE
                const result = moveZeroes(JSON.parse(input));
                console.log(JSON.stringify(result));
            `,
            python: `import sys, json
# USER_CODE_HERE
if __name__ == "__main__":
    input_str = '__TEST_INPUT__'
    nums = json.loads(input_str)
    result = move_zeroes(nums)
    print(json.dumps(result, separators=(',', ':')))
`
        },
        testCases: [
            { input: '[0, 1, 0, 3, 12]', expectedOutput: '[1,3,12,0,0]' },
            { input: '[0, 0, 1]', expectedOutput: '[1,0,0]' },
            { input: '[4, 2, 0, 1, 0]', expectedOutput: '[4,2,1,0,0]' }
        ]
    },
    {
        id: 'comp_002',
        title: 'Longest Word',
        description: 'Return the longest word from a given sentence.\n\n**Example:**\nInput: `"Mentorix builds developers"`\nOutput: `"developers"`',
        difficulty: 'easy',
        coins: 50,
        category: 'Strings',
        supportedLanguages: ['javascript', 'python', 'c', 'java'],
        starterTemplates: {
            javascript: `function longestWord(sen) {\n    // Write your code here\n    \n    return sen;\n}`,
            python: `def longest_word(sen):\n    # Write your code here\n    \n    return sen`,
            c: `char* longestWord(char* sen) {\n    // Write your code here\n    \n    return sen;\n}`,
            java: `class Solution {\n    public String longestWord(String sen) {\n        // Write your code here\n        \n        return sen;\n    }\n}`
        },
        driverTemplates: {
            javascript: `
                // USER_CODE_HERE
                const result = longestWord(JSON.parse(__TEST_INPUT__));
                console.log(JSON.stringify(result));
            `,
            python: `import sys, json
# USER_CODE_HERE
if __name__ == "__main__":
    sen = json.loads('__TEST_INPUT__')
    print(json.dumps(longest_word(sen)))
`
        },
        testCases: [
            { input: '"AI is powerful"', expectedOutput: '"powerful"' },
            { input: '"Mentorix builds developers"', expectedOutput: '"developers"' }
        ]
    },
    {
        id: 'comp_003',
        title: 'First Non-Repeating Character',
        description: 'Find the first character in a string that does not repeat. If all characters repeat, return an empty string.\n\n**Example:**\nInput: `"swiss"`\nOutput: `"w"`',
        difficulty: 'medium',
        coins: 85,
        category: 'Strings',
        supportedLanguages: ['javascript', 'python', 'c', 'java'],
        starterTemplates: {
            javascript: `function firstUniqChar(s) {\n    // Write your code here\n    \n    return "";\n}`,
            python: `def first_uniq_char(s):\n    # Write your code here\n    \n    return ""`,
            c: `#include <stdio.h>\n// Write your code here\n// NOTE: Implement main() to read string from stdin`,
            java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        // Read input from System.in\n        // Write your logic\n    }\n}`
        },
        driverTemplates: {
            javascript: `
                // USER_CODE_HERE
                const result = firstUniqChar(JSON.parse(__TEST_INPUT__));
                console.log(JSON.stringify(result));
            `,
            python: `import sys, json
# USER_CODE_HERE
if __name__ == "__main__":
    s = json.loads('__TEST_INPUT__')
    print(json.dumps(first_uniq_char(s)))
`
        },
        testCases: [
            { input: '"swiss"', expectedOutput: '"w"' },
            { input: '"leetcode"', expectedOutput: '"l"' },
            { input: '"aabb"', expectedOutput: '""' }
        ]
    },
    {
        id: 'comp_004',
        title: 'Valid Anagram',
        description: 'Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.\n\n**Example:**\nInput: `s = "listen", t = "silent"`\nOutput: `true`',
        difficulty: 'medium',
        coins: 90,
        category: 'Strings',
        supportedLanguages: ['javascript', 'python', 'c', 'java'],
        starterTemplates: {
            javascript: `function isAnagram(s, t) {\n    // Write your code here\n    \n    return false;\n}`,
            python: `def is_anagram(s, t):\n    # Write your code here\n    \n    return False`,
            c: `#include <stdio.h>\n#include <stdbool.h>\n// Write your code here\n// NOTE: Implement main() to read JSON array input`,
            java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        // Read input from System.in\n    }\n}`
        },
        driverTemplates: {
            javascript: `
                // USER_CODE_HERE
                const args = JSON.parse(__TEST_INPUT__);
                const result = isAnagram(args[0], args[1]);
                console.log(JSON.stringify(result));
            `,
            python: `import sys, json
# USER_CODE_HERE
if __name__ == "__main__":
    args = json.loads('__TEST_INPUT__')
    print(json.dumps(is_anagram(args[0], args[1])))
`
        },
        testCases: [
            { input: '["listen", "silent"]', expectedOutput: 'true' },
            { input: '["rat", "car"]', expectedOutput: 'false' },
            { input: '["anagram", "nagaram"]', expectedOutput: 'true' }
        ]
    },
    {
        id: 'comp_005',
        title: 'Rotate Array',
        description: 'Given an array, rotate the array to the right by `k` steps, where `k` is non-negative.\n\n**Example:**\nInput: `nums = [1, 2, 3, 4, 5], k = 2`\nOutput: `[4, 5, 1, 2, 3]`',
        difficulty: 'medium',
        coins: 95,
        category: 'Arrays',
        supportedLanguages: ['javascript', 'python', 'c', 'java'],
        starterTemplates: {
            javascript: `function rotate(nums, k) {\n    // Write your code here\n    \n    return nums;\n}`,
            python: `def rotate(nums, k):\n    # Write your code here\n    \n    return nums`,
            c: `#include <stdio.h>\n// Write your code here\n// NOTE: Implement main()`,
            java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        // Read input from System.in\n    }\n}`
        },
        driverTemplates: {
            javascript: `
                // USER_CODE_HERE
                const args = JSON.parse(__TEST_INPUT__);
                const result = rotate(args[0], args[1]);
                console.log(JSON.stringify(result));
            `,
            python: `import sys, json
# USER_CODE_HERE
if __name__ == "__main__":
    args = json.loads('__TEST_INPUT__')
    result = rotate(args[0], args[1])
    print(json.dumps(result, separators=(',', ':')))
`
        },
        testCases: [
            { input: '[[1, 2, 3, 4, 5], 2]', expectedOutput: '[4,5,1,2,3]' },
            { input: '[[1, 2], 1]', expectedOutput: '[2,1]' },
            { input: '[[1], 0]', expectedOutput: '[1]' }
        ]
    }
];

async function seed() {
    try {
        if (mongoose.connection.readyState === 0) {
            const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mentorix';
            await mongoose.connect(MONGODB_URI);
        }

        await Challenge.deleteMany({});
        console.log('🗑️ Cleared existing challenges');

        await Challenge.insertMany(challenges);
        console.log(`✅ Seeded ${challenges.length} competitive challenges successfully`);

        mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
}

seed();
