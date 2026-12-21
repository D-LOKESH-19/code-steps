---
id: leetcode-easy-25-maximum-depth-of-binary-tree
title: "Maximum Depth of Binary Tree"
site: leetcode
level: easy
number: 25
topic: "Tree"
data_structure: "Binary tree"
method: "1 + deeper child"
time: "O(n)"
space: "O(h)"
---

# 25. Maximum Depth of Binary Tree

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

### 3. if / else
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

### 4. min() and max()
- **What:** Gives the smaller or the bigger value.
- **Why:** To keep the best answer found so far.

**Python**
```python
max(4, 9)               # 9
min([4, 9, 1])          # 1
```
**Java**
```java
Math.max(4, 9);        // 9
Math.min(4, 9);        // 4
```

### 5. Binary tree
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

### 6. Recursion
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

Return the number of **nodes** on the longest path from the root to a leaf.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Binary tree |
| Topic | Tree |
| Method | 1 + deeper child |
| Time | O(n) |
| Space | O(h) |

## Real-life example

How many generations are in a family tree?

## Picture

```text
      3
     / \
    9  20        depth = 3
      /  \
     15   7
```

## The idea

Depth of a node is 1 plus the bigger depth of its two children. Empty is 0.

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

def max_depth(root):                # root of the tree
    if root is None:                # no node
        return 0                    # depth is zero
    left = max_depth(root.left)     # depth of left side
    right = max_depth(root.right)   # depth of right side
    return 1 + max(left, right)     # count this node too

print(max_depth(build_tree([])))  # best case
print(max_depth(build_tree([3, 9, 20, None, None, 15, 7])))  # average case
print(max_depth(build_tree([1, None, 2, None, 3, None, 4])))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int maxDepth(TreeNode root) {       // root of the tree
        if (root == null) return 0;            // depth is zero
        int left = maxDepth(root.left);        // depth of left side
        int right = maxDepth(root.right);      // depth of right side
        return 1 + Math.max(left, right);      // count this node too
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
        System.out.println(show(maxDepth(buildTree(new Integer[]{}))));  // best case
        System.out.println(show(maxDepth(buildTree(new Integer[]{3, 9, 20, null, null, 15, 7}))));  // average case
        System.out.println(show(maxDepth(buildTree(new Integer[]{1, null, 2, null, 3, null, 4}))));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): root = [3,9,20,null,null,15,7]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `if root is None:` | no node | root = [3,9,20,null,null,15,7] |
| 2 | `left = max_depth(root.left)` | depth of left side | left = 1 |
| 3 | `if root is None:` | no node | root = [9] |
| 4 | `left = max_depth(root.left)` | depth of left side | left = 0 |
| 5 | `if root is None:` | no node | root = null |
| 6 | `return 0` | depth is zero | - |
| 7 | `right = max_depth(root.right)` | depth of right side | root = [9], left = 0, right = 0 |
| 8 | `if root is None:` | no node | root = null |
| 9 | `return 0` | depth is zero | - |
| 10 | `return 1 + max(left, right)` | count this node too | root = [9], left = 0, right = 0 |
| 11 | `right = max_depth(root.right)` | depth of right side | root = [3,9,20,null,null,15,7], left = 1, right = 2 |
| 12 | `if root is None:` | no node | root = [20,15,7] |
| 13 | `left = max_depth(root.left)` | depth of left side | left = 1 |
| 14 | `if root is None:` | no node | root = [15] |
| 15 | `left = max_depth(root.left)` | depth of left side | left = 0 |
| 16 | `if root is None:` | no node | root = null |
| 17 | `return 0` | depth is zero | - |
| 18 | `right = max_depth(root.right)` | depth of right side | root = [15], left = 0, right = 0 |
| 19 | `if root is None:` | no node | root = null |
| 20 | `return 0` | depth is zero | - |
| 21 | `return 1 + max(left, right)` | count this node too | root = [15], left = 0, right = 0 |
| 22 | `right = max_depth(root.right)` | depth of right side | root = [20,15,7], left = 1, right = 1 |
| 23 | `if root is None:` | no node | root = [7] |
| 24 | `left = max_depth(root.left)` | depth of left side | left = 0 |
| 25 | `if root is None:` | no node | root = null |
| 26 | `return 0` | depth is zero | - |
| 27 | `right = max_depth(root.right)` | depth of right side | root = [7], left = 0, right = 0 |
| 28 | `if root is None:` | no node | root = null |
| 29 | `return 0` | depth is zero | - |
| 30 | `return 1 + max(left, right)` | count this node too | root = [7], left = 0, right = 0 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `3`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| root | tree | `3, 9, 20, null, null, 15, 7` |

**Rule:** Level order, use null for a missing child. Example: 3, 9, 20, null, null, 15, 7

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | root = [] | 0 | Empty tree | O(1) |
| Average | root = [3,9,20,null,null,15,7] | 3 | Three levels | O(n) |
| Worst | root = [1,null,2,null,3,null,4] | 4 | A chain, deepest recursion | O(n) |

## Hints and notes

- **Use it when:** you need how deep a tree goes
- **Clue words:** maximum depth, height in nodes
- **Do not use it when:** you need the shortest path to a leaf
- **Common mistake:** returning -1 for empty (that counts edges)
- **Remember:** "Me plus my deeper child"
