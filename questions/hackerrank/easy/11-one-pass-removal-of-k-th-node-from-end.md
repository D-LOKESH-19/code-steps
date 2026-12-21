---
id: hackerrank-easy-11-one-pass-removal-of-k-th-node-from-end
title: "One-Pass Removal of k-th Node from End"
site: hackerrank
level: easy
number: 11
topic: "Two pointers"
data_structure: "Linked list"
method: "Fast pointer goes k steps ahead"
time: "O(n)"
space: "O(1)"
---

# 11. One-Pass Removal of k-th Node from End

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

### 3. for loop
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

### 4. range()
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

### 6. Linked list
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

Remove the **k-th node counted from the end** of a linked list, going through the list only once.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Linked list |
| Topic | Two pointers |
| Method | Fast pointer goes k steps ahead |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Two children walk in a line of fruit baskets, one is k baskets ahead. When the front child reaches the end, the back child is just before the basket to remove.

## Picture

```text
1 -> 2 -> 3 -> 4 -> 5,  k = 2
remove 4
1 -> 2 -> 3 -> 5
```

## The idea

Keep a gap of k between two pointers. A dummy node at the start makes removing the first node easy.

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

def remove_from_end(head, k):        # list start and position from end
    dummy = ListNode(0, head)        # fake node before the head
    fast = slow = dummy              # both start together
    for _ in range(k):               # make a gap of k
        fast = fast.next             # fast walks ahead
    while fast.next:                 # until fast is at the last node
        fast = fast.next             # fast takes one step
        slow = slow.next             # slow takes one step
    slow.next = slow.next.next       # skip the target node
    return dummy.next                # new start of the list

print(show_list(remove_from_end(build_list([1]), 1)))  # best case
print(show_list(remove_from_end(build_list([1, 2, 3, 4, 5]), 2)))  # average case
print(show_list(remove_from_end(build_list([1, 2, 3, 4, 5]), 5)))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static ListNode removeFromEnd(ListNode head, int k) {   // list start and position from end
        ListNode dummy = new ListNode(0); dummy.next = head; // fake node before the head
        ListNode fast = dummy, slow = dummy;                // both start together
        for (int i = 0; i < k; i++) fast = fast.next;       // make a gap of k
        while (fast.next != null) {                         // until fast is at the last node
            fast = fast.next;                               // fast takes one step
            slow = slow.next;                               // slow takes one step
        }                                             // end of this block
        slow.next = slow.next.next;                         // skip the target node
        return dummy.next;                                  // new start of the list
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
        System.out.println(show(removeFromEnd(buildList(new int[]{1}), 1)));  // best case
        System.out.println(show(removeFromEnd(buildList(new int[]{1, 2, 3, 4, 5}), 2)));  // average case
        System.out.println(show(removeFromEnd(buildList(new int[]{1, 2, 3, 4, 5}), 5)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): head = [1,2,3,4,5], k = 2

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `dummy = ListNode(0, head)` | fake node before the head | head = [1,2,3,4,5], k = 2, dummy = [0,1,2,3,4,5] |
| 2 | `fast = slow = dummy` | both start together | fast = [0,1,2,3,4,5], slow = [0,1,2,3,4,5] |
| 3 | `for _ in range(k):` | make a gap of k | _ = 0 |
| 4 | `fast = fast.next` | fast walks ahead | fast = [1,2,3,4,5] |
| 5 | `for _ in range(k):` | make a gap of k | _ = 1 |
| 6 | `fast = fast.next` | fast walks ahead | fast = [2,3,4,5] |
| 7 | `for _ in range(k):` | make a gap of k | - |
| 8 | `while fast.next:` | until fast is at the last node | - |
| 9 | `fast = fast.next` | fast takes one step | fast = [3,4,5] |
| 10 | `slow = slow.next` | slow takes one step | slow = [1,2,3,4,5] |
| 11 | `while fast.next:` | until fast is at the last node | - |
| 12 | `fast = fast.next` | fast takes one step | fast = [4,5] |
| 13 | `slow = slow.next` | slow takes one step | slow = [2,3,4,5] |
| 14 | `while fast.next:` | until fast is at the last node | - |
| 15 | `fast = fast.next` | fast takes one step | fast = [5] |
| 16 | `slow = slow.next` | slow takes one step | slow = [3,4,5] |
| 17 | `while fast.next:` | until fast is at the last node | - |
| 18 | `slow.next = slow.next.next` | skip the target node | head = [1,2,3,5], dummy = [0,1,2,3,5], slow = [3,5] |
| 19 | `return dummy.next` | new start of the list | - |

**Answer:** `[1,2,3,5]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| head | list | `1, 2, 3, 4, 5` |
| k | int | `2` |

**Rule:** k from 1 to the length of the list.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | head = [1], k = 1 | [] | One node only | O(1) |
| Average | head = [1,2,3,4,5], k = 2 | [1,2,3,5] | Remove from near the end | O(n) |
| Worst | head = [1,2,3,4,5], k = 5 | [2,3,4,5] | Remove the first node | O(n) |

## Hints and notes

- **Use it when:** you need a position counted from the end
- **Clue words:** k-th from end, one pass
- **Do not use it when:** you already know the length
- **Common mistake:** no dummy node, so removing the head crashes
- **Remember:** "Keep the gap, then move together"
