/* =========================================
   MENTORIX PROBLEM DATABASE - JAVASCRIPT ONLY
   10 Problems with Mock AI Analysis
   ========================================= */

const PROBLEMS = [
    {
        id: 'twoSum',
        title: 'Two Sum',
        difficulty: 'Easy',
        coins: 50,
        description: 'Find two numbers that add up to the target.',
        fullDescription: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution.`,
        example: {
            input: '[2, 7, 11, 15], target = 9',
            output: '[0, 1]',
            explanation: 'Because nums[0] + nums[1] == 9'
        },
        starterCode: `function twoSum(nums, target) {
    // Your code here
    
}`,
        testCases: [
            { input: { nums: [2, 7, 11, 15], target: 9 }, expected: [0, 1] },
            { input: { nums: [3, 2, 4], target: 6 }, expected: [1, 2] },
            { input: { nums: [3, 3], target: 6 }, expected: [0, 1] }
        ],
        solution: `function twoSum(nums, target) {
    const map = {};
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map[complement] !== undefined) {
            return [map[complement], i];
        }
        map[nums[i]] = i;
    }
    return [];
}`
    },
    {
        id: 'validParentheses',
        title: 'Valid Parentheses',
        difficulty: 'Easy',
        coins: 50,
        description: 'Check if brackets are balanced.',
        fullDescription: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

Valid means brackets must close in the correct order.`,
        example: {
            input: '"()[]{}"',
            output: 'true'
        },
        starterCode: `function isValid(s) {
    // Your code here
    
}`,
        testCases: [
            { input: { s: "()" }, expected: true },
            { input: { s: "()[]{}" }, expected: true },
            { input: { s: "(]" }, expected: false },
            { input: { s: "([)]" }, expected: false }
        ],
        solution: `function isValid(s) {
    const stack = [];
    const map = { ')': '(', '}': '{', ']': '[' };
    for (let char of s) {
        if (char === '(' || char === '{' || char === '[') {
            stack.push(char);
        } else {
            if (stack.pop() !== map[char]) return false;
        }
    }
    return stack.length === 0;
}`
    },
    {
        id: 'reverseString',
        title: 'Reverse String',
        difficulty: 'Easy',
        coins: 30,
        description: 'Reverse a string in-place.',
        fullDescription: `Write a function that reverses a string. The input string is given as an array of characters.

Do this in-place with O(1) extra memory.`,
        example: {
            input: '["h","e","l","l","o"]',
            output: '["o","l","l","e","h"]'
        },
        starterCode: `function reverseString(s) {
    // Your code here - modify s in place
    
}`,
        testCases: [
            { input: { s: ["h", "e", "l", "l", "o"] }, expected: ["o", "l", "l", "e", "h"] },
            { input: { s: ["H", "a", "n", "n", "a", "h"] }, expected: ["h", "a", "n", "n", "a", "H"] }
        ],
        solution: `function reverseString(s) {
    let left = 0, right = s.length - 1;
    while (left < right) {
        [s[left], s[right]] = [s[right], s[left]];
        left++; right--;
    }
    return s;
}`
    },
    {
        id: 'palindrome',
        title: 'Palindrome Check',
        difficulty: 'Easy',
        coins: 40,
        description: 'Check if a string is a valid palindrome.',
        fullDescription: `Given a string s, return true if it is a palindrome, false otherwise.

Consider only alphanumeric characters and ignore cases.`,
        example: {
            input: '"A man, a plan, a canal: Panama"',
            output: 'true'
        },
        starterCode: `function isPalindrome(s) {
    // Your code here
    
}`,
        testCases: [
            { input: { s: "A man, a plan, a canal: Panama" }, expected: true },
            { input: { s: "race a car" }, expected: false },
            { input: { s: " " }, expected: true }
        ],
        solution: `function isPalindrome(s) {
    const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === cleaned.split('').reverse().join('');
}`
    },
    {
        id: 'fizzBuzz',
        title: 'FizzBuzz',
        difficulty: 'Easy',
        coins: 30,
        description: 'Classic FizzBuzz problem.',
        fullDescription: `Given an integer n, return a string array answer where:
- answer[i] == "FizzBuzz" if i is divisible by 3 and 5.
- answer[i] == "Fizz" if i is divisible by 3.
- answer[i] == "Buzz" if i is divisible by 5.
- answer[i] == i (as a string) otherwise.`,
        example: {
            input: 'n = 5',
            output: '["1","2","Fizz","4","Buzz"]'
        },
        starterCode: `function fizzBuzz(n) {
    // Your code here
    
}`,
        testCases: [
            { input: { n: 3 }, expected: ["1", "2", "Fizz"] },
            { input: { n: 5 }, expected: ["1", "2", "Fizz", "4", "Buzz"] },
            { input: { n: 15 }, expected: ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"] }
        ],
        solution: `function fizzBuzz(n) {
    const result = [];
    for (let i = 1; i <= n; i++) {
        if (i % 15 === 0) result.push("FizzBuzz");
        else if (i % 3 === 0) result.push("Fizz");
        else if (i % 5 === 0) result.push("Buzz");
        else result.push(String(i));
    }
    return result;
}`
    },
    {
        id: 'maxSubarray',
        title: 'Maximum Subarray',
        difficulty: 'Medium',
        coins: 80,
        description: 'Find the contiguous subarray with maximum sum.',
        fullDescription: `Given an integer array nums, find the subarray with the largest sum, and return its sum.

Use Kadane's algorithm for O(n) solution.`,
        example: {
            input: '[-2,1,-3,4,-1,2,1,-5,4]',
            output: '6',
            explanation: 'The subarray [4,-1,2,1] has the largest sum 6.'
        },
        starterCode: `function maxSubArray(nums) {
    // Your code here
    
}`,
        testCases: [
            { input: { nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] }, expected: 6 },
            { input: { nums: [1] }, expected: 1 },
            { input: { nums: [5, 4, -1, 7, 8] }, expected: 23 }
        ],
        solution: `function maxSubArray(nums) {
    let maxSum = nums[0];
    let currentSum = nums[0];
    for (let i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
}`
    },
    {
        id: 'mergeSorted',
        title: 'Merge Sorted Arrays',
        difficulty: 'Easy',
        coins: 50,
        description: 'Merge two sorted arrays into one.',
        fullDescription: `You are given two integer arrays nums1 and nums2, sorted in non-decreasing order.

Merge nums2 into nums1 as one sorted array and return it.`,
        example: {
            input: 'nums1 = [1,2,3], nums2 = [2,5,6]',
            output: '[1,2,2,3,5,6]'
        },
        starterCode: `function merge(nums1, nums2) {
    // Your code here
    
}`,
        testCases: [
            { input: { nums1: [1, 2, 3], nums2: [2, 5, 6] }, expected: [1, 2, 2, 3, 5, 6] },
            { input: { nums1: [1], nums2: [] }, expected: [1] },
            { input: { nums1: [], nums2: [1] }, expected: [1] }
        ],
        solution: `function merge(nums1, nums2) {
    return [...nums1, ...nums2].sort((a, b) => a - b);
}`
    },
    {
        id: 'factorial',
        title: 'Factorial',
        difficulty: 'Easy',
        coins: 30,
        description: 'Calculate the factorial of n.',
        fullDescription: `Given a non-negative integer n, return the factorial of n.

Factorial of n is n × (n-1) × ... × 1. Factorial of 0 is 1.`,
        example: {
            input: 'n = 5',
            output: '120'
        },
        starterCode: `function factorial(n) {
    // Your code here
    
}`,
        testCases: [
            { input: { n: 5 }, expected: 120 },
            { input: { n: 0 }, expected: 1 },
            { input: { n: 3 }, expected: 6 }
        ],
        solution: `function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`
    },
    {
        id: 'fibonacci',
        title: 'Fibonacci Number',
        difficulty: 'Easy',
        coins: 40,
        description: 'Calculate the nth Fibonacci number.',
        fullDescription: `The Fibonacci numbers form a sequence where each number is the sum of the two preceding ones.

F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2) for n > 1.`,
        example: {
            input: 'n = 4',
            output: '3'
        },
        starterCode: `function fib(n) {
    // Your code here
    
}`,
        testCases: [
            { input: { n: 2 }, expected: 1 },
            { input: { n: 4 }, expected: 3 },
            { input: { n: 10 }, expected: 55 }
        ],
        solution: `function fib(n) {
    if (n <= 1) return n;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        [a, b] = [b, a + b];
    }
    return b;
}`
    },
    {
        id: 'findMax',
        title: 'Find Maximum',
        difficulty: 'Easy',
        coins: 25,
        description: 'Find the largest number in an array.',
        fullDescription: `Given an array of integers, return the maximum value.

Handle edge cases like negative numbers.`,
        example: {
            input: '[1, 5, 3, 9, 2]',
            output: '9'
        },
        starterCode: `function findMax(nums) {
    // Your code here
    
}`,
        testCases: [
            { input: { nums: [1, 5, 3, 9, 2] }, expected: 9 },
            { input: { nums: [-1, -5, -2] }, expected: -1 },
            { input: { nums: [42] }, expected: 42 }
        ],
        solution: `function findMax(nums) {
    return Math.max(...nums);
}`
    }
];

