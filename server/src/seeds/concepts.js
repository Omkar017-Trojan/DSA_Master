const concepts = [
  // ==================== ARRAYS ====================
  {
    topic: 'arrays',
    title: 'Arrays - Introduction & Basics',
    difficulty: 'beginner',
    order: 1,
    estimatedMinutes: 8,
    videos: [{
      title: 'Find Second Largest Element in Array | Remove duplicates from Sorted Array | Arrays Intro Video',
      url: 'https://www.youtube.com/watch?v=37E9ckMDdTk',
      channel: 'takeUforward (Striver)',
      duration: '43:26'
    }],
    content: `# Arrays - Introduction & Basics

## What You'll Learn
- What an array is and why it's the most fundamental data structure
- Time complexity for access, search, insert, and delete
- Static vs dynamic arrays

## Core Concept

An **array** is a collection of elements stored in contiguous memory locations. Each element can be accessed directly using its index (position).

Think of it like a row of mailboxes — each box has a number (index), and you can go directly to any box without checking the others.

\`\`\`
Index:   0    1    2    3    4
Value:  [10,  20,  30,  40,  50]
\`\`\`

## Time Complexity

| Operation | Time Complexity |
|-----------|----------------|
| Access by index | O(1) |
| Search (unsorted) | O(n) |
| Search (sorted, binary) | O(log n) |
| Insert at end | O(1) amortized |
| Insert at beginning | O(n) |
| Delete at end | O(1) |
| Delete at beginning | O(n) |

## Key Properties
- **Fixed size** in most languages (Python lists are dynamic)
- **0-indexed** in most languages (C, Java, Python, JavaScript)
- **Cache-friendly** — contiguous memory means fast iteration
- **No pointer overhead** — unlike linked lists

## Static vs Dynamic
- **Static array**: Size fixed at creation (C: \`int arr[5]\`)
- **Dynamic array**: Grows automatically (Python: \`list\`, Java: \`ArrayList\`)

## Key Takeaways
- Arrays give O(1) random access by index
- Inserting/deleting at the beginning is O(n) because elements must shift
- Arrays are the foundation for almost every other data structure`,
    examples: [
      {
        code: `# Python array basics
arr = [10, 20, 30, 40, 50]

# Access by index - O(1)
print(arr[0])    # 10
print(arr[3])    # 40

# Append - O(1) amortized
arr.append(60)
print(arr)       # [10, 20, 30, 40, 50, 60]

# Insert at index - O(n)
arr.insert(0, 5)
print(arr)       # [5, 10, 20, 30, 40, 50, 60]

# Length
print(len(arr))  # 7`,
        language: 'python',
        explanation: 'Basic array operations: access, append, insert, and length.'
      }
    ]
  },
  {
    topic: 'arrays',
    title: 'Array Traversal Patterns',
    difficulty: 'beginner',
    order: 2,
    estimatedMinutes: 7,
    videos: [{
      title: 'Rotate Array by K places | Union, Intersection of Sorted Arrays | Move Zeros to End | Arrays Part-2',
      url: 'https://www.youtube.com/watch?v=wvcQg43_V8U',
      channel: 'takeUforward (Striver)',
      duration: '1:13:16'
    }],
    content: `# Array Traversal Patterns

## What You'll Learn
- Forward and backward traversal
- Iterating with index vs value
- When to use each traversal pattern

## Core Concept

**Traversal** means visiting every element in the array. There are several patterns depending on what you're solving.

## Pattern 1: Simple Forward
Visit each element from left to right.

\`\`\`
for i in range(len(arr)):
    process(arr[i])
\`\`\`

## Pattern 2: Backward
Useful when you're modifying the array and don't want to affect unvisited elements.

\`\`\`
for i in range(len(arr) - 1, -1, -1):
    process(arr[i])
\`\`\`

## Pattern 3: Two-Pointer
Use two indices moving from opposite ends.

\`\`\`
left, right = 0, len(arr) - 1
while left < right:
    # process arr[left] and arr[right]
    left += 1
    right -= 1
\`\`\`

## Pattern 4: Sliding Window
Maintain a window of elements using two pointers.

\`\`\`
left = 0
for right in range(len(arr)):
    # expand window with arr[right]
    while condition_not_met:
        # shrink window from left
        left += 1
\`\`\`

## Key Takeaways
- Choose traversal based on the problem, not habit
- Two-pointer works when you need pairs from opposite ends
- Sliding window works for subarray/substring problems`,
    examples: [
      {
        code: `arr = [1, 2, 3, 4, 5]

# Forward traversal
for x in arr:
    print(x, end=' ')  # 1 2 3 4 5

# Backward traversal
for i in range(len(arr) - 1, -1, -1):
    print(arr[i], end=' ')  # 5 4 3 2 1

# Two-pointer: find pair that sums to target
target = 6
left, right = 0, len(arr) - 1
while left < right:
    s = arr[left] + arr[right]
    if s == target:
        print(f"Found: {arr[left]}, {arr[right]}")
        break
    elif s < target:
        left += 1
    else:
        right -= 1`,
        language: 'python',
        explanation: 'Four common traversal patterns for arrays.'
      }
    ]
  },
  {
    topic: 'arrays',
    title: 'Common Array Techniques',
    difficulty: 'intermediate',
    order: 3,
    estimatedMinutes: 10,
    videos: [{
      title: 'Subarray Sum Equals K - Prefix Sums - Leetcode 560 - Python',
      url: 'https://www.youtube.com/watch?v=fFVZt-6sgyo',
      channel: 'NeetCode',
      duration: '15:18'
    }],
    content: `# Common Array Techniques

## What You'll Learn
- Prefix sums
- In-place operations
- Kadane's algorithm (max subarray)
- Product of array except self

## Technique 1: Prefix Sum

Precompute cumulative sums to answer range sum queries in O(1).

\`\`\`
prefix[i] = arr[0] + arr[1] + ... + arr[i]
# Sum from i to j = prefix[j] - prefix[i-1]
\`\`\`

**When to use**: Multiple range sum queries on the same array.

## Technique 2: In-Place Operations

Modify the array without using extra space.

**Common tasks**: Remove duplicates, move zeros, rotate array.

## Technique 3: Kadane's Algorithm

Find the contiguous subarray with the maximum sum.

\`\`\`
max_ending_here = max_so_far = arr[0]
for x in arr[1:]:
    max_ending_here = max(x, max_ending_here + x)
    max_so_far = max(max_so_far, max_ending_here)
\`\`\`

**Time**: O(n) — much better than brute force O(n²).

## Technique 4: Product Except Self

Compute product of all elements except self without division.

Use **prefix products** and **suffix products**.

## Key Takeaways
- Prefix sums turn O(n) queries into O(1)
- Kadane's is the go-to for "maximum subarray" problems
- Product/sum except self = prefix + suffix technique`,
    examples: [
      {
        code: `# Kadane's Algorithm - Maximum Subarray
def max_subarray(arr):
    max_ending_here = max_so_far = arr[0]
    for x in arr[1:]:
        max_ending_here = max(x, max_ending_here + x)
        max_so_far = max(max_so_far, max_ending_here)
    return max_so_far

print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))  # 6

# Product of Array Except Self
def product_except_self(arr):
    n = len(arr)
    result = [1] * n
    
    # Prefix products
    prefix = 1
    for i in range(n):
        result[i] = prefix
        prefix *= arr[i]
    
    # Suffix products
    suffix = 1
    for i in range(n - 1, -1, -1):
        result[i] *= suffix
        suffix *= arr[i]
    
    return result

print(product_except_self([1, 2, 3, 4]))  # [24, 12, 8, 6]`,
        language: 'python',
        explanation: 'Kadane\'s algorithm for max subarray, and prefix-suffix technique for product except self.'
      }
    ]
  },

  // ==================== STRINGS ====================
  {
    topic: 'strings',
    title: 'Strings - Introduction & Manipulation',
    difficulty: 'beginner',
    order: 1,
    estimatedMinutes: 8,
    videos: [{
      title: 'Valid Palindrome - Leetcode 125 - Python',
      url: 'https://www.youtube.com/watch?v=jJXJ16kPFWg',
      channel: 'NeetCode',
      duration: '14:58'
    }],
    content: `# Strings - Introduction & Manipulation

## What You'll Learn
- What strings are and how they differ from arrays
- Common string operations and their complexities
- String immutability

## Core Concept

A **string** is a sequence of characters. In most languages, strings behave like arrays of characters but with special properties.

\`\`\`
s = "hello"
# Index:  0  1  2  3  4
# Char:   h  e  l  l  o
\`\`\`

## Common Operations

| Operation | Time Complexity |
|-----------|----------------|
| Access character by index | O(1) |
| Concatenation | O(n + m) |
| Substring | O(n) |
| Search | O(n * m) worst case |
| Case conversion | O(n) |

## String Immutability

In Python and Java, strings are **immutable** — you can't change them in place.

\`\`\`
s = "hello"
s[0] = 'H'  # ERROR! Strings don't support item assignment
s = 'H' + s[1:]  # Create new string instead
\`\`\`

**Tip**: For frequent modifications, use a list of characters and join at the end.

## Key Takeaways
- Strings are immutable in most languages
- Use \`''.join(char_list)\` for efficient string building
- Always clarify: case-sensitive? Unicode? Empty string allowed?`,
    examples: [
      {
        code: `# String basics
s = "Hello, World!"

# Access
print(s[0])       # H
print(s[-1])      # ! (negative indexing)

# Slicing
print(s[0:5])     # Hello
print(s[7:])      # World!
print(s[::-1])    # !dlroW ,olleH (reversed)

# Common methods
print(len(s))                    # 13
print(s.lower())                 # hello, world!
print(s.upper())                 # HELLO, WORLD!
print(s.replace('l', 'L'))       # HeLLo, WorLd!
print(s.split(', '))             # ['Hello', 'World!']
print('Hello' in s)              # True

# Efficient string building
parts = []
for i in range(5):
    parts.append(str(i))
result = ''.join(parts)  # "01234"`,
        language: 'python',
        explanation: 'String indexing, slicing, and common methods.'
      }
    ]
  },
  {
    topic: 'strings',
    title: 'String Pattern Matching',
    difficulty: 'intermediate',
    order: 2,
    estimatedMinutes: 9,
    videos: [{
      title: 'Valid Anagram - Leetcode 242 - Python',
      url: 'https://www.youtube.com/watch?v=9UtInBqnCgA',
      channel: 'NeetCode',
      duration: '12:01'
    }],
    content: `# String Pattern Matching

## What You'll Learn
- Checking for palindromes
- Anagram detection
- Character frequency counting
- Substring search patterns

## Palindrome Check

A palindrome reads the same forwards and backwards.

\`\`\`
def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True
\`\`\`

**Time**: O(n), **Space**: O(1)

## Anagram Detection

Two strings are anagrams if they have the same characters with same frequencies.

\`\`\`
from collections import Counter

def is_anagram(s, t):
    return Counter(s) == Counter(t)
\`\`\`

**Time**: O(n), **Space**: O(n)

## Character Frequency

Count occurrences of each character — useful for many problems.

\`\`\`
from collections import Counter
freq = Counter("hello")  # {'h': 1, 'e': 1, 'l': 2, 'o': 1}
\`\`\`

## Key Takeaways
- Two-pointer technique works great for palindrome checks
- HashMap/Counter is the go-to for character frequency problems
- Sort both strings for a simple anagram check: O(n log n)`,
    examples: [
      {
        code: `from collections import Counter

# Palindrome check
def is_palindrome(s):
    s = s.lower().replace(' ', '')
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True

print(is_palindrome("A man a plan a canal Panama"))  # True

# Anagram check
def is_anagram(s, t):
    return Counter(s) == Counter(t)

print(is_anagram("listen", "silent"))  # True
print(is_anagram("hello", "world"))    # False

# Character frequency
def char_frequency(s):
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    return freq

print(char_frequency("banana"))  # {'b': 1, 'a': 3, 'n': 2}`,
        language: 'python',
        explanation: 'Palindrome check, anagram detection, and character frequency counting.'
      }
    ]
  },

  // ==================== HASHMAPS ====================
  {
    topic: 'hashmaps',
    title: 'Hash Maps - Introduction',
    difficulty: 'beginner',
    order: 1,
    estimatedMinutes: 8,
    videos: [{
      title: 'Hashing Technique - Simplified',
      url: 'https://www.youtube.com/watch?v=mFY0J5W8Udk',
      channel: 'Abdul Bari',
      duration: '17:04'
    }],
    content: `# Hash Maps - Introduction

## What You'll Learn
- How hash maps work internally
- Time complexity for operations
- When to use hash maps vs arrays

## Core Concept

A **hash map** (dictionary, hash table) stores key-value pairs. It uses a **hash function** to compute an index into an array where the value is stored.

\`\`\`
Key: "name"  →  hash("name")  →  index 3  →  Value: "Alice"
\`\`\`

## Time Complexity

| Operation | Average | Worst Case |
|-----------|---------|------------|
| Access by key | O(1) | O(n) |
| Insert | O(1) | O(n) |
| Delete | O(1) | O(n) |

Worst case happens when all keys hash to the same bucket (rare with good hash functions).

## Hash Map vs Array

| Feature | Array | Hash Map |
|---------|-------|----------|
| Access by index/key | O(1) | O(1) |
| Search by value | O(n) | O(n) |
| Ordered | Yes | No (in most languages) |
| Keys | Integers only | Any hashable type |

## When to Use Hash Maps
- **Frequency counting**: Count occurrences of elements
- **Lookup tables**: Fast existence checks
- **Grouping**: Group items by a property
- **Two-sum pattern**: Store seen values for O(1) lookup

## Key Takeaways
- Hash maps give O(1) average access, insert, and delete
- Use them for frequency counting and fast lookups
- Python: \`dict\`, Java: \`HashMap\`, JavaScript: \`Map\` / object`,
    examples: [
      {
        code: `# Python dictionary (hash map) basics
# Creation
student = {"name": "Alice", "age": 20, "grade": "A"}

# Access - O(1)
print(student["name"])  # Alice
print(student.get("email", "N/A"))  # N/A (safe access)

# Insert/Update - O(1)
student["email"] = "alice@example.com"
student["age"] = 21

# Delete - O(1)
del student["grade"]

# Check existence
if "name" in student:
    print("Found!")

# Frequency counting pattern
words = ["apple", "banana", "apple", "cherry", "banana", "apple"]
freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1
print(freq)  # {'apple': 3, 'banana': 2, 'cherry': 1}`,
        language: 'python',
        explanation: 'Hash map basics: creation, access, insert, delete, and frequency counting.'
      }
    ]
  },

  // ==================== TWO-POINTERS ====================
  {
    topic: 'two-pointers',
    title: 'Two Pointers Technique',
    difficulty: 'intermediate',
    order: 1,
    estimatedMinutes: 9,
    videos: [{
      title: '3Sum (Updated Solution) - Leetcode 15 - Two Pointers (Python)',
      url: 'https://www.youtube.com/watch?v=TBePcj8DgxM',
      channel: 'Greg Hogg',
      duration: '11:11'
    }],
    content: `# Two Pointers Technique

## What You'll Learn
- The two-pointer pattern and when to use it
- Opposite-end vs same-direction pointers
- Classic problems that use this technique

## Core Concept

**Two pointers** means using two indices that move through an array based on some condition. This typically reduces O(n²) brute force to O(n).

## Pattern 1: Opposite Ends (Sorted Array)

Pointers start at opposite ends and move toward each other.

\`\`\`
left, right = 0, len(arr) - 1
while left < right:
    current = arr[left] + arr[right]
    if current == target:
        return True
    elif current < target:
        left += 1
    else:
        right -= 1
\`\`\`

**Works when**: Array is sorted, looking for pairs.

## Pattern 2: Same Direction (Slow-Fast)

Both pointers move in the same direction. Slow pointer "catches up" fast pointer.

\`\`\`
slow = 0
for fast in range(len(arr)):
    if condition(arr[fast]):
        arr[slow] = arr[fast]
        slow += 1
\`\`\`

**Works when**: Removing/compacting elements in-place.

## Classic Problems
- Two Sum (sorted array)
- Container With Most Water
- Valid Palindrome
- Remove Duplicates from Sorted Array
- 3Sum

## Key Takeaways
- Use opposite-end for sorted arrays + pair search
- Use same-direction for in-place compaction
- Reduces O(n²) brute force to O(n)`,
    examples: [
      {
        code: `# Two Sum in sorted array
def two_sum_sorted(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        s = arr[left] + arr[right]
        if s == target:
            return [left, right]
        elif s < target:
            left += 1
        else:
            right -= 1
    return []

print(two_sum_sorted([1, 2, 3, 4, 6, 8, 9], 10))  # [2, 5]

# Remove duplicates in-place
def remove_duplicates(arr):
    if not arr:
        return 0
    slow = 0
    for fast in range(1, len(arr)):
        if arr[fast] != arr[slow]:
            slow += 1
            arr[slow] = arr[fast]
    return slow + 1

arr = [1, 1, 2, 2, 3, 4, 4]
length = remove_duplicates(arr)
print(arr[:length])  # [1, 2, 3, 4]`,
        language: 'python',
        explanation: 'Two pointers: opposite-end for sorted arrays, same-direction for in-place operations.'
      }
    ]
  },

  // ==================== LINKED LISTS ====================
  {
    topic: 'linked-lists',
    title: 'Linked Lists - Introduction',
    difficulty: 'beginner',
    order: 1,
    estimatedMinutes: 8,
    videos: [{
      title: 'Introduction to linked list',
      url: 'https://www.youtube.com/watch?v=NobHlGUjV3g',
      channel: 'mycodeschool',
      duration: '17:13'
    }],
    content: `# Linked Lists - Introduction

## What You'll Learn
- What a linked list is and how it differs from arrays
- Singly vs doubly linked lists
- Basic operations and their complexities

## Core Concept

A **linked list** is a linear data structure where elements (nodes) are connected via pointers. Unlike arrays, elements are NOT stored in contiguous memory.

\`\`\`
Singly Linked List:
[10] → [20] → [30] → [40] → NULL

Doubly Linked List:
NULL ← [10] ⇄ [20] ⇄ [30] → NULL
\`\`\`

## Node Structure

\`\`\`python
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
\`\`\`

## Time Complexity

| Operation | Array | Linked List |
|-----------|-------|-------------|
| Access by index | O(1) | O(n) |
| Insert at beginning | O(n) | O(1) |
| Insert at end | O(1)* | O(1)** |
| Delete at beginning | O(n) | O(1) |
| Search | O(n) | O(n) |

*amortized for dynamic arrays  **if you keep a tail pointer

## When to Use Linked Lists
- Frequent insertions/deletions at the beginning
- When you don't know the size in advance
- Implementing stacks, queues, and graphs

## Key Takeaways
- Linked lists trade fast random access for fast insert/delete at head
- Always handle edge cases: empty list, single node, two nodes
- Use a **dummy head** node to simplify edge case handling`,
    examples: [
      {
        code: `# Define a linked list node
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

# Create a linked list: 1 → 2 → 3
head = ListNode(1, ListNode(2, ListNode(3)))

# Traverse the linked list
current = head
while current:
    print(current.val, end=' → ')
    current = current.next
print('None')

# Insert at the beginning - O(1)
new_node = ListNode(0)
new_node.next = head
head = new_node
# Now: 0 → 1 → 2 → 3

# Find length
def length(head):
    count = 0
    current = head
    while current:
        count += 1
        current = current.next
    return count

print(length(head))  # 4`,
        language: 'python',
        explanation: 'Linked list node definition, traversal, insertion, and length calculation.'
      }
    ]
  },
  {
    topic: 'linked-lists',
    title: 'Linked List Operations',
    difficulty: 'intermediate',
    order: 2,
    estimatedMinutes: 10,
    videos: [{
      title: 'Reverse Linked List - Iterative AND Recursive - Leetcode 206 - Python',
      url: 'https://www.youtube.com/watch?v=G0_I-ZF0S38',
      channel: 'NeetCode',
      duration: '11:07'
    }],
    content: `# Linked List Operations

## What You'll Learn
- Reversing a linked list
- Finding the middle node
- Detecting cycles
- Merging two sorted lists

## Reverse a Linked List

The most classic linked list problem. Reverse the direction of all pointers.

\`\`\`
Before: 1 → 2 → 3 → 4 → NULL
After:  NULL ← 1 ← 2 ← 3 ← 4
\`\`\`

**Time**: O(n), **Space**: O(1)

## Find Middle Node

Use **slow and fast pointers** (Floyd's algorithm).

- Slow moves 1 step, Fast moves 2 steps
- When fast reaches end, slow is at middle

**Time**: O(n), **Space**: O(1)

## Detect Cycle

Same slow-fast approach. If they ever meet, there's a cycle.

## Merge Two Sorted Lists

Compare heads, attach smaller one, advance pointer.

**Time**: O(n + m), **Space**: O(1)

## Key Takeaways
- Slow-fast pointer technique solves: middle, cycle, nth-from-end
- Always use a dummy head for merge/insert operations
- Practice reversing iteratively AND recursively`,
    examples: [
      {
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

# Reverse linked list
def reverse(head):
    prev = None
    current = head
    while current:
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node
    return prev

# Find middle (slow-fast pointers)
def find_middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow

# Detect cycle
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return True
    return False

# Merge two sorted lists
def merge_two(l1, l2):
    dummy = ListNode(0)
    tail = dummy
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next
    tail.next = l1 or l2
    return dummy.next`,
        language: 'python',
        explanation: 'Core linked list operations: reverse, find middle, detect cycle, merge.'
      }
    ]
  },

  // ==================== STACKS & QUEUES ====================
  {
    topic: 'stacks-queues',
    title: 'Stacks & Queues - Introduction',
    difficulty: 'beginner',
    order: 1,
    estimatedMinutes: 8,
    videos: [{
      title: 'L1. Introduction to Stack and Queue | Implementation using Data Structures',
      url: 'https://www.youtube.com/watch?v=tqQ5fTamIN4',
      channel: 'takeUforward (Striver)',
      duration: '1:05:06'
    }],
    content: `# Stacks & Queues - Introduction

## What You'll Learn
- Stack (LIFO) vs Queue (FIFO) behavior
- When to use each data structure
- Implementation using arrays and linked lists

## Stack - LIFO (Last In, First Out)

Think of a stack of plates — you add and remove from the top.

\`\`\`
push(1) → [1]
push(2) → [1, 2]
push(3) → [1, 2, 3]
pop()   → returns 3, [1, 2]
\`\`\`

**Operations**: push (add), pop (remove top), peek (view top)

## Queue - FIFO (First In, First Out)

Think of a line at a store — first person in is first served.

\`\`\`
enqueue(1) → [1]
enqueue(2) → [1, 2]
enqueue(3) → [1, 2, 3]
dequeue()  → returns 1, [2, 3]
\`\`\`

**Operations**: enqueue (add to back), dequeue (remove from front), peek (view front)

## Time Complexity

| Operation | Stack | Queue |
|-----------|-------|-------|
| Add | O(1) | O(1) |
| Remove | O(1) | O(1) |
| Peek | O(1) | O(1) |

## When to Use Each

**Stack**: Undo operations, expression evaluation, DFS, parentheses matching
**Queue**: BFS, task scheduling, sliding window maximum

## Key Takeaways
- Stack = LIFO, Queue = FIFO
- Both give O(1) add, remove, and peek
- Python: use \`list\` for stack, \`collections.deque\` for queue`,
    examples: [
      {
        code: `# Stack using Python list
stack = []
stack.append(1)    # push
stack.append(2)
stack.append(3)
print(stack.pop())  # 3 (LIFO)
print(stack[-1])    # 2 (peek)

# Queue using collections.deque
from collections import deque
queue = deque()
queue.append(1)      # enqueue
queue.append(2)
queue.append(3)
print(queue.popleft())  # 1 (FIFO)
print(queue[0])         # 2 (peek)

# Classic: Valid Parentheses using stack
def is_valid_parens(s):
    stack = []
    mapping = {')': '(', '}': '{', ']': '['}
    
    for char in s:
        if char in mapping.values():
            stack.append(char)
        elif char in mapping:
            if not stack or stack.pop() != mapping[char]:
                return False
    return len(stack) == 0

print(is_valid_parens("()[]{}"))   # True
print(is_valid_parens("(]"))       # False`,
        language: 'python',
        explanation: 'Stack and queue implementations, plus parentheses matching using a stack.'
      }
    ]
  },

  // ==================== TREES ====================
  {
    topic: 'trees',
    title: 'Binary Trees - Introduction',
    difficulty: 'beginner',
    order: 1,
    estimatedMinutes: 9,
    videos: [{
      title: 'L1. Introduction to Trees | Types of Trees',
      url: 'https://www.youtube.com/watch?v=_ANrF3FJm7I',
      channel: 'takeUforward (Striver)',
      duration: '9:50'
    }],
    content: `# Binary Trees - Introduction

## What You'll Learn
- Tree terminology (root, leaf, height, depth)
- Three traversal orders: inorder, preorder, postorder
- Level-order traversal (BFS)

## Core Concept

A **binary tree** is a tree where each node has at most 2 children (left and right).

\`\`\`
        1          ← root
       / \\
      2   3        ← internal nodes
     / \\
    4   5          ← leaves
\`\`\`

## Key Terminology
- **Root**: Top node (no parent)
- **Leaf**: Node with no children
- **Depth**: Number of edges from root to node
- **Height**: Longest path from node to any leaf

## Three Depth-First Traversals

| Type | Order | Use Case |
|------|-------|----------|
| **Inorder** | Left → Root → Right | Sorted order in BST |
| **Preorder** | Root → Left → Right | Copy/serialize tree |
| **Postorder** | Left → Right → Root | Delete tree, compute sizes |

## Level-Order (BFS)

Visit nodes level by level using a queue.

## Key Takeaways
- Inorder on BST gives sorted values
- Preorder uniquely defines a tree (with inorder)
- BFS uses a queue, DFS uses recursion/stack`,
    examples: [
      {
        code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

# Inorder traversal (Left → Root → Right)
def inorder(root):
    if not root:
        return []
    return inorder(root.left) + [root.val] + inorder(root.right)

# Preorder traversal (Root → Left → Right)
def preorder(root):
    if not root:
        return []
    return [root.val] + preorder(root.left) + preorder(root.right)

# Postorder traversal (Left → Right → Root)
def postorder(root):
    if not root:
        return []
    return postorder(root.left) + postorder(root.right) + [root.val]

# Level-order traversal (BFS)
from collections import deque

def level_order(root):
    if not root:
        return []
    result = []
    queue = deque([root])
    while queue:
        level_size = len(queue)
        level = []
        for _ in range(level_size):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)
    return result

# Build tree: 1 → (2, 3) → (4, 5)
root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
print(inorder(root))    # [4, 2, 5, 1, 3]
print(preorder(root))   # [1, 2, 4, 5, 3]
print(level_order(root))  # [[1], [2, 3], [4, 5]]`,
        language: 'python',
        explanation: 'Binary tree node definition and all four traversal methods.'
      }
    ]
  },
  {
    topic: 'trees',
    title: 'Binary Search Trees (BST)',
    difficulty: 'intermediate',
    order: 2,
    estimatedMinutes: 9,
    videos: [{
      title: 'L39. Introduction to Binary Search Tree | BST',
      url: 'https://www.youtube.com/watch?v=p7-9UvDQZ3w',
      channel: 'takeUforward (Striver)',
      duration: '8:54'
    }],
    content: `# Binary Search Trees (BST)

## What You'll Learn
- BST property and why it matters
- Search, insert, delete in a BST
- Validating a BST

## BST Property

For every node:
- **Left subtree** values < node value
- **Right subtree** values > node value

\`\`\`
        8
       / \\
      3   10
     / \\    \\
    1   6    14
\`\`\`

This property makes search O(h) where h = height.

## Operations

| Operation | Average | Worst (skewed) |
|-----------|---------|----------------|
| Search | O(log n) | O(n) |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |

## Search Algorithm

\`\`\`
def search(root, target):
    if not root or root.val == target:
        return root
    if target < root.val:
        return search(root.left, target)
    return search(root.right, target)
\`\`\`

## Validating a BST

Pass min/max bounds down the tree:
- Left child must be < current value
- Right child must be > current value

## Key Takeaways
- BST gives O(log n) average for search, insert, delete
- Always validate with bounds, not just parent-child comparison
- Balanced BST (AVL, Red-Black) guarantees O(log n)`,
    examples: [
      {
        code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

# Insert into BST
def insert(root, val):
    if not root:
        return TreeNode(val)
    if val < root.val:
        root.left = insert(root.left, val)
    else:
        root.right = insert(root.right, val)
    return root

# Search in BST
def search(root, target):
    if not root or root.val == target:
        return root
    if target < root.val:
        return search(root.left, target)
    return search(root.right, target)

# Validate BST
def is_valid_bst(root, float('-inf'), float('inf')):
    def validate(node, min_val, max_val):
        if not node:
            return True
        if node.val <= min_val or node.val >= max_val:
            return False
        return (validate(node.left, min_val, node.val) and
                validate(node.right, node.val, max_val))
    return validate(root, float('-inf'), float('inf'))

# Build BST
root = None
for val in [8, 3, 10, 1, 6, 14]:
    root = insert(root, val)

print(is_valid_bst(root))  # True`,
        language: 'python',
        explanation: 'BST insert, search, and validation using min/max bounds.'
      }
    ]
  },

  // ==================== GRAPHS ====================
  {
    topic: 'graphs',
    title: 'Graphs - Introduction & Representations',
    difficulty: 'beginner',
    order: 1,
    estimatedMinutes: 9,
    videos: [{
      title: 'Graph Theory Introduction',
      url: 'https://www.youtube.com/watch?v=eQA-m22wjTQ',
      channel: 'William Fiset',
      duration: '14:08'
    }],
    content: `# Graphs - Introduction & Representations

## What You'll Learn
- What a graph is (nodes + edges)
- Directed vs undirected, weighted vs unweighted
- Adjacency list vs adjacency matrix

## Core Concept

A **graph** is a collection of **vertices** (nodes) connected by **edges**.

\`\`\`
    A --- B
    |   / |
    |  /  |
    | /   |
    C --- D

Edges: (A,B), (A,C), (B,C), (B,D), (C,D)
\`\`\`

## Types of Graphs

| Type | Description |
|------|-------------|
| Directed | Edges have direction (A→B ≠ B→A) |
| Undirected | Edges are bidirectional |
| Weighted | Edges have weights/costs |
| Unweighted | All edges equal |

## Adjacency List (Most Common)

Store each node's neighbors in a list.

\`\`\`
A: [B, C]
B: [A, C, D]
C: [A, B, D]
D: [B, C]
\`\`\`

**Space**: O(V + E) — better for sparse graphs

## Adjacency Matrix

2D grid where \`matrix[i][j] = 1\` if edge exists.

**Space**: O(V²) — better for dense graphs

## When to Use Graphs
- Social networks (who follows whom)
- Maps (cities connected by roads)
- Dependency resolution (course prerequisites)
- Network routing

## Key Takeaways
- Adjacency list is the default choice (most interview graphs are sparse)
- BFS = queue (shortest path in unweighted graph)
- DFS = stack/recursion (connectivity, cycle detection)`,
    examples: [
      {
        code: `from collections import defaultdict, deque

# Graph as adjacency list
graph = defaultdict(list)

# Add edges (undirected)
def add_edge(u, v):
    graph[u].append(v)
    graph[v].append(u)

add_edge('A', 'B')
add_edge('A', 'C')
add_edge('B', 'D')
add_edge('C', 'D')

print(dict(graph))
# {'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A', 'D'], 'D': ['B', 'C']}

# BFS - find shortest path
def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    order = []
    
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return order

print(bfs(graph, 'A'))  # ['A', 'B', 'C', 'D']

# DFS - recursive
def dfs(graph, node, visited=None):
    if visited is None:
        visited = set()
    visited.add(node)
    result = [node]
    for neighbor in graph[node]:
        if neighbor not in visited:
            result.extend(dfs(graph, neighbor, visited))
    return result

print(dfs(graph, 'A'))  # ['A', 'B', 'D', 'C']`,
        language: 'python',
        explanation: 'Graph representation using adjacency list, plus BFS and DFS traversal.'
      }
    ]
  },
  {
    topic: 'graphs',
    title: 'Graph Traversal - BFS & DFS',
    difficulty: 'intermediate',
    order: 2,
    estimatedMinutes: 10,
    videos: [{
      title: 'Breadth First Search Algorithm | Shortest Path | Graph Theory',
      url: 'https://www.youtube.com/watch?v=oDqjPvD54Ss',
      channel: 'William Fiset',
      duration: '7:23'
    }],
    content: `# Graph Traversal - BFS & DFS

## What You'll Learn
- BFS (Breadth-First Search) using a queue
- DFS (Depth-First Search) using recursion/stack
- When to use BFS vs DFS

## BFS - Breadth-First Search

Explores all neighbors at current depth before moving deeper.

\`\`\`
def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
\`\`\`

**Use for**: Shortest path in unweighted graph, level-order problems

## DFS - Depth-First Search

Goes as deep as possible before backtracking.

\`\`\`
def dfs(graph, node, visited):
    visited.add(node)
    for neighbor in graph[node]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)
\`\`\`

**Use for**: Cycle detection, topological sort, connected components

## BFS vs DFS

| Feature | BFS | DFS |
|---------|-----|-----|
| Data structure | Queue | Stack / Recursion |
| Shortest path | Yes (unweighted) | No |
| Memory | More (stores entire level) | Less (stores one path) |
| Completeness | Yes | Yes (finite graph) |

## Key Takeaways
- BFS for shortest path, level-order, and "minimum steps" problems
- DFS for cycle detection, topological sort, and backtracking
- Both run in O(V + E) time`,
    examples: [
      {
        code: `from collections import deque

graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F'],
    'D': ['B'],
    'E': ['B', 'F'],
    'F': ['C', 'E']
}

# BFS with distance tracking
def bfs_shortest_path(graph, start, end):
    visited = {start}
    queue = deque([(start, 0)])
    
    while queue:
        node, dist = queue.popleft()
        if node == end:
            return dist
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append((neighbor, dist + 1))
    return -1

print(bfs_shortest_path(graph, 'A', 'F'))  # 2 (A→C→F or A→B→E→F... actually 2)

# DFS - detect cycle in undirected graph
def has_cycle(graph):
    visited = set()
    
    def dfs(node, parent):
        visited.add(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                if dfs(neighbor, node):
                    return True
            elif neighbor != parent:
                return True
        return False
    
    for node in graph:
        if node not in visited:
            if dfs(node, -1):
                return True
    return False

print(has_cycle(graph))  # True`,
        language: 'python',
        explanation: 'BFS shortest path and DFS cycle detection.'
      }
    ]
  },

  // ==================== DYNAMIC PROGRAMMING ====================
  {
    topic: 'dynamic-programming',
    title: 'Dynamic Programming - Introduction',
    difficulty: 'intermediate',
    order: 1,
    estimatedMinutes: 10,
    videos: [{
      title: 'Dynamic Programming | Introduction',
      url: 'https://www.youtube.com/watch?v=nqowUJzG-iM',
      channel: 'Aditya Verma',
      duration: '13:57'
    }],
    content: `# Dynamic Programming - Introduction

## What You'll Learn
- What DP is and when to use it
- Memoization vs tabulation
- The 3-step DP approach

## What is Dynamic Programming?

DP is an optimization technique for problems with:
1. **Overlapping subproblems** — the same subproblem appears many times
2. **Optimal substructure** — optimal solution builds from optimal sub-solutions

## Example: Fibonacci

**Brute force**: O(2ⁿ) — recalculates same values
**With memoization**: O(n) — each value computed once

\`\`\`
def fib(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]
\`\`\`

## Two Approaches

| Approach | Description | Space |
|----------|-------------|-------|
| **Memoization** (Top-down) | Recursive + cache | O(n) stack + O(n) cache |
| **Tabulation** (Bottom-up) | Iterative + table | O(n) table |

## The 3-Step DP Approach

1. **Define state**: What does \`dp[i]\` represent?
2. **Find recurrence**: How does \`dp[i]\` relate to previous states?
3. **Base case**: What are the initial values?

## When to Use DP
- Counting ways to do something
- Finding minimum/maximum value
- Checking if something is possible
- Longest/shortest subsequence/substring

## Key Takeaways
- DP = recursion + memoization (or iteration + table)
- Start with brute force recursion, then add memoization
- Identify overlapping subproblems before optimizing`,
    examples: [
      {
        code: `# Fibonacci - 3 approaches

# 1. Brute Force (O(2^n))
def fib_brute(n):
    if n <= 1:
        return n
    return fib_brute(n-1) + fib_brute(n-2)

# 2. Memoization / Top-Down (O(n))
def fib_memo(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib_memo(n-1, memo) + fib_memo(n-2, memo)
    return memo[n]

# 3. Tabulation / Bottom-Up (O(n))
def fib_tab(n):
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]

print(fib_memo(10))  # 55
print(fib_tab(10))   # 55`,
        language: 'python',
        explanation: 'Three approaches to Fibonacci: brute force, memoization, and tabulation.'
      }
    ]
  },
  {
    topic: 'dynamic-programming',
    title: '1D DP Patterns',
    difficulty: 'intermediate',
    order: 2,
    estimatedMinutes: 10,
    videos: [{
      title: 'Climbing Stairs - Dynamic Programming - Leetcode 70 - Python',
      url: 'https://www.youtube.com/watch?v=Y0lT9Fck7qI',
      channel: 'NeetCode',
      duration: '18:07'
    }],
    content: `# 1D DP Patterns

## What You'll Learn
- Climbing Stairs (counting problem)
- House Robber (maximization problem)
- Kadane's Algorithm (max subarray)

## Pattern 1: Climbing Stairs (Counting)

\`\`\`
dp[i] = dp[i-1] + dp[i-2]
\`\`\`
You can reach step i from step i-1 or i-2.

## Pattern 2: House Robber (Maximization)

\`\`\`
dp[i] = max(dp[i-1], dp[i-2] + nums[i])
\`\`\`
Either skip current house or rob it (and can't rob adjacent).

## Pattern 3: Kadane's Algorithm

\`\`\`
dp[i] = max(nums[i], dp[i-1] + nums[i])
\`\`\`
Either start new subarray at i or extend previous.

## When to Use 1D DP
- Problem involves a single sequence
- Answer at position i depends on positions i-1, i-2, etc.
- Counting, maximizing, or minimizing over subsequences

## Key Takeaways
- Define what \`dp[i]\` means before writing recurrence
- Base cases are critical — get them right first
- Space optimization: only keep previous 1-2 values`,
    examples: [
      {
        code: `# Climbing Stairs
def climb_stairs(n):
    if n <= 2:
        return n
    dp = [0] * (n + 1)
    dp[1], dp[2] = 1, 2
    for i in range(3, n + 1):
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]

print(climb_stairs(5))  # 8

# House Robber
def rob(nums):
    if not nums:
        return 0
    if len(nums) == 1:
        return nums[0]
    
    dp = [0] * len(nums)
    dp[0] = nums[0]
    dp[1] = max(nums[0], nums[1])
    
    for i in range(2, len(nums)):
        dp[i] = max(dp[i-1], dp[i-2] + nums[i])
    
    return dp[-1]

print(rob([2, 7, 9, 3, 1]))  # 12 (2 + 9 + 1)

# Kadane's Algorithm (Max Subarray)
def max_subarray(nums):
    max_ending = max_so_far = nums[0]
    for x in nums[1:]:
        max_ending = max(x, max_ending + x)
        max_so_far = max(max_so_far, max_ending)
    return max_so_far

print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))  # 6`,
        language: 'python',
        explanation: 'Three classic 1D DP patterns: climbing stairs, house robber, and Kadane\'s algorithm.'
      }
    ]
  },

  // ==================== GREEDY ====================
  {
    topic: 'greedy',
    title: 'Greedy Algorithms - Introduction',
    difficulty: 'intermediate',
    order: 1,
    estimatedMinutes: 9,
    videos: [{
      title: '3. Greedy Method - Introduction',
      url: 'https://www.youtube.com/watch?v=ARvQcqJ_-NY',
      channel: 'Abdul Bari',
      duration: '12:02'
    }],
    content: `# Greedy Algorithms - Introduction

## What You'll Learn
- What greedy algorithms are
- When greedy works vs when it doesn't
- Classic greedy problems

## What is Greedy?

A **greedy algorithm** makes the locally optimal choice at each step, hoping to find the global optimum.

## When Does Greedy Work?

Greedy works when the problem has:
1. **Greedy choice property**: Local optimal choice leads to global optimum
2. **Optimal substructure**: Optimal solution contains optimal sub-solutions

**Warning**: Greedy doesn't always work! Always prove correctness or use DP.

## Classic Greedy Problems

| Problem | Strategy |
|---------|----------|
| Activity Selection | Sort by end time, pick earliest finish |
| Fractional Knapsack | Sort by value/weight ratio |
| Coin Change (canonical) | Always pick largest coin |
| Jump Game | Track farthest reachable position |

## Greedy vs DP

| Feature | Greedy | DP |
|---------|--------|-----|
| Choice | Local optimum | Global optimum |
| Time | Usually faster | Usually slower |
| Correctness | Must prove | Always correct |
| Subproblems | Doesn't revisit | Stores all |

## Key Takeaways
- Greedy is fast but risky — always verify it works
- Sort first, then make greedy choice
- If greedy fails, try DP`,
    examples: [
      {
        code: `# Activity Selection Problem
def max_activities(activities):
    # Sort by finish time
    activities.sort(key=lambda x: x[1])
    
    selected = [activities[0]]
    last_end = activities[0][1]
    
    for i in range(1, len(activities)):
        if activities[i][0] >= last_end:
            selected.append(activities[i])
            last_end = activities[i][1]
    
    return selected

activities = [(1, 3), (2, 5), (4, 6), (6, 8), (5, 7)]
print(max_activities(activities))
# [(1, 3), (4, 6), (6, 8)]

# Jump Game
def can_jump(nums):
    farthest = 0
    for i in range(len(nums)):
        if i > farthest:
            return False
        farthest = max(farthest, i + nums[i])
    return True

print(can_jump([2, 3, 1, 1, 4]))  # True
print(can_jump([3, 2, 1, 0, 4]))  # False`,
        language: 'python',
        explanation: 'Activity selection and jump game — two classic greedy problems.'
      }
    ]
  },

  // ==================== BACKTRACKING ====================
  {
    topic: 'backtracking',
    title: 'Backtracking - Introduction',
    difficulty: 'intermediate',
    order: 1,
    estimatedMinutes: 9,
    videos: [{
      title: '6 Introduction to Backtracking - Brute Force Approach',
      url: 'https://www.youtube.com/watch?v=DKCbsiDBN6c',
      channel: 'Abdul Bari',
      duration: '8:15'
    }],
    content: `# Backtracking - Introduction

## What You'll Learn
- The backtracking template
- Subsets, permutations, combinations
- When to use backtracking

## What is Backtracking?

Backtracking is a systematic way to explore all possible solutions by:
1. **Choose**: Make a choice
2. **Explore**: Recurse with the choice
3. **Unchoose**: Undo the choice (backtrack)

## The Template

\`\`\`python
def backtrack(path, choices):
    if is_solution(path):
        result.append(path[:])  # make a copy!
        return
    
    for choice in choices:
        if is_valid(choice, path):
            path.append(choice)        # choose
            backtrack(path, choices)    # explore
            path.pop()                 # unchoose
\`\`\`

## Three Classic Problems

| Problem | Output Size | Pattern |
|---------|-------------|---------|
| Subsets | 2ⁿ | Include/exclude each element |
| Permutations | n! | Swap elements |
| Combinations | C(n,k) | Choose k from n |

## When to Use Backtracking
- Find **all** solutions (not just one)
- Problems with choices at each step
- Constraints pruning the search space

## Key Takeaways
- Always copy the path when adding to result
- Prune invalid branches early for efficiency
- The order of exploration matters for output ordering`,
    examples: [
      {
        code: `# Generate all subsets
def subsets(nums):
    result = []
    
    def backtrack(start, path):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1, path)
            path.pop()
    
    backtrack(0, [])
    return result

print(subsets([1, 2, 3]))
# [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]

# Generate permutations
def permutations(nums):
    result = []
    
    def backtrack(path):
        if len(path) == len(nums):
            result.append(path[:])
            return
        for num in nums:
            if num not in path:
                path.append(num)
                backtrack(path)
                path.pop()
    
    backtrack([])
    return result

print(permutations([1, 2, 3]))
# [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

# N-Queens
def solve_n_queens(n):
    result = []
    cols = set()
    pos_diag = set()
    neg_diag = set()
    board = [['.'] * n for _ in range(n)]
    
    def backtrack(row):
        if row == n:
            result.append([''.join(r) for r in board])
            return
        for col in range(n):
            if col in cols or (row + col) in pos_diag or (row - col) in neg_diag:
                continue
            board[row][col] = 'Q'
            cols.add(col)
            pos_diag.add(row + col)
            neg_diag.add(row - col)
            
            backtrack(row + 1)
            
            board[row][col] = '.'
            cols.remove(col)
            pos_diag.remove(row + col)
            neg_diag.remove(row - col)
    
    backtrack(0)
    return result

print(len(solve_n_queens(4)))  # 2`,
        language: 'python',
        explanation: 'Backtracking patterns: subsets, permutations, and N-Queens.'
      }
    ]
  },

  // ==================== BINARY SEARCH ====================
  {
    topic: 'binary-search',
    title: 'Binary Search - Fundamentals',
    difficulty: 'intermediate',
    order: 1,
    estimatedMinutes: 9,
    videos: [{
      title: 'BS-1. Binary Search Introduction | Real Life Example | Iterative | Recursive | Overflow Cases',
      url: 'https://www.youtube.com/watch?v=MHf6awe89xw',
      channel: 'takeUforward (Striver)',
      duration: '33:26'
    }],
    content: `# Binary Search - Fundamentals

## What You'll Learn
- How binary search works
- Standard binary search template
- Finding boundaries (first/last occurrence)

## How It Works

Binary search finds an element in a **sorted** array by repeatedly dividing the search interval in half.

\`\`\`
Array: [1, 3, 5, 7, 9, 11, 13]
Target: 7

Step 1: mid = 7 → found!
\`\`\`

**Time**: O(log n) — incredibly fast even for huge arrays

## Standard Template

\`\`\`python
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1  # not found
\`\`\`

## Finding Boundaries

For duplicates, find **first** or **last** occurrence:

\`\`\`
# First occurrence
if arr[mid] >= target:
    right = mid
else:
    left = mid + 1

# Last occurrence
if arr[mid] > target:
    right = mid
else:
    left = mid + 1
\`\`\`

## When to Use Binary Search
- Sorted array + search target
- Search space is monotonic (true...true, false...false)
- "Find minimum/maximum value such that..."

## Key Takeaways
- Always sorted (or monotonic) input
- Use \`left + (right - left) // 2\` to avoid overflow
- \`while left <= right\` for exact match, \`while left < right\` for boundaries`,
    examples: [
      {
        code: `# Standard binary search
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

print(binary_search([1, 3, 5, 7, 9, 11], 7))  # 3

# Find first occurrence
def find_first(arr, target):
    left, right = 0, len(arr) - 1
    result = -1
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            result = mid
            right = mid - 1  # keep searching left
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return result

print(find_first([1, 2, 2, 2, 3], 2))  # 1

# Search rotated sorted array
def search_rotated(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            return mid
        if arr[left] <= arr[mid]:  # left half sorted
            if arr[left] <= target < arr[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:  # right half sorted
            if arr[mid] < target <= arr[right]:
                left = mid + 1
            else:
                right = mid - 1
    return -1

print(search_rotated([4, 5, 6, 7, 0, 1, 2], 0))  # 4`,
        language: 'python',
        explanation: 'Binary search: standard, first occurrence, and rotated array.'
      }
    ]
  },

  // ==================== SORTING ====================
  {
    topic: 'sorting',
    title: 'Sorting Algorithms - Overview',
    difficulty: 'beginner',
    order: 1,
    estimatedMinutes: 9,
    videos: [{
      title: '2.8.1 QuickSort Algorithm',
      url: 'https://www.youtube.com/watch?v=7h1s2SojIRw',
      channel: 'Abdul Bari',
      duration: '13:42'
    }],
    content: `# Sorting Algorithms - Overview

## What You'll Learn
- Comparison sorts and their complexities
- Quick sort vs Merge sort
- When to use each algorithm

## Comparison of Sorting Algorithms

| Algorithm | Best | Average | Worst | Space | Stable? |
|-----------|------|---------|-------|-------|---------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| **Merge Sort** | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| **Quick Sort** | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |

## Merge Sort - Divide and Conquer

1. Split array in half
2. Recursively sort both halves
3. Merge sorted halves

**Always O(n log n)** but uses O(n) extra space.

## Quick Sort - Partition

1. Pick a pivot
2. Move smaller elements left, larger right
3. Recursively sort partitions

**Average O(n log n)** but worst case O(n²) (already sorted).

## When to Use What

- **Interview default**: Quick sort (in-place, fast average)
- **Stability needed**: Merge sort
- **Nearly sorted data**: Insertion sort
- **Guaranteed O(n log n)**: Merge sort or Heap sort

## Key Takeaways
- O(n log n) is the theoretical minimum for comparison sorts
- Quick sort is usually fastest in practice
- Merge sort is stable and guaranteed O(n log n)`,
    examples: [
      {
        code: `# Merge Sort
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))
# [3, 9, 10, 27, 38, 43, 82]

# Quick Sort
def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)

print(quick_sort([38, 27, 43, 3, 9, 82, 10]))
# [3, 9, 10, 27, 38, 43, 82]`,
        language: 'python',
        explanation: 'Merge sort and quick sort implementations.'
      }
    ]
  },

  // ==================== MATH ====================
  {
    topic: 'math',
    title: 'Math for DSA',
    difficulty: 'beginner',
    order: 1,
    estimatedMinutes: 7,
    videos: [{
      title: 'L6. Sieve of Eratosthenes | Maths Playlist',
      url: 'https://www.youtube.com/watch?v=g5Fuxn_AvSk',
      channel: 'takeUforward (Striver)',
      duration: '18:26'
    }],
    content: `# Math for DSA

## What You'll Learn
- GCD/LCM
- Prime checking
- Modular arithmetic
- Common math tricks

## GCD (Greatest Common Divisor)

**Euclidean Algorithm**: GCD(a, b) = GCD(b, a % b)

\`\`\`python
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a
\`\`\`

**Time**: O(log(min(a, b)))

## LCM (Least Common Multiple)

\`LCM(a, b) = a * b / GCD(a, b)\`

## Prime Checking

Check divisibility up to √n.

\`\`\`python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True
\`\`\`

**Time**: O(√n)

## Modular Arithmetic

Key properties:
- \`(a + b) % m = ((a % m) + (b % m)) % m\`
- \`(a * b) % m = ((a % m) * (b % m)) % m\`
- \`(a - b) % m = ((a % m) - (b % m) + m) % m\`

## Key Takeaways
- GCD uses Euclidean algorithm — O(log n)
- Prime check only needs to go up to √n
- Always take mod to prevent integer overflow`,
    examples: [
      {
        code: `# GCD using Euclidean algorithm
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

print(gcd(48, 18))  # 6

# LCM
def lcm(a, b):
    return a * b // gcd(a, b)

print(lcm(12, 18))  # 36

# Prime check
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

print(is_prime(17))  # True
print(is_prime(15))  # False

# Modular exponentiation
def mod_pow(base, exp, mod):
    result = 1
    base %= mod
    while exp > 0:
        if exp % 2 == 1:
            result = (result * base) % mod
        base = (base * base) % mod
        exp //= 2
    return result

print(mod_pow(2, 10, 1000))  # 24`,
        language: 'python',
        explanation: 'GCD, LCM, prime check, and modular exponentiation.'
      }
    ]
  },

  // ==================== BIT MANIPULATION ====================
  {
    topic: 'bit-manipulation',
    title: 'Bit Manipulation - Fundamentals',
    difficulty: 'intermediate',
    order: 1,
    estimatedMinutes: 8,
    videos: [{
      title: "L1. Introduction to Bit Manipulation | 1's 2's Compliment | Bit Operators",
      url: 'https://www.youtube.com/watch?v=qQd-ViW7bfk',
      channel: 'takeUforward (Striver)',
      duration: '39:02'
    }],
    content: `# Bit Manipulation - Fundamentals

## What You'll Learn
- Bitwise operators
- Common bit tricks
- Bit masking

## Bitwise Operators

| Operator | Name | Example |
|----------|------|---------|
| \`&\` | AND | \`5 & 3 = 1\` (0101 & 0011 = 0001) |
| \`|\` | OR | \`5 \| 3 = 7\` (0101 \| 0011 = 0111) |
| \`^\` | XOR | \`5 ^ 3 = 6\` (0101 ^ 0011 = 0110) |
| \`~\` | NOT | \`~5 = -6\` (in two's complement) |
| \`<<\` | Left Shift | \`5 << 1 = 10\` (multiply by 2) |
| \`>>\` | Right Shift | \`5 >> 1 = 2\` (divide by 2) |

## Common Bit Tricks

| Trick | Code | Use |
|-------|------|-----|
| Check if power of 2 | \`n & (n-1) == 0\` | Yes/No check |
| Get ith bit | \`(n >> i) & 1\` | Read bit |
| Set ith bit | \`n \| (1 << i)\` | Turn on |
| Clear ith bit | \`n & ~(1 << i)\` | Turn off |
| Toggle ith bit | \`n ^ (1 << i)\` | Flip |
| Count set bits | \`bin(n).count('1')\` | Population count |

## XOR Properties
- \`a ^ a = 0\` (self-cancel)
- \`a ^ 0 = a\` (identity)
- \`a ^ b ^ a = b\` (cancel out a)

## Key Takeaways
- XOR is great for finding unique elements
- Bit masking for subset problems (2ⁿ subsets)
- \`(n & (n-1)) == 0\` checks power of 2`,
    examples: [
      {
        code: `# Check if power of 2
def is_power_of_2(n):
    return n > 0 and (n & (n - 1)) == 0

print(is_power_of_8))   # True
print(is_power_of_6))   # False

# Find unique element (all others appear twice)
def find_unique(nums):
    result = 0
    for num in nums:
        result ^= num
    return result

print(find_unique([2, 3, 5, 3, 2]))  # 5

# Count set bits
def count_bits(n):
    count = 0
    while n:
        n &= n - 1  # clear lowest set bit
        count += 1
    return count

print(count_bits(13))  # 3 (1101)

# Get ith bit
def get_bit(n, i):
    return (n >> i) & 1

print(get_bit(13, 2))  # 1 (13 = 1101, bit 2 is 1)`,
        language: 'python',
        explanation: 'Bit manipulation fundamentals: power of 2 check, XOR unique element, count bits.'
      }
    ]
  },

  // ==================== SLIDING WINDOW ====================
  {
    topic: 'sliding-window',
    title: 'Sliding Window Technique',
    difficulty: 'intermediate',
    order: 1,
    estimatedMinutes: 9,
    videos: [{
      title: 'L1. Introduction to Sliding Window and 2 Pointers | Templates | Patterns',
      url: 'https://www.youtube.com/watch?v=9kdHxplyl5I',
      channel: 'takeUforward (Striver)',
      duration: '36:54'
    }],
    content: `# Sliding Window Technique

## What You'll Learn
- Fixed-size window
- Variable-size window
- When to use sliding window

## What is Sliding Window?

A window of elements that slides through the array/string. Instead of recalculating for every subarray, you maintain a running result.

## Fixed-Size Window

Window size \`k\` is constant.

\`\`\`
def max_sum_window(arr, k):
    window_sum = sum(arr[:k])
    max_sum = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]
        max_sum = max(max_sum, window_sum)
    return max_sum
\`\`\`

**Time**: O(n) instead of O(n·k)

## Variable-Size Window

Window expands and shrinks based on condition.

\`\`\`
left = 0
for right in range(len(arr)):
    # expand: add arr[right]
    while condition_not_met:
        # shrink: remove arr[left]
        left += 1
    # update answer with window [left, right]
\`\`\`

## When to Use Sliding Window
- Contiguous subarray/substring problems
- "Longest/shortest subarray with condition"
- "At most k distinct elements"
- "Maximum/minimum sum of subarray of size k"

## Key Takeaways
- Fixed window: O(n) with running sum
- Variable window: expand right, shrink left
- Only works on contiguous subarrays`,
    examples: [
      {
        code: `# Fixed window: Max sum of size k
def max_sum_window(arr, k):
    window_sum = sum(arr[:k])
    max_sum = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]
        max_sum = max(max_sum, window_sum)
    return max_sum

print(max_sum_window([2, 1, 5, 1, 3, 2], 3))  # 9 (5+1+3)

# Variable window: Longest substring without repeating
def longest_unique(s):
    char_set = set()
    left = 0
    max_len = 0
    
    for right in range(len(s)):
        while s[right] in char_set:
            char_set.remove(s[left])
            left += 1
        char_set.add(s[right])
        max_len = max(max_len, right - left + 1)
    
    return max_len

print(longest_unique("abcabcbb"))  # 3 ("abc")

# Variable window: Minimum window substring
def min_window(s, t):
    from collections import Counter
    
    need = Counter(t)
    have = {}
    left = 0
    min_len = float('inf')
    formed = 0
    
    for right in range(len(s)):
        char = s[right]
        have[char] = have.get(char, 0) + 1
        
        if char in need and have[char] == need[char]:
            formed += 1
        
        while formed == len(need):
            min_len = min(min_len, right - left + 1)
            left_char = s[left]
            have[left_char] -= 1
            if left_char in need and have[left_char] < need[left_char]:
                formed -= 1
            left += 1
    
    return min_len if min_len != float('inf') else -1

print(min_window("ADOBECODEBANC", "ABC"))  # 4 ("BANC")`,
        language: 'python',
        explanation: 'Fixed and variable sliding window patterns with classic examples.'
      }
    ]
  },

  // ==================== HEAP ====================
  {
    topic: 'heap',
    title: 'Heaps & Priority Queues',
    difficulty: 'intermediate',
    order: 1,
    estimatedMinutes: 9,
    videos: [{
      title: '2.6.3 Heap - Heap Sort - Heapify - Priority Queues',
      url: 'https://www.youtube.com/watch?v=HqPJF2L5h9U',
      channel: 'Abdul Bari',
      duration: '51:08'
    }],
    content: `# Heaps & Priority Queues

## What You'll Learn
- What a heap is
- Min-heap vs Max-heap
- Top-K pattern using heaps

## What is a Heap?

A **heap** is a complete binary tree where:
- **Min-heap**: Parent ≤ children (smallest at root)
- **Max-heap**: Parent ≥ children (largest at root)

\`\`\`
Min-Heap:          Max-Heap:
    1                   9
   / \\                 / \\
  3   5               7   8
 / \\                 / \\
4   6               3   4
\`\`\`

## Time Complexity

| Operation | Time |
|-----------|------|
| Insert | O(log n) |
| Extract min/max | O(log n) |
| Peek | O(1) |
| Build heap | O(n) |

## Python Heap

Python's \`heapq\` is a **min-heap**.

\`\`\`python
import heapq

heap = []
heapq.heappush(heap, 5)
heapq.heappush(heap, 1)
heapq.heappush(heap, 3)
print(heapq.heappop(heap))  # 1 (smallest)
\`\`\`

## Top-K Pattern

Use a min-heap of size K to find K largest elements.

## When to Use Heaps
- Find K largest/smallest elements
- Merge K sorted lists
- Median finding
- Priority-based scheduling
- Dijkstra's shortest path

## Key Takeaways
- Heap gives O(log n) insert and extract
- Min-heap of size K for "K largest" problems
- Python heapq is min-heap (negate for max-heap)`,
    examples: [
      {
        code: `import heapq

# Min-heap basics
heap = []
heapq.heappush(heap, 5)
heapq.heappush(heap, 1)
heapq.heappush(heap, 3)
print(heapq.heappop(heap))  # 1

# Max-heap (negate values)
max_heap = []
for x in [5, 1, 3]:
    heapq.heappush(max_heap, -x)
print(-heapq.heappop(max_heap))  # 5

# Top K largest elements
def top_k_largest(nums, k):
    min_heap = []
    for num in nums:
        heapq.heappush(min_heap, num)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return sorted(min_heap, reverse=True)

print(top_k_largest([3, 1, 5, 12, 2, 11], 3))  # [12, 11, 5]

# Kth largest element
def find_kth_largest(nums, k):
    min_heap = []
    for num in nums:
        heapq.heappush(min_heap, num)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return min_heap[0]

print(find_kth_largest([3, 2, 1, 5, 6, 4], 2))  # 5

# Merge K sorted lists
def merge_k_sorted(lists):
    result = []
    heap = []
    
    for i, lst in enumerate(lists):
        if lst:
            heapq.heappush(heap, (lst[0], i, 0))
    
    while heap:
        val, list_idx, elem_idx = heapq.heappop(heap)
        result.append(val)
        if elem_idx + 1 < len(lists[list_idx]):
            next_val = lists[list_idx][elem_idx + 1]
            heapq.heappush(heap, (next_val, list_idx, elem_idx + 1))
    
    return result

print(merge_k_sorted([[1, 4, 5], [1, 3, 4], [2, 6]]))
# [1, 1, 2, 3, 4, 4, 5, 6]`,
        language: 'python',
        explanation: 'Heap operations, top-K pattern, and merging K sorted lists.'
      }
    ]
  },

  // ==================== TRIE ====================
  {
    topic: 'trie',
    title: 'Trie (Prefix Tree)',
    difficulty: 'advanced',
    order: 1,
    estimatedMinutes: 9,
    videos: [{
      title: 'Implement Trie (Prefix Tree) - Leetcode 208',
      url: 'https://www.youtube.com/watch?v=oobqoCJlHA0',
      channel: 'NeetCode',
      duration: '18:55'
    }],
    content: `# Trie (Prefix Tree)

## What You'll Learn
- What a trie is
- Insert, search, prefix operations
- When to use tries

## What is a Trie?

A **trie** is a tree where each node represents a character. Paths from root to nodes spell out words/prefixes.

\`\`\`
Insert: "car", "card", "cat"

        root
         |
         c
         |
         a
        / \\
       r   t
       |   |
       r   (end)
       |
       d
\`\`\`

## Operations

| Operation | Time | Description |
|-----------|------|-------------|
| Insert | O(m) | m = word length |
| Search | O(m) | Exact word match |
| Prefix | O(m) | Check if prefix exists |

## Node Structure

\`\`\`python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False
\`\`\`

## When to Use Tries
- Autocomplete / prefix search
- Word search (crossword puzzles)
- Spell checking
- IP routing
- Longest common prefix

## Key Takeaways
- Trie is O(m) for insert/search — independent of number of words
- Space can be high — use only when prefix operations are needed
- Each level of the tree represents a character position`,
    examples: [
      {
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()
    
    def insert(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True
    
    def search(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.is_end
    
    def starts_with(self, prefix):
        node = self.root
        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]
        return True

# Usage
trie = Trie()
trie.insert("car")
trie.insert("card")
trie.insert("cat")

print(trie.search("car"))       # True
print(trie.search("ca"))        # False
print(trie.starts_with("ca"))   # True
print(trie.starts_with("cap"))  # False`,
        language: 'python',
        explanation: 'Trie implementation with insert, search, and prefix check.'
      }
    ]
  },

  // ==================== DESIGN ====================
  {
    topic: 'design',
    title: 'Design Patterns for DSA Interviews',
    difficulty: 'advanced',
    order: 1,
    estimatedMinutes: 10,
    videos: [{
      title: 'LRU Cache - Twitch Interview Question - Leetcode 146',
      url: 'https://www.youtube.com/watch?v=7ABFKPK2hD4',
      channel: 'NeetCode',
      duration: '17:49'
    }],
    content: `# Design Patterns for DSA Interviews

## What You'll Learn
- LRU Cache design
- Design with multiple data structures
- Common design patterns

## Pattern 1: Hash Map + Linked List (LRU Cache)

**Problem**: Design LRU Cache with O(1) get and put.

**Solution**: HashMap for O(1) lookup + Doubly Linked List for O(1) insertion/deletion.

\`\`\`
HashMap: key → node reference
Doubly Linked List: most recent at head, least recent at tail
\`\`\`

## Pattern 2: Two Stacks → Queue

Use two stacks to implement a queue.

- **Enqueue**: Push to stack1
- **Dequeue**: Pop from stack2 (if empty, transfer all from stack1)

## Pattern 3: Sliding Window + HashMap

For "at most K distinct" problems, maintain a window with a frequency map.

## Pattern 4: Heap + HashMap

For "top K frequent" — use heap sorted by frequency from a hash map.

## When to Design
- "Design a data structure that..."
- "Implement class X with methods Y and Z"
- "Support these operations efficiently..."

## Key Takeaways
- Combine multiple data structures for optimal complexity
- Always consider time AND space complexity
- Think about what operations need to be fast`,
    examples: [
      {
        code: `# LRU Cache using HashMap + Doubly Linked List
class DNode:
    def __init__(self, key=0, val=0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = {}  # key -> DNode
        
        # Dummy head and tail
        self.head = DNode()
        self.tail = DNode()
        self.head.next = self.tail
        self.tail.prev = self.head
    
    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev
    
    def _add_to_front(self, node):
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node
    
    def get(self, key):
        if key not in self.cache:
            return -1
        node = self.cache[key]
        self._remove(node)
        self._add_to_front(node)
        return node.val
    
    def put(self, key, value):
        if key in self.cache:
            self._remove(self.cache[key])
        
        node = DNode(key, value)
        self.cache[key] = node
        self._add_to_front(node)
        
        if len(self.cache) > self.capacity:
            # Remove least recently used (tail.prev)
            lru = self.tail.prev
            self._remove(lru)
            del self.cache[lru.key]

# Usage
cache = LRUCache(2)
cache.put(1, 1)
cache.put(2, 2)
print(cache.get(1))   # 1
cache.put(3, 3)       # evicts key 2
print(cache.get(2))   # -1`,
        language: 'python',
        explanation: 'LRU Cache implementation using HashMap and Doubly Linked List.'
      }
    ]
  },

  // ==================== OTHER ====================
  {
    topic: 'other',
    title: 'Problem Solving Strategies',
    difficulty: 'beginner',
    order: 1,
    estimatedMinutes: 8,
    videos: [{
      title: 'How I would learn Leetcode if I could start over',
      url: 'https://www.youtube.com/watch?v=aHZW7TuY_yo',
      channel: 'NeetCodeIO',
      duration: '18:03'
    }],
    content: `# Problem Solving Strategies

## What You'll Learn
- A systematic approach to solving problems
- How to break down complex problems
- Common patterns and when to apply them

## The UMPIRE Method

1. **U**nderstand — Read the problem, clarify constraints
2. **M**atch — Identify the pattern (two pointers? DP? BFS?)
3. **P**lan — Outline your approach before coding
4. **I**mplement — Write clean code
5. **R**eview — Check edge cases, complexity
6. **E**valuate — Test with examples

## Pattern Recognition Guide

| Signal in Problem | Pattern |
|-------------------|---------|
| "sorted array" + "pair" | Two Pointers |
| "subarray/substring" + "condition" | Sliding Window |
| "minimum/maximum" + "subsequence" | Dynamic Programming |
| "connected components" | BFS/DFS |
| "dependencies" / "order" | Topological Sort |
| "Kth largest/smallest" | Heap |
| "prefix/autocomplete" | Trie |
| "in-place" + "sorted" | Binary Search |

## Brute Force First

Always start with brute force, then optimize:
1. Brute force → O(n²) or worse
2. Identify bottleneck → "what makes it slow?"
3. Apply pattern → hash map, two pointers, DP, etc.

## Key Takeaways
- Always clarify constraints before coding
- Identify the pattern before implementing
- Test with edge cases: empty, single element, duplicates`,
    examples: [
      {
        code: `# Example: Applying the strategy to "Two Sum"

# Step 1: Understand
# Given array nums and target, find indices of two numbers that sum to target.
# Constraint: exactly one solution exists.

# Step 2: Match
# "pair" + "sum to target" → Hash Map pattern

# Step 3: Plan
# For each number, check if (target - num) exists in hash map.
# If yes, return indices. If not, store current number.

# Step 4: Implement
def two_sum(nums, target):
    seen = {}  # value -> index
    
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    
    return []

# Step 5: Review
print(two_sum([2, 7, 11, 15], 9))    # [0, 1]
print(two_sum([3, 2, 4], 6))         # [1, 2]
print(two_sum([3, 3], 6))            # [0, 1]
# Edge cases: empty array, single element, duplicates — all handled by the pattern.

# Step 6: Evaluate
# Time: O(n), Space: O(n) — optimal!`,
        language: 'python',
        explanation: 'Applying the UMPIRE method to solve Two Sum systematically.'
      }
    ]
  }
];

module.exports = concepts;
