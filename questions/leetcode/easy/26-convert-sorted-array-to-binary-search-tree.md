---
id: leetcode-easy-26-convert-sorted-array-to-binary-search-tree
title: "Convert Sorted Array to Binary Search Tree"
site: leetcode
level: easy
number: 26
topic: "Divide and conquer"
data_structure: "Array to tree"
method: "Middle becomes the root"
time: "O(n)"
space: "O(log n)"
---

# 26. Convert Sorted Array to Binary Search Tree

LeetCode · Easy

## Before we start

The tools used in this question.

### 1. Function (method in Java)
- **What:** A named set of steps, like a juice machine: fruit goes in, juice comes out.
- **Why:** Write the steps once and use them many times.

**Python**
```python
def add(a, b):          # define: name and inputs
    return a + b        # send the answer back
print(add(2, 3))        # call it: shows 5
```
**Java**
```java
static int add(int a, int b) {  // return type, name, inputs
    return a + b;               // send the answer back
}
System.out.println(add(2, 3));  // call it inside main: shows 5
```

### 2. Parameter, argument and return
- **What:** A parameter is the empty basket in the function (a, b). An argument is the real fruit you put in (2, 3).
- **Why:** So one function can work on any data. `return` gives the result back.

**Python**
```python
def double(n):          # n is the parameter
    return n * 2        # give back the result
x = double(5)           # 5 is the argument, x is 10
```
**Java**
```java
static int twice(int n) {  // n is the parameter
    return n * 2;          // give back the result
}
int x = twice(5);          // 5 is the argument, x is 10
```

### 3. Array (list in Python)
- **What:** Boxes in a line under one name. Positions (index) start at 0.
- **Why:** To keep many values together, like fruits in a row.

**Python**
```python
a = [10, 20, 30]        # make a list
print(a[0])             # first box: 10
```
**Java**
```java
int[] a = {10, 20, 30};        // make an array
System.out.println(a[0]);      // first box: 10
```

### 4. Length of a list or text
- **What:** Tells how many items there are.
- **Why:** To know where to stop.

**Python**
```python
print(len([4, 5, 6]))   # 3
```
**Java**
```java
int[] a = {4, 5, 6};
System.out.println(a.length);        // arrays: no brackets
System.out.println("hi".length());   // text: with brackets
```

### 5. if / else
- **What:** Choose a path. If the apple is red eat it, else keep it.
- **Why:** So the program can take decisions.

**Python**
```python
if 5 > 3:               # test a condition
    print('yes')        # runs when true
else:                   # otherwise
    print('no')
```
**Java**
```java
if (5 > 3) {                          // test a condition
    System.out.println("yes");        // runs when true
} else {                              // otherwise
    System.out.println("no");
}
```

### 6. Binary tree
- **What:** A family tree where each node has at most two children: left and right. The top is the root.
- **Why:** For data with levels, and fast searching when arranged as a BST (small left, big right).

**Python**
```python
class Node:
    def __init__(self, val):  # make a node
        self.val = val        # its value
        self.left = None      # left child
        self.right = None     # right child
```
**Java**
```java
class Node {
    int val;            // value
    Node left, right;   // two children
    Node(int v) { val = v; }
}
```

### 7. Recursion
- **What:** A function that calls itself on a smaller part, like opening a box inside a box.
- **Why:** Big problem = same small problem again. It must have a stop rule (base case).

**Python**
```python
def count(n):
    if n == 0:           # stop rule
        return 0
    return 1 + count(n - 1)  # call itself
```
**Java**
```java
static int count(int n) {
    if (n == 0) return 0;       // stop rule
    return 1 + count(n - 1);    // call itself
}
```

## The question

Turn a sorted array into a **height balanced** binary search tree.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array to tree |
| Topic | Divide and conquer |
| Method | Middle becomes the root |
| Time | O(n) |
| Space | O(log n) |

## Real-life example

