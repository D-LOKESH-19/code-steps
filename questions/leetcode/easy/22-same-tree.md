---
id: leetcode-easy-22-same-tree
title: "Same Tree"
site: leetcode
level: easy
number: 22
topic: "Tree"
data_structure: "Two binary trees"
method: "Compare node by node"
time: "O(n)"
space: "O(h)"
---

# 22. Same Tree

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

Return true if two trees have the same shape and the same values.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Two binary trees |
| Topic | Tree |
| Method | Compare node by node |
| Time | O(n) |
| Space | O(h) |

## Real-life example

Two fruit baskets arranged in layers: compare each place one by one.

## Picture

```text
   1        1
  / \      / \
 2   3    2   3    same
```

## The idea

Both empty is same. One empty is different. Otherwise values must match and both sides must match.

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

def same_tree(p, q):                      # two roots
    if p is None or q is None:            # at least one is empty
        return p is q                     # both must be empty
    if p.val != q.val:                    # values differ
        return False                      # not the same
    return same_tree(p.left, q.left) and same_tree(p.right, q.right)  # check both sides

print(same_tree(build_tree([1]), build_tree([2])))  # best case
print(same_tree(build_tree([1, 2, 3]), build_tree([1, 2, 3])))  # average case
print(same_tree(build_tree([1, 2, 3, 4, 5, 6, 7]), build_tree([1, 2, 3, 4, 5, 6, 7])))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean sameTree(TreeNode p, TreeNode q) {     // two roots
        if (p == null || q == null) return p == q;        // both must be empty
        if (p.val != q.val) return false;                 // not the same
        return sameTree(p.left, q.left) && sameTree(p.right, q.right); // check both sides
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
        System.out.println(show(sameTree(buildTree(new Integer[]{1}), buildTree(new Integer[]{2}))));  // best case
        System.out.println(show(sameTree(buildTree(new Integer[]{1, 2, 3}), buildTree(new Integer[]{1, 2, 3}))));  // average case
        System.out.println(show(sameTree(buildTree(new Integer[]{1, 2, 3, 4, 5, 6, 7}), buildTree(new Integer[]{1, 2, 3, 4, 5, 6, 7}))));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): p = [1,2,3], q = [1,2,3]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `if p is None or q is None:` | at least one is empty | p = [1,2,3], q = [1,2,3] |
| 2 | `if p.val != q.val:` | values differ | - |
| 3 | `return same_tree(p.left, q.left) and same_tree(p.right, q.right)` | check both sides | - |
| 4 | `if p is None or q is None:` | at least one is empty | p = [2], q = [2] |
| 5 | `if p.val != q.val:` | values differ | - |
| 6 | `return same_tree(p.left, q.left) and same_tree(p.right, q.right)` | check both sides | - |
| 7 | `if p is None or q is None:` | at least one is empty | p = null, q = null |
| 8 | `return p is q` | both must be empty | - |
| 9 | `if p is None or q is None:` | at least one is empty | - |
| 10 | `return p is q` | both must be empty | - |
| 11 | `if p is None or q is None:` | at least one is empty | p = [3], q = [3] |
| 12 | `if p.val != q.val:` | values differ | - |
| 13 | `return same_tree(p.left, q.left) and same_tree(p.right, q.right)` | check both sides | - |
| 14 | `if p is None or q is None:` | at least one is empty | p = null, q = null |
| 15 | `return p is q` | both must be empty | - |
| 16 | `if p is None or q is None:` | at least one is empty | - |
| 17 | `return p is q` | both must be empty | - |

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| p | tree | `1, 2, 3` |
| q | tree | `1, 2, 3` |

**Rule:** Level order, use null for a missing child. Example: 3, 9, 20, null, null, 15, 7

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | p = [1], q = [2] | false | Roots differ | O(1) |
| Average | p = [1,2,3], q = [1,2,3] | true | Equal trees | O(n) |
| Worst | p = [1,2,3,4,5,6,7], q = [1,2,3,4,5,6,7] | true | Larger equal trees, every node is checked | O(n) |

## Hints and notes

- **Use it when:** two structures must match exactly
- **Clue words:** identical, same tree
- **Do not use it when:** only the set of values matters
- **Common mistake:** checking values before checking for empty
- **Remember:** "Both empty, or both same"
