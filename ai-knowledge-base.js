/* =========================================
   MENTORIX AI KNOWLEDGE BASE
   Curriculum-Aware Teaching System
   C, Python, Java - All Topics
   ========================================= */

const MENTORIX_KNOWLEDGE = {

    // =========================================
    // FOUNDATIONS
    // =========================================

    variables: {
        topic: "Variables",
        category: "Foundations",
        languages: ["C", "Python", "Java"],
        explanation: "Variables are containers that store data values. Think of them as labeled boxes where you put information that your program needs to remember.",
        examples: {
            c: `// C Variables
int age = 25;           // Integer
float price = 19.99;    // Decimal
char grade = 'A';       // Single character
char name[] = "John";   // String`,
            python: `# Python Variables
age = 25              # Integer
price = 19.99         # Float
name = "John"         # String
is_student = True     # Boolean`,
            java: `// Java Variables
int age = 25;
double price = 19.99;
String name = "John";
boolean isStudent = true;`
        },
        commonMistakes: [
            "Not initializing variables before use",
            "Using wrong data type for the value",
            "Misspelling variable names (case-sensitive!)",
            "Using reserved keywords as variable names"
        ],
        proTip: "Use descriptive variable names like 'studentAge' instead of 'x'. Your future self will thank you!",
        relatedTopics: ["data-types", "operators", "constants"]
    },

    dataTypes: {
        topic: "Data Types",
        category: "Foundations",
        languages: ["C", "Python", "Java"],
        explanation: "Data types define what kind of data a variable can hold. Choosing the right type saves memory and prevents bugs.",
        examples: {
            c: `// C Data Types
int count = 10;         // Integer (4 bytes)
float temp = 98.6;      // Float (4 bytes)
double pi = 3.14159;    // Double (8 bytes)
char letter = 'A';      // Character (1 byte)
long bigNum = 1000000L; // Long integer`,
            python: `# Python Data Types (Dynamic)
count = 10              # int
temp = 98.6             # float
name = "Alice"          # str
is_valid = True         # bool
items = [1, 2, 3]       # list
data = {"key": "value"} # dict`,
            java: `// Java Data Types
byte small = 127;       // -128 to 127
short medium = 32000;   // -32,768 to 32,767
int normal = 100000;    // Most common
long big = 9999999999L; // Add 'L' suffix
float decimal = 3.14f;  // Add 'f' suffix
double precise = 3.14159;`
        },
        commonMistakes: [
            "Integer overflow (exceeding max value)",
            "Float precision errors in financial calculations",
            "Forgetting 'L' suffix for long in Java",
            "Mixing up = (assignment) and == (comparison)"
        ],
        proTip: "In C, use sizeof() to check how many bytes a type uses. Memory matters in systems programming!",
        relatedTopics: ["variables", "type-casting", "memory"]
    },

    operators: {
        topic: "Operators",
        category: "Foundations",
        languages: ["C", "Python", "Java"],
        explanation: "Operators perform operations on variables and values. They're the verbs of programming - they make things happen!",
        examples: {
            c: `// C Operators
int a = 10, b = 3;
a + b   // 13 (Addition)
a - b   // 7 (Subtraction)
a * b   // 30 (Multiplication)
a / b   // 3 (Integer division!)
a % b   // 1 (Modulo/Remainder)
a++     // Increment (a becomes 11)
a == b  // false (Comparison)
a && b  // Logical AND`,
            python: `# Python Operators
a, b = 10, 3
a + b   # 13
a / b   # 3.333... (True division)
a // b  # 3 (Floor division)
a ** b  # 1000 (Power)
a % b   # 1 (Modulo)
a == b  # False
a and b # Logical AND`,
            java: `// Java Operators
int a = 10, b = 3;
a / b   // 3 (Integer division)
a % b   // 1 (Modulo)
a == b  // false
a != b  // true
a > b && b > 0  // Logical AND
a > b || b > 0  // Logical OR`
        },
        commonMistakes: [
            "Using = instead of == for comparison",
            "Integer division truncates decimals (10/3 = 3, not 3.33)",
            "Operator precedence confusion (use parentheses!)",
            "Dividing by zero causes runtime error"
        ],
        proTip: "When in doubt about operator precedence, use parentheses. (a + b) * c is clearer than a + b * c",
        relatedTopics: ["conditionals", "expressions", "bitwise"]
    },

    conditionals: {
        topic: "Conditionals (If-Else)",
        category: "Foundations",
        languages: ["C", "Python", "Java"],
        explanation: "Conditionals let your program make decisions. They check if something is true and choose what to do next.",
        examples: {
            c: `// C Conditionals
int age = 18;

if (age >= 18) {
    printf("You can vote!");
} else if (age >= 16) {
    printf("Almost there!");
} else {
    printf("Too young to vote.");
}

// Ternary operator (shortcut)
char* status = (age >= 18) ? "Adult" : "Minor";`,
            python: `# Python Conditionals
age = 18

if age >= 18:
    print("You can vote!")
elif age >= 16:
    print("Almost there!")
else:
    print("Too young to vote.")

# Ternary (inline if)
status = "Adult" if age >= 18 else "Minor"`,
            java: `// Java Conditionals
int age = 18;

if (age >= 18) {
    System.out.println("You can vote!");
} else if (age >= 16) {
    System.out.println("Almost there!");
} else {
    System.out.println("Too young to vote.");
}

// Ternary
String status = (age >= 18) ? "Adult" : "Minor";`
        },
        commonMistakes: [
            "Using = instead of == in condition",
            "Forgetting braces {} in C/Java (causes bugs)",
            "Wrong indentation in Python (IndentationError)",
            "Not covering all cases (missing else)"
        ],
        proTip: "Always handle the 'else' case, even if you think it's impossible. Defensive programming prevents bugs!",
        relatedTopics: ["operators", "switch-case", "boolean-logic"]
    },

    loops: {
        topic: "Loops",
        category: "Foundations",
        languages: ["C", "Python", "Java"],
        explanation: "Loops repeat a block of code multiple times. They're essential for processing lists, counting, and automation.",
        examples: {
            c: `// C Loops
// For loop
for (int i = 0; i < 5; i++) {
    printf("%d ", i);  // 0 1 2 3 4
}

// While loop
int count = 0;
while (count < 3) {
    printf("%d ", count);
    count++;
}

// Do-while (runs at least once)
do {
    printf("Hello");
} while (0);  // Runs once!`,
            python: `# Python Loops
# For loop (range)
for i in range(5):
    print(i)  # 0 1 2 3 4

# For loop (list)
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)

# While loop
count = 0
while count < 3:
    print(count)
    count += 1`,
            java: `// Java Loops
// For loop
for (int i = 0; i < 5; i++) {
    System.out.print(i + " ");
}

// Enhanced for (foreach)
int[] nums = {1, 2, 3, 4, 5};
for (int num : nums) {
    System.out.print(num + " ");
}

// While loop
int count = 0;
while (count < 3) {
    System.out.println(count++);
}`
        },
        commonMistakes: [
            "Infinite loop (forgetting to update counter)",
            "Off-by-one errors (< vs <=)",
            "Modifying list while iterating (Python)",
            "Using wrong loop type for the task"
        ],
        proTip: "If you know how many times to loop, use 'for'. If you don't know, use 'while'. Simple rule!",
        relatedTopics: ["arrays", "break-continue", "nested-loops"]
    },

    functions: {
        topic: "Functions",
        category: "Foundations",
        languages: ["C", "Python", "Java"],
        explanation: "Functions are reusable blocks of code that perform a specific task. They make your code organized, readable, and DRY (Don't Repeat Yourself).",
        examples: {
            c: `// C Functions
// Declaration
int add(int a, int b);

// Definition
int add(int a, int b) {
    return a + b;
}

// Usage
int result = add(5, 3);  // result = 8

// Void function (no return)
void greet(char* name) {
    printf("Hello, %s!", name);
}`,
            python: `# Python Functions
def add(a, b):
    return a + b

result = add(5, 3)  # 8

# Default parameters
def greet(name="World"):
    print(f"Hello, {name}!")

greet()        # Hello, World!
greet("Alice") # Hello, Alice!

# Lambda (inline function)
square = lambda x: x ** 2`,
            java: `// Java Functions (Methods)
public class Calculator {
    // Static method
    public static int add(int a, int b) {
        return a + b;
    }
    
    // Overloading (same name, different params)
    public static double add(double a, double b) {
        return a + b;
    }
    
    // Void method
    public static void greet(String name) {
        System.out.println("Hello, " + name);
    }
}`
        },
        commonMistakes: [
            "Forgetting to return a value",
            "Wrong number of arguments when calling",
            "Not declaring function before use (C)",
            "Confusing parameters with arguments"
        ],
        proTip: "A function should do ONE thing well. If it's doing too much, split it into smaller functions!",
        relatedTopics: ["scope", "recursion", "parameters"]
    },

    arrays: {
        topic: "Arrays",
        category: "Foundations",
        languages: ["C", "Python", "Java"],
        explanation: "Arrays store multiple values of the same type in a single variable. Think of them as numbered lists.",
        examples: {
            c: `// C Arrays
int numbers[5] = {10, 20, 30, 40, 50};

// Access by index (0-based!)
printf("%d", numbers[0]);  // 10
printf("%d", numbers[4]);  // 50

// Modify element
numbers[2] = 35;

// Array size
int size = sizeof(numbers) / sizeof(numbers[0]);`,
            python: `# Python Lists (Dynamic Arrays)
numbers = [10, 20, 30, 40, 50]

# Access
print(numbers[0])   # 10
print(numbers[-1])  # 50 (last element!)

# Modify
numbers[2] = 35

# Add/Remove
numbers.append(60)     # Add to end
numbers.insert(0, 5)   # Insert at index
numbers.pop()          # Remove last
del numbers[1]         # Remove by index

# Slicing
print(numbers[1:3])    # [20, 30]`,
            java: `// Java Arrays (Fixed size)
int[] numbers = {10, 20, 30, 40, 50};

// Access
System.out.println(numbers[0]);  // 10

// Modify
numbers[2] = 35;

// Length
int length = numbers.length;

// ArrayList (Dynamic)
ArrayList<Integer> list = new ArrayList<>();
list.add(10);
list.add(20);
list.remove(0);`
        },
        commonMistakes: [
            "Index out of bounds (accessing element that doesn't exist)",
            "Forgetting arrays are 0-indexed",
            "C arrays don't know their own size",
            "Confusing array length with last index"
        ],
        proTip: "Last index = length - 1. array[5] has indexes 0,1,2,3,4. There is no index 5!",
        relatedTopics: ["loops", "strings", "multidimensional-arrays"]
    },

    strings: {
        topic: "Strings",
        category: "Foundations",
        languages: ["C", "Python", "Java"],
        explanation: "Strings are sequences of characters used to store text. Different languages handle them very differently!",
        examples: {
            c: `// C Strings (Character Arrays)
char name[] = "Hello";     // Auto null-terminated
char name2[6] = "Hello";   // Need space for '\\0'

// String functions (include <string.h>)
strlen(name)               // 5 (length)
strcpy(dest, src)          // Copy string
strcat(dest, src)          // Concatenate
strcmp(str1, str2)         // Compare (0 if equal)

// WARNING: C strings are mutable!
name[0] = 'J';  // Now "Jello"`,
            python: `# Python Strings (Immutable)
name = "Hello"
name2 = 'World'  # Single or double quotes

# Operations
len(name)           # 5
name.upper()        # "HELLO"
name.lower()        # "hello"
name + " " + name2  # "Hello World"

# Slicing
name[0]      # 'H'
name[-1]     # 'o' (last char)
name[1:4]    # 'ell'
name[::-1]   # 'olleH' (reverse!)

# F-strings (formatting)
age = 25
print(f"I am {age} years old")`,
            java: `// Java Strings (Immutable)
String name = "Hello";
String name2 = new String("World");

// Methods
name.length()              // 5
name.toUpperCase()         // "HELLO"
name.charAt(0)             // 'H'
name.substring(1, 4)       // "ell"
name.equals(name2)         // false (use equals, not ==!)
name + " " + name2         // "Hello World"

// StringBuilder (mutable, efficient)
StringBuilder sb = new StringBuilder();
sb.append("Hello");
sb.append(" World");
String result = sb.toString();`
        },
        commonMistakes: [
            "Using == instead of .equals() in Java",
            "Forgetting null terminator in C strings",
            "Buffer overflow in C (strcpy without bounds)",
            "Trying to modify immutable strings (Python/Java)"
        ],
        proTip: "In Java, always use .equals() to compare strings, never ==. The == compares memory addresses, not content!",
        relatedTopics: ["arrays", "input-output", "regex"]
    },

    // =========================================
    // INTERMEDIATE
    // =========================================

    pointers: {
        topic: "Pointers",
        category: "Intermediate",
        languages: ["C"],
        explanation: "Pointers store memory addresses instead of values. They're powerful but dangerous - handle with care!",
        examples: {
            c: `// C Pointers
int x = 10;
int *ptr = &x;     // ptr holds ADDRESS of x

printf("%d", x);      // 10 (value)
printf("%p", &x);     // 0x7fff... (address)
printf("%p", ptr);    // Same address
printf("%d", *ptr);   // 10 (dereference = get value)

// Modify through pointer
*ptr = 20;
printf("%d", x);  // 20! x changed!

// Array pointer relationship
int arr[] = {1, 2, 3};
int *p = arr;     // Points to first element
printf("%d", *p);      // 1
printf("%d", *(p+1));  // 2 (pointer arithmetic)

// NULL pointer
int *null_ptr = NULL;  // Points to nothing`
        },
        commonMistakes: [
            "Dereferencing NULL pointer (segfault!)",
            "Dangling pointer (pointing to freed memory)",
            "Memory leaks (forgetting to free)",
            "Wild pointer (uninitialized pointer)"
        ],
        proTip: "Always initialize pointers to NULL if not assigning immediately. Check for NULL before dereferencing!",
        relatedTopics: ["memory-management", "arrays", "dynamic-allocation"],
        debugHelp: {
            "segmentation fault": "You're accessing memory you shouldn't. Common causes: NULL pointer, dangling pointer, or array out of bounds.",
            "memory leak": "You allocated memory with malloc() but never freed it. Always pair malloc() with free()."
        }
    },

    oop: {
        topic: "Object-Oriented Programming",
        category: "Intermediate",
        languages: ["Python", "Java"],
        explanation: "OOP organizes code into objects that contain data (attributes) and behavior (methods). It models real-world entities.",
        examples: {
            python: `# Python OOP
class Dog:
    # Constructor
    def __init__(self, name, age):
        self.name = name      # Instance attribute
        self.age = age
    
    # Instance method
    def bark(self):
        return f"{self.name} says Woof!"
    
    # String representation
    def __str__(self):
        return f"Dog({self.name}, {self.age})"

# Create object
my_dog = Dog("Buddy", 3)
print(my_dog.bark())    # Buddy says Woof!

# Inheritance
class Puppy(Dog):
    def __init__(self, name, age, training_level):
        super().__init__(name, age)
        self.training_level = training_level`,
            java: `// Java OOP
public class Dog {
    // Attributes
    private String name;
    private int age;
    
    // Constructor
    public Dog(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    // Getter
    public String getName() { return name; }
    
    // Method
    public String bark() {
        return name + " says Woof!";
    }
}

// Inheritance
public class Puppy extends Dog {
    private int trainingLevel;
    
    public Puppy(String name, int age, int level) {
        super(name, age);
        this.trainingLevel = level;
    }
}`
        },
        commonMistakes: [
            "Forgetting self/this in methods",
            "Not calling super().__init__() in child class",
            "Making everything public (breaks encapsulation)",
            "Creating god objects (one class does everything)"
        ],
        proTip: "Follow the Single Responsibility Principle: each class should have ONE job. If a class is doing too much, split it!",
        relatedTopics: ["inheritance", "encapsulation", "polymorphism"]
    },

    exceptionHandling: {
        topic: "Exception Handling",
        category: "Intermediate",
        languages: ["Python", "Java"],
        explanation: "Exceptions are errors that occur during program execution. Handling them prevents crashes and provides graceful error recovery.",
        examples: {
            python: `# Python Exception Handling
try:
    result = 10 / 0
except ZeroDivisionError:
    print("Cannot divide by zero!")
except Exception as e:
    print(f"Error: {e}")
else:
    print("Success!")  # Runs if no exception
finally:
    print("Always runs")  # Cleanup

# Raising exceptions
def validate_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative")
    return age`,
            java: `// Java Exception Handling
try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero!");
} catch (Exception e) {
    System.out.println("Error: " + e.getMessage());
} finally {
    System.out.println("Always runs");
}

// Throwing exceptions
public void validateAge(int age) throws IllegalArgumentException {
    if (age < 0) {
        throw new IllegalArgumentException("Age cannot be negative");
    }
}

// Try-with-resources (auto-close)
try (FileReader fr = new FileReader("file.txt")) {
    // Use file
} catch (IOException e) {
    e.printStackTrace();
}`
        },
        commonMistakes: [
            "Catching generic Exception (hides real errors)",
            "Empty catch blocks (silently ignoring errors)",
            "Not closing resources in finally",
            "Using exceptions for flow control"
        ],
        proTip: "Only catch exceptions you can actually handle. Let others bubble up to be caught at a higher level!",
        relatedTopics: ["debugging", "file-handling", "logging"]
    },

    fileHandling: {
        topic: "File Handling",
        category: "Intermediate",
        languages: ["C", "Python", "Java"],
        explanation: "File handling lets you read from and write to files on disk. Essential for data persistence!",
        examples: {
            c: `// C File Handling
#include <stdio.h>

// Writing to file
FILE *file = fopen("data.txt", "w");
if (file != NULL) {
    fprintf(file, "Hello, File!");
    fclose(file);  // Always close!
}

// Reading from file
FILE *file = fopen("data.txt", "r");
if (file != NULL) {
    char buffer[100];
    while (fgets(buffer, 100, file) != NULL) {
        printf("%s", buffer);
    }
    fclose(file);
}`,
            python: `# Python File Handling
# Writing (with auto-close)
with open("data.txt", "w") as file:
    file.write("Hello, File!")

# Reading
with open("data.txt", "r") as file:
    content = file.read()         # Entire file
    # OR
    lines = file.readlines()      # List of lines
    # OR
    for line in file:             # Line by line
        print(line.strip())

# Appending
with open("data.txt", "a") as file:
    file.write("\\nNew line!")`,
            java: `// Java File Handling
import java.io.*;

// Writing with try-with-resources
try (FileWriter fw = new FileWriter("data.txt");
     BufferedWriter bw = new BufferedWriter(fw)) {
    bw.write("Hello, File!");
} catch (IOException e) {
    e.printStackTrace();
}

// Reading
try (BufferedReader br = new BufferedReader(
        new FileReader("data.txt"))) {
    String line;
    while ((line = br.readLine()) != null) {
        System.out.println(line);
    }
}`
        },
        commonMistakes: [
            "Not closing files (resource leak)",
            "Not checking if file exists before reading",
            "Overwriting instead of appending",
            "Wrong file path (relative vs absolute)"
        ],
        proTip: "Always use 'with' in Python or try-with-resources in Java. They automatically close files even if errors occur!",
        relatedTopics: ["exception-handling", "io-streams", "serialization"]
    },

    // =========================================
    // ADVANCED
    // =========================================

    memoryManagement: {
        topic: "Memory Management",
        category: "Advanced",
        languages: ["C"],
        explanation: "Memory management is manually allocating and freeing memory. Crucial for efficiency, dangerous if done wrong!",
        examples: {
            c: `// C Dynamic Memory Allocation
#include <stdlib.h>

// Allocate memory for one int
int *ptr = (int*) malloc(sizeof(int));
if (ptr == NULL) {
    // Allocation failed!
}
*ptr = 42;

// Allocate array of 10 ints
int *arr = (int*) malloc(10 * sizeof(int));

// Reallocate (resize)
arr = (int*) realloc(arr, 20 * sizeof(int));

// FREE WHEN DONE!
free(ptr);
ptr = NULL;  // Prevent dangling pointer

free(arr);
arr = NULL;

// calloc vs malloc
int *zeros = (int*) calloc(10, sizeof(int));  // Initializes to 0`
        },
        commonMistakes: [
            "Memory leak (forgetting to free)",
            "Double free (freeing same memory twice)",
            "Dangling pointer (using freed memory)",
            "Buffer overflow (writing beyond allocated size)"
        ],
        proTip: "Rule of thumb: Every malloc() needs exactly one free(). Set pointers to NULL after freeing!",
        relatedTopics: ["pointers", "data-structures", "debugging"],
        debugHelp: {
            "memory leak": "Use tools like Valgrind: valgrind --leak-check=full ./program",
            "double free": "Track allocations. Set pointer to NULL after free() to prevent double-free."
        }
    },

    dataStructures: {
        topic: "Data Structures",
        category: "Advanced",
        languages: ["C", "Python", "Java"],
        explanation: "Data structures organize data for efficient access and modification. Choosing the right one is crucial for performance!",
        examples: {
            c: `// C Linked List
struct Node {
    int data;
    struct Node* next;
};

// Create node
struct Node* createNode(int data) {
    struct Node* node = malloc(sizeof(struct Node));
    node->data = data;
    node->next = NULL;
    return node;
}

// Insert at beginning
void insertFront(struct Node** head, int data) {
    struct Node* new = createNode(data);
    new->next = *head;
    *head = new;
}`,
            python: `# Python Data Structures
# Stack (LIFO)
stack = []
stack.append(1)  # Push
stack.pop()      # Pop

# Queue (FIFO)
from collections import deque
queue = deque()
queue.append(1)    # Enqueue
queue.popleft()    # Dequeue

# Dictionary (Hash Map)
user = {"name": "Alice", "age": 25}

# Set (Unique values)
unique = {1, 2, 3, 2, 1}  # {1, 2, 3}`,
            java: `// Java Collections
// ArrayList
ArrayList<Integer> list = new ArrayList<>();
list.add(1);
list.get(0);
list.remove(0);

// HashMap
HashMap<String, Integer> map = new HashMap<>();
map.put("Alice", 25);
map.get("Alice");

// Stack
Stack<Integer> stack = new Stack<>();
stack.push(1);
stack.pop();

// Queue
Queue<Integer> queue = new LinkedList<>();
queue.offer(1);
queue.poll();`
        },
        commonMistakes: [
            "Using array when linked list is better (or vice versa)",
            "Not considering time complexity",
            "Forgetting to update pointers in linked list",
            "Mixing up Stack (LIFO) and Queue (FIFO)"
        ],
        proTip: "Know your complexities! Array access: O(1). Linked list insert: O(1). Array insert: O(n). Choose wisely!",
        relatedTopics: ["algorithms", "complexity", "trees"]
    },

    multithreading: {
        topic: "Multithreading",
        category: "Advanced",
        languages: ["Python", "Java"],
        explanation: "Multithreading runs multiple tasks concurrently. It's powerful for performance but tricky to get right!",
        examples: {
            python: `# Python Threading
import threading
import time

def task(name):
    print(f"Task {name} starting")
    time.sleep(2)
    print(f"Task {name} done")

# Create threads
t1 = threading.Thread(target=task, args=("A",))
t2 = threading.Thread(target=task, args=("B",))

# Start threads
t1.start()
t2.start()

# Wait for completion
t1.join()
t2.join()

# Thread-safe counter with Lock
counter = 0
lock = threading.Lock()

def increment():
    global counter
    with lock:
        counter += 1`,
            java: `// Java Threading
public class MyThread extends Thread {
    @Override
    public void run() {
        System.out.println("Thread running");
    }
}

// Using Runnable (preferred)
Runnable task = () -> {
    System.out.println("Task running");
};
Thread t = new Thread(task);
t.start();
t.join();  // Wait for completion

// Synchronized method
public synchronized void increment() {
    counter++;
}

// ExecutorService (managed threads)
ExecutorService executor = Executors.newFixedThreadPool(4);
executor.submit(() -> System.out.println("Task"));
executor.shutdown();`
        },
        commonMistakes: [
            "Race conditions (unsynchronized shared data)",
            "Deadlocks (threads waiting for each other)",
            "Not joining threads before program ends",
            "Creating too many threads (resource exhaustion)"
        ],
        proTip: "Minimize shared state between threads. If you must share, always use locks or synchronized blocks!",
        relatedTopics: ["concurrency", "synchronization", "thread-safety"]
    }
};

