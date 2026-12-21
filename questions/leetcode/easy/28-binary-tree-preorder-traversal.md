---
id: leetcode-easy-28-binary-tree-preorder-traversal
title: "Binary Tree Preorder Traversal"
site: leetcode
level: easy
number: 28
topic: "Tree traversal"
data_structure: "Binary tree"
method: "Node, Left, Right"
time: "O(n)"
space: "O(h)"
---

# 28. Binary Tree Preorder Traversal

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

### 5. while loop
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

### 6. Add to / remove from the end of a list
- **What:** `append` adds at the end. `pop` removes the last one and gives it to you.
- **Why:** To grow or shrink a list while working.

**Python**
```python
a = [1]
a.append(2)             # [1, 2]
a.pop()                 # gives 2, list is [1]
```
**Java**
```java
List<Integer> a = new ArrayList<>();  // a growable array
a.add(1);                             // add at the end
a.remove(a.size() - 1);               // remove the last one
```

### 7. Stack
- **What:** A pile of plates: the last one kept is the first one taken (LIFO).
- **Why:** When we must deal with the most recent item first.

**Python**
```python
stack = []
stack.append('A')       # push
stack.append('B')       # push
stack.pop()             # pop gives 'B'
stack[-1]               # peek at top: 'A'
```
**Java**
```java
Deque<Integer> s = new ArrayDeque<>();
s.push(1);     // put on top
s.push(2);     // put on top
s.pop();       // takes 2
s.peek();      // looks at 1
```

### 8. Binary tree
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

Return the values in **preorder**: the node first, then left, then right.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Binary tree |
| Topic | Tree traversal |
| Method | Node, Left, Right |
| Time | O(n) |
| Space | O(h) |

## Real-life example

Greet the head of the family first, then the elder child's family, then the younger's.

## Picture

```text
    1
   / \
  2   3     preorder: 1 2 3
```

## The idea

Use a stack. Take a node, record it, push right first so left comes out first.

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

def preorder(root):                      # root of the tree
    result = []                          # visited values
    stack = [root] if root else []       # nodes to visit
    while stack:                         # while something waits
        node = stack.pop()               # take the top node
        result.append(node.val)          # record it first
        if node.right:                   # has a right child
            stack.append(node.right)     # push right first
        if node.left:                    # has a left child
            stack.append(node.left)      # left is on top
    return result                        # give the values

print(preorder(build_tree([])))  # best case
print(preorder(build_tree([1, 2, 3])))  # average case
print(preorder(build_tree([1, 2, 3, 4, 5, 6, 7])))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> preorder(TreeNode root) {       // root of the tree
        List<Integer> result = new ArrayList<>();        // visited values
        Deque<TreeNode> stack = new ArrayDeque<>();      // nodes to visit
        if (root != null) stack.push(root);              // start with the root
        while (!stack.isEmpty()) {                       // while something waits
            TreeNode node = stack.pop();                 // take the top node
            result.add(node.val);                        // record it first
            if (node.right != null) stack.push(node.right); // push right first
            if (node.left != null) stack.push(node.left);   // left is on top
        }                                             // end of this block
        return result;                                   // give the values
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
        System.out.println(show(preorder(buildTree(new Integer[]{}))));  // best case
        System.out.println(show(preorder(buildTree(new Integer[]{1, 2, 3}))));  // average case
        System.out.println(show(preorder(buildTree(new Integer[]{1, 2, 3, 4, 5, 6, 7}))));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): root = [1,2,3]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `result = []` | visited values | root = [1,2,3], result = [] |
| 2 | `stack = [root] if root else []` | nodes to visit | stack = [[1,2,3]] |
| 3 | `while stack:` | while something waits | - |
| 4 | `node = stack.pop()` | take the top node | stack = [], node = [1,2,3] |
| 5 | `result.append(node.val)` | record it first | result = [1] |
| 6 | `if node.right:` | has a right child | - |
| 7 | `stack.append(node.right)` | push right first | stack = [[3]] |
| 8 | `if node.left:` | has a left child | - |
| 9 | `stack.append(node.left)` | left is on top | stack = [[3],[2]] |
| 10 | `while stack:` | while something waits | - |
| 11 | `node = stack.pop()` | take the top node | stack = [[3]], node = [2] |
| 12 | `result.append(node.val)` | record it first | result = [1,2] |
| 13 | `if node.right:` | has a right child | - |
| 14 | `if node.left:` | has a left child | - |
| 15 | `while stack:` | while something waits | - |
| 16 | `node = stack.pop()` | take the top node | stack = [], node = [3] |
| 17 | `result.append(node.val)` | record it first | result = [1,2,3] |
| 18 | `if node.right:` | has a right child | - |
| 19 | `if node.left:` | has a left child | - |
| 20 | `while stack:` | while something waits | - |
| 21 | `return result` | give the values | - |

**Answer:** `[1,2,3]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| root | tree | `1, 2, 3` |

**Rule:** Level order, use null for a missing child. Example: 3, 9, 20, null, null, 15, 7

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | root = [] | [] | Empty tree | O(1) |
| Average | root = [1,2,3] | [1,2,3] | Three nodes | O(n) |
| Worst | root = [1,2,3,4,5,6,7] | [1,2,4,5,3,6,7] | Full tree | O(n) |

## Hints and notes

- **Use it when:** the parent must be handled before children
- **Clue words:** preorder, copy a tree
- **Do not use it when:** you need sorted BST values
- **Common mistake:** pushing left before right
- **Remember:** "Me, Left, Right"
