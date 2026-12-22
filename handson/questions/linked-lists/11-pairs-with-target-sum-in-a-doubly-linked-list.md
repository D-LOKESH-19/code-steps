---
id: handson-linked-lists-11-pairs-with-target-sum-in-a-doubly-linked-list
title: "Pairs with Target Sum in a Doubly Linked List"
site: handson
level: linked-lists
number: 11
topic: "Two pointers"
data_structure: "Doubly linked list"
method: "One from each end"
time: "O(n)"
space: "O(1) extra"
---

# 11. Pairs with Target Sum in a Doubly Linked List

Hands-on · Linked Lists · Sheet S.No 11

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

### 5. for loop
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

### 6. while loop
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

### 7. Add to / remove from the end of a list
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

### 8. Linked list
- **What:** Train coaches: each node has a value and a pointer to the next node.
- **Why:** Easy to add or remove in the middle by changing pointers.

**Python**
```python
class Node:
    def __init__(self, val, next=None):  # make a node
        self.val = val                   # its value
        self.next = next                 # the next node
head = Node(1, Node(2))                  # 1 -> 2
```
**Java**
```java
class Node {
    int val; Node next;              // value and next node
    Node(int v) { val = v; }         // make a node
}
Node head = new Node(1);
head.next = new Node(2);             // 1 -> 2
```

## The question

Given a sorted doubly linked list and a target sum, find all pairs of nodes whose values add up to the target.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Doubly linked list |
| Topic | Two pointers |
| Method | One from each end |
| Time | O(n) |
| Space | O(1) extra |

## Real-life example

Two children start at both ends of a sorted fruit line and walk towards each other.

## Picture

```text
1 <-> 2 <-> 4 <-> 5 <-> 6 <-> 8 ,  target 7
pairs: (1,6)  (2,5)
```

## The idea

A doubly linked list lets us walk backwards from the tail. Sum too small: move left forward. Too big: move right back.

## Code

