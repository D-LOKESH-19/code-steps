---
id: leetcode-medium-24-remove-nth-node-from-end-of-list
title: "Remove Nth Node From End of List"
site: leetcode
level: medium
number: 24
topic: "Two pointers"
data_structure: "Linked list"
method: "Keep a gap of n"
time: "O(n)"
space: "O(1)"
---

# 24. Remove Nth Node From End of List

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

Remove the n-th node from the end of a linked list and return the head.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Linked list |
| Topic | Two pointers |
| Method | Keep a gap of n |
| Time | O(n) |
| Space | O(1) |

## Real-life example

In a line of fruit baskets, remove the 2nd basket counting from the back.

## Picture

```text
1 -> 2 -> 3 -> 4 -> 5 ,  n = 2  ->  1 -> 2 -> 3 -> 5
```

## The idea

Send one pointer n+1 steps ahead from a dummy node. When it falls off the end, the other is just before the target.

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

def remove_nth(head, n):             # list start and position from end
    dummy = ListNode(0, head)        # fake node before head
    fast = slow = dummy              # both start here
    for _ in range(n + 1):           # gap of n + 1
        fast = fast.next             # move fast ahead
    while fast:                      # until fast leaves the list
        fast = fast.next             # one step
        slow = slow.next             # one step
    slow.next = slow.next.next       # skip the target
    return dummy.next                # new head

print(show_list(remove_nth(build_list([1]), 1)))  # best case
print(show_list(remove_nth(build_list([1, 2, 3, 4, 5]), 2)))  # average case
print(show_list(remove_nth(build_list([1, 2, 3, 4, 5]), 5)))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static ListNode removeNthFromEnd(ListNode head, int n) {  // list start and position from end
        ListNode dummy = new ListNode(0); dummy.next = head;  // fake node before head
        ListNode fast = dummy, slow = dummy;                  // both start here
        for (int i = 0; i <= n; i++) fast = fast.next;        // gap of n + 1
        while (fast != null) {                                // until fast leaves the list
            fast = fast.next;                                 // one step
            slow = slow.next;                                 // one step
        }                                             // end of this block
        slow.next = slow.next.next;                           // skip the target
        return dummy.next;                                    // new head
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
        System.out.println(show(removeNthFromEnd(buildList(new int[]{1}), 1)));  // best case
        System.out.println(show(removeNthFromEnd(buildList(new int[]{1, 2, 3, 4, 5}), 2)));  // average case
        System.out.println(show(removeNthFromEnd(buildList(new int[]{1, 2, 3, 4, 5}), 5)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): head = [1,2,3,4,5], n = 2

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `dummy = ListNode(0, head)` | fake node before head | head = [1,2,3,4,5], n = 2, dummy = [0,1,2,3,4,5] |
| 2 | `fast = slow = dummy` | both start here | fast = [0,1,2,3,4,5], slow = [0,1,2,3,4,5] |
| 3 | `for _ in range(n + 1):` | gap of n + 1 | _ = 0 |
| 4 | `fast = fast.next` | move fast ahead | fast = [1,2,3,4,5] |
| 5 | `for _ in range(n + 1):` | gap of n + 1 | _ = 1 |
| 6 | `fast = fast.next` | move fast ahead | fast = [2,3,4,5] |
| 7 | `for _ in range(n + 1):` | gap of n + 1 | _ = 2 |
| 8 | `fast = fast.next` | move fast ahead | fast = [3,4,5] |
| 9 | `for _ in range(n + 1):` | gap of n + 1 | - |
| 10 | `while fast:` | until fast leaves the list | - |
| 11 | `fast = fast.next` | one step | fast = [4,5] |
| 12 | `slow = slow.next` | one step | slow = [1,2,3,4,5] |
| 13 | `while fast:` | until fast leaves the list | - |
| 14 | `fast = fast.next` | one step | fast = [5] |
| 15 | `slow = slow.next` | one step | slow = [2,3,4,5] |
| 16 | `while fast:` | until fast leaves the list | - |
| 17 | `fast = fast.next` | one step | fast = null |
| 18 | `slow = slow.next` | one step | slow = [3,4,5] |
| 19 | `while fast:` | until fast leaves the list | - |
| 20 | `slow.next = slow.next.next` | skip the target | head = [1,2,3,5], dummy = [0,1,2,3,5], slow = [3,5] |
| 21 | `return dummy.next` | new head | - |

**Answer:** `[1,2,3,5]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| head | list | `1, 2, 3, 4, 5` |
| n | int | `2` |

**Rule:** n from 1 to the length of the list.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | head = [1], n = 1 | [] | One node | O(1) |
| Average | head = [1,2,3,4,5], n = 2 | [1,2,3,5] | Remove near the end | O(n) |
| Worst | head = [1,2,3,4,5], n = 5 | [2,3,4,5] | Remove the head | O(n) |

## Hints and notes

- **Use it when:** you count from the end of a list
- **Clue words:** nth from end
- **Do not use it when:** the list is an array and you know its size
- **Common mistake:** no dummy node
- **Remember:** "Gap first, walk together"
