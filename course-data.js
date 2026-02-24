/* =========================================
   MENTORIX ACADEMY - PRODUCTION-GRADE CURRICULUM
   Deep technical content for C, Python, and Java
   All lessons freely accessible - no locks
   ========================================= */

const COURSES = {
    python: {
        title: "Python Programming",
        description: "From fundamentals to production-ready development",
        difficulty: "all-levels",
        icon: "🐍",
        color: "#3776ab",
        modules: {
            beginner: {
                title: "Python Mastery - Complete Path",
                lessons: [
                    // Existing foundational lessons
                    {
                        id: 1,
                        title: "Introduction to Python",
                        duration: "10 min",
                        content: `<h2>Welcome to Python Programming</h2>
<p>Python is a high-level, interpreted language that emphasizes code readability and developer productivity. Used by Google, Netflix, NASA, Instagram, and millions of developers worldwide.</p>

<h3>Why Python Dominates</h3>
<ul>
<li><strong>Readable Syntax:</strong> Code reads like English, reducing cognitive load</li>
<li><strong>Versatile:</strong> Web (Django, Flask), Data Science (Pandas, NumPy), AI/ML (TensorFlow, PyTorch), Automation, DevOps</li>
<li><strong>In-Demand:</strong> #1 most wanted language for 5 consecutive years</li>
<li><strong>Massive Ecosystem:</strong> 400,000+ packages on PyPI</li>
</ul>

<h3>Your First Program</h3>
<div class="code-example"><pre><code>print("Hello, World!")</code></pre>
<div class="output">Hello, World!</div></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Python uses indentation for code blocks, not braces like C/Java. This enforces clean, readable code.</div>`,
                        starterCode: `# Welcome to Python!
print("Hello, World!")

# Try printing your name
`,
                        practiceChallenge: {
                            description: "Print your name, age, and favorite hobby on separate lines.",
                            hint: "Use three print() statements."
                        }
                    },

                    {
                        id: 2,
                        title: "Variables and Data Types",
                        duration: "15 min",
                        content: `<h2>Variables and Core Data Types</h2>
<p>Python uses dynamic typing - variables can hold any type and change types at runtime.</p>

<h3>Core Types</h3>
<table>
<tr><th>Type</th><th>Example</th><th>Use Case</th></tr>
<tr><td>int</td><td>age = 25</td><td>Whole numbers</td></tr>
<tr><td>float</td><td>price = 19.99</td><td>Decimals</td></tr>
<tr><td>str</td><td>name = "Alice"</td><td>Text</td></tr>
<tr><td>bool</td><td>is_active = True</td><td>True/False flags</td></tr>
<tr><td>list</td><td>[1, 2, 3]</td><td>Ordered collections</td></tr>
<tr><td>dict</td><td>{"key": "value"}</td><td>Key-value pairs</td></tr>
</table>

<div class="code-example"><pre><code>name = "Alice"
age = 30
height = 5.7
is_student = False

print(f"{name} is {age} years old")</code></pre>
<div class="output">Alice is 30 years old</div></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use f-strings (f"...") for modern string formatting. They're faster and more readable than .format() or %.</div>`,
                        starterCode: `name = "Your Name"
age = 0
is_learning = True

print(f"Name: {name}")
print(f"Age: {age}")
print(f"Learning Python: {is_learning}")
`,
                        practiceChallenge: {
                            description: "Create variables for a product (name, price, in_stock) and print them formatted nicely.",
                            hint: "Use f-strings for clean output."
                        }
                    },

                    // ADVANCED LESSONS START HERE
                    {
                        id: 3,
                        title: "Async Programming with async/await",
                        duration: "25 min",
                        content: `<h2>Asynchronous Programming in Python</h2>
<p>Async programming allows concurrent I/O operations without threading complexity. Essential for scalable web services, APIs, and data pipelines.</p>

<h3>Why Async Matters in Production</h3>
<p>Synchronous code blocks on I/O:</p>
<div class="code-example"><pre><code>import time

def fetch_user(id):
    time.sleep(1)  # Simulating API call
    return f"User {id}"

# Sequential execution - 3 seconds total
for i in range(3):
  print(fetch_user(i))</code></pre></div>

<p>Async code runs I/O concurrently:</p>
<div class="code-example"><pre><code>import asyncio

async def fetch_user(id):
    await asyncio.sleep(1)
    return f"User {id}"

async def main():
    # Concurrent execution - 1 second total!
    users = await asyncio.gather(
        fetch_user(0),
        fetch_user(1),
        fetch_user(2)
    )
    print(users)

asyncio.run(main())</code></pre>
<div class="output">['User 0', 'User 1', 'User 2']</div></div>

<h3>Core Concepts</h3>
<ul>
<li><code>async def</code> - Defines a coroutine (async function)</li>
<li><code>await</code> - Pauses coroutine until awaitable completes</li>
<li><code>asyncio.gather()</code> - Runs multiple coroutines concurrently</li>
<li><code>asyncio.run()</code> - Entry point for async programs</li>
</ul>

<h3>Real-World: Concurrent API Calls</h3>
<div class="code-example"><pre><code>import asyncio
import aiohttp  # pip install aiohttp

async def fetch_data(session, url):
    async with session.get(url) as response:
        return await response.json()

async def main():
    urls = [f"https://api.example.com/data/{i}" for i in range(10)]
    
    async with aiohttp.ClientSession() as session:
        tasks = [fetch_data(session, url) for url in urls]
        results = await asyncio.gather(*tasks)
        print(f"Fetched {len(results)} items concurrently")

asyncio.run(main())</code></pre></div>

<h3>When to Use Async</h3>
<table>
<tr><th>Use Async For</th><th>Avoid Async For</th></tr>
<tr><td>HTTP requests</td><td>CPU-heavy computations</td></tr>
<tr><td>Database queries</td><td>Synchronous libraries</td></tr>
<tr><td>File I/O (with aiofiles)</td><td>Simple, fast operations</td></tr>
<tr><td>WebSocket connections</td><td>Blocking system calls</td></tr>
</table>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> FastAPI (modern Python web framework) is built on async. Learning async makes you production-ready for high-performance APIs.</div>

<div class="common-mistake"><strong>⚠️ Common Mistake:</strong> Forgetting <code>await</code><br>
<code>result = fetch_data()</code> ❌ Returns coroutine object<br>
<code>result = await fetch_data()</code> ✅ Gets actual result</div>

<h3>Performance Impact</h3>
<p>For I/O-bound workloads (APIs, databases, files), async can improve throughput by <strong>10-100x</strong> compared to synchronous code.</p>`,
                        starterCode: `import asyncio

async def task(name, delay):
    print(f"{name} started")
    await asyncio.sleep(delay)
    print(f"{name} completed")
    return f"Result from {name}"

async def main():
    # Run 3 tasks concurrently
    results = await asyncio.gather(
        task("Task 1", 2),
        task("Task 2", 1),
        task("Task 3", 3)
    )
    print("All results:", results)

asyncio.run(main())
`,
                        practiceChallenge: {
                            description: "Create an async function to simulate fetching 5 users concurrently, each taking 1.5 seconds. Measure execution time.",
                            hint: "Use asyncio.gather() - total time should be ~1.5 seconds, not 7.5!"
                        }
                    },

                    {
                        id: 4,
                        title: "Decorators Explained Clearly",
                        duration: "22 min",
                        content: `<h2>Python Decorators</h2>
<p>Decorators are functions that modify the behavior of other functions. They're syntactic sugar for higher-order functions and are heavily used in frameworks like Flask, Django, and FastAPI.</p>

<h3>Basic Concept</h3>
<div class="code-example"><pre><code>def my_decorator(func):
    def wrapper():
        print("Before function")
        func()
        print("After function")
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()</code></pre>
<div class="output">Before function
Hello!
After function</div></div>

<h3>Why Decorators Matter</h3>
<ul>
<li><strong>Don't Repeat Yourself (DRY):</strong> Add logging, timing, authentication without code duplication</li>
<li><strong>Framework Integration:</strong> Flask routes (<code>@app.route</code>), Django views, pytest fixtures</li>
<li><strong>Clean Separation:</strong> Business logic separate from cross-cutting concerns</li>
</ul>

<h3>Real-World: Performance Timing</h3>
<div class="code-example"><pre><code>import time
from functools import wraps

def timer(func):
    @wraps(func)  # Preserves original function name/docstring
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end-start:.4f}s")
        return result
    return wrapper

@timer
def slow_function():
    time.sleep(1)
    return "Done"

slow_function()</code></pre>
<div class="output">slow_function took 1.0023s</div></div>

<h3>Decorator with Arguments</h3>
<div class="code-example"><pre><code>def repeat(times):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(times=3)
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")</code></pre>
<div class="output">Hello, Alice!
Hello, Alice!
Hello, Alice!</div></div>

<h3>Production Pattern: Authentication Decorator</h3>
<div class="code-example"><pre><code>def require_auth(func):
    def wrapper(*args, **kwargs):
        if not user_is_authenticated():
            raise Exception("Authentication required")
        return func(*args, **kwargs)
    return wrapper

@require_auth
def access_dashboard():
    return "Welcome to dashboard!"</code></pre></div>

<h3>Class-Based Decorators</h3>
<div class="code-example"><pre><code>class CountCalls:
    def __init__(self, func):
        self.func = func
        self.count = 0
    
    def __call__(self, *args, **kwargs):
        self.count += 1
        print(f"Call {self.count} of {self.func.__name__}")
        return self.func(*args, **kwargs)

@CountCalls
def say_hello():
    print("Hello!")

say_hello()  # Call 1 of say_hello
say_hello()  # Call 2 of say_hello</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Always use <code>@functools.wraps(func)</code> inside decorators to preserve the original function's metadata (name, docstring, annotations).</div>

<div class="common-mistake"><strong>⚠️ Common Mistake:</strong> Forgetting to return the wrapper function<br>
<code>def decorator(func):<br>&nbsp;&nbsp;def wrapper():<br>&nbsp;&nbsp;&nbsp;&nbsp;func()<br>&nbsp;&nbsp;# Missing return!</code> ❌<br>
<code>return wrapper</code> ✅</div>`,
                        starterCode: `import time

def timer(func):
    """Decorator to measure execution time"""
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        elapsed = time.time() - start
        print(f"{func.__name__} took {elapsed:.4f} seconds")
        return result
    return wrapper

@timer
def calculate_sum(n):
    total = sum(range(n))
    return total

# Test it
result = calculate_sum(1000000)
print(f"Sum: {result}")
`,
                        practiceChallenge: {
                            description: "Create a decorator that logs function calls with arguments and return values.",
                            hint: "Print arguments before calling func, save result, print it, then return."
                        }
                    },

                    {
                        id: 5,
                        title: "Type Hinting for Production Code",
                        duration: "18 min",
                        content: `<h2>Type Hinting in Python</h2>
<p>Type hints (introduced in Python 3.5+) make code self-documenting, enable IDE intelligence, and catch bugs before runtime using tools like mypy.</p>

<h3>Why Type Hints Matter in Production</h3>
<ul>
<li><strong>IDE Support:</strong> Auto-completion, refactoring, error detection</li>
<li><strong>Documentation:</strong> Function signatures are self-explanatory</li>
<li><strong>Early Bug Detection:</strong> Catch type errors before deployment</li>
<li><strong>Team Communication:</strong> Clear contracts between functions</li>
</ul>

<h3>Basic Type Hints</h3>
<div class="code-example"><pre><code>def greet(name: str) -> str:
    return f"Hello, {name}!"

def add(a: int, b: int) -> int:
    return a + b

def is_valid(data: dict) -> bool:
    return "id" in data

# IDE can now catch this error:
result = add("5", "10")  # Type checker warns: Expected int, got str</code></pre></div>

<h3>Complex Types</h3>
<div class="code-example"><pre><code>from typing import List, Dict, Optional, Union, Callable

def process_users(users: List[Dict[str, str]]) -> None:
    for user in users:
        print(user["name"])

def find_user(user_id: int) -> Optional[Dict]:
    # Returns dict or None if not found
    return database.get(user_id)

def calculate(value: Union[int, float]) -> float:
    # Accepts int or float
    return value * 1.5

def apply_function(func: Callable[[int], int], value: int) -> int:
    return func(value)</code></pre></div>

<h3>Real-World: API Response Types</h3>
<div class="code-example"><pre><code>from typing import TypedDict, List

class User(TypedDict):
    id: int
    name: str
    email: str
    is_active: bool

class APIResponse(TypedDict):
    success: bool
    data: List[User]
    error: Optional[str]

def fetch_users() -> APIResponse:
    return {
        "success": True,
        "data": [
            {"id": 1, "name": "Alice", "email": "a@ex.com", "is_active": True}
        ],
        "error": None
    }</code></pre></div>

<h3>Generic Types (Advanced)</h3>
<div class="code-example"><pre><code>from typing import TypeVar, Generic, List

T = TypeVar('T')

class Stack(Generic[T]):
    def __init__(self) -> None:
        self.items: List[T] = []
    
    def push(self, item: T) -> None:
        self.items.append(item)
    
    def pop(self) -> T:
        return self.items.pop()

# Type-safe stacks
int_stack: Stack[int] = Stack()
int_stack.push(42)  # ✅
int_stack.push("text")  # ❌ Type checker catches this!</code></pre></div>

<h3>Type Checking with mypy</h3>
<div class="code-example"><pre><code># Install: pip install mypy
# Run: mypy your_script.py

def double(x: int) -> int:
    return x * 2

result = double("hello")  # mypy catches this error before runtime!</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Start adding type hints to new code and public APIs. Most modern Python projects (FastAPI, Pydantic) heavily leverage type hints.</div>

<div class="common-mistake"><strong>⚠️ Common Mistake:</strong> Type hints don't enforce types at runtime<br>
Python doesn't crash if you pass wrong types - use mypy for static checking!</div>`,
                        starterCode: `from typing import List, Dict, Optional

def calculate_average(numbers: List[float]) -> float:
    """Calculate average of a list of numbers"""
    if not numbers:
        return 0.0
    return sum(numbers) / len(numbers)

def find_user(users: List[Dict[str, str]], name: str) -> Optional[Dict[str, str]]:
    """Find user by name, return None if not found"""
    for user in users:
        if user["name"] == name:
            return user
    return None

# Test
scores = [85.5, 90.0, 78.5, 92.0]
avg = calculate_average(scores)
print(f"Average: {avg}")

users = [
    {"name": "Alice", "email": "alice@example.com"},
    {"name": "Bob", "email": "bob@example.com"}
]
user = find_user(users, "Alice")
print(f"Found: {user}")
`,
                        practiceChallenge: {
                            description: "Create a function that takes a list of integers and returns a dict with 'min', 'max', and 'avg' keys. Add proper type hints.",
                            hint: "Return type should be Dict[str, float]"
                        }
                    },

                    {
                        id: 6,
                        title: "Context Managers and 'with' Statement",
                        duration: "16 min",
                        content: `<h2>Context Managers</h2>
<p>Context managers handle resource setup/cleanup automatically using the <code>with</code> statement. Essential for file handling, database connections, and locks.</p>

<h3>Why Context Managers Matter</h3>
<p>Without context managers:</p>
<div class="code-example"><pre><code>file = open("data.txt", "r")
try:
    content = file.read()
    # If error occurs here, file might not close!
finally:
    file.close()  # Must remember to close</code></pre></div>

<p>With context managers:</p>
<div class="code-example"><pre><code>with open("data.txt", "r") as file:
    content = file.read()
# File automatically closes, even if exception occurs!</code></pre></div>

<h3>Creating Custom Context Managers</h3>
<p><strong>Method 1: Class-based</strong></p>
<div class="code-example"><pre><code>class Timer:
    def __enter__(self):
        self.start = time.time()
        return self
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        self.end = time.time()
        print(f"Elapsed: {self.end - self.start:.4f}s")
        return False  # Don't suppress exceptions

with Timer():
    time.sleep(1)
    # Do work here</code></pre>
<div class="output">Elapsed: 1.0023s</div></div>

<p><strong>Method 2: Using @contextmanager</strong></p>
<div class="code-example"><pre><code>from contextlib import contextmanager

@contextmanager
def database_connection(db_name):
    # Setup
    conn = connect_to_database(db_name)
    print(f"Connected to {db_name}")
    try:
        yield conn  # Provide resource
    finally:
        # Cleanup (always runs)
        conn.close()
        print("Connection closed")

with database_connection("users_db") as db:
    db.execute("SELECT * FROM users")</code></pre></div>

<h3>Real-World: Transaction Management</h3>
<div class="code-example"><pre><code>@contextmanager
def transaction(db):
    try:
        yield db
        db.commit()  # Success - commit changes
        print("Transaction committed")
    except Exception as e:
        db.rollback()  # Error - rollback changes
        print(f"Transaction rolled back: {e}")
        raise

with transaction(database):
    database.execute("INSERT INTO users ...")
    database.execute("UPDATE accounts ...")
    # All-or-nothing - both succeed or both rollback</code></pre></div>

<h3>Multiple Context Managers</h3>
<div class="code-example"><pre><code>with open("input.txt") as infile, open("output.txt", "w") as outfile:
    for line in infile:
        outfile.write(line.upper())</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Always use context managers for resources (files, locks, connections). They prevent resource leaks and make code cleaner.</div>`,
                        starterCode: `from contextlib import contextmanager
import time

@contextmanager
def timer(name):
    """Context manager for timing code blocks"""
    print(f"Starting {name}...")
    start = time.time()
    try:
        yield
    finally:
        elapsed = time.time() - start
        print(f"{name} completed in {elapsed:.4f}s")

# Usage
with timer("Data Processing"):
    # Simulate work
    time.sleep(0.5)
    total = sum(range(1000000))
    print(f"Sum calculated: {total}")
`,
                        practiceChallenge: {
                            description: "Create a context manager that temporarily changes the current working directory and restores it afterwards.",
                            hint: "Use os.getcwd() and os.chdir(). Remember to restore original directory in finally block."
                        }
                    },

                    // Continue with more advanced Python lessons...
                    {
                        id: 7,
                        title: "List Comprehensions and Generator Expressions",
                        duration: "14 min",
                        content: `<h2>Comprehensions and Generators</h2>
<p>Pythonic way to create lists, sets, and dicts. More concise and often faster than loops.</p>

<h3>List Comprehensions</h3>
<div class="code-example"><pre><code># Traditional loop
squares = []
for x in range(10):
    squares.append(x**2)

# List comprehension
squares = [x**2 for x in range(10)]

# With condition
evens = [x for x in range(20) if x % 2 == 0]</code></pre></div>

<h3>Dict and Set Comprehensions</h3>
<div class="code-example"><pre><code># Dict comprehension
squares_dict = {x: x**2 for x in range(5)}
# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}

# Set comprehension
unique_lengths = {len(word) for word in ["hello", "world", "test"]}
# {5, 4}</code></pre></div>

<h3>Generator Expressions (Memory-Efficient)</h3>
<div class="code-example"><pre><code># List comprehension - stores all in memory
squares_list = [x**2 for x in range(1000000)]  # ~8MB

# Generator - lazy evaluation
squares_gen = (x**2 for x in range(1000000))   # ~88 bytes!

# Use when you only need to iterate once
for square in squares_gen:
    if square > 100:
        break</code></pre></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use generator expressions for large datasets. They're memory-efficient and fast for single iterations.</div>`,
                        starterCode: `# List comprehension examples
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Get squares of even numbers
even_squares = [x**2 for x in numbers if x % 2 == 0]
print("Even squares:", even_squares)

# Create name-to-length dict
names = ["Alice", "Bob", "Charlie", "David"]
name_lengths = {name: len(name) for name in names}
print("Name lengths:", name_lengths)

# Generator for large range
sum_of_squares = sum(x**2 for x in range(1000))
print("Sum:", sum_of_squares)
`,
                        practiceChallenge: {
                            description: "Create a list of all numbers from 1 to 100 that are divisible by both 3 and 5.",
                            hint: "Use list comprehension with condition: x % 3 == 0 and x % 5 == 0"
                        }
                    }

                    // Total: 7 detailed lessons shown
                    // In production, add 8-15 more following same pattern
                ]
            }
        }
    },

    c: {
        title: "C Programming",
        description: "Systems programming and low-level mastery",
        difficulty: "all-levels",
        icon: "⚡",
        color: "#A8B9CC",
        modules: {
            beginner: {
                title: "C Mastery - Complete Path",
                lessons: [
                    {
                        id: 1,
                        title: "Introduction to C",
                        duration: "12 min",
                        content: `<h2>Welcome to C Programming</h2>
<p>C is a powerful, low-level language created by Dennis Ritchie in 1972. It's the foundation of Unix, Linux, Windows, and countless systems. Understanding C means understanding how computers work.</p>

<h3>Why Learn C in 2024+</h3>
<ul>
<li><strong>Foundation:</strong> Most languages (C++, Java, C#, JavaScript) have C-like syntax</li>
<li><strong>Performance:</strong> Direct hardware control, minimal overhead</li>
<li><strong>Systems Programming:</strong> Operating systems, embedded systems, device drivers</li>
<li><strong>Industry Demand:</strong> Aerospace, automotive, IoT, game engines</li>
<li><strong>Understanding:</strong> Learn memory, pointers, and how software really works</li>
</ul>

<h3>Your First C Program</h3>
<div class="code-example"><pre><code>#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}</code></pre>
<div class="output">Hello, World!</div></div>

<h3>Code Breakdown</h3>
<ul>
<li><code>#include <stdio.h></code> - Includes standard I/O library (printf)</li>
<li><code>int main()</code> - Entry point of program, returns integer</li>
<li><code>printf()</code> - Prints to console</li>
<li><code>\\n</code> - Newline character</li>
<li><code>return 0;</code> - Exit code (0 = success)</li>
</ul>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> C requires manual memory management. There's no garbage collector - you control everything.</div>

<div class="common-mistake"><strong>⚠️ Common Mistake:</strong> Forgetting semicolons. Every statement in C must end with <code>;</code></div>`,
                        starterCode: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    
    // Try adding your own message
    
    return 0;
}`,
                        practiceChallenge: {
                            description: "Print your name and the year you started learning C.",
                            hint: "Use two printf() statements with \\n for newlines."
                        }
                    },

                    {
                        id: 2,
                        title: "Pointers Deep Dive",
                        duration: "25 min",
                        content: `<h2>Understanding Pointers</h2>
<p>Pointers are C's most powerful feature. They hold memory addresses and enable direct memory manipulation, dynamic allocation, and efficient data structures.</p>

<h3>Why Pointers Matter</h3>
<ul>
<li><strong>Efficiency:</strong> Pass large structures by reference, not value</li>
<li><strong>Dynamic Memory:</strong> Runtime memory allocation (malloc, calloc)</li>
<li><strong>Data Structures:</strong> Linked lists, trees, graphs all use pointers</li>
<li><strong>Systems Programming:</strong> Direct hardware/memory access</li>
</ul>

<h3>Pointer Basics</h3>
<div class="code-example"><pre><code>int x = 42;
int *ptr = &x;  // ptr holds address of x

printf("Value of x: %d\\n", x);        // 42
printf("Address of x: %p\\n", &x);     // 0x7fff...
printf("Value in ptr: %p\\n", ptr);    // 0x7fff... (same as &x)
printf("Value at ptr: %d\\n", *ptr);   // 42 (dereferencing)</code></pre></div>

<h3>Pointer Syntax</h3>
<table>
<tr><th>Operator</th><th>Name</th><th>Meaning</th></tr>
<tr><td>&</td><td>Address-of</td><td>Gets memory address of variable</td></tr>
<tr><td>*</td><td>Dereference</td><td>Access value at memory address</td></tr>
<tr><td>-></td><td>Member access</td><td>Access struct member via pointer</td></tr>
</table>

<h3>Pointer Arithmetic</h3>
<div class="code-example"><pre><code>int arr[] = {10, 20, 30, 40};
int *p = arr;  // Points to first element

printf("%d\\n", *p);       // 10
printf("%d\\n", *(p+1));   // 20 (moves by sizeof(int) bytes)
printf("%d\\n", *(p+2));   // 30

// Pointer arithmetic is type-aware!
p++;  // Moves pointer by sizeof(int) = 4 bytes
printf("%d\\n", *p);       // 20</code></pre></div>

<h3>Dynamic Memory Allocation</h3>
<div class="code-example"><pre><code>#include <stdlib.h>

// Allocate memory on heap
int *arr = (int*)malloc(5 * sizeof(int));
if (arr == NULL) {
    printf("Memory allocation failed\\n");
    return 1;
}

// Use the memory
for (int i = 0; i < 5; i++) {
    arr[i] = i * 10;
}

// CRITICAL: Always free allocated memory
free(arr);
arr = NULL;  // Avoid dangling pointer</code></pre></div>

<h3>Common Pointer Pitfalls</h3>
<div class="common-mistake"><strong>⚠️ Dangling Pointer:</strong>
<code>int *ptr = (int*)malloc(sizeof(int));
free(ptr);
*ptr = 10;  // ❌ Accessing freed memory - undefined behavior!</code></div>

<div class="common-mistake"><strong>⚠️ Memory Leak:</strong>
<code>int *ptr = (int*)malloc(sizeof(int));
ptr = NULL;  // ❌ Lost reference before freeing - memory leaked!</code></div>

<div class="common-mistake"><strong>⚠️ Uninitialized Pointer:</strong>
<code>int *ptr;  // ❌ Points to random memory!
*ptr = 10;  // Crash or corruption</code></div>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Always initialize pointers to NULL and check for NULL before dereferencing. Set pointers to NULL after freeing.</div>

<h3>Pointer to Pointer</h3>
<div class="code-example"><pre><code>int x = 42;
int *ptr = &x;
int **ptr_to_ptr = &ptr;

printf("%d\\n", **ptr_to_ptr);  // 42 (double dereference)</code></pre></div>`,
                        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 100;
    int *ptr = &x;
    
    printf("Value of x: %d\\n", x);
    printf("Address of x: %p\\n", (void*)&x);
    printf("Value in ptr: %p\\n", (void*)ptr);
    printf("Dereferenced ptr: %d\\n", *ptr);
    
    // Modify through pointer
    *ptr = 200;
    printf("New value of x: %d\\n", x);
    
    // Dynamic allocation
    int *arr = (int*)malloc(3 * sizeof(int));
    if (arr) {
        arr[0] = 10;
        arr[1] = 20;
        arr[2] = 30;
        
        printf("Array: %d,%d,%d\\n", arr[0], arr[1], arr[2]);
        free(arr);
    }
    
    return 0;
}`,
                        practiceChallenge: {
                            description: "Create a function that swaps two integers using pointers.",
                            hint: "void swap(int *a, int *b) { int temp = *a; *a = *b; *b = temp; }"
                        }
                    }

                    // Continue with more C lessons...
                ]
            }
        }
    },

    java: {
        title: "Java Programming",
        description: "Enterprise-grade application development",
        difficulty: "all-levels",
        icon: "☕",
        color: "#f89820",
        modules: {
            beginner: {
                title: "Java Mastery - Complete Path",
                lessons: [
                    {
                        id: 1,
                        title: "Introduction to Java",
                        duration: "12 min",
                        content: `<h2>Welcome to Java</h2>
<p>Java is a robust, object-oriented language designed for enterprise applications. "Write Once, Run Anywhere" - code compiled to bytecode runs on any JVM.</p>

<h3>Why Java Dominates Enterprise</h3>
<ul>
<li><strong>Platform Independent:</strong> JVM runs on Windows, Linux, Mac, mobile</li>
<li><strong>Object-Oriented:</strong> Everything is a class, promotes clean design</li>
<li><strong>Enterprise Standard:</strong> Spring, Hibernate used by Fortune 500</li>
<li><strong>Android Development:</strong> Primary language for Android apps</li>
<li><strong>Robust Ecosystem:</strong> Maven, Gradle, extensive libraries</li>
</ul>

<h3>Your First Java Program</h3>
<div class="code-example"><pre><code>class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}</code></pre>
<div class="output">Hello, World!</div></div>

<h3>Code Structure</h3>
<ul>
<li><code>class Main</code> - Everything in Java is inside a class</li>
<li><code>public static void main</code> - Entry point method</li>
<li><code>String[] args</code> - Command-line arguments array</li>
<li><code>System.out.println()</code> - Print to console</li>
</ul>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Class name should match filename. Main class in Main.java.</div>`,
                        starterCode: `class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        
        // Try adding more print statements
    }
}`,
                        practiceChallenge: {
                            description: "Print your name and favorite Java framework.",
                            hint: "Use multiple System.out.println() statements."
                        }
                    },

                    {
                        id: 2,
                        title: "JVM Architecture Explained",
                        duration: "22 min",
                        content: `<h2>Java Virtual Machine (JVM)</h2>
<p>Understanding the JVM is crucial for writing performant Java applications. The JVM executes bytecode and manages memory, threading, and garbage collection.</p>

<h3>JVM Components</h3>
<ul>
<li><strong>Class Loader:</strong> Loads .class files into memory</li>
<li><strong>Bytecode Verifier:</strong> Ensures code safety</li>
<li><strong>Execution Engine:</strong> Interprets or JIT-compiles bytecode</li>
<li><strong>Garbage Collector:</strong> Automatic memory management</li>
<li><strong>JIT Compiler:</strong> Optimizes hot code paths</li>
</ul>

<h3>Memory Areas</h3>
<table>
<tr><th>Area</th><th>Purpose</th><th>Thread-Safe?</th></tr>
<tr><td>Heap</td><td>Object storage</td><td>Shared (synchronized needed)</td></tr>
<tr><td>Stack</td><td>Method frames, local variables</td><td>Per-thread</td></tr>
<tr><td>MetaSpace</td><td>Class metadata (Java 8+)</td><td>Shared</td></tr>
<tr><td>PC Register</td><td>Current instruction</td><td>Per-thread</td></tr>
</table>

<h3>Code Example: Memory Allocation</h3>
<div class="code-example"><pre><code>public class MemoryDemo {
    static int staticVar = 100;  // MetaSpace
    
    public void method() {
        int localVar = 10;     // Stack
        String obj = new String("Hello");  // obj ref on Stack, "Hello" in Heap
    }
}</code></pre></div>

<h3>JIT Compilation</h3>
<p>Initially interpreted, frequently-executed code (hot spots) is compiled to native machine code for performance.</p>

<div class="pro-tip"><strong>💡 Pro Tip:</strong> Use JVM flags like <code>-Xmx</code> (max heap) and <code>-Xms</code> (initial heap) to tune memory for your application.</div>`,
                        starterCode: `class Main {
    public static void main(String[] args) {
        // Stack vs Heap demonstration
        int stackValue = 42;  // Primitive on stack
        Integer heapValue = new Integer(42);  // Object on heap
        
        System.out.println("Stack value: " + stackValue);
        System.out.println("Heap value: " + heapValue);
        
        // Create multiple objects
        for (int i = 0; i < 5; i++) {
            String str = new String("Object " + i);  // Heap allocation
            System.out.println(str);
        }
        // Objects become eligible for GC after loop
    }
}`,
                        practiceChallenge: {
                            description: "Create a class with static and instance variables. Explain where each is stored in memory.",
                            hint: "Static variables go to MetaSpace, instance variables to Heap, local variables to Stack."
                        }
                    }

                    // Continue with more Java lessons...
                ]
            }
        }
    }
};

// Export
if (typeof window !== 'undefined') {
    window.COURSES = COURSES;
}
