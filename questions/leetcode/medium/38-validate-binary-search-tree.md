---
id: leetcode-medium-38-validate-binary-search-tree
title: "Validate Binary Search Tree"
site: leetcode
level: medium
number: 38
topic: "Tree"
data_structure: "Binary search tree"
method: "Each node has a low and high limit"
time: "O(n)"
space: "O(h)"
---

# 38. Validate Binary Search Tree

LeetCode · Medium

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

### 4. Binary tree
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

### 5. Recursion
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

Is this tree a valid BST? Every value on the left must be smaller, every value on the right bigger.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Binary search tree |
| Topic | Tree |
| Method | Each node has a low and high limit |
| Time | O(n) |
| Space | O(h) |

## Real-life example

A sorted fruit shelf: everything on the left must be cheaper, on the right costlier.

## Picture

```text
      5
     / \
    1   6        3 is in the right side of 5
       / \       but 3 < 5  -> not a BST
      3   7
```

## The idea

Pass down an allowed range. Going left lowers the upper limit, going right raises the lower limit.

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

def is_bst(root):                           # root of the tree
    def check(node, low, high):             # value must be between low and high
        if node is None:                    # empty is fine
            return True                     # valid
        if not (low < node.val < high):     # out of range
            return False                    # not a BST
        return check(node.left, low, node.val) and check(node.right, node.val, high)  # tighter limits
    return check(root, float("-inf"), float("inf"))  # no limits at the top

print(is_bst(build_tree([1, 1])))  # best case
print(is_bst(build_tree([5, 1, 6, None, None, 3, 7])))  # average case
print(is_bst(build_tree([4, 2, 6, 1, 3, 5, 7])))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean isValidBST(TreeNode root) {             // root of the tree
        return check(root, Long.MIN_VALUE, Long.MAX_VALUE); // no limits at the top
    }                                                 // end of this block
    static boolean check(TreeNode node, long low, long high) { // value must be between low and high
        if (node == null) return true;                     // empty is fine
        if (node.val <= low || node.val >= high) return false; // not a BST
        return check(node.left, low, node.val) && check(node.right, node.val, high); // tighter limits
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
        System.out.println(show(isValidBST(buildTree(new Integer[]{1, 1}))));  // best case
        System.out.println(show(isValidBST(buildTree(new Integer[]{5, 1, 6, null, null, 3, 7}))));  // average case
        System.out.println(show(isValidBST(buildTree(new Integer[]{4, 2, 6, 1, 3, 5, 7}))));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): root = [5,1,6,null,null,3,7]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `def check(node, low, high):` | value must be between low and high | root = [5,1,6,null,null,3,7] |
| 2 | `return check(root, float("-inf"), float("inf"))` | no limits at the top | - |
| 3 | `if node is None:` | empty is fine | node = [5,1,6,null,null,3,7], low = '-infinity', high = 'infinity' |
| 4 | `if not (low < node.val < high):` | out of range | - |
| 5 | `return check(node.left, low, node.val) and check(node.right, node.val, high)` | tighter limits | - |
| 6 | `if node is None:` | empty is fine | node = [1], high = 5 |
| 7 | `if not (low < node.val < high):` | out of range | - |
| 8 | `return check(node.left, low, node.val) and check(node.right, node.val, high)` | tighter limits | - |
| 9 | `if node is None:` | empty is fine | node = null, high = 1 |
| 10 | `return True` | valid | - |
| 11 | `if node is None:` | empty is fine | low = 1, high = 5 |
| 12 | `return True` | valid | - |
| 13 | `if node is None:` | empty is fine | node = [6,3,7], low = 5, high = 'infinity' |
| 14 | `if not (low < node.val < high):` | out of range | - |
| 15 | `return check(node.left, low, node.val) and check(node.right, node.val, high)` | tighter limits | - |
| 16 | `if node is None:` | empty is fine | node = [3], high = 6 |
| 17 | `if not (low < node.val < high):` | out of range | - |
| 18 | `return False` | not a BST | - |

**Answer:** `false`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| root | tree | `5, 1, 6, null, null, 3, 7` |

**Rule:** Level order, use null for a missing child. Example: 3, 9, 20, null, null, 15, 7

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | root = [1,1] | false | Fails at the first child | O(1) |
| Average | root = [5,1,6,null,null,3,7] | false | Hidden mistake deeper down | O(n) |
| Worst | root = [4,2,6,1,3,5,7] | true | A valid tree, every node is checked | O(n) |

## Hints and notes

- **Use it when:** you must check BST rules
- **Clue words:** validate, is it a BST
- **Do not use it when:** you only need the tree to be a heap
- **Common mistake:** checking only the direct children
- **Remember:** "Every node lives in a range"
