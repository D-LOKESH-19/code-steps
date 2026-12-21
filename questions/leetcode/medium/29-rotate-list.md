---
id: leetcode-medium-29-rotate-list
title: "Rotate List"
site: leetcode
level: medium
number: 29
topic: "Linked list"
data_structure: "Linked list"
method: "Make a circle, then cut"
time: "O(n)"
space: "O(1)"
---

# 29. Rotate List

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

### 4. for loop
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

### 5. range()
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

### 7. Linked list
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

Rotate a linked list to the right by k places.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Linked list |
| Topic | Linked list |
| Method | Make a circle, then cut |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Children sit in a row. The last k children move to the front.

## Picture

```text
1 2 3 4 5 ,  k = 2  ->  4 5 1 2 3
```

## The idea

Find the length. Join the tail to the head to make a circle, then cut at the new end.

## Code

### Python
```python
class ListNode:                                  # one node of a linked list
    def __init__(self, val=0, next=None):        # make a node
        self.val, self.next = val, next          # its value and the next node
def build_list(a):                               # turn a list into a linked list
    head = None                                  # start empty
    for v in reversed(a):                        # go from the last value
        head = ListNode(v, head)                 # put each node in front
    return head                                  # first node
def show_list(h):                                # linked list back to a normal list
    out = []                                     # collect values
    while h:                                     # walk to the end
        out.append(h.val); h = h.next            # save value, move on
    return out                                   # give the list

def rotate(head, k):                 # list and number of turns
    if not head:                     # empty list
        return head                  # nothing to do
    n, tail = 1, head                # length and last node
    while tail.next:                 # walk to the end
        tail = tail.next             # next node
        n += 1                       # count it
    k %= n                           # full circles change nothing
    if k == 0:                       # no real rotation
        return head                  # same list
    tail.next = head                 # make a circle
    new_tail = head                  # find the new last node
    for _ in range(n - k - 1):       # walk n - k - 1 steps
        new_tail = new_tail.next     # move on
    new_head = new_tail.next         # node after it starts the list
    new_tail.next = None             # cut the circle
    return new_head                  # new start

print(show_list(rotate(build_list([]), 3)))  # best case
print(show_list(rotate(build_list([1, 2, 3, 4, 5]), 2)))  # average case
print(show_list(rotate(build_list([1, 2, 3]), 2000000000)))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static ListNode rotateRight(ListNode head, int k) {      // list and number of turns
        if (head == null) return head;                       // nothing to do
        int n = 1;                                           // length
        ListNode tail = head;                                // last node
        while (tail.next != null) {                          // walk to the end
            tail = tail.next;                                // next node
            n++;                                             // count it
        }                                             // end of this block
        k %= n;                                              // full circles change nothing
        if (k == 0) return head;                             // same list
        tail.next = head;                                    // make a circle
        ListNode newTail = head;                             // find the new last node
        for (int i = 0; i < n - k - 1; i++) newTail = newTail.next; // walk n - k - 1 steps
        ListNode newHead = newTail.next;                     // node after it starts the list
        newTail.next = null;                                 // cut the circle
        return newHead;                                      // new start
    }                                                 // end of this block

    static class ListNode {                              // one node of a linked list
        int val; ListNode next;                          // its value and the next node
        ListNode(int v) { val = v; }                     // make a node
    }
    static ListNode buildList(int[] a) {                 // turn an array into a linked list
        ListNode dummy = new ListNode(0), t = dummy;     // dummy is a fake first node
        for (int v : a) { t.next = new ListNode(v); t = t.next; } // join nodes one by one
        return dummy.next;                               // real first node
    }
    static String show(ListNode h) {                     // linked list as text
        List<String> o = new ArrayList<>();              // collect values
        for (; h != null; h = h.next) o.add("" + h.val); // walk to the end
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
        System.out.println(show(rotateRight(buildList(new int[]{}), 3)));  // best case
        System.out.println(show(rotateRight(buildList(new int[]{1, 2, 3, 4, 5}), 2)));  // average case
        System.out.println(show(rotateRight(buildList(new int[]{1, 2, 3}), 2000000000)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): head = [1,2,3,4,5], k = 2

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `if not head:` | empty list | head = [1,2,3,4,5], k = 2 |
| 2 | `n, tail = 1, head` | length and last node | n = 1, tail = [1,2,3,4,5] |
| 3 | `while tail.next:` | walk to the end | - |
| 4 | `tail = tail.next` | next node | tail = [2,3,4,5] |
| 5 | `n += 1` | count it | n = 2 |
| 6 | `while tail.next:` | walk to the end | - |
| 7 | `tail = tail.next` | next node | tail = [3,4,5] |
| 8 | `n += 1` | count it | n = 3 |
| 9 | `while tail.next:` | walk to the end | - |
| 10 | `tail = tail.next` | next node | tail = [4,5] |
| 11 | `n += 1` | count it | n = 4 |
| 12 | `while tail.next:` | walk to the end | - |
| 13 | `tail = tail.next` | next node | tail = [5] |
| 14 | `n += 1` | count it | n = 5 |
| 15 | `while tail.next:` | walk to the end | - |
| 16 | `k %= n` | full circles change nothing | - |
| 17 | `if k == 0:` | no real rotation | - |
| 18 | `tail.next = head` | make a circle | head = [1,2,3,4,5,1,2,3,4,5,1,2,3,4,5,1,2,3,..., tail = [5,1,2,3,4,5,1,2,3,4,5,1,2,3,4,5,1,2,... |
| 19 | `new_tail = head` | find the new last node | new_tail = [1,2,3,4,5,1,2,3,4,5,1,2,3,4,5,1,2,3,... |
| 20 | `for _ in range(n - k - 1):` | walk n - k - 1 steps | _ = 0 |
| 21 | `new_tail = new_tail.next` | move on | new_tail = [2,3,4,5,1,2,3,4,5,1,2,3,4,5,1,2,3,4,... |
| 22 | `for _ in range(n - k - 1):` | walk n - k - 1 steps | _ = 1 |
| 23 | `new_tail = new_tail.next` | move on | new_tail = [3,4,5,1,2,3,4,5,1,2,3,4,5,1,2,3,4,5,... |
| 24 | `for _ in range(n - k - 1):` | walk n - k - 1 steps | - |
| 25 | `new_head = new_tail.next` | node after it starts the list | new_head = [4,5,1,2,3,4,5,1,2,3,4,5,1,2,3,4,5,1,... |
| 26 | `new_tail.next = None` | cut the circle | head = [1,2,3], tail = [5,1,2,3], new_tail = [3], new_head = [4,5,1,2,3] |
| 27 | `return new_head` | new start | - |

**Answer:** `[4,5,1,2,3]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| head | list | `1, 2, 3, 4, 5` |
| k | int | `2` |

**Rule:** k is 0 or more.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | head = [], k = 3 | [] | Empty list | O(1) |
| Average | head = [1,2,3,4,5], k = 2 | [4,5,1,2,3] | Rotate by 2 | O(n) |
| Worst | head = [1,2,3], k = 2000000000 | [2,3,1] | Huge k, the remainder saves us | O(n) |

## Hints and notes

- **Use it when:** items move from the end to the front
- **Clue words:** rotate list by k
- **Do not use it when:** an array is used; reverse three times
- **Common mistake:** not taking k % n
- **Remember:** "Circle, then cut"
