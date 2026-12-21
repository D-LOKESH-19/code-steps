---
id: leetcode-easy-24-binary-tree-level-order-traversal
title: "Binary Tree Level Order Traversal"
site: leetcode
level: easy
number: 24
topic: "Breadth first search"
data_structure: "Binary tree and Queue"
method: "Visit one level at a time"
time: "O(n)"
space: "O(n)"
---

# 24. Binary Tree Level Order Traversal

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

### 6. for loop
- **What:** Repeats steps once for every item, like checking each apple in a basket.
- **Why:** To visit all items without writing the same line again and again.

**Python**
```python
for i in range(3):      # i becomes 0, 1, 2
    print(i)
for x in [7, 8]:        # x becomes each value
    print(x)
```
**Java**
```java
for (int i = 0; i < 3; i++) {        // i becomes 0, 1, 2
    System.out.println(i);
}
for (int x : new int[]{7, 8}) {      // x becomes each value
    System.out.println(x);
}
```

### 7. range()
- **What:** Gives numbers in order: start, stop (not included), step.
- **Why:** To count inside a for loop.

**Python**
```python
list(range(2, 8, 2))    # [2, 4, 6]
list(range(3, 0, -1))   # [3, 2, 1]
```
**Java**
```java
for (int i = 2; i < 8; i += 2) { }   // 2, 4, 6
for (int i = 3; i > 0; i--) { }      // 3, 2, 1
```

### 8. while loop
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

### 9. Add to / remove from the end of a list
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

### 10. Queue (deque)
- **What:** A line at a fruit shop: first to come is first to be served (FIFO).
- **Why:** To handle items in the order they arrive.

**Python**
```python
from collections import deque
q = deque([1])          # make a queue
q.append(2)             # join at the back
q.popleft()             # leave from the front: 1
```
**Java**
```java
Queue<Integer> q = new LinkedList<>();
q.add(1);      // join at the back
q.add(2);      // join at the back
q.poll();      // leave from the front: 1
```

### 11. Binary tree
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

Return the values **level by level**, each level as its own list.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Binary tree and Queue |
| Topic | Breadth first search |
| Method | Visit one level at a time |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Serve juice to a family: grandparents first, then parents, then children.

## Picture

```text
      3          level 0: [3]
     / \
    9  20        level 1: [9, 20]
      /  \
     15   7      level 2: [15, 7]
```

## The idea

Use a queue. The number of items in the queue at the start of a round is exactly one level.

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

from collections import deque            # ready-made queue
def level_order(root):                   # root of the tree
    result = []                          # list of levels
    queue = deque([root] if root else [])  # start with the root
    while queue:                         # while nodes are waiting
        level = []                       # values of this level
        for _ in range(len(queue)):      # only this level's nodes
            node = queue.popleft()       # take from the front
            level.append(node.val)       # record its value
            if node.left:                # has a left child
                queue.append(node.left)  # it waits for next level
            if node.right:               # has a right child
                queue.append(node.right) # it waits for next level
        result.append(level)             # save the level
    return result                        # give all levels

print(level_order(build_tree([])))  # best case
print(level_order(build_tree([3, 9, 20, None, None, 15, 7])))  # average case
print(level_order(build_tree([1, 2, 3, 4, 5, 6, 7])))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<List<Integer>> levelOrder(TreeNode root) {   // root of the tree
        List<List<Integer>> result = new ArrayList<>();      // list of levels
        Queue<TreeNode> queue = new LinkedList<>();          // nodes waiting
        if (root != null) queue.add(root);                   // start with the root
        while (!queue.isEmpty()) {                           // while nodes are waiting
            List<Integer> level = new ArrayList<>();         // values of this level
            for (int i = queue.size(); i > 0; i--) {         // only this level's nodes
                TreeNode node = queue.poll();                // take from the front
                level.add(node.val);                         // record its value
                if (node.left != null) queue.add(node.left);  // it waits for next level
                if (node.right != null) queue.add(node.right); // it waits for next level
            }                                         // end of this block
            result.add(level);                               // save the level
        }                                             // end of this block
        return result;                                       // give all levels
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
        System.out.println(show(levelOrder(buildTree(new Integer[]{}))));  // best case
        System.out.println(show(levelOrder(buildTree(new Integer[]{3, 9, 20, null, null, 15, 7}))));  // average case
        System.out.println(show(levelOrder(buildTree(new Integer[]{1, 2, 3, 4, 5, 6, 7}))));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): root = [3,9,20,null,null,15,7]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `result = []` | list of levels | root = [3,9,20,null,null,15,7], result = [] |
| 2 | `queue = deque([root] if root else [])` | start with the root | queue = [[3,9,20,null,null,15,7]] |
| 3 | `while queue:` | while nodes are waiting | - |
| 4 | `level = []` | values of this level | level = [] |
| 5 | `for _ in range(len(queue)):` | only this level's nodes | _ = 0 |
| 6 | `node = queue.popleft()` | take from the front | queue = [], node = [3,9,20,null,null,15,7] |
| 7 | `level.append(node.val)` | record its value | level = [3] |
| 8 | `if node.left:` | has a left child | - |
| 9 | `queue.append(node.left)` | it waits for next level | queue = [[9]] |
| 10 | `if node.right:` | has a right child | - |
| 11 | `queue.append(node.right)` | it waits for next level | queue = [[9],[20,15,7]] |
| 12 | `for _ in range(len(queue)):` | only this level's nodes | - |
| 13 | `result.append(level)` | save the level | result = [[3]] |
| 14 | `while queue:` | while nodes are waiting | - |
| 15 | `level = []` | values of this level | level = [] |
| 16 | `for _ in range(len(queue)):` | only this level's nodes | - |
| 17 | `node = queue.popleft()` | take from the front | queue = [[20,15,7]], node = [9] |
| 18 | `level.append(node.val)` | record its value | level = [9] |
| 19 | `if node.left:` | has a left child | - |
| 20 | `if node.right:` | has a right child | - |
| 21 | `for _ in range(len(queue)):` | only this level's nodes | _ = 1 |
| 22 | `node = queue.popleft()` | take from the front | queue = [], node = [20,15,7] |
| 23 | `level.append(node.val)` | record its value | level = [9,20] |
| 24 | `if node.left:` | has a left child | - |
| 25 | `queue.append(node.left)` | it waits for next level | queue = [[15]] |
| 26 | `if node.right:` | has a right child | - |
| 27 | `queue.append(node.right)` | it waits for next level | queue = [[15],[7]] |
| 28 | `for _ in range(len(queue)):` | only this level's nodes | - |
| 29 | `result.append(level)` | save the level | result = [[3],[9,20]] |
| 30 | `while queue:` | while nodes are waiting | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[[3],[9,20],[15,7]]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| root | tree | `3, 9, 20, null, null, 15, 7` |

**Rule:** Level order, use null for a missing child. Example: 3, 9, 20, null, null, 15, 7

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | root = [] | [] | Empty tree | O(1) |
| Average | root = [3,9,20,null,null,15,7] | [[3],[9,20],[15,7]] | Three levels | O(n) |
| Worst | root = [1,2,3,4,5,6,7] | [[1],[2,3],[4,5,6,7]] | Full tree, the queue holds many nodes | O(n) |

## Hints and notes

- **Use it when:** you need results level by level or the nearest first
- **Clue words:** level order, BFS, layers
- **Do not use it when:** you need depth first order
- **Common mistake:** not fixing the level size before the loop
- **Remember:** "Count the line before serving"