// =========================================
// COMPILER ERROR EXPLANATIONS
// =========================================
const COMPILER_ERRORS = {
    "segmentation fault": {
        meaning: "Your program tried to access memory it doesn't own.",
        causes: [
            "Dereferencing a NULL pointer",
            "Array index out of bounds",
            "Using a dangling pointer (freed memory)",
            "Stack overflow from infinite recursion"
        ],
        fix: "Check all pointer operations. Use a debugger (gdb) to find the exact line.",
        prevention: "Always initialize pointers, check array bounds, and test with small inputs first."
    },
    "null pointer": {
        meaning: "You tried to use a reference that points to nothing.",
        causes: [
            "Using a variable before assigning an object",
            "Calling a method on null",
            "Array or list returning null element"
        ],
        fix: "Add null checks before using objects: if (obj != null) { ... }",
        prevention: "Initialize all variables. Use Optional in Java or null-coalescing in modern languages."
    },
    "infinite loop": {
        meaning: "Your loop never terminates.",
        causes: [
            "Loop condition never becomes false",
            "Forgetting to update loop counter",
            "Wrong comparison operator (< vs <=)"
        ],
        fix: "Add print statements inside the loop to see what's happening. Check your exit condition.",
        prevention: "Always trace through your loop logic on paper with example values."
    },
    "syntax error": {
        meaning: "Your code doesn't follow the language's grammar rules.",
        causes: [
            "Missing semicolon, parenthesis, or brace",
            "Typo in keyword",
            "Wrong string quotes",
            "Indentation error (Python)"
        ],
        fix: "Read the error message carefully - it usually tells you the line number and what's expected.",
        prevention: "Use an IDE with syntax highlighting. It catches most errors as you type!"
    },
    "type error": {
        meaning: "You're using a value of the wrong type.",
        causes: [
            "Passing string to a function expecting int",
            "Mixing incompatible types in operations",
            "Wrong return type from function"
        ],
        fix: "Check the types of all values. Use type conversion if needed.",
        prevention: "Understand the types your functions expect and return."
    },
    "index out of bounds": {
        meaning: "You're trying to access an element at an invalid index.",
        causes: [
            "Index is negative",
            "Index >= array length",
            "Off-by-one error (using <= instead of <)"
        ],
        fix: "Remember arrays are 0-indexed. Last valid index is length - 1.",
        prevention: "Always check array length before accessing: if (i < arr.length)"
    }
};

// =========================================
// TEACHING STRUCTURE
// =========================================
const TEACHING_TEMPLATE = {
    structure: [
        "📖 Simple Explanation",
        "💻 Example",
        "⚠️ Common Mistake",
        "💡 Pro Tip"
    ],
    tone: "senior developer mentoring a junior",
    rules: [
        "Be concise - no essays",
        "Use code examples",
        "Encourage, don't lecture",
        "Ask clarifying questions if unclear"
    ]
};

// Export
window.MENTORIX_KNOWLEDGE = MENTORIX_KNOWLEDGE;
window.COMPILER_ERRORS = COMPILER_ERRORS;
window.TEACHING_TEMPLATE = TEACHING_TEMPLATE;