### Python
```python
class Node:                                    # doubly linked node
    def __init__(self, val):                   # make a node
        self.val, self.prev, self.next = val, None, None  # value and links
    def __repr__(self):                        # how it prints
        return "Node(%s)" % getattr(self, "val", "?")     # short name
def dll_pairs(values, target):                 # sorted values and the sum
    nodes = [Node(v) for v in values]          # make the nodes
    for a, b in zip(nodes, nodes[1:]):         # join neighbours
        a.next, b.prev = b, a                  # link both ways
    left = nodes[0] if nodes else None         # head
    right = nodes[-1] if nodes else None       # tail
    pairs = []                                 # answers
    while left and left != right and right.next != left:  # not crossed
        total = left.val + right.val           # current sum
        if total == target:                    # a pair
            pairs.append([left.val, right.val])  # save it
            left, right = left.next, right.prev  # move both
        elif total < target:                   # too small
            left = left.next                   # go forward
        else:                                  # too big
            right = right.prev                 # go back
    return pairs                               # all pairs

print(dll_pairs([1], 7))  # best case
print(dll_pairs([1, 2, 4, 5, 6, 8], 7))  # average case
print(dll_pairs([1, 2, 3, 4, 5, 6, 7, 8], 9))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static class Node {                                        // doubly linked node
        int val; Node prev, next;                              // value and links
        Node(int v) { val = v; }                               // make a node
    }                                                 // end of this block
    static List<List<Integer>> dllPairs(int[] values, int target) { // sorted values and the sum
        Node left = null, right = null;                        // head and tail
        for (int v : values) {                                 // add one by one
            Node n = new Node(v);                              // new node
            if (left == null) left = n;                        // first node is head
            else { right.next = n; n.prev = right; }           // link both ways
            right = n;                                         // new tail
        }                                             // end of this block
        List<List<Integer>> pairs = new ArrayList<>();         // answers
        while (left != null && left != right && right.next != left) { // not crossed
            int total = left.val + right.val;                  // current sum
            if (total == target) {                             // a pair
                pairs.add(List.of(left.val, right.val));       // save it
                left = left.next; right = right.prev;          // move both
            } else if (total < target) left = left.next;       // go forward
            else right = right.prev;                           // go back
        }                                             // end of this block
        return pairs;                                          // all pairs
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(dllPairs(new int[]{1}, 7)));  // best case
        System.out.println(show(dllPairs(new int[]{1, 2, 4, 5, 6, 8}, 7)));  // average case
        System.out.println(show(dllPairs(new int[]{1, 2, 3, 4, 5, 6, 7, 8}, 9)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): values = [1,2,4,5,6,8], target = 7

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `nodes = [Node(v) for v in values]` | make the nodes | values = [1,2,4,5,6,8], target = 7, v = 1 |
| 2 | `nodes = [Node(v) for v in values]` | make the nodes | v = 2 |
| 3 | `nodes = [Node(v) for v in values]` | make the nodes | v = 4 |
| 4 | `nodes = [Node(v) for v in values]` | make the nodes | v = 5 |
| 5 | `nodes = [Node(v) for v in values]` | make the nodes | v = 6 |
| 6 | `nodes = [Node(v) for v in values]` | make the nodes | v = 8 |
| 7 | `nodes = [Node(v) for v in values]` | make the nodes | nodes = ["Node(1)","Node(2)","Node(4)","Node(... |
| 8 | `for a, b in zip(nodes, nodes[1:]):` | join neighbours | a = 'Node(1)', b = 'Node(2)' |
| 9 | `a.next, b.prev = b, a` | link both ways | - |
| 10 | `for a, b in zip(nodes, nodes[1:]):` | join neighbours | a = 'Node(2)', b = 'Node(4)' |
| 11 | `a.next, b.prev = b, a` | link both ways | - |
| 12 | `for a, b in zip(nodes, nodes[1:]):` | join neighbours | a = 'Node(4)', b = 'Node(5)' |
| 13 | `a.next, b.prev = b, a` | link both ways | - |
| 14 | `for a, b in zip(nodes, nodes[1:]):` | join neighbours | a = 'Node(5)', b = 'Node(6)' |
| 15 | `a.next, b.prev = b, a` | link both ways | - |
| 16 | `for a, b in zip(nodes, nodes[1:]):` | join neighbours | a = 'Node(6)', b = 'Node(8)' |
| 17 | `a.next, b.prev = b, a` | link both ways | - |
| 18 | `for a, b in zip(nodes, nodes[1:]):` | join neighbours | - |
| 19 | `left = nodes[0] if nodes else None` | head | left = 'Node(1)' |
| 20 | `right = nodes[-1] if nodes else None` | tail | right = 'Node(8)' |
| 21 | `pairs = []` | answers | pairs = [] |
| 22 | `while left and left != right and right.next != left:` | not crossed | - |
| 23 | `total = left.val + right.val` | current sum | total = 9 |
| 24 | `if total == target:` | a pair | - |
| 25 | `elif total < target:` | too small | - |
| 26 | `right = right.prev` | go back | right = 'Node(6)' |
| 27 | `while left and left != right and right.next != left:` | not crossed | - |
| 28 | `total = left.val + right.val` | current sum | total = 7 |
| 29 | `if total == target:` | a pair | - |
| 30 | `pairs.append([left.val, right.val])` | save it | pairs = [[1,6]] |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[[1,6],[2,5]]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| values | int[] | `1, 2, 4, 5, 6, 8` |
| target | int | `7` |

**Rule:** Sorted numbers, no repeats.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | values = [1], target = 7 | [] | One node, no pair | O(1) |
| Average | values = [1,2,4,5,6,8], target = 7 | [[1,6],[2,5]] | Two pairs | O(n) |
| Worst | values = [1,2,3,4,5,6,7,8], target = 9 | [[1,8],[2,7],[3,6],[4,5]] | Every node is in a pair | O(n) |

## Hints and notes

- **Use it when:** the data is sorted and you can walk both ways
- **Clue words:** pair sum, doubly linked list
- **Do not use it when:** the list is unsorted; use a set
- **Common mistake:** not stopping when pointers cross
- **Remember:** "Small: go right. Big: go left"