From fruits sorted by size, pick the middle one as leader; smaller ones go left, bigger ones right.

## Picture

```text
[-10, -3, 0, 5, 9]
          0
        /   \
     -10     5
        \     \
        -3     9
```

## The idea

Choosing the middle keeps both sides nearly equal. Repeat for each half.

## Code

### Python
```python
class TreeNode:                                  # one node of a tree
    def __init__(self, val=0, left=None, right=None):  # make a node
        self.val, self.left, self.right = val, left, right  # value and children
def build_tree(a):                               # build a tree level by level
    nodes = [None if v is None else TreeNode(v) for v in a]  # make all nodes
    kids = nodes[::-1]                           # nodes still needing a parent
    root = kids.pop() if kids else None          # first value is the root
    for n in nodes:                              # visit parents in order
        if n:                                    # skip empty spots
            if kids: n.left = kids.pop()         # next one is the left child
            if kids: n.right = kids.pop()        # next one is the right child
    return root                                  # give back the root
def show_tree(r):                                # tree as level order list
    out, q = [], [r]                             # answer and waiting nodes
    for n in q:                                  # q grows while we read it
        out.append(n.val if n else None)         # save the value
        if n: q += [n.left, n.right]             # queue the children
    while out and out[-1] is None: out.pop()     # trim empty tail
    return out                                   # give the list

def to_bst(nums):                           # sorted array
    def build(low, high):                   # tree from this part
        if low > high:                      # empty part
            return None                     # no node
        mid = (low + high) // 2             # middle item
        node = TreeNode(nums[mid])          # it becomes the root
        node.left = build(low, mid - 1)     # smaller items on the left
        node.right = build(mid + 1, high)   # bigger items on the right
        return node                         # give this subtree
    return build(0, len(nums) - 1)          # use the whole array

print(show_tree(to_bst([1])))  # best case
print(show_tree(to_bst([-10, -3, 0, 5, 9])))  # average case
print(show_tree(to_bst([1, 2, 3, 4, 5, 6, 7, 8, 9])))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static TreeNode sortedArrayToBST(int[] nums) {           // sorted array
        return build(nums, 0, nums.length - 1);              // use the whole array
    }                                                 // end of this block
    static TreeNode build(int[] nums, int low, int high) {   // tree from this part
        if (low > high) return null;                         // no node
        int mid = (low + high) / 2;                          // middle item
        TreeNode node = new TreeNode(nums[mid]);             // it becomes the root
        node.left = build(nums, low, mid - 1);               // smaller items on the left
        node.right = build(nums, mid + 1, high);             // bigger items on the right
        return node;                                         // give this subtree
    }                                                 // end of this block

    static class TreeNode {                              // one node of a tree
        int val; TreeNode left, right;                   // value and two children
        TreeNode(int v) { val = v; }                     // make a node
    }
    static TreeNode buildTree(Integer[] a) {             // build a tree level by level
        if (a.length == 0 || a[0] == null) return null;  // empty tree
        TreeNode root = new TreeNode(a[0]);              // first value is the root
        Queue<TreeNode> q = new LinkedList<>(); q.add(root); // nodes waiting for children
        for (int i = 1; i < a.length && !q.isEmpty(); ) { // go through the values
            TreeNode n = q.poll();                       // next parent
            if (a[i] != null) { n.left = new TreeNode(a[i]); q.add(n.left); }   // left child
            i++;                                         // next value
            if (i < a.length && a[i] != null) { n.right = new TreeNode(a[i]); q.add(n.right); } // right child
            i++;                                         // next value
        }
        return root;                                     // give back the root
    }
    static String show(TreeNode r) {                     // tree as level order text
        List<String> o = new ArrayList<>();              // collect values
        Queue<TreeNode> q = new LinkedList<>(); q.add(r); // start at the root
        while (!q.isEmpty()) {                           // visit level by level
            TreeNode n = q.poll();                       // next node
            if (n == null) { o.add("null"); continue; }  // empty child
            o.add("" + n.val); q.add(n.left); q.add(n.right); // save value, queue children
        }
        while (!o.isEmpty() && o.get(o.size() - 1).equals("null")) o.remove(o.size() - 1); // trim
        return "[" + String.join(",", o) + "]";          // join with commas
    }

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(sortedArrayToBST(new int[]{1})));  // best case
        System.out.println(show(sortedArrayToBST(new int[]{-10, -3, 0, 5, 9})));  // average case
        System.out.println(show(sortedArrayToBST(new int[]{1, 2, 3, 4, 5, 6, 7, 8, 9})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [-10,-3,0,5,9]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `def build(low, high):` | tree from this part | nums = [-10,-3,0,5,9] |
| 2 | `return build(0, len(nums) - 1)` | use the whole array | - |
| 3 | `if low > high:` | empty part | low = 0, high = 4, nums = [-10,-3,0,5,9] |
| 4 | `mid = (low + high) // 2` | middle item | mid = 2 |
| 5 | `node = TreeNode(nums[mid])` | it becomes the root | node = [0] |
| 6 | `node.left = build(low, mid - 1)` | smaller items on the left | node = [0,-10,null,null,-3] |
| 7 | `if low > high:` | empty part | high = 1 |
| 8 | `mid = (low + high) // 2` | middle item | mid = 0 |
| 9 | `node = TreeNode(nums[mid])` | it becomes the root | node = [-10] |
| 10 | `node.left = build(low, mid - 1)` | smaller items on the left | - |
| 11 | `if low > high:` | empty part | high = -1 |
| 12 | `return None` | no node | - |
| 13 | `node.right = build(mid + 1, high)` | bigger items on the right | high = 1, mid = 0, node = [-10,null,-3] |
| 14 | `if low > high:` | empty part | low = 1 |
| 15 | `mid = (low + high) // 2` | middle item | mid = 1 |
| 16 | `node = TreeNode(nums[mid])` | it becomes the root | node = [-3] |
| 17 | `node.left = build(low, mid - 1)` | smaller items on the left | - |
| 18 | `if low > high:` | empty part | high = 0 |
| 19 | `return None` | no node | - |
| 20 | `node.right = build(mid + 1, high)` | bigger items on the right | high = 1, mid = 1, node = [-3] |
| 21 | `if low > high:` | empty part | low = 2 |
| 22 | `return None` | no node | - |
| 23 | `return node` | give this subtree | low = 1, mid = 1, node = [-3] |
| 24 | `return node` | give this subtree | low = 0, mid = 0, node = [-10,null,-3] |
| 25 | `node.right = build(mid + 1, high)` | bigger items on the right | high = 4, mid = 2, node = [0,-10,5,null,-3,null,9] |
| 26 | `if low > high:` | empty part | low = 3 |
| 27 | `mid = (low + high) // 2` | middle item | mid = 3 |
| 28 | `node = TreeNode(nums[mid])` | it becomes the root | node = [5] |
| 29 | `node.left = build(low, mid - 1)` | smaller items on the left | - |
| 30 | `if low > high:` | empty part | high = 2 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[0,-10,5,null,-3,null,9]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `-10, -3, 0, 5, 9` |

**Rule:** Sorted numbers, no repeats, at least one.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [1] | [1] | One item | O(1) |
| Average | nums = [-10,-3,0,5,9] | [0,-10,5,null,-3,null,9] | Five items | O(n) |
| Worst | nums = [1,2,3,4,5,6,7,8,9] | [5,2,7,1,3,6,8,null,null,null,4,null,null,null,9] | More items, each becomes one node | O(n) |

## Hints and notes

- **Use it when:** you must build a balanced BST from sorted data
- **Clue words:** sorted array, height balanced
- **Do not use it when:** the data is unsorted
- **Common mistake:** adding items one by one, which makes a chain
- **Remember:** "Middle is the boss"