// =========================================
// MOCK AI ANALYSIS ENGINE
// =========================================
const MOCK_ANALYSIS = {
    twoSum: {
        weakness: "Inefficient nested loop approach",
        detectedError: "Using O(n²) brute force instead of hash map",
        fix: "Use a hash map to store complements for O(n) lookup",
        concept: "Hash Map / Dictionary Pattern",
        teaching: "Two Sum is the classic introduction to hash maps. Instead of checking every pair (O(n²)), store each number's index in a map. For each number, check if (target - current) exists in the map. This reduces complexity to O(n).",
        scores: { logic: 45, syntax: 85, debugging: 40, structure: 55, optimization: 25 }
    },
    validParentheses: {
        weakness: "Incorrect stack handling",
        detectedError: "Not properly matching opening and closing brackets",
        fix: "Use a stack - push opening brackets, pop and compare for closing",
        concept: "Stack Data Structure",
        teaching: "Bracket matching is a classic stack problem. Push opening brackets onto the stack. When you see a closing bracket, pop from stack and verify it matches. If the stack is empty at the end, the string is valid.",
        scores: { logic: 55, syntax: 80, debugging: 45, structure: 60, optimization: 70 }
    },
    reverseString: {
        weakness: "Creating new array instead of in-place swap",
        detectedError: "Not modifying the original array",
        fix: "Use two-pointer technique to swap elements in-place",
        concept: "Two-Pointer Technique",
        teaching: "In-place reversal uses two pointers - one at start, one at end. Swap elements and move pointers toward center. This achieves O(1) space complexity.",
        scores: { logic: 60, syntax: 90, debugging: 55, structure: 65, optimization: 50 }
    },
    palindrome: {
        weakness: "Not handling special characters",
        detectedError: "Comparing without cleaning the string",
        fix: "Remove non-alphanumeric characters and convert to lowercase first",
        concept: "String Manipulation",
        teaching: "Palindrome checking requires normalization. Use regex to remove non-alphanumeric characters, convert to lowercase, then compare with the reversed version.",
        scores: { logic: 50, syntax: 75, debugging: 50, structure: 60, optimization: 55 }
    },
    fizzBuzz: {
        weakness: "Incorrect modulo logic order",
        detectedError: "Checking divisibility in wrong order",
        fix: "Check divisibility by 15 first, then 3, then 5",
        concept: "Conditional Logic & Modulo",
        teaching: "FizzBuzz teaches proper conditional ordering. Check the most specific condition (div by 15) first, then less specific ones. Modulo operator (%) returns 0 when perfectly divisible.",
        scores: { logic: 70, syntax: 90, debugging: 65, structure: 75, optimization: 80 }
    },
    maxSubarray: {
        weakness: "Not using Kadane's algorithm",
        detectedError: "Brute force approach with O(n²) complexity",
        fix: "Track current sum and max sum in single pass",
        concept: "Kadane's Algorithm (Dynamic Programming)",
        teaching: "Kadane's algorithm solves this in O(n). At each position, decide: start fresh from current element, or extend the previous subarray. Track the maximum seen so far.",
        scores: { logic: 35, syntax: 80, debugging: 40, structure: 45, optimization: 20 }
    },
    mergeSorted: {
        weakness: "Not utilizing sorted property",
        detectedError: "Inefficient merging approach",
        fix: "Use two pointers to merge in O(n) time",
        concept: "Two-Pointer Merge",
        teaching: "Merging sorted arrays efficiently uses two pointers. Compare elements at each pointer, add the smaller one to result, and advance that pointer.",
        scores: { logic: 55, syntax: 85, debugging: 50, structure: 60, optimization: 45 }
    },
    factorial: {
        weakness: "Missing base case",
        detectedError: "Infinite recursion or incorrect return",
        fix: "Add base case: if n <= 1, return 1",
        concept: "Recursion Basics",
        teaching: "Every recursive function needs a base case to stop. For factorial, when n reaches 0 or 1, return 1. Otherwise, return n * factorial(n-1).",
        scores: { logic: 60, syntax: 85, debugging: 55, structure: 70, optimization: 65 }
    },
    fibonacci: {
        weakness: "Exponential time complexity",
        detectedError: "Naive recursion without memoization",
        fix: "Use iterative approach or memoization",
        concept: "Dynamic Programming / Memoization",
        teaching: "Naive Fibonacci recursion is O(2^n). Use iterative approach with two variables, or memoize recursive calls to achieve O(n) time complexity.",
        scores: { logic: 40, syntax: 80, debugging: 45, structure: 50, optimization: 30 }
    },
    findMax: {
        weakness: "Initializing max to 0",
        detectedError: "Fails for arrays with negative numbers",
        fix: "Initialize max to first element or -Infinity",
        concept: "Array Traversal",
        teaching: "When finding max/min, don't assume initial values. Initialize to the first element or use -Infinity/Infinity. Then iterate and compare each element.",
        scores: { logic: 70, syntax: 90, debugging: 60, structure: 75, optimization: 80 }
    }
};

