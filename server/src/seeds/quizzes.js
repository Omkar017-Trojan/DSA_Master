const quizzes = [
  // ==================== ARRAYS ====================
  {
    conceptTitle: 'Arrays - Introduction & Basics',
    title: 'Arrays - Basics Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What is the time complexity of accessing an array element by its index?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 'O(1)',
        explanation: 'Arrays store elements in contiguous memory, so you can calculate the address directly from the index — constant time.'
      },
      {
        type: 'mcq',
        question: 'What happens when you insert an element at the beginning of an array?',
        options: ['O(1) — nothing changes', 'O(n) — all elements must shift right', 'O(log n)', 'O(n²)'],
        correctAnswer: 'O(n) — all elements must shift right',
        explanation: 'Every existing element has to move one position to make room, so it takes linear time.'
      },
      {
        type: 'mcq',
        question: 'Which statement about static vs dynamic arrays is TRUE?',
        options: [
          'Static arrays grow automatically when full',
          'Dynamic arrays have fixed size at creation',
          'Static arrays have fixed size; dynamic arrays resize automatically',
          'Both are exactly the same'
        ],
        correctAnswer: 'Static arrays have fixed size; dynamic arrays resize automatically',
        explanation: 'Static arrays (C: int arr[5]) are fixed. Dynamic arrays (Python list, Java ArrayList) grow as needed.'
      },
      {
        type: 'write_output',
        question: 'What does this code print?',
        codeSnippet: 'arr = [10, 20, 30, 40, 50]\nprint(arr[3])',
        language: 'python',
        correctAnswer: '40',
        explanation: 'Array indices start at 0, so arr[3] is the 4th element: 40.'
      },
      {
        type: 'write_output',
        question: 'What is the time complexity of searching for an element in an UNSORTED array?',
        correctAnswer: 'O(n)',
        explanation: 'Without order, you may have to check every element — linear time.'
      }
    ]
  },
  {
    conceptTitle: 'Array Traversal Patterns',
    title: 'Array Traversal Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'Which traversal pattern uses two indices moving from opposite ends?',
        options: ['Simple forward', 'Backward', 'Two-pointer', 'Sliding window'],
        correctAnswer: 'Two-pointer',
        explanation: 'Two-pointer starts one index at 0 and another at the end, moving toward each other.'
      },
      {
        type: 'mcq',
        question: 'When is backward traversal most useful?',
        options: [
          'When the array is sorted',
          'When modifying the array so unvisited elements are unaffected',
          'When you need pairs from opposite ends',
          'Never — forward is always better'
        ],
        correctAnswer: 'When modifying the array so unvisited elements are unaffected',
        explanation: 'Going backward avoids shifting elements you have not visited yet.'
      },
      {
        type: 'mcq',
        question: 'Which pattern is ideal for subarray/substring problems with a condition?',
        options: ['Two-pointer', 'Sliding window', 'Backward traversal', 'Binary search'],
        correctAnswer: 'Sliding window',
        explanation: 'Sliding window maintains a window of elements that expands/contracts based on a condition.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'arr = [1, 2, 3, 4, 5]\nfor i in range(len(arr) - 1, -1, -1):\n    print(arr[i], end=" ")',
        language: 'python',
        correctAnswer: '5 4 3 2 1',
        explanation: 'Backward traversal visits from the last index down to 0.'
      },
      {
        type: 'write_output',
        question: 'In a two-pointer search on a sorted array of length n, what is the time complexity?',
        correctAnswer: 'O(n)',
        explanation: 'Each step moves one pointer, so at most n steps total — linear time.'
      }
    ]
  },
  {
    conceptTitle: 'Common Array Techniques',
    title: 'Array Techniques Quiz',
    questions: [
      {
        type: 'mcq',
        question: "What does Kadane's algorithm find?",
        options: [
          'The longest increasing subsequence',
          'The contiguous subarray with the maximum sum',
          'The product of all elements',
          'The smallest element'
        ],
        correctAnswer: 'The contiguous subarray with the maximum sum',
        explanation: "Kadane's tracks the max sum ending here vs the global max — O(n)."
      },
      {
        type: 'mcq',
        question: 'Prefix sums allow range sum queries in what time complexity?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctAnswer: 'O(1)',
        explanation: 'After O(n) preprocessing, sum(i..j) = prefix[j] - prefix[i-1] in constant time.'
      },
      {
        type: 'mcq',
        question: '"Product of array except self" without division uses which technique?',
        options: ['Two pointers', 'Prefix products + suffix products', 'Binary search', 'Sliding window'],
        correctAnswer: 'Prefix products + suffix products',
        explanation: 'result[i] = prefix product of everything before i × suffix product of everything after i.'
      },
      {
        type: 'write_output',
        question: "What does this print?",
        codeSnippet: 'arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\nmax_ending = max_so_far = arr[0]\nfor x in arr[1:]:\n    max_ending = max(x, max_ending + x)\n    max_so_far = max(max_so_far, max_ending)\nprint(max_so_far)',
        language: 'python',
        correctAnswer: '6',
        explanation: 'The max subarray is [4, -1, 2, 1] which sums to 6.'
      },
      {
        type: 'write_output',
        question: 'What is the time complexity of Kadane\'s algorithm?',
        correctAnswer: 'O(n)',
        explanation: 'It makes a single pass through the array.'
      }
    ]
  },

  // ==================== STRINGS ====================
  {
    conceptTitle: 'Strings - Introduction & Manipulation',
    title: 'Strings Basics Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'In Python, strings are:',
        options: ['Mutable', 'Immutable', 'Always arrays', 'Hashable only if sorted'],
        correctAnswer: 'Immutable',
        explanation: 'You cannot change a character in place — you must create a new string.'
      },
      {
        type: 'mcq',
        question: 'What is the best way to build a string with many concatenations?',
        options: [
          'Use + in a loop',
          "Use ''.join(char_list)",
          'Use f-strings only',
          'Strings cannot be built efficiently'
        ],
        correctAnswer: "Use ''.join(char_list)",
        explanation: 'Each + creates a new string (O(n²) total). join builds it once in O(n).'
      },
      {
        type: 'mcq',
        question: 'What is the time complexity of substring extraction in most languages?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 'O(n)',
        explanation: 'Copying n characters of the substring takes linear time.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 's = "Hello, World!"\nprint(s[-1])',
        language: 'python',
        correctAnswer: '!',
        explanation: 'Negative indexing counts from the end: -1 is the last character.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 's = "Hello, World!"\nprint(len(s))',
        language: 'python',
        correctAnswer: '13',
        explanation: 'The string has 13 characters including the comma, space, and exclamation mark.'
      }
    ]
  },
  {
    conceptTitle: 'String Pattern Matching',
    title: 'String Patterns Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'Two strings are anagrams if:',
        options: [
          'They have the same length only',
          'They contain the same characters with the same frequencies',
          'They are reverses of each other',
          'They share the first character'
        ],
        correctAnswer: 'They contain the same characters with the same frequencies',
        explanation: '"listen" and "silent" have identical character counts — they are anagrams.'
      },
      {
        type: 'mcq',
        question: 'What is the time complexity of the two-pointer palindrome check?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctAnswer: 'O(n)',
        explanation: 'Each pointer moves inward once — linear time with O(1) space.'
      },
      {
        type: 'mcq',
        question: 'What data structure is best for character frequency counting?',
        options: ['Stack', 'HashMap / Counter', 'Queue', 'Linked list'],
        correctAnswer: 'HashMap / Counter',
        explanation: 'A hash map gives O(1) access to increment counts for each character.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'from collections import Counter\nprint(Counter("hello"))',
        language: 'python',
        correctAnswer: "Counter({'l': 2, 'h': 1, 'e': 1, 'o': 1})",
        explanation: "Counter counts occurrences: l appears twice, others once. (Order may vary — all that matters is the counts.)"
      },
      {
        type: 'write_output',
        question: 'What is the time complexity of checking anagram by SORTING both strings?',
        correctAnswer: 'O(n log n)',
        explanation: 'Sorting dominates: O(n log n) comparison sort.'
      }
    ]
  },

  // ==================== HASHMAPS ====================
  {
    conceptTitle: 'Hash Maps - Introduction',
    title: 'Hash Maps Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What is the AVERAGE time complexity of accessing a value by key in a hash map?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 'O(1)',
        explanation: 'The hash function computes the bucket index directly — constant time on average.'
      },
      {
        type: 'mcq',
        question: 'When does a hash map operation degrade to O(n)?',
        options: [
          'When the map is empty',
          'When all keys hash to the same bucket (collisions)',
          'When keys are integers',
          'When the map has more than 100 entries'
        ],
        correctAnswer: 'When all keys hash to the same bucket (collisions)',
        explanation: 'Worst case: everything lands in one bucket, forcing a linear scan.'
      },
      {
        type: 'mcq',
        question: 'Which of these is a hash map in Python?',
        options: ['list', 'tuple', 'dict', 'set'],
        correctAnswer: 'dict',
        explanation: 'Python dictionaries are hash maps mapping keys to values.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'freq = {}\nwords = ["apple", "banana", "apple", "cherry", "banana", "apple"]\nfor w in words:\n    freq[w] = freq.get(w, 0) + 1\nprint(freq["apple"])',
        language: 'python',
        correctAnswer: '3',
        explanation: '"apple" appears 3 times in the list.'
      },
      {
        type: 'write_output',
        question: 'What is the average time complexity of INSERTING into a hash map?',
        correctAnswer: 'O(1)',
        explanation: 'Hash the key, find the bucket, insert — constant time on average.'
      }
    ]
  },

  // ==================== TWO-POINTERS ====================
  {
    conceptTitle: 'Two Pointers Technique',
    title: 'Two Pointers Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'Two pointers typically reduces which brute force complexity?',
        options: ['O(n²) to O(n)', 'O(n) to O(log n)', 'O(n³) to O(n²)', 'O(2ⁿ) to O(n)'],
        correctAnswer: 'O(n²) to O(n)',
        explanation: 'Nested loops checking all pairs become a single pass with two moving indices.'
      },
      {
        type: 'mcq',
        question: 'The opposite-end pattern works best when the array is:',
        options: ['Unsorted', 'Sorted', 'All the same value', 'Empty'],
        correctAnswer: 'Sorted',
        explanation: 'On a sorted array, moving left/right is guided by whether the sum is too high or too low.'
      },
      {
        type: 'mcq',
        question: 'Which classic problem uses the same-direction (slow-fast) pattern?',
        options: [
          'Two Sum in sorted array',
          'Remove Duplicates from Sorted Array',
          'Binary Search',
          'Merge Sort'
        ],
        correctAnswer: 'Remove Duplicates from Sorted Array',
        explanation: 'The slow pointer writes unique elements while the fast pointer scans ahead.'
      },
      {
        type: 'write_output',
        question: 'What does this return?',
        codeSnippet: 'def two_sum_sorted(arr, target):\n    left, right = 0, len(arr) - 1\n    while left < right:\n        s = arr[left] + arr[right]\n        if s == target:\n            return [left, right]\n        elif s < target:\n            left += 1\n        else:\n            right -= 1\n    return []\n\nprint(two_sum_sorted([1, 2, 3, 4, 6, 8, 9], 10))',
        language: 'python',
        correctAnswer: '[3, 4]',
        explanation: 'arr[3]=4 and arr[4]=6 sum to 10. The pointers meet there.'
      },
      {
        type: 'write_output',
        question: 'How many pointers does the opposite-end pattern use at minimum?',
        correctAnswer: '2',
        explanation: 'One at each end moving toward the center.'
      }
    ]
  },

  // ==================== LINKED LISTS ====================
  {
    conceptTitle: 'Linked Lists - Introduction',
    title: 'Linked Lists Basics Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What is the time complexity of accessing the k-th element in a linked list?',
        options: ['O(1)', 'O(k) / O(n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 'O(k) / O(n)',
        explanation: 'You must traverse from the head — no direct index access.'
      },
      {
        type: 'mcq',
        question: 'Inserting at the beginning of a linked list takes:',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 'O(1)',
        explanation: 'Just point the new node to the old head and update the head — no shifting.'
      },
      {
        type: 'mcq',
        question: 'What does a "dummy head" node help with?',
        options: [
          'Making the list faster',
          'Simplifying edge cases (empty list, single node)',
          'Reducing memory usage',
          'Sorting the list'
        ],
        correctAnswer: 'Simplifying edge cases (empty list, single node)',
        explanation: 'With a dummy head, insert/delete logic is uniform — no special cases for head.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\nhead = ListNode(1, ListNode(2, ListNode(3)))\nprint(head.next.val)',
        language: 'python',
        correctAnswer: '2',
        explanation: 'head is node 1, head.next is node 2, so its val is 2.'
      },
      {
        type: 'write_output',
        question: 'What is the space complexity of a singly linked list with n nodes (excluding values)?',
        correctAnswer: 'O(n)',
        explanation: 'Each node stores a pointer — n pointers total.'
      }
    ]
  },
  {
    conceptTitle: 'Linked List Operations',
    title: 'Linked List Operations Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What is the time complexity of reversing a linked list iteratively?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 'O(n)',
        explanation: 'Each node is visited once and its pointer is flipped.'
      },
      {
        type: 'mcq',
        question: 'Which technique finds the middle node of a linked list?',
        options: [
          'Binary search',
          'Slow and fast pointers (Floyd\'s)',
          'Dummy head',
          'Recursion only'
        ],
        correctAnswer: "Slow and fast pointers (Floyd's)",
        explanation: 'Fast moves 2 steps, slow moves 1. When fast reaches the end, slow is at the middle.'
      },
      {
        type: 'mcq',
        question: 'Merging two sorted linked lists of lengths n and m takes:',
        options: ['O(1)', 'O(n + m)', 'O(n · m)', 'O(log(n + m))'],
        correctAnswer: 'O(n + m)',
        explanation: 'Each node from both lists is examined exactly once.'
      },
      {
        type: 'write_output',
        question: 'What does this return for the list 1 → 2 → 3 → NULL?',
        codeSnippet: 'def reverse(head):\n    prev = None\n    current = head\n    while current:\n        next_node = current.next\n        current.next = prev\n        prev = current\n        current = next_node\n    return prev\n\n# For list 1 → 2 → 3, what is prev.val when the loop ends?',
        language: 'python',
        correctAnswer: '3',
        explanation: 'After reversal, prev points to the new head, which is the old last node: 3.'
      },
      {
        type: 'write_output',
        question: 'In cycle detection, at what point do we know a cycle exists?',
        correctAnswer: 'when slow and fast meet',
        explanation: 'If there is a cycle, the fast pointer will eventually lap the slow pointer.'
      }
    ]
  },

  // ==================== STACKS & QUEUES ====================
  {
    conceptTitle: 'Stacks & Queues - Introduction',
    title: 'Stacks & Queues Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'A stack follows which order?',
        options: ['FIFO', 'LIFO', 'Priority', 'Random'],
        correctAnswer: 'LIFO',
        explanation: 'Last In, First Out — the most recently added element is removed first.'
      },
      {
        type: 'mcq',
        question: 'A queue follows which order?',
        options: ['LIFO', 'FIFO', 'Priority', 'Sorted'],
        correctAnswer: 'FIFO',
        explanation: 'First In, First Out — the oldest element is removed first.'
      },
      {
        type: 'mcq',
        question: 'Which Python structure should you use for a queue?',
        options: ['list (append/pop)', 'collections.deque', 'tuple', 'string'],
        correctAnswer: 'collections.deque',
        explanation: 'deque gives O(1) append/popleft. list.pop(0) is O(n).'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'stack = []\nstack.append(1)\nstack.append(2)\nstack.append(3)\nprint(stack.pop())',
        language: 'python',
        correctAnswer: '3',
        explanation: 'Stack is LIFO — the last element pushed (3) is popped first.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'from collections import deque\nq = deque()\nq.append(1)\nq.append(2)\nq.append(3)\nprint(q.popleft())',
        language: 'python',
        correctAnswer: '1',
        explanation: 'Queue is FIFO — the first element enqueued (1) is dequeued first.'
      }
    ]
  },

  // ==================== TREES ====================
  {
    conceptTitle: 'Binary Trees - Introduction',
    title: 'Binary Trees Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'In INORDER traversal, the order is:',
        options: [
          'Root → Left → Right',
          'Left → Root → Right',
          'Left → Right → Root',
          'Right → Root → Left'
        ],
        correctAnswer: 'Left → Root → Right',
        explanation: 'Inorder: left subtree, then root, then right subtree.'
      },
      {
        type: 'mcq',
        question: 'Inorder traversal on a BST produces:',
        options: ['Reverse sorted order', 'Sorted order', 'Level order', 'Random order'],
        correctAnswer: 'Sorted order',
        explanation: 'Left (smaller) → Root → Right (greater) naturally yields sorted values.'
      },
      {
        type: 'mcq',
        question: 'Level-order traversal uses which data structure?',
        options: ['Stack', 'Queue', 'Heap', 'Hash map'],
        correctAnswer: 'Queue',
        explanation: 'BFS processes nodes level by level — a queue is essential.'
      },
      {
        type: 'write_output',
        question: 'What is the preorder traversal of this tree? (root=1, left=2, right=3, 2.left=4, 2.right=5)',
        codeSnippet: '# Tree:\n#       1\n#      / \\\n#     2   3\n#    / \\\n#   4   5\n\ndef preorder(root):\n    if not root:\n        return []\n    return [root.val] + preorder(root.left) + preorder(root.right)',
        language: 'python',
        correctAnswer: '[1, 2, 4, 5, 3]',
        explanation: 'Preorder visits root first (1), then left subtree (2,4,5), then right (3).'
      },
      {
        type: 'write_output',
        question: 'What is the HEIGHT of a tree with only a single root node?',
        correctAnswer: '0',
        explanation: 'Height is the number of edges on the longest path to a leaf — a single node has height 0.'
      }
    ]
  },
  {
    conceptTitle: 'Binary Search Trees (BST)',
    title: 'BST Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'In a BST, all values in the left subtree are:',
        options: ['Greater than root', 'Less than root', 'Equal to root', 'Random'],
        correctAnswer: 'Less than root',
        explanation: 'BST property: left < root < right for every node.'
      },
      {
        type: 'mcq',
        question: 'Average-case search in a balanced BST is:',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctAnswer: 'O(log n)',
        explanation: 'Each comparison halves the search space.'
      },
      {
        type: 'mcq',
        question: 'What is the WORST-case search time in a BST?',
        options: ['O(log n)', 'O(1)', 'O(n)', 'O(n log n)'],
        correctAnswer: 'O(n)',
        explanation: 'A skewed tree (like a linked list) degrades to linear search.'
      },
      {
        type: 'write_output',
        question: 'What does this print for the BST built from [8, 3, 10, 1, 6, 14]?',
        codeSnippet: '# Insert order: 8, 3, 10, 1, 6, 14\n# What is the inorder traversal?',
        language: 'python',
        correctAnswer: '[1, 3, 6, 8, 10, 14]',
        explanation: 'Inorder on a BST always gives sorted values.'
      },
      {
        type: 'write_output',
        question: 'To validate a BST, what do you pass down during recursion?',
        correctAnswer: 'min and max bounds',
        explanation: 'Each node must lie within (min, max) inherited from its ancestors.'
      }
    ]
  },

  // ==================== GRAPHS ====================
  {
    conceptTitle: 'Graphs - Introduction & Representations',
    title: 'Graphs Basics Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What is the space complexity of an ADJACENCY LIST?',
        options: ['O(V²)', 'O(V + E)', 'O(E²)', 'O(V log V)'],
        correctAnswer: 'O(V + E)',
        explanation: 'Store each vertex and each edge once (twice for undirected).'
      },
      {
        type: 'mcq',
        question: 'What is the space complexity of an ADJACENCY MATRIX?',
        options: ['O(V + E)', 'O(V²)', 'O(E)', 'O(V log V)'],
        correctAnswer: 'O(V²)',
        explanation: 'A V×V grid stores a value for every possible pair.'
      },
      {
        type: 'mcq',
        question: 'Which representation is better for SPARSE graphs?',
        options: ['Adjacency matrix', 'Adjacency list', 'Edge list only', 'Both equal'],
        correctAnswer: 'Adjacency list',
        explanation: 'Sparse graphs have few edges — the list wastes no space on zeros.'
      },
      {
        type: 'write_output',
        question: 'How many entries does an adjacency matrix have for a graph with 5 vertices?',
        codeSnippet: '# Matrix is V x V',
        language: 'python',
        correctAnswer: '25',
        explanation: '5 × 5 = 25 entries.'
      },
      {
        type: 'write_output',
        question: 'In a DIRECTED graph, if there is an edge A → B, is there necessarily an edge B → A?',
        correctAnswer: 'no',
        explanation: 'Directed edges have one direction only.'
      }
    ]
  },
  {
    conceptTitle: 'Graph Traversal - BFS & DFS',
    title: 'BFS & DFS Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'BFS uses which data structure?',
        options: ['Stack', 'Queue', 'Heap', 'Priority queue'],
        correctAnswer: 'Queue',
        explanation: 'FIFO queue explores neighbors at the current depth first.'
      },
      {
        type: 'mcq',
        question: 'DFS is best suited for:',
        options: [
          'Shortest path in unweighted graph',
          'Cycle detection and topological sort',
          'Level-order traversal',
          'Finding minimum edge'
        ],
        correctAnswer: 'Cycle detection and topological sort',
        explanation: 'Going deep and backtracking naturally detects cycles and dependency order.'
      },
      {
        type: 'mcq',
        question: 'Which algorithm finds the shortest path in an UNWEIGHTED graph?',
        options: ['DFS', 'BFS', 'Dijkstra', 'Binary search'],
        correctAnswer: 'BFS',
        explanation: 'BFS explores in order of distance, so the first time you reach a node is the shortest.'
      },
      {
        type: 'write_output',
        question: 'What is the time complexity of BFS and DFS?',
        codeSnippet: '# V = vertices, E = edges',
        language: 'python',
        correctAnswer: 'O(V + E)',
        explanation: 'Every vertex and edge is visited a constant number of times.'
      },
      {
        type: 'write_output',
        question: 'What does this print? (graph: A→[B,C], B→[A,D,E], C→[A,F], D→[B], E→[B,F], F→[C,E], start=A)',
        codeSnippet: 'from collections import deque\ngraph = {\n    "A": ["B", "C"],\n    "B": ["A", "D", "E"],\n    "C": ["A", "F"],\n    "D": ["B"],\n    "E": ["B", "F"],\n    "F": ["C", "E"]\n}\nvisited = {"A"}\nqueue = deque(["A"])\norder = []\nwhile queue:\n    node = queue.popleft()\n    order.append(node)\n    for nb in graph[node]:\n        if nb not in visited:\n            visited.add(nb)\n            queue.append(nb)\nprint(order)',
        language: 'python',
        correctAnswer: "['A', 'B', 'C', 'D', 'E', 'F']",
        explanation: 'BFS from A visits level by level: A, then B C, then D E F (order of adjacency).'
      }
    ]
  },

  // ==================== DYNAMIC PROGRAMMING ====================
  {
    conceptTitle: 'Dynamic Programming - Introduction',
    title: 'DP Introduction Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'DP requires problems to have which two properties?',
        options: [
          'Sorted input and unique answer',
          'Overlapping subproblems and optimal substructure',
          'Recursion and loops',
          'Greedy choice and independence'
        ],
        correctAnswer: 'Overlapping subproblems and optimal substructure',
        explanation: 'The same subproblems recur, and optimal solutions build from optimal sub-solutions.'
      },
      {
        type: 'mcq',
        question: 'Memoization is also known as:',
        options: ['Bottom-up', 'Top-down', 'Greedy', 'Divide and conquer'],
        correctAnswer: 'Top-down',
        explanation: 'It starts from the main problem and recurses down, caching results.'
      },
      {
        type: 'mcq',
        question: 'Tabulation is also known as:',
        options: ['Top-down', 'Bottom-up', 'Backtracking', 'Brute force'],
        correctAnswer: 'Bottom-up',
        explanation: 'It fills a table from base cases upward, iteratively.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'def fib(n, memo={}):\n    if n in memo:\n        return memo[n]\n    if n <= 1:\n        return n\n    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)\n    return memo[n]\n\nprint(fib(10))',
        language: 'python',
        correctAnswer: '55',
        explanation: 'Fibonacci: fib(10) = 55.'
      },
      {
        type: 'write_output',
        question: 'What is the time complexity of Fibonacci WITH memoization?',
        correctAnswer: 'O(n)',
        explanation: 'Each value from 0 to n is computed exactly once.'
      }
    ]
  },
  {
    conceptTitle: '1D DP Patterns',
    title: '1D DP Patterns Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'In Climbing Stairs, what is the recurrence?',
        options: [
          'dp[i] = dp[i-1] + dp[i-2]',
          'dp[i] = dp[i-1] * dp[i-2]',
          'dp[i] = max(dp[i-1], dp[i-2])',
          'dp[i] = dp[i-1] + 1'
        ],
        correctAnswer: 'dp[i] = dp[i-1] + dp[i-2]',
        explanation: 'You reach step i from step i-1 (1 step) or i-2 (2 steps).'
      },
      {
        type: 'mcq',
        question: 'In House Robber, why can\'t you rob adjacent houses?',
        options: [
          'The problem doesn\'t say that',
          'Adjacent houses are connected by an alarm',
          'The constraint requires non-adjacent selection',
          'It makes it O(n²)'
        ],
        correctAnswer: 'The constraint requires non-adjacent selection',
        explanation: 'dp[i] = max(dp[i-1], dp[i-2] + nums[i]) — skip or rob, never both adjacent.'
      },
      {
        type: 'mcq',
        question: 'Kadane\'s algorithm is a special case of which pattern?',
        options: ['1D DP', '2D DP', 'Greedy', 'Backtracking'],
        correctAnswer: '1D DP',
        explanation: 'dp[i] = max(nums[i], dp[i-1] + nums[i]) — extend or start fresh.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'def climb_stairs(n):\n    if n <= 2:\n        return n\n    dp = [0] * (n + 1)\n    dp[1], dp[2] = 1, 2\n    for i in range(3, n + 1):\n        dp[i] = dp[i-1] + dp[i-2]\n    return dp[n]\n\nprint(climb_stairs(5))',
        language: 'python',
        correctAnswer: '8',
        explanation: 'Ways: 1+1+1+1+1, ..., total 8 combinations for 5 steps.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'def rob(nums):\n    dp = [0] * len(nums)\n    dp[0] = nums[0]\n    dp[1] = max(nums[0], nums[1])\n    for i in range(2, len(nums)):\n        dp[i] = max(dp[i-1], dp[i-2] + nums[i])\n    return dp[-1]\n\nprint(rob([2, 7, 9, 3, 1]))',
        language: 'python',
        correctAnswer: '12',
        explanation: 'Rob houses 2 + 9 + 1 = 12 (indices 0, 2, 4).'
      }
    ]
  },

  // ==================== GREEDY ====================
  {
    conceptTitle: 'Greedy Algorithms - Introduction',
    title: 'Greedy Algorithms Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'A greedy algorithm makes which kind of choice?',
        options: [
          'The globally optimal choice after exploring all options',
          'The locally optimal choice at each step',
          'A random choice',
          'The choice that takes the most time'
        ],
        correctAnswer: 'The locally optimal choice at each step',
        explanation: 'Greedy picks the best option right now, hoping it leads to the global optimum.'
      },
      {
        type: 'mcq',
        question: 'When does greedy FAIL?',
        options: [
          'When the problem is sorted',
          'When local optimum doesn\'t lead to global optimum',
          'When there are few subproblems',
          'Greedy never fails'
        ],
        correctAnswer: "When local optimum doesn't lead to global optimum",
        explanation: 'Greedy needs the greedy-choice property — otherwise use DP.'
      },
      {
        type: 'mcq',
        question: 'Activity Selection should sort by:',
        options: ['Start time only', 'End time (earliest finish)', 'Duration', 'Value'],
        correctAnswer: 'End time (earliest finish)',
        explanation: 'Picking the earliest-finishing activity leaves the most room for others.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'def can_jump(nums):\n    farthest = 0\n    for i in range(len(nums)):\n        if i > farthest:\n            return False\n        farthest = max(farthest, i + nums[i])\n    return True\n\nprint(can_jump([2, 3, 1, 1, 4]))',
        language: 'python',
        correctAnswer: 'True',
        explanation: 'We can jump from index 0 (2 steps) → 1 (3 steps) → 4. Reachable!'
      },
      {
        type: 'write_output',
        question: 'Is greedy always guaranteed to find the optimal solution? (yes/no)',
        correctAnswer: 'no',
        explanation: 'Without proof of the greedy-choice property, greedy can be suboptimal.'
      }
    ]
  },

  // ==================== BACKTRACKING ====================
  {
    conceptTitle: 'Backtracking - Introduction',
    title: 'Backtracking Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What are the three steps of backtracking?',
        options: [
          'Sort, search, select',
          'Choose, explore, unchoose',
          'Plan, code, test',
          'Push, pop, peek'
        ],
        correctAnswer: 'Choose, explore, unchoose',
        explanation: 'Make a choice, recurse, then undo (backtrack) to try the next option.'
      },
      {
        type: 'mcq',
        question: 'How many subsets does a set of n elements have?',
        options: ['n', 'n!', '2ⁿ', 'n²'],
        correctAnswer: '2ⁿ',
        explanation: 'Each element is either included or excluded — 2 choices per element.'
      },
      {
        type: 'mcq',
        question: 'Why do we copy the path (path[:]) when adding to result?',
        options: [
          'To sort the result',
          'Because the path list is mutated later during backtracking',
          'To save memory',
          'It\'s not necessary'
        ],
        correctAnswer: 'Because the path list is mutated later during backtracking',
        explanation: 'Without a copy, all results would reference the same changing list.'
      },
      {
        type: 'write_output',
        question: 'How many permutations does a list of 3 elements have?',
        codeSnippet: '# permutations of [1, 2, 3]',
        language: 'python',
        correctAnswer: '6',
        explanation: '3! = 3 × 2 × 1 = 6.'
      },
      {
        type: 'write_output',
        question: 'What is the time complexity of generating all subsets?',
        correctAnswer: 'O(n * 2^n)',
        explanation: 'There are 2ⁿ subsets and building each takes up to O(n).'
      }
    ]
  },

  // ==================== BINARY SEARCH ====================
  {
    conceptTitle: 'Binary Search - Fundamentals',
    title: 'Binary Search Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What precondition does binary search require?',
        options: [
          'The array must be unsorted',
          'The array must be SORTED',
          'The array must have unique elements',
          'No precondition'
        ],
        correctAnswer: 'The array must be SORTED',
        explanation: 'Binary search discards halves based on order — unsorted data breaks it.'
      },
      {
        type: 'mcq',
        question: 'What is the time complexity of binary search?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctAnswer: 'O(log n)',
        explanation: 'The search space halves each step: n → n/2 → n/4 → ... → 1.'
      },
      {
        type: 'mcq',
        question: 'Why use mid = left + (right - left) // 2 instead of (left + right) // 2?',
        options: [
          'It\'s faster',
          'To avoid integer overflow',
          'To handle negative numbers',
          'Style preference only'
        ],
        correctAnswer: 'To avoid integer overflow',
        explanation: 'left + right can overflow; the subtraction form cannot.'
      },
      {
        type: 'write_output',
        question: 'What does this return?',
        codeSnippet: 'def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = left + (right - left) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nprint(binary_search([1, 3, 5, 7, 9, 11], 7))',
        language: 'python',
        correctAnswer: '3',
        explanation: 'arr[3] = 7. The search finds index 3.'
      },
      {
        type: 'write_output',
        question: 'What does binary search return if the target is NOT found?',
        correctAnswer: '-1',
        explanation: 'Convention: -1 signals "not present" (in this implementation).'
      }
    ]
  },

  // ==================== SORTING ====================
  {
    conceptTitle: 'Sorting Algorithms - Overview',
    title: 'Sorting Algorithms Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What is the WORST-case time complexity of Merge Sort?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        correctAnswer: 'O(n log n)',
        explanation: 'Divide (log n levels) × merge (n work) = O(n log n) always.'
      },
      {
        type: 'mcq',
        question: 'What is the WORST-case time complexity of Quick Sort?',
        options: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'],
        correctAnswer: 'O(n²)',
        explanation: 'Bad pivots (e.g., already-sorted input with first-element pivot) degrade it.'
      },
      {
        type: 'mcq',
        question: 'Which sort is STABLE (preserves relative order of equal elements)?',
        options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Selection Sort'],
        correctAnswer: 'Merge Sort',
        explanation: 'Merge sort\'s merge step takes from the left half first — stable.'
      },
      {
        type: 'write_output',
        question: 'What is the theoretical minimum comparison-based sort complexity?',
        correctAnswer: 'O(n log n)',
        explanation: 'Any comparison sort must make n log n comparisons in the worst case.'
      },
      {
        type: 'write_output',
        question: 'What does merge sort return for [38, 27, 43, 3]?',
        codeSnippet: 'def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n\nprint(merge_sort([38, 27, 43, 3]))',
        language: 'python',
        correctAnswer: '[3, 27, 38, 43]',
        explanation: 'Merge sort produces the fully sorted array.'
      }
    ]
  },

  // ==================== MATH ====================
  {
    conceptTitle: 'Math for DSA',
    title: 'Math for DSA Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What is the time complexity of the Euclidean GCD algorithm?',
        options: ['O(1)', 'O(log(min(a, b)))', 'O(n)', 'O(√n)'],
        correctAnswer: 'O(log(min(a, b)))',
        explanation: 'The values shrink roughly by half each step.'
      },
      {
        type: 'mcq',
        question: 'To check if n is prime, you only need to test divisors up to:',
        options: ['n', 'n/2', '√n', 'log n'],
        correctAnswer: '√n',
        explanation: 'If n = a × b, one factor must be ≤ √n.'
      },
      {
        type: 'mcq',
        question: 'What is LCM(a, b) in terms of GCD?',
        options: [
          'LCM = a * b * GCD',
          'LCM = (a * b) / GCD',
          'LCM = GCD / (a * b)',
          'LCM = a + b - GCD'
        ],
        correctAnswer: 'LCM = (a * b) / GCD',
        explanation: 'a × b = GCD(a,b) × LCM(a,b).'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'def gcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n\nprint(gcd(48, 18))',
        language: 'python',
        correctAnswer: '6',
        explanation: '48 = 6×8, 18 = 6×3 → GCD is 6.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'def lcm(a, b):\n    import math\n    return a * b // math.gcd(a, b)\n\nprint(lcm(12, 18))',
        language: 'python',
        correctAnswer: '36',
        explanation: 'Multiples of 12: 12,24,36... 18: 18,36... first common = 36.'
      }
    ]
  },

  // ==================== BIT MANIPULATION ====================
  {
    conceptTitle: 'Bit Manipulation - Fundamentals',
    title: 'Bit Manipulation Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What does n & (n-1) == 0 check?',
        options: ['If n is even', 'If n is a power of 2', 'If n is prime', 'If n is negative'],
        correctAnswer: 'If n is a power of 2',
        explanation: 'Powers of 2 have exactly one set bit; subtracting clears it.'
      },
      {
        type: 'mcq',
        question: 'What does left shift (<< 1) do to a number?',
        options: ['Multiply by 2', 'Divide by 2', 'Add 1', 'Negate'],
        correctAnswer: 'Multiply by 2',
        explanation: 'Shifting bits left by 1 doubles the value.'
      },
      {
        type: 'mcq',
        question: 'What is a ^ a for any integer a?',
        options: ['a', '0', '1', '-a'],
        correctAnswer: '0',
        explanation: 'XOR of identical values cancels to 0.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'def find_unique(nums):\n    result = 0\n    for num in nums:\n        result ^= num\n    return result\n\nprint(find_unique([2, 3, 5, 3, 2]))',
        language: 'python',
        correctAnswer: '5',
        explanation: 'Pairs cancel (2^2=0, 3^3=0); only the unique 5 remains.'
      },
      {
        type: 'write_output',
        question: 'What is 5 & 3 in decimal? (5 = 101, 3 = 011)',
        codeSnippet: '5 = 101\n3 = 011\n# AND bit by bit',
        language: 'python',
        correctAnswer: '1',
        explanation: '101 & 011 = 001 = 1.'
      }
    ]
  },

  // ==================== SLIDING WINDOW ====================
  {
    conceptTitle: 'Sliding Window Technique',
    title: 'Sliding Window Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'Sliding window is ideal for which type of problems?',
        options: [
          'Global minimum of entire array',
          'Contiguous subarray/substring with a condition',
          'Sorting an array',
          'Searching in a linked list'
        ],
        correctAnswer: 'Contiguous subarray/substring with a condition',
        explanation: 'The window maintains a contiguous range that expands/shrinks.'
      },
      {
        type: 'mcq',
        question: 'What makes the FIXED-size window O(n) instead of O(n·k)?',
        options: [
          'Sorting first',
          'Running sum: add new element, subtract outgoing element',
          'Using recursion',
          'Hashing every element'
        ],
        correctAnswer: 'Running sum: add new element, subtract outgoing element',
        explanation: 'Each slide updates the sum in O(1) instead of recomputing.'
      },
      {
        type: 'mcq',
        question: 'In a variable-size window, when do you shrink?',
        options: [
          'Always at the start',
          'When the window violates the condition',
          'When the array is sorted',
          'Never — only expand'
        ],
        correctAnswer: 'When the window violates the condition',
        explanation: 'Expand right to include; shrink left until valid again.'
      },
      {
        type: 'write_output',
        question: 'What is the max sum of a window of size 3? [2, 1, 5, 1, 3, 2]',
        codeSnippet: 'arr = [2, 1, 5, 1, 3, 2]\nk = 3\n# windows: [2,1,5]=8, [1,5,1]=7, [5,1,3]=9, [1,3,2]=6',
        language: 'python',
        correctAnswer: '9',
        explanation: 'Window [5, 1, 3] sums to 9 — the maximum.'
      },
      {
        type: 'write_output',
        question: 'What is the time complexity of the sliding window technique?',
        correctAnswer: 'O(n)',
        explanation: 'Each element enters and leaves the window at most once.'
      }
    ]
  },

  // ==================== HEAP ====================
  {
    conceptTitle: 'Heaps & Priority Queues',
    title: 'Heaps Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'In a MIN-heap, where is the smallest element?',
        options: ['Last leaf', 'Root', 'Middle', 'Random position'],
        correctAnswer: 'Root',
        explanation: 'The parent is always ≤ children, so the root is the minimum.'
      },
      {
        type: 'mcq',
        question: 'What is the time complexity of inserting into a heap?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctAnswer: 'O(log n)',
        explanation: 'The element bubbles up along one path of height log n.'
      },
      {
        type: 'mcq',
        question: 'Python\'s heapq implements a:',
        options: ['Max-heap', 'Min-heap', 'Binary search tree', 'Trie'],
        correctAnswer: 'Min-heap',
        explanation: 'heapq.heappop returns the SMALLEST item.'
      },
      {
        type: 'write_output',
        question: 'What does this print?',
        codeSnippet: 'import heapq\nheap = []\nheapq.heappush(heap, 5)\nheapq.heappush(heap, 1)\nheapq.heappush(heap, 3)\nprint(heapq.heappop(heap))',
        language: 'python',
        correctAnswer: '1',
        explanation: 'Min-heap pops the smallest value: 1.'
      },
      {
        type: 'write_output',
        question: 'What is the time complexity of PEEKING at the min/max in a heap?',
        correctAnswer: 'O(1)',
        explanation: 'The extreme element is always at the root.'
      }
    ]
  },

  // ==================== TRIE ====================
  {
    conceptTitle: 'Trie (Prefix Tree)',
    title: 'Trie Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What does each node in a trie represent?',
        options: ['A whole word', 'A character', 'A number', 'A frequency'],
        correctAnswer: 'A character',
        explanation: 'Paths from root spell out words/prefixes character by character.'
      },
      {
        type: 'mcq',
        question: 'What is the time complexity of inserting a word of length m?',
        options: ['O(1)', 'O(m)', 'O(n)', 'O(m²)'],
        correctAnswer: 'O(m)',
        explanation: 'You walk/create one node per character — independent of word count.'
      },
      {
        type: 'mcq',
        question: 'Which application is a trie BEST suited for?',
        options: [
          'Sorting numbers',
          'Autocomplete / prefix search',
          'Finding median',
          'Stack operations'
        ],
        correctAnswer: 'Autocomplete / prefix search',
        explanation: 'Tries share prefixes, making prefix lookups fast.'
      },
      {
        type: 'write_output',
        question: 'After inserting "car", "card", "cat", what does search("ca") return?',
        codeSnippet: 'class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_end = False\n\n# insert "car", "card", "cat"\n# search("ca") checks is_end at node "a"',
        language: 'python',
        correctAnswer: 'false',
        explanation: '"ca" is a prefix but not a complete word — is_end is False.'
      },
      {
        type: 'write_output',
        question: 'After inserting "car", "card", "cat", what does starts_with("ca") return?',
        correctAnswer: 'true',
        explanation: '"ca" exists as a path in the trie, so prefix check succeeds.'
      }
    ]
  },

  // ==================== DESIGN ====================
  {
    conceptTitle: 'Design Patterns for DSA Interviews',
    title: 'Design Patterns Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'An LRU Cache is typically implemented with:',
        options: [
          'Only a hash map',
          'Hash map + doubly linked list',
          'Only a linked list',
          'A binary search tree'
        ],
        correctAnswer: 'Hash map + doubly linked list',
        explanation: 'Hash map for O(1) lookup; linked list for O(1) reordering/eviction.'
      },
      {
        type: 'mcq',
        question: 'What time complexity does LRU Cache get for get and put?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctAnswer: 'O(1)',
        explanation: 'Hash map lookup + constant-time list move.'
      },
      {
        type: 'mcq',
        question: 'To implement a QUEUE using two stacks, where do you pop?',
        options: [
          'Always from stack1',
          'From stack2; if empty, transfer all from stack1',
          'From both simultaneously',
          'It cannot be done'
        ],
        correctAnswer: 'From stack2; if empty, transfer all from stack1',
        explanation: 'Reversing into stack2 restores FIFO order.'
      },
      {
        type: 'write_output',
        question: 'For "top K frequent elements", which combination works best?',
        codeSnippet: '# Choose the optimal data structures',
        language: 'python',
        correctAnswer: 'hash map + heap',
        explanation: 'Count with a hash map, then use a heap to extract top K.'
      },
      {
        type: 'write_output',
        question: 'When designing a data structure, what TWO things must you always consider?',
        correctAnswer: 'time and space complexity',
        explanation: 'Optimal design balances both.'
      }
    ]
  },

  // ==================== OTHER ====================
  {
    conceptTitle: 'Problem Solving Strategies',
    title: 'Problem Solving Quiz',
    questions: [
      {
        type: 'mcq',
        question: 'What does UMPIRE stand for (first step)?',
        options: [
          'Understand — read, clarify constraints',
          'Use memory — recall similar problems',
          'Make a plan — code immediately',
          'Iterate — rewrite until it works'
        ],
        correctAnswer: 'Understand — read, clarify constraints',
        explanation: 'First: fully understand the problem before any code.'
      },
      {
        type: 'mcq',
        question: 'Problem says "sorted array" + "find a pair". Which pattern matches?',
        options: ['Two pointers', 'Backtracking', 'Trie', 'Stack'],
        correctAnswer: 'Two pointers',
        explanation: 'Sorted + pair → opposite-end two pointers.'
      },
      {
        type: 'mcq',
        question: 'Problem asks "Kth largest element". Which pattern matches?',
        options: ['Heap', 'Linked list', 'Sliding window', 'Bit manipulation'],
        correctAnswer: 'Heap',
        explanation: 'A min-heap of size K tracks the K largest efficiently.'
      },
      {
        type: 'write_output',
        question: 'What should you ALWAYS do before optimizing?',
        correctAnswer: 'brute force first',
        explanation: 'Start correct, then improve — identify the bottleneck.'
      },
      {
        type: 'write_output',
        question: 'Which pattern fits "subarray/substring with a condition"?',
        correctAnswer: 'sliding window',
        explanation: 'Contiguous + condition → sliding window.'
      }
    ]
  }
];

module.exports = quizzes;
