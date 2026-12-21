---
id: leetcode-medium-37-recover-binary-search-tree
title: "Recover Binary Search Tree"
site: leetcode
level: medium
number: 37
topic: "Tree"
data_structure: "Binary search tree"
method: "Inorder finds the two wrong nodes"
time: "O(n)"
space: "O(h)"
---

# 37. Recover Binary Search Tree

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

Exactly two values in a BST were swapped by mistake. Fix the tree without changing its shape.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Binary search tree |
| Topic | Tree |
| Method | Inorder finds the two wrong nodes |
| Time | O(n) |
| Space | O(h) |

## Real-life example

Two fruit price labels were exchanged in a sorted shelf. Find the two and swap back.

## Picture

```text
inorder should rise:  1 2 3 4
found:                1 3 2 4    -> swap 3 and 2
```

## The idea

Inorder of a BST must increase. Remember the first and last nodes that break the order, then swap their values.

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

def recover(root):                      # root of the broken tree
    first = second = prev = None        # wrong nodes and previous node
    def walk(node):                     # inorder visit
        nonlocal first, second, prev    # change the outer variables
        if not node:                    # nothing here
            return                      # go back
        walk(node.left)                 # left side first
        if prev and prev.val > node.val:  # order is broken
            if not first:               # first break
                first = prev            # the bigger one is wrong
            second = node               # the smaller one is wrong
        prev = node                     # move forward
        walk(node.right)                # right side
    walk(root)                          # check the whole tree
    first.val, second.val = second.val, first.val  # swap them back
    return root                         # fixed tree

print(show_tree(recover(build_tree([1, 2]))))  # best case
print(show_tree(recover(build_tree([3, 1, 4, None, None, 2]))))  # average case
print(show_tree(recover(build_tree([4, 6, 2, 1, 3, 5, 7]))))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static TreeNode first, second, prev;               // wrong nodes and previous node
    static TreeNode recoverTree(TreeNode root) {       // root of the broken tree
        first = second = prev = null;                  // start fresh
        walk(root);                                    // check the whole tree
        int t = first.val; first.val = second.val; second.val = t; // swap them back
        return root;                                   // fixed tree
    }                                                 // end of this block
    static void walk(TreeNode node) {                  // inorder visit
        if (node == null) return;                      // go back
        walk(node.left);                               // left side first
        if (prev != null && prev.val > node.val) {     // order is broken
            if (first == null) first = prev;           // the bigger one is wrong
            second = node;                             // the smaller one is wrong
        }                                             // end of this block
        prev = node;                                   // move forward
        walk(node.right);                              // right side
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
        System.out.println(show(recoverTree(buildTree(new Integer[]{1, 2}))));  // best case
        System.out.println(show(recoverTree(buildTree(new Integer[]{3, 1, 4, null, null, 2}))));  // average case
        System.out.println(show(recoverTree(buildTree(new Integer[]{4, 6, 2, 1, 3, 5, 7}))));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): root = [3,1,4,null,null,2]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `first = second = prev = None` | wrong nodes and previous node | root = [3,1,4,null,null,2], first = null, prev = null, second = null |
| 2 | `def walk(node):` | inorder visit | - |
| 3 | `walk(root)` | check the whole tree | first = [3,1,4,null,null,2], prev = [4,2], second = [2] |
| 4 | `if not node:` | nothing here | node = [3,1,4,null,null,2], first = null, prev = null, second = null |
| 5 | `walk(node.left)` | left side first | prev = [1] |
| 6 | `if not node:` | nothing here | node = [1], prev = null |
| 7 | `walk(node.left)` | left side first | - |
| 8 | `if not node:` | nothing here | node = null |
| 9 | `return` | go back | - |
| 10 | `if prev and prev.val > node.val:` | order is broken | node = [1] |
| 11 | `prev = node` | move forward | prev = [1] |
| 12 | `walk(node.right)` | right side | - |
| 13 | `if not node:` | nothing here | node = null |
| 14 | `return` | go back | - |
| 15 | `if prev and prev.val > node.val:` | order is broken | node = [3,1,4,null,null,2] |
| 16 | `prev = node` | move forward | prev = [3,1,4,null,null,2] |
| 17 | `walk(node.right)` | right side | first = [3,1,4,null,null,2], prev = [4,2], second = [2] |
| 18 | `if not node:` | nothing here | node = [4,2], first = null, prev = [3,1,4,null,null,2], second = null |
| 19 | `walk(node.left)` | left side first | first = [3,1,4,null,null,2], prev = [2], second = [2] |
| 20 | `if not node:` | nothing here | node = [2], first = null, prev = [3,1,4,null,null,2], second = null |
| 21 | `walk(node.left)` | left side first | - |
| 22 | `if not node:` | nothing here | node = null |
| 23 | `return` | go back | - |
| 24 | `if prev and prev.val > node.val:` | order is broken | node = [2] |
| 25 | `if not first:` | first break | - |
| 26 | `first = prev` | the bigger one is wrong | first = [3,1,4,null,null,2] |
| 27 | `second = node` | the smaller one is wrong | second = [2] |
| 28 | `prev = node` | move forward | prev = [2] |
| 29 | `walk(node.right)` | right side | - |
| 30 | `if not node:` | nothing here | node = null |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[2,1,4,null,null,3]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| root | tree | `3, 1, 4, null, null, 2` |

**Rule:** A search tree where exactly two values are swapped.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | root = [1,2] | [2,1] | Two nodes | O(n) |
| Average | root = [3,1,4,null,null,2] | [2,1,4,null,null,3] | Swapped nodes far apart | O(n) |
| Worst | root = [4,6,2,1,3,5,7] | [4,2,6,1,3,5,7] | Larger tree, all nodes visited | O(n) |

## Hints and notes

- **Use it when:** a sorted structure has two items exchanged
- **Clue words:** recover BST, two swapped
- **Do not use it when:** many values are wrong; sort all values
- **Common mistake:** keeping only the first break
- **Remember:** "Bigger first, smaller last"
