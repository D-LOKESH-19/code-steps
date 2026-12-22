---
id: handson-linked-lists-09-merge-two-sorted-linked-lists
title: "Merge Two Sorted Linked Lists"
site: handson
level: linked-lists
number: 9
topic: "Linked list"
data_structure: "Linked list"
method: "Pick the smaller head"
time: "O(n + m)"
space: "O(1)"
---

# 9. Merge Two Sorted Linked Lists

Hands-on · Linked Lists · Sheet S.No 9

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

### 5. Linked list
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

Given two sorted linked lists, merge them into a single sorted list.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Linked list |
| Topic | Linked list |
| Method | Pick the smaller head |
| Time | O(n + m) |
| Space | O(1) |

## Real-life example

Two queues of children sorted by height join into one line: the shorter front child goes first.

## Picture

```text
1 -> 4 -> 7
2 -> 3        => 1 2 3 4 7
```

## The idea

Compare the two front nodes, attach the smaller one, and move on.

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

def merge(a, b):                    # two sorted lists
    dummy = tail = ListNode(0)      # fake start of the result
    while a and b:                  # both have nodes
        if a.val <= b.val:          # a is smaller
            tail.next = a           # attach it
            a = a.next              # move in a
        else:                       # b is smaller
            tail.next = b           # attach it
            b = b.next              # move in b
        tail = tail.next            # move the end
    tail.next = a or b              # attach what remains
    return dummy.next               # real start

print(show_list(merge(build_list([]), build_list([1]))))  # best case
print(show_list(merge(build_list([1, 4, 7]), build_list([2, 3]))))  # average case
print(show_list(merge(build_list([1, 3, 5, 7]), build_list([2, 4, 6, 8]))))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static ListNode merge(ListNode a, ListNode b) {      // two sorted lists
        ListNode dummy = new ListNode(0), tail = dummy;  // fake start of the result
        while (a != null && b != null) {                 // both have nodes
            if (a.val <= b.val) { tail.next = a; a = a.next; } // attach from a
            else { tail.next = b; b = b.next; }          // attach from b
            tail = tail.next;                            // move the end
        }                                             // end of this block
        tail.next = a != null ? a : b;                   // attach what remains
        return dummy.next;                               // real start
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
        System.out.println(show(merge(buildList(new int[]{}), buildList(new int[]{1}))));  // best case
        System.out.println(show(merge(buildList(new int[]{1, 4, 7}), buildList(new int[]{2, 3}))));  // average case
        System.out.println(show(merge(buildList(new int[]{1, 3, 5, 7}), buildList(new int[]{2, 4, 6, 8}))));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): a = [1,4,7], b = [2,3]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `dummy = tail = ListNode(0)` | fake start of the result | a = [1,4,7], b = [2,3], dummy = [0], tail = [0] |
| 2 | `while a and b:` | both have nodes | - |
| 3 | `if a.val <= b.val:` | a is smaller | - |
| 4 | `tail.next = a` | attach it | dummy = [0,1,4,7], tail = [0,1,4,7] |
| 5 | `a = a.next` | move in a | a = [4,7] |
| 6 | `tail = tail.next` | move the end | tail = [1,4,7] |
| 7 | `while a and b:` | both have nodes | - |
| 8 | `if a.val <= b.val:` | a is smaller | - |
| 9 | `tail.next = b` | attach it | dummy = [0,1,2,3], tail = [1,2,3] |
| 10 | `b = b.next` | move in b | b = [3] |
| 11 | `tail = tail.next` | move the end | tail = [2,3] |
| 12 | `while a and b:` | both have nodes | - |
| 13 | `if a.val <= b.val:` | a is smaller | - |
| 14 | `tail.next = b` | attach it | - |
| 15 | `b = b.next` | move in b | b = null |
| 16 | `tail = tail.next` | move the end | tail = [3] |
| 17 | `while a and b:` | both have nodes | - |
| 18 | `tail.next = a or b` | attach what remains | dummy = [0,1,2,3,4,7], tail = [3,4,7] |
| 19 | `return dummy.next` | real start | - |

**Answer:** `[1,2,3,4,7]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| a | list | `1, 4, 7` |
| b | list | `2, 3` |

**Rule:** Both lists sorted.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | a = [], b = [1] | [1] | One list is empty | O(1) |
| Average | a = [1,4,7], b = [2,3] | [1,2,3,4,7] | Mixed | O(n + m) |
| Worst | a = [1,3,5,7], b = [2,4,6,8] | [1,2,3,4,5,6,7,8] | They alternate every time | O(n + m) |

## Hints and notes

- **Use it when:** two sorted sequences must become one
- **Clue words:** merge sorted lists
- **Do not use it when:** the lists are not sorted
- **Common mistake:** forgetting the leftover part
- **Remember:** "Smaller head goes first"
