---
id: leetcode-easy-23-symmetric-tree
title: "Symmetric Tree"
site: leetcode
level: easy
number: 23
topic: "Tree"
data_structure: "Binary tree"
method: "Compare mirror pairs"
time: "O(n)"
space: "O(h)"
---

# 23. Symmetric Tree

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

Return true if the tree is a **mirror image** of itself around the middle.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Binary tree |
| Topic | Tree |
| Method | Compare mirror pairs |
| Time | O(n) |
| Space | O(h) |

## Real-life example

Cut an apple in the middle: the left half looks like the mirror of the right half.

## Picture

```text
        1
      /   \
     2     2
    / \   / \
   3   4 4   3     mirror
```

## The idea

Compare outer with outer and inner with inner: left.left with right.right, and left.right with right.left.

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

def is_symmetric(root):                  # root of the tree
    def mirror(a, b):                    # are a and b mirrors?
        if a is None or b is None:       # one side ended
            return a is b                # both must end together
        return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)  # outer and inner
    return root is None or mirror(root.left, root.right)  # compare the two halves

print(is_symmetric(build_tree([1, 2, 3])))  # best case
print(is_symmetric(build_tree([1, 2, 2, 3, 4, 4, 3])))  # average case
print(is_symmetric(build_tree([1, 2, 2, 3, 4, 4, 3, 5, 6, 7, 8, 8, 7, 6, 5])))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean isSymmetric(TreeNode root) {           // root of the tree
        return root == null || mirror(root.left, root.right); // compare the two halves
    }                                                 // end of this block
    static boolean mirror(TreeNode a, TreeNode b) {       // are a and b mirrors?
        if (a == null || b == null) return a == b;        // both must end together
        return a.val == b.val && mirror(a.left, b.right) && mirror(a.right, b.left); // outer and inner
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
        System.out.println(show(isSymmetric(buildTree(new Integer[]{1, 2, 3}))));  // best case
        System.out.println(show(isSymmetric(buildTree(new Integer[]{1, 2, 2, 3, 4, 4, 3}))));  // average case
        System.out.println(show(isSymmetric(buildTree(new Integer[]{1, 2, 2, 3, 4, 4, 3, 5, 6, 7, 8, 8, 7, 6, 5}))));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): root = [1,2,2,3,4,4,3]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `def mirror(a, b):` | are a and b mirrors? | root = [1,2,2,3,4,4,3] |
| 2 | `return root is None or mirror(root.left, root.right)` | compare the two halves | - |
| 3 | `if a is None or b is None:` | one side ended | a = [2,3,4], b = [2,4,3] |
| 4 | `return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)` | outer and inner | - |
| 5 | `if a is None or b is None:` | one side ended | a = [3], b = [3] |
| 6 | `return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)` | outer and inner | - |
| 7 | `if a is None or b is None:` | one side ended | a = null, b = null |
| 8 | `return a is b` | both must end together | - |
| 9 | `if a is None or b is None:` | one side ended | - |
| 10 | `return a is b` | both must end together | - |
| 11 | `if a is None or b is None:` | one side ended | a = [4], b = [4] |
| 12 | `return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)` | outer and inner | - |
| 13 | `if a is None or b is None:` | one side ended | a = null, b = null |
| 14 | `return a is b` | both must end together | - |
| 15 | `if a is None or b is None:` | one side ended | - |
| 16 | `return a is b` | both must end together | - |

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| root | tree | `1, 2, 2, 3, 4, 4, 3` |

**Rule:** Level order, use null for a missing child. Example: 3, 9, 20, null, null, 15, 7

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | root = [1,2,3] | false | First pair differs | O(1) |
| Average | root = [1,2,2,3,4,4,3] | true | Perfect mirror | O(n) |
| Worst | root = [1,2,2,3,4,4,3,5,6,7,8,8,7,6,5] | true | Large mirror, all pairs checked | O(n) |

## Hints and notes

- **Use it when:** one side must reflect the other
- **Clue words:** mirror, symmetric
- **Do not use it when:** you only need equal trees
- **Common mistake:** comparing left with left
- **Remember:** "Outer with outer, inner with inner"