// =========================================
// MOCK INTERVIEW QUESTIONS
// =========================================
const MOCK_INTERVIEW = {
    twoSum: [
        { q: "What is the time complexity of your solution?", goodAnswer: "O(n) using hash map" },
        { q: "What is the space complexity?", goodAnswer: "O(n) for storing the hash map" },
        { q: "Could you solve this with O(1) space?", goodAnswer: "Yes, by sorting first and using two pointers, but that's O(n log n) time" },
        { q: "What edge cases did you consider?", goodAnswer: "Duplicate numbers, negative numbers, no solution exists" }
    ],
    validParentheses: [
        { q: "Why did you choose a stack?", goodAnswer: "LIFO structure naturally matches bracket nesting" },
        { q: "What's the time complexity?", goodAnswer: "O(n) - single pass through string" },
        { q: "What if the string is empty?", goodAnswer: "Return true - empty string is valid" }
    ],
    reverseString: [
        { q: "Why use two pointers?", goodAnswer: "Allows in-place swapping with O(1) space" },
        { q: "What's the time complexity?", goodAnswer: "O(n/2) which simplifies to O(n)" }
    ],
    palindrome: [
        { q: "How did you handle special characters?", goodAnswer: "Used regex to filter alphanumeric only" },
        { q: "Is your solution case-sensitive?", goodAnswer: "No, I converted to lowercase first" }
    ],
    fizzBuzz: [
        { q: "Why check divisibility by 15 first?", goodAnswer: "15 is LCM of 3 and 5 - catches FizzBuzz case" },
        { q: "Could this be extended for more rules?", goodAnswer: "Yes, could use an array of rule objects" }
    ],
    maxSubarray: [
        { q: "Explain Kadane's algorithm", goodAnswer: "Track current sum, reset if negative, track global max" },
        { q: "What if all numbers are negative?", goodAnswer: "Return the least negative number" }
    ],
    mergeSorted: [
        { q: "Why not just concatenate and sort?", goodAnswer: "That's O(n log n), two-pointer merge is O(n)" },
        { q: "How would you handle in-place merge?", goodAnswer: "Start from the end to avoid overwriting" }
    ],
    factorial: [
        { q: "What's the base case?", goodAnswer: "When n is 0 or 1, return 1" },
        { q: "What about negative numbers?", goodAnswer: "Factorial undefined for negatives, should validate input" }
    ],
    fibonacci: [
        { q: "Why is naive recursion slow?", goodAnswer: "Recalculates same values, leading to O(2^n)" },
        { q: "How does memoization help?", goodAnswer: "Stores computed values, reducing to O(n)" }
    ],
    findMax: [
        { q: "Why not initialize max to 0?", goodAnswer: "Fails for arrays with only negative numbers" },
        { q: "What if the array is empty?", goodAnswer: "Should throw error or return undefined" }
    ]
};

// Export for use
window.PROBLEMS = PROBLEMS;
window.MOCK_ANALYSIS = MOCK_ANALYSIS;
window.MOCK_INTERVIEW = MOCK_INTERVIEW;
