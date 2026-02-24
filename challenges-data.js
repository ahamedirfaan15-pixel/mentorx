/* =========================================
   MENTORIX CODE CHALLENGES - DATA & PROBLEMS
   Complete JavaScript-only challenges database
   ========================================= */

const CHALLENGES_DB = {
    javascript: [
        {
            id: 'js-001',
            title: 'Two Sum',
            difficulty: 'easy',
            coins: 15,
            category: 'Arrays',
            description: `Given an array of numbers and a target sum, return the indices of two numbers that add up to the target.

**Example:**
- Input: nums = [2, 7, 11, 15], target = 9
- Output: [0, 1] (because nums[0] + nums[1] = 9)

**Constraints:**
- Each input will have exactly one solution
- You may not use the same element twice`,
            starterCode: `function twoSum(nums, target) {
    // Your code here
    
}`,
            solution: `function twoSum(nums, target) {
    const map = {};
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (complement in map) {
            return [map[complement], i];
        }
        map[nums[i]] = i;
    }
    return [];
}`,
            testCases: [
                { input: { nums: [2, 7, 11, 15], target: 9 }, expected: [0, 1] },
                { input: { nums: [3, 2, 4], target: 6 }, expected: [1, 2] },
                { input: { nums: [3, 3], target: 6 }, expected: [0, 1] },
                { input: { nums: [1, 5, 3, 7, 2], target: 9 }, expected: [1, 3] }
            ]
        },
        {
            id: 'js-002',
            title: 'Palindrome Check',
            difficulty: 'easy',
            coins: 10,
            category: 'Strings',
            description: `Write a function to check if a given string is a palindrome (reads the same forwards and backwards).

**Example:**
- Input: "racecar" → Output: true
- Input: "hello" → Output: false

**Note:** Ignore case sensitivity (treat 'A' and 'a' as the same).`,
            starterCode: `function isPalindrome(str) {
    // Your code here
    
}`,
            solution: `function isPalindrome(str) {
    const cleaned = str.toLowerCase();
    return cleaned === cleaned.split('').reverse().join('');
}`,
            testCases: [
                { input: { str: "racecar" }, expected: true },
                { input: { str: "hello" }, expected: false },
                { input: { str: "A" }, expected: true },
                { input: { str: "Madam" }, expected: true },
                { input: { str: "abcba" }, expected: true }
            ]
        },
        {
            id: 'js-003',
            title: 'FizzBuzz',
            difficulty: 'easy',
            coins: 12,
            category: 'Logic',
            description: `Write a function that returns an array from 1 to n where:
- Numbers divisible by 3 are replaced with "Fizz"
- Numbers divisible by 5 are replaced with "Buzz"
- Numbers divisible by both 3 and 5 are replaced with "FizzBuzz"
- Other numbers remain as integers

**Example:**
- Input: n = 5
- Output: [1, 2, "Fizz", 4, "Buzz"]`,
            starterCode: `function fizzBuzz(n) {
    // Your code here
    
}`,
            solution: `function fizzBuzz(n) {
    const result = [];
    for (let i = 1; i <= n; i++) {
        if (i % 15 === 0) result.push("FizzBuzz");
        else if (i % 3 === 0) result.push("Fizz");
        else if (i % 5 === 0) result.push("Buzz");
        else result.push(i);
    }
    return result;
}`,
            testCases: [
                { input: { n: 5 }, expected: [1, 2, "Fizz", 4, "Buzz"] },
                { input: { n: 15 }, expected: [1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"] },
                { input: { n: 3 }, expected: [1, 2, "Fizz"] },
                { input: { n: 1 }, expected: [1] }
            ]
        },
        {
            id: 'js-004',
            title: 'Reverse Array',
            difficulty: 'easy',
            coins: 10,
            category: 'Arrays',
            description: `Write a function that reverses an array in-place (without using the built-in reverse method).

**Example:**
- Input: [1, 2, 3, 4, 5]
- Output: [5, 4, 3, 2, 1]

**Challenge:** Do it without using .reverse()!`,
            starterCode: `function reverseArray(arr) {
    // Your code here (don't use .reverse())
    
}`,
            solution: `function reverseArray(arr) {
    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left++;
        right--;
    }
    return arr;
}`,
            testCases: [
                { input: { arr: [1, 2, 3, 4, 5] }, expected: [5, 4, 3, 2, 1] },
                { input: { arr: [1, 2] }, expected: [2, 1] },
                { input: { arr: [1] }, expected: [1] },
                { input: { arr: [10, 20, 30] }, expected: [30, 20, 10] }
            ]
        },
        {
            id: 'js-005',
            title: 'Find Maximum',
            difficulty: 'easy',
            coins: 8,
            category: 'Arrays',
            description: `Write a function that finds the maximum value in an array of numbers.

**Example:**
- Input: [3, 7, 2, 9, 1]
- Output: 9

**Note:** Do not use Math.max() with spread operator.`,
            starterCode: `function findMax(arr) {
    // Your code here
    
}`,
            solution: `function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}`,
            testCases: [
                { input: { arr: [3, 7, 2, 9, 1] }, expected: 9 },
                { input: { arr: [1, 1, 1] }, expected: 1 },
                { input: { arr: [-5, -2, -10] }, expected: -2 },
                { input: { arr: [100] }, expected: 100 }
            ]
        },
        {
            id: 'js-006',
            title: 'Count Vowels',
            difficulty: 'easy',
            coins: 10,
            category: 'Strings',
            description: `Write a function that counts the number of vowels (a, e, i, o, u) in a string.

**Example:**
- Input: "hello world"
- Output: 3

**Note:** Case-insensitive (count both 'A' and 'a').`,
            starterCode: `function countVowels(str) {
    // Your code here
    
}`,
            solution: `function countVowels(str) {
    const vowels = 'aeiouAEIOU';
    let count = 0;
    for (const char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}`,
            testCases: [
                { input: { str: "hello world" }, expected: 3 },
                { input: { str: "AEIOU" }, expected: 5 },
                { input: { str: "xyz" }, expected: 0 },
                { input: { str: "Programming" }, expected: 3 }
            ]
        },
        {
            id: 'js-007',
            title: 'Factorial',
            difficulty: 'medium',
            coins: 20,
            category: 'Recursion',
            description: `Write a function that calculates the factorial of a number.

**Factorial:** n! = n × (n-1) × (n-2) × ... × 1

**Example:**
- Input: 5
- Output: 120 (5 × 4 × 3 × 2 × 1 = 120)

**Note:** 0! = 1`,
            starterCode: `function factorial(n) {
    // Your code here
    
}`,
            solution: `function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`,
            testCases: [
                { input: { n: 5 }, expected: 120 },
                { input: { n: 0 }, expected: 1 },
                { input: { n: 1 }, expected: 1 },
                { input: { n: 7 }, expected: 5040 }
            ]
        },
        {
            id: 'js-008',
            title: 'Fibonacci Sequence',
            difficulty: 'medium',
            coins: 25,
            category: 'Recursion',
            description: `Write a function that returns the nth Fibonacci number.

**Fibonacci:** 0, 1, 1, 2, 3, 5, 8, 13, 21...
Each number is the sum of the two preceding ones.

**Example:**
- Input: 6
- Output: 8 (sequence: 0, 1, 1, 2, 3, 5, 8)`,
            starterCode: `function fibonacci(n) {
    // Your code here
    
}`,
            solution: `function fibonacci(n) {
    if (n <= 0) return 0;
    if (n === 1) return 1;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        [a, b] = [b, a + b];
    }
    return b;
}`,
            testCases: [
                { input: { n: 6 }, expected: 8 },
                { input: { n: 0 }, expected: 0 },
                { input: { n: 1 }, expected: 1 },
                { input: { n: 10 }, expected: 55 }
            ]
        },
        {
            id: 'js-009',
            title: 'Merge Sorted Arrays',
            difficulty: 'medium',
            coins: 25,
            category: 'Arrays',
            description: `Merge two sorted arrays into one sorted array.

**Example:**
- Input: arr1 = [1, 3, 5], arr2 = [2, 4, 6]
- Output: [1, 2, 3, 4, 5, 6]

**Hint:** Use the two-pointer technique for efficiency.`,
            starterCode: `function mergeSorted(arr1, arr2) {
    // Your code here
    
}`,
            solution: `function mergeSorted(arr1, arr2) {
    const result = [];
    let i = 0, j = 0;
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] <= arr2[j]) {
            result.push(arr1[i++]);
        } else {
            result.push(arr2[j++]);
        }
    }
    while (i < arr1.length) result.push(arr1[i++]);
    while (j < arr2.length) result.push(arr2[j++]);
    return result;
}`,
            testCases: [
                { input: { arr1: [1, 3, 5], arr2: [2, 4, 6] }, expected: [1, 2, 3, 4, 5, 6] },
                { input: { arr1: [1, 2, 3], arr2: [4, 5, 6] }, expected: [1, 2, 3, 4, 5, 6] },
                { input: { arr1: [], arr2: [1, 2, 3] }, expected: [1, 2, 3] },
                { input: { arr1: [1], arr2: [2] }, expected: [1, 2] }
            ]
        },
        {
            id: 'js-010',
            title: 'Valid Anagram',
            difficulty: 'medium',
            coins: 20,
            category: 'Strings',
            description: `Check if two strings are anagrams (contain the same characters).

**Example:**
- Input: s1 = "listen", s2 = "silent"
- Output: true

- Input: s1 = "hello", s2 = "world"
- Output: false`,
            starterCode: `function isAnagram(s1, s2) {
    // Your code here
    
}`,
            solution: `function isAnagram(s1, s2) {
    if (s1.length !== s2.length) return false;
    const count = {};
    for (const char of s1) {
        count[char] = (count[char] || 0) + 1;
    }
    for (const char of s2) {
        if (!count[char]) return false;
        count[char]--;
    }
    return true;
}`,
            testCases: [
                { input: { s1: "listen", s2: "silent" }, expected: true },
                { input: { s1: "hello", s2: "world" }, expected: false },
                { input: { s1: "anagram", s2: "nagaram" }, expected: true },
                { input: { s1: "rat", s2: "car" }, expected: false }
            ]
        },
        {
            id: 'js-011',
            title: 'Binary Search',
            difficulty: 'medium',
            coins: 25,
            category: 'Algorithms',
            description: `Implement binary search to find a target in a sorted array. Return the index or -1 if not found.

**Example:**
- Input: arr = [1, 3, 5, 7, 9], target = 5
- Output: 2

**Time Complexity:** Must be O(log n)`,
            starterCode: `function binarySearch(arr, target) {
    // Your code here
    
}`,
            solution: `function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
            testCases: [
                { input: { arr: [1, 3, 5, 7, 9], target: 5 }, expected: 2 },
                { input: { arr: [1, 3, 5, 7, 9], target: 1 }, expected: 0 },
                { input: { arr: [1, 3, 5, 7, 9], target: 9 }, expected: 4 },
                { input: { arr: [1, 3, 5, 7, 9], target: 4 }, expected: -1 }
            ]
        },
        {
            id: 'js-012',
            title: 'Remove Duplicates',
            difficulty: 'easy',
            coins: 12,
            category: 'Arrays',
            description: `Remove all duplicate values from an array and return a new array with unique values only.

**Example:**
- Input: [1, 2, 2, 3, 4, 4, 5]
- Output: [1, 2, 3, 4, 5]

**Keep the original order.**`,
            starterCode: `function removeDuplicates(arr) {
    // Your code here
    
}`,
            solution: `function removeDuplicates(arr) {
    const seen = {};
    const result = [];
    for (const item of arr) {
        if (!seen[item]) {
            seen[item] = true;
            result.push(item);
        }
    }
    return result;
}`,
            testCases: [
                { input: { arr: [1, 2, 2, 3, 4, 4, 5] }, expected: [1, 2, 3, 4, 5] },
                { input: { arr: [1, 1, 1] }, expected: [1] },
                { input: { arr: [1, 2, 3] }, expected: [1, 2, 3] },
                { input: { arr: [] }, expected: [] }
            ]
        },
        {
            id: 'js-013',
            title: 'First Non-Repeating Character',
            difficulty: 'medium',
            coins: 22,
            category: 'Strings',
            description: `Find the first character that doesn't repeat in the string.

**Example:**
- Input: "aabbccd"
- Output: "d"

- Input: "aabb"
- Output: null (no non-repeating character)`,
            starterCode: `function firstNonRepeating(str) {
    // Your code here
    
}`,
            solution: `function firstNonRepeating(str) {
    const count = {};
    for (const char of str) {
        count[char] = (count[char] || 0) + 1;
    }
    for (const char of str) {
        if (count[char] === 1) return char;
    }
    return null;
}`,
            testCases: [
                { input: { str: "aabbccd" }, expected: "d" },
                { input: { str: "aabb" }, expected: null },
                { input: { str: "abcdef" }, expected: "a" },
                { input: { str: "aabbccddee" }, expected: null }
            ]
        },
        {
            id: 'js-014',
            title: 'Flatten Array',
            difficulty: 'hard',
            coins: 35,
            category: 'Arrays',
            description: `Flatten a nested array of any depth into a single-level array.

**Example:**
- Input: [1, [2, [3, [4, 5]]]]
- Output: [1, 2, 3, 4, 5]

**Challenge:** Implement without using .flat()`,
            starterCode: `function flattenArray(arr) {
    // Your code here
    
}`,
            solution: `function flattenArray(arr) {
    const result = [];
    function flatten(item) {
        if (Array.isArray(item)) {
            for (const subItem of item) {
                flatten(subItem);
            }
        } else {
            result.push(item);
        }
    }
    flatten(arr);
    return result;
}`,
            testCases: [
                { input: { arr: [1, [2, [3, [4, 5]]]] }, expected: [1, 2, 3, 4, 5] },
                { input: { arr: [[1, 2], [3, 4]] }, expected: [1, 2, 3, 4] },
                { input: { arr: [1, 2, 3] }, expected: [1, 2, 3] },
                { input: { arr: [[[[1]]]] }, expected: [1] }
            ]
        },
        {
            id: 'js-015',
            title: 'Valid Parentheses',
            difficulty: 'hard',
            coins: 40,
            category: 'Stacks',
            description: `Check if a string of parentheses is valid.

Valid means every opening bracket has a corresponding closing bracket in the correct order.

**Example:**
- Input: "()[]{}" → Output: true
- Input: "([)]" → Output: false
- Input: "{[]}" → Output: true`,
            starterCode: `function isValidParentheses(str) {
    // Your code here
    
}`,
            solution: `function isValidParentheses(str) {
    const stack = [];
    const pairs = { ')': '(', ']': '[', '}': '{' };
    for (const char of str) {
        if ('([{'.includes(char)) {
            stack.push(char);
        } else if (')]}' .includes(char)) {
            if (stack.pop() !== pairs[char]) return false;
        }
    }
    return stack.length === 0;
}`,
            testCases: [
                { input: { str: "()[]{}" }, expected: true },
                { input: { str: "([)]" }, expected: false },
                { input: { str: "{[]}" }, expected: true },
                { input: { str: "((()))" }, expected: true },
                { input: { str: "(" }, expected: false }
            ]
        }
    ],

    python: [
        {
            id: 'py-001',
            title: 'Two Sum (Python)',
            difficulty: 'easy',
            coins: 15,
            category: 'Arrays',
            description: `Given a list of numbers and a target sum, return the indices of two numbers that add up to the target.

**Example:**
- Input: nums = [2, 7, 11, 15], target = 9
- Output: [0, 1]`,
            starterCode: `def two_sum(nums, target):
    # Your code here
    pass`,
            language: 'python',
            testCaseCount: 4
        },
        {
            id: 'py-002',
            title: 'Palindrome (Python)',
            difficulty: 'easy',
            coins: 10,
            category: 'Strings',
            description: `Check if a string is a palindrome.`,
            starterCode: `def is_palindrome(s):
    # Your code here
    pass`,
            language: 'python',
            testCaseCount: 4
        }
    ],

    c: [
        {
            id: 'c-001',
            title: 'Two Sum (C)',
            difficulty: 'medium',
            coins: 25,
            category: 'Arrays',
            description: `Find two indices in an array that sum to target.`,
            starterCode: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    // Your code here
}`,
            language: 'c',
            testCaseCount: 4
        }
    ],

    java: [
        {
            id: 'java-001',
            title: 'Two Sum (Java)',
            difficulty: 'easy',
            coins: 15,
            category: 'Arrays',
            description: `Find indices of two numbers that add up to target.`,
            starterCode: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Your code here
    }
}`,
            language: 'java',
            testCaseCount: 4
        }
    ]
};

// Make available globally
window.CHALLENGES_DB = CHALLENGES_DB;
