---
id: leetcode-medium-39-flatten-binary-tree-to-linked-list
title: "Flatten Binary Tree to Linked List"
site: leetcode
level: medium
number: 39
topic: "Tree"
data_structure: "Binary tree"
method: "Move left side between node and right"
time: "O(n)"
space: "O(1)"
---

# 39. Flatten Binary Tree to Linked List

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

### 4. while loop
- **What:** Repeats as long as something is true. Keep eating while apples are left.
- **Why:** When we do not know the number of turns before starting.

**Python**
```python
n = 3
while n > 0:            # repeat while true
    n -= 1              # make n smaller by 1
```
**Java**
```java
int n = 3;
while (n > 0) {        // repeat while true
    n--;               // make n smaller by 1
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

## The question

Change the tree into a chain using right pointers, in preorder order.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Binary tree |
| Topic | Tree |
| Method | Move left side between node and right |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Straighten a branching mango garland into a single string.

## Picture

```text
    1            1
   / \            \
  2   5     ->     2
 / \   \            \
3   4   6            3 -> 4 -> 5 -> 6
```

## The idea

If a node has a left side, find its last right node, attach the old right side there, and move the left side to the right.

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

def flatten(root):                        # root of the tree
    node = root                           # walk from the root
    while node:                           # until the chain ends
        if node.left:                     # there is a left side
            last = node.left              # find its rightmost node
            while last.right:             # keep going right
                last = last.right         # move
            last.right = node.right       # hang the old right side there
            node.right = node.left        # move left side to right
            node.left = None              # no left child now
        node = node.right                 # next in the chain
    return root                           # flattened tree

print(show_tree(flatten(build_tree([]))))  # best case
print(show_tree(flatten(build_tree([1, 2, 5, 3, 4, None, 6]))))  # average case
print(show_tree(flatten(build_tree([1, 2, 3, 4, 5, 6, 7]))))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static TreeNode flatten(TreeNode root) {          // root of the tree
        TreeNode node = root;                         // walk from the root
        while (node != null) {                        // until the chain ends
            if (node.left != null) {                  // there is a left side
                TreeNode last = node.left;            // find its rightmost node
                while (last.right != null) last = last.right; // keep going right
                last.right = node.right;              // hang the old right side there
                node.right = node.left;               // move left side to right
                node.left = null;                     // no left child now
            }                                         // end of this block
            node = node.right;                        // next in the chain
        }                                             // end of this block
        return root;                                  // flattened tree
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
        System.out.println(show(flatten(buildTree(new Integer[]{}))));  // best case
        System.out.println(show(flatten(buildTree(new Integer[]{1, 2, 5, 3, 4, null, 6}))));  // average case
        System.out.println(show(flatten(buildTree(new Integer[]{1, 2, 3, 4, 5, 6, 7}))));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): root = [1,2,5,3,4,null,6]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `node = root` | walk from the root | root = [1,2,5,3,4,null,6], node = [1,2,5,3,4,null,6] |
| 2 | `while node:` | until the chain ends | - |
| 3 | `if node.left:` | there is a left side | - |
| 4 | `last = node.left` | find its rightmost node | last = [2,3,4] |
| 5 | `while last.right:` | keep going right | - |
| 6 | `last = last.right` | move | last = [4] |
| 7 | `while last.right:` | keep going right | - |
| 8 | `last.right = node.right` | hang the old right side there | root = [1,2,5,3,4,null,6,null,null,null,5,nu..., node = [1,2,5,3,4,null,6,null,null,null,5,nu..., last = [4,null,5,null,6] |
| 9 | `node.right = node.left` | move left side to right | root = [1,2,2,3,4,3,4,null,null,null,5,null,..., node = [1,2,2,3,4,3,4,null,null,null,5,null,... |
| 10 | `node.left = None` | no left child now | root = [1,null,2,3,4,null,null,null,5,null,6], node = [1,null,2,3,4,null,null,null,5,null,6] |
| 11 | `node = node.right` | next in the chain | node = [2,3,4,null,null,null,5,null,6] |
| 12 | `while node:` | until the chain ends | - |
| 13 | `if node.left:` | there is a left side | - |
| 14 | `last = node.left` | find its rightmost node | last = [3] |
| 15 | `while last.right:` | keep going right | - |
| 16 | `last.right = node.right` | hang the old right side there | root = [1,null,2,3,4,null,4,null,5,null,5,nu..., node = [2,3,4,null,4,null,5,null,5,null,6,nu..., last = [3,null,4,null,5,null,6] |
| 17 | `node.right = node.left` | move left side to right | root = [1,null,2,3,3,null,4,null,4,null,5,nu..., node = [2,3,3,null,4,null,4,null,5,null,5,nu... |
| 18 | `node.left = None` | no left child now | root = [1,null,2,null,3,null,4,null,5,null,6], node = [2,null,3,null,4,null,5,null,6] |
| 19 | `node = node.right` | next in the chain | node = [3,null,4,null,5,null,6] |
| 20 | `while node:` | until the chain ends | - |
| 21 | `if node.left:` | there is a left side | - |
| 22 | `node = node.right` | next in the chain | node = [4,null,5,null,6] |
| 23 | `while node:` | until the chain ends | - |
| 24 | `if node.left:` | there is a left side | - |
| 25 | `node = node.right` | next in the chain | node = [5,null,6] |
| 26 | `while node:` | until the chain ends | - |
| 27 | `if node.left:` | there is a left side | - |
| 28 | `node = node.right` | next in the chain | node = [6] |
| 29 | `while node:` | until the chain ends | - |
| 30 | `if node.left:` | there is a left side | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[1,null,2,null,3,null,4,null,5,null,6]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| root | tree | `1, 2, 5, 3, 4, null, 6` |

**Rule:** Level order, use null for a missing child. Example: 3, 9, 20, null, null, 15, 7

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | root = [] | [] | Empty tree | O(1) |
| Average | root = [1,2,5,3,4,null,6] | [1,null,2,null,3,null,4,null,5,null,6] | Both sides present | O(n) |
| Worst | root = [1,2,3,4,5,6,7] | [1,null,2,null,4,null,5,null,3,null,6,null,7] | Full tree, most moving | O(n) |

## Hints and notes

- **Use it when:** a tree must become a chain without extra memory
- **Clue words:** flatten, preorder linked list
- **Do not use it when:** the original tree must be kept
- **Common mistake:** losing the right side before attaching it
- **Remember:** "Save the right, then move the left"
