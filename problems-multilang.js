/* =========================================
   MENTORIX PRACTICE PROBLEMS DATABASE
   Languages: Python, C (Java Removed)
   ========================================= */

// API Configuration
const API_BASE_URL = 'http://localhost:3000';

// Language Configuration
const LANGUAGE_CONFIG = {
    python: {
        name: 'Python',
        id: 71,
        extension: '.py',
        comment: '#'
    },
    c: {
        name: 'C',
        id: 50,
        extension: '.c',
        comment: '//'
    }
};

/* 
   PROBLEMS LIST
   Total: 6 Problems
*/
const PROBLEMS_MULTILANG = [
    {
        id: 'twosum',
        title: "Two Sum",
        difficulty: "easy",
        description: "Find indices of two numbers that add up to a target.",
        fullDescription: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
        coins: 50,
        constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "-10^9 <= target <= 10^9"],
        examples: [
            { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
        ],
        starterCode: {
            python: "def twoSum(nums, target):\n    # Write your code here\n    pass",
            c: "#include <stdio.h>\n#include <stdlib.h>\n\nint* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    // Write your code here\n    *returnSize = 2;\n    int* result = (int*)malloc(2 * sizeof(int));\n    return result;\n}"
        },
        testCases: [
            { input: "2,7,11,15 | 9", expected: "0,1" },
            { input: "3,2,4 | 6", expected: "1,2" }
        ]
    },
    {
        id: 'factorial',
        title: "Factorial Calculator",
        difficulty: "easy",
        description: "Calculate the factorial of a non-negative integer.",
        fullDescription: "Write a function to calculate the factorial of a number `n`. The factorial of n is the product of all positive integers less than or equal to n. Factorial of 0 is 1.",
        coins: 30,
        constraints: ["0 <= n <= 12"],
        examples: [
            { input: "n = 5", output: "120", explanation: "5 * 4 * 3 * 2 * 1 = 120" }
        ],
        starterCode: {
            python: "def factorial(n):\n    # Write your code here\n    pass",
            c: "#include <stdio.h>\n\nint factorial(int n) {\n    // Write your code here\n    return 0;\n}"
        },
        testCases: [
            { input: "5", expected: "120" },
            { input: "0", expected: "1" },
            { input: "3", expected: "6" }
        ]
    },
    {
        id: 'palindrome',
        title: "Valid Palindrome",
        difficulty: "medium",
        description: "Check if a string is a palindrome.",
        fullDescription: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.",
        coins: 60,
        constraints: ["1 <= s.length <= 2 * 10^5"],
        examples: [
            { input: "s = \"racecar\"", output: "true" }
        ],
        starterCode: {
            python: "def isPalindrome(s):\n    # Write your code here\n    pass",
            c: "#include <stdio.h>\n#include <stdbool.h>\n#include <string.h>\n\nbool isPalindrome(char* s) {\n    // Write your code here\n    return false;\n}"
        },
        testCases: [
            { input: "racecar", expected: "true" },
            { input: "hello", expected: "false" }
        ]
    },
    {
        id: 'fibonacci',
        title: "Fibonacci Number",
        difficulty: "easy",
        description: "Calculate the nth Fibonacci number.",
        fullDescription: "The Fibonacci numbers are a sequence where F(n) = F(n-1) + F(n-2), with F(0)=0 and F(1)=1. Calculate F(n).",
        coins: 40,
        constraints: ["0 <= n <= 30"],
        examples: [
            { input: "n = 2", output: "1", explanation: "1 + 0 = 1" }
        ],
        starterCode: {
            python: "def fib(n):\n    # Write your code here\n    pass",
            c: "#include <stdio.h>\n\nint fib(int n) {\n    // Write your code here\n    return 0;\n}"
        },
        testCases: [
            { input: "2", expected: "1" },
            { input: "4", expected: "3" },
            { input: "10", expected: "55" }
        ]
    },
    {
        id: 'evenodd',
        title: "Even or Odd",
        difficulty: "easy",
        description: "Determine if a number is even or odd.",
        fullDescription: "Write a function that returns 'Even' if the number is even, and 'Odd' if the number is odd.",
        coins: 20,
        constraints: ["-10^9 <= n <= 10^9"],
        examples: [
            { input: "n = 2", output: "\"Even\"" }
        ],
        starterCode: {
            python: "def checkEvenOdd(n):\n    # Write your code here\n    pass",
            c: "#include <stdio.h>\n\nchar* checkEvenOdd(int n) {\n    // Write your code here\n    return \"\";\n}"
        },
        testCases: [
            { input: "2", expected: "Even" },
            { input: "7", expected: "Odd" },
            { input: "0", expected: "Even" }
        ]
    },
    {
        id: 'findmax',
        title: "Find Maximum",
        difficulty: "easy",
        description: "Find the largest number in an array.",
        fullDescription: "Given an array of integers, find and return the maximum value.",
        coins: 35,
        constraints: ["1 <= nums.length <= 100"],
        examples: [
            { input: "nums = [1, 5, 3]", output: "5" }
        ],
        starterCode: {
            python: "def findMax(nums):\n    # Write your code here\n    pass",
            c: "#include <stdio.h>\n\nint findMax(int* nums, int numsSize) {\n    // Write your code here\n    return 0;\n}"
        },
        testCases: [
            { input: "1,5,3", expected: "5" },
            { input: "-1,-5,-2", expected: "-1" }
        ]
    }
];

// Attach to window for global access
window.PROBLEMS_MULTILANG = PROBLEMS_MULTILANG;
window.API_BASE_URL = API_BASE_URL;
