---
id: handson-linked-lists-10-split-a-circular-linked-list-into-halves
title: "Split a Circular Linked List into Halves"
site: handson
level: linked-lists
number: 10
topic: "Circular linked list"
data_structure: "Nodes in a ring"
method: "Slow and fast pointers"
time: "O(n)"
space: "O(n)"
---

# 10. Split a Circular Linked List into Halves

Hands-on · Linked Lists · Sheet S.No 10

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

### 10. Linked list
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

### 11. Recursion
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

Given a circular linked list, split it into two equal halves (nearly equal if the length is odd).

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Nodes in a ring |
| Topic | Circular linked list |
| Method | Slow and fast pointers |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Children holding hands in a circle make two smaller circles.

## Picture

```text
(1 -> 2 -> 3 -> 4 -> 5 -> back to 1)
halves: (1 2 3) and (4 5)
```

## The idea

Move `fast` two steps and `slow` one step until fast is about to return to the head. Slow is then at the middle. Close both halves into rings.

## Code

### Python
```python
class Node:                                  # one node of the ring
    def __init__(self, val):                 # make a node
        self.val, self.next = val, None      # value and next
    def __repr__(self):                      # how it prints
        return "Node(%s)" % getattr(self, "val", "?")  # short name
def split_circle(values):                    # values in the ring
    nodes = [Node(v) for v in values]        # make the nodes
    for i in range(len(nodes)):              # join them
        nodes[i].next = nodes[(i + 1) % len(nodes)]  # last points to first
    head = slow = fast = nodes[0]            # all start at head
    while fast.next != head and fast.next.next != head:  # until fast nearly returns
        slow = slow.next                     # one step
        fast = fast.next.next                # two steps
    if fast.next.next == head:               # even length
        fast = fast.next                     # reach the last node
    second = slow.next                       # start of second half
    slow.next = head                         # close first ring
    fast.next = second if len(values) > 1 else head  # close second ring
    def read(start):                         # list one ring
        out, n = [start.val], start.next     # begin with start
        while n != start:                    # until back again
            out.append(n.val)                # collect value
            n = n.next                       # move on
        return out                           # values of the ring
    return [read(head), read(second) if len(values) > 1 else []]  # both halves

print(split_circle([1]))  # best case
print(split_circle([1, 2, 3, 4, 5]))  # average case
print(split_circle([1, 2, 3, 4, 5, 6, 7, 8]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static class Node {                                   // one node of the ring
        int val; Node next;                               // value and next
        Node(int v) { val = v; }                          // make a node
    }                                                 // end of this block
    static List<List<Integer>> splitCircle(int[] values) { // values in the ring
        Node[] nodes = new Node[values.length];           // the nodes
        for (int i = 0; i < values.length; i++) nodes[i] = new Node(values[i]); // make them
        for (int i = 0; i < values.length; i++) nodes[i].next = nodes[(i + 1) % values.length]; // last points to first
        Node head = nodes[0], slow = head, fast = head;   // all start at head
        while (fast.next != head && fast.next.next != head) { // until fast nearly returns
            slow = slow.next;                             // one step
            fast = fast.next.next;                        // two steps
        }                                             // end of this block
        if (fast.next.next == head) fast = fast.next;     // reach the last node
        Node second = slow.next;                          // start of second half
        slow.next = head;                                 // close first ring
        fast.next = values.length > 1 ? second : head;    // close second ring
        return List.of(read(head), values.length > 1 ? read(second) : new ArrayList<>()); // both halves
    }                                                 // end of this block
    static List<Integer> read(Node start) {               // list one ring
        List<Integer> out = new ArrayList<>(List.of(start.val)); // begin with start
        for (Node n = start.next; n != start; n = n.next) out.add(n.val); // until back again
        return out;                                       // values of the ring
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(splitCircle(new int[]{1})));  // best case
        System.out.println(show(splitCircle(new int[]{1, 2, 3, 4, 5})));  // average case
        System.out.println(show(splitCircle(new int[]{1, 2, 3, 4, 5, 6, 7, 8})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): values = [1,2,3,4,5]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `nodes = [Node(v) for v in values]` | make the nodes | values = [1,2,3,4,5], v = 1 |
| 2 | `nodes = [Node(v) for v in values]` | make the nodes | v = 2 |
| 3 | `nodes = [Node(v) for v in values]` | make the nodes | v = 3 |
| 4 | `nodes = [Node(v) for v in values]` | make the nodes | v = 4 |
| 5 | `nodes = [Node(v) for v in values]` | make the nodes | v = 5 |
| 6 | `nodes = [Node(v) for v in values]` | make the nodes | nodes = ["Node(1)","Node(2)","Node(3)","Node(... |
| 7 | `for i in range(len(nodes)):` | join them | i = 0 |
| 8 | `nodes[i].next = nodes[(i + 1) % len(nodes)]` | last points to first | - |
| 9 | `for i in range(len(nodes)):` | join them | i = 1 |
| 10 | `nodes[i].next = nodes[(i + 1) % len(nodes)]` | last points to first | - |
| 11 | `for i in range(len(nodes)):` | join them | i = 2 |
| 12 | `nodes[i].next = nodes[(i + 1) % len(nodes)]` | last points to first | - |
| 13 | `for i in range(len(nodes)):` | join them | i = 3 |
| 14 | `nodes[i].next = nodes[(i + 1) % len(nodes)]` | last points to first | - |
| 15 | `for i in range(len(nodes)):` | join them | i = 4 |
| 16 | `nodes[i].next = nodes[(i + 1) % len(nodes)]` | last points to first | - |
| 17 | `for i in range(len(nodes)):` | join them | - |
| 18 | `head = slow = fast = nodes[0]` | all start at head | head = 'Node(1)', slow = 'Node(1)', fast = 'Node(1)' |
| 19 | `while fast.next != head and fast.next.next != head:` | until fast nearly returns | - |
| 20 | `slow = slow.next` | one step | slow = 'Node(2)' |
| 21 | `fast = fast.next.next` | two steps | fast = 'Node(3)' |
| 22 | `while fast.next != head and fast.next.next != head:` | until fast nearly returns | - |
| 23 | `slow = slow.next` | one step | slow = 'Node(3)' |
| 24 | `fast = fast.next.next` | two steps | fast = 'Node(5)' |
| 25 | `while fast.next != head and fast.next.next != head:` | until fast nearly returns | - |
| 26 | `if fast.next.next == head:` | even length | - |
| 27 | `second = slow.next` | start of second half | second = 'Node(4)' |
| 28 | `slow.next = head` | close first ring | - |
| 29 | `fast.next = second if len(values) > 1 else head` | close second ring | - |
| 30 | `def read(start):` | list one ring | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[[1,2,3],[4,5]]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| values | int[] | `1, 2, 3, 4, 5` |

**Rule:** At least one value.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | values = [1] | [[1],[]] | One node | O(1) |
| Average | values = [1,2,3,4,5] | [[1,2,3],[4,5]] | Odd length | O(n) |
| Worst | values = [1,2,3,4,5,6,7,8] | [[1,2,3,4],[5,6,7,8]] | Long even ring | O(n) |

## Hints and notes

- **Use it when:** you need the middle of a ring
- **Clue words:** circular list, split into halves
- **Do not use it when:** the list is not circular
- **Common mistake:** looping forever by checking for None
- **Remember:** "Fast goes two, slow finds the middle"
