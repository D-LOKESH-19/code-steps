---
id: hackerrank-easy-14-compare-bsts-for-equal-values-but-different-structure
title: "Compare BSTs for Equal Values but Different Structure"
site: hackerrank
level: easy
number: 14
topic: "Tree"
data_structure: "Binary search tree"
method: "Compare sorted values, then shapes"
time: "O(n)"
space: "O(n)"
---

# 14. Compare BSTs for Equal Values but Different Structure

HackerRank · Easy

> **Assumed version.** The original HackerRank statement was not available. Check it against your link, especially the input and output format.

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

### 4. if / else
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

Given two binary search trees, return true if they hold **the same values** but their **shapes are different**.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Binary search tree |
| Topic | Tree |
| Method | Compare sorted values, then shapes |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Two baskets have the same fruits, but the fruits are arranged differently.

## Picture

```text
    2            1
   / \            \
  1   3            2
                    \
                     3     same values, different shape
```

## The idea

Inorder walk of a BST gives values in sorted order, so equal lists mean equal values. Then check whether the shapes match.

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

def same_values_diff_shape(a, b):          # roots of two trees
    def values(n):                         # sorted values of a tree
        return values(n.left) + [n.val] + values(n.right) if n else []  # left, me, right
    def same(x, y):                        # are shape and values equal?
        if x is None or y is None:         # one side ended
            return x is y                  # both must end together
        return x.val == y.val and same(x.left, y.left) and same(x.right, y.right)  # check all
    return values(a) == values(b) and not same(a, b)  # equal values but not identical

print(same_values_diff_shape(build_tree([1]), build_tree([1])))  # best case
print(same_values_diff_shape(build_tree([2, 1, 3]), build_tree([1, None, 2, None, 3])))  # average case
print(same_values_diff_shape(build_tree([4, 2, 6, 1, 3, 5, 7]), build_tree([4, 2, 6, 1, 3, 5, 7])))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean sameValuesDiffShape(TreeNode a, TreeNode b) {   // roots of two trees
        List<Integer> x = new ArrayList<>(), y = new ArrayList<>(); // values of each tree
        values(a, x); values(b, y);                        // fill sorted values
        return x.equals(y) && !same(a, b);                 // equal values but not identical
    }                                                 // end of this block
    static void values(TreeNode n, List<Integer> out) {    // sorted values of a tree
        if (n == null) return;                             // nothing here
        values(n.left, out); out.add(n.val); values(n.right, out); // left, me, right
    }                                                 // end of this block
    static boolean same(TreeNode x, TreeNode y) {          // are shape and values equal?
        if (x == null || y == null) return x == y;         // both must end together
        return x.val == y.val && same(x.left, y.left) && same(x.right, y.right); // check all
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
        System.out.println(show(sameValuesDiffShape(buildTree(new Integer[]{1}), buildTree(new Integer[]{1}))));  // best case
        System.out.println(show(sameValuesDiffShape(buildTree(new Integer[]{2, 1, 3}), buildTree(new Integer[]{1, null, 2, null, 3}))));  // average case
        System.out.println(show(sameValuesDiffShape(buildTree(new Integer[]{4, 2, 6, 1, 3, 5, 7}), buildTree(new Integer[]{4, 2, 6, 1, 3, 5, 7}))));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): a = [2,1,3], b = [1,null,2,null,3]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `def values(n):` | sorted values of a tree | a = [2,1,3], b = [1,null,2,null,3] |
| 2 | `def same(x, y):` | are shape and values equal? | - |
| 3 | `return values(a) == values(b) and not same(a, b)` | equal values but not identical | - |
| 4 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | n = [2,1,3] |
| 5 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | n = [1] |
| 6 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | n = null |
| 7 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | - |
| 8 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | n = [3] |
| 9 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | n = null |
| 10 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | - |
| 11 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | n = [1,null,2,null,3] |
| 12 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | n = null |
| 13 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | n = [2,null,3] |
| 14 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | n = null |
| 15 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | n = [3] |
| 16 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | n = null |
| 17 | `return values(n.left) + [n.val] + values(n.right) if n else []` | left, me, right | - |
| 18 | `if x is None or y is None:` | one side ended | x = [2,1,3], y = [1,null,2,null,3] |
| 19 | `return x.val == y.val and same(x.left, y.left) and same(x.right, y.right)` | check all | - |

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| a | tree | `2, 1, 3` |
| b | tree | `1, null, 2, null, 3` |

**Rule:** Both must be binary search trees.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | a = [1], b = [1] | false | Single equal nodes: identical, so false | O(1) |
| Average | a = [2,1,3], b = [1,null,2,null,3] | true | Same values, other shape | O(n) |
| Worst | a = [4,2,6,1,3,5,7], b = [4,2,6,1,3,5,7] | false | Identical big trees: every node is compared | O(n) |

## Hints and notes

- **Use it when:** you must compare content and shape of trees
- **Clue words:** same values, different structure
- **Do not use it when:** the trees are not BSTs; sort the value lists first
- **Common mistake:** comparing only level order values without null places
- **Remember:** "Inorder of a BST is sorted"
