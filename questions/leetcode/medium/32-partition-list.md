---
id: leetcode-medium-32-partition-list
title: "Partition List"
site: leetcode
level: medium
number: 32
topic: "Linked list"
data_structure: "Linked list"
method: "Two chains, then join"
time: "O(n)"
space: "O(1)"
---

# 32. Partition List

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

Move all nodes smaller than x before the nodes that are x or bigger. Keep the original order inside each group.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Linked list |
| Topic | Linked list |
| Method | Two chains, then join |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Sort fruits into a small basket and a big basket, then place the small basket first.

## Picture

```text
1 4 3 2 5 2 ,  x = 3
small: 1 2 2     big: 4 3 5     -> 1 2 2 4 3 5
```

## The idea

Build two chains while walking once, then connect them.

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

def partition(head, x):              # list and the dividing value
    small = s = ListNode(0)          # chain of smaller values
    big = b = ListNode(0)            # chain of the rest
    while head:                      # visit every node
        if head.val < x:             # smaller than x
            s.next = head            # add to small chain
            s = head                 # move its end
        else:                        # x or bigger
            b.next = head            # add to big chain
            b = head                 # move its end
        head = head.next             # next node
    b.next = None                    # close the big chain
    s.next = big.next                # join small then big
    return small.next                # start of the result

print(show_list(partition(build_list([]), 3)))  # best case
print(show_list(partition(build_list([1, 4, 3, 2, 5, 2]), 3)))  # average case
print(show_list(partition(build_list([9, 8, 7, 1, 2, 3]), 5)))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static ListNode partition(ListNode head, int x) {   // list and the dividing value
        ListNode small = new ListNode(0), s = small;    // chain of smaller values
        ListNode big = new ListNode(0), b = big;        // chain of the rest
        while (head != null) {                          // visit every node
            if (head.val < x) {                         // smaller than x
                s.next = head;                          // add to small chain
                s = head;                               // move its end
            } else {                                    // x or bigger
                b.next = head;                          // add to big chain
                b = head;                               // move its end
            }                                         // end of this block
            head = head.next;                           // next node
        }                                             // end of this block
        b.next = null;                                  // close the big chain
        s.next = big.next;                              // join small then big
        return small.next;                              // start of the result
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
        System.out.println(show(partition(buildList(new int[]{}), 3)));  // best case
        System.out.println(show(partition(buildList(new int[]{1, 4, 3, 2, 5, 2}), 3)));  // average case
        System.out.println(show(partition(buildList(new int[]{9, 8, 7, 1, 2, 3}), 5)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): head = [1,4,3,2,5,2], x = 3

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `small = s = ListNode(0)` | chain of smaller values | head = [1,4,3,2,5,2], x = 3, small = [0], s = [0] |
| 2 | `big = b = ListNode(0)` | chain of the rest | big = [0], b = [0] |
| 3 | `while head:` | visit every node | - |
| 4 | `if head.val < x:` | smaller than x | - |
| 5 | `s.next = head` | add to small chain | small = [0,1,4,3,2,5,2], s = [0,1,4,3,2,5,2] |
| 6 | `s = head` | move its end | s = [1,4,3,2,5,2] |
| 7 | `head = head.next` | next node | head = [4,3,2,5,2] |
| 8 | `while head:` | visit every node | - |
| 9 | `if head.val < x:` | smaller than x | - |
| 10 | `b.next = head` | add to big chain | big = [0,4,3,2,5,2], b = [0,4,3,2,5,2] |
| 11 | `b = head` | move its end | b = [4,3,2,5,2] |
| 12 | `head = head.next` | next node | head = [3,2,5,2] |
| 13 | `while head:` | visit every node | - |
| 14 | `if head.val < x:` | smaller than x | - |
| 15 | `b.next = head` | add to big chain | - |
| 16 | `b = head` | move its end | b = [3,2,5,2] |
| 17 | `head = head.next` | next node | head = [2,5,2] |
| 18 | `while head:` | visit every node | - |
| 19 | `if head.val < x:` | smaller than x | - |
| 20 | `s.next = head` | add to small chain | small = [0,1,2,5,2], s = [1,2,5,2] |
| 21 | `s = head` | move its end | s = [2,5,2] |
| 22 | `head = head.next` | next node | head = [5,2] |
| 23 | `while head:` | visit every node | - |
| 24 | `if head.val < x:` | smaller than x | - |
| 25 | `b.next = head` | add to big chain | big = [0,4,3,5,2], b = [3,5,2] |
| 26 | `b = head` | move its end | b = [5,2] |
| 27 | `head = head.next` | next node | head = [2] |
| 28 | `while head:` | visit every node | - |
| 29 | `if head.val < x:` | smaller than x | - |
| 30 | `s.next = head` | add to small chain | small = [0,1,2,2], s = [2,2] |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[1,2,2,4,3,5]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| head | list | `1, 4, 3, 2, 5, 2` |
| x | int | `3` |

**Rule:** Any values of the shown type.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | head = [], x = 3 | [] | Empty list | O(1) |
| Average | head = [1,4,3,2,5,2], x = 3 | [1,2,2,4,3,5] | Mixed values | O(n) |
| Worst | head = [9,8,7,1,2,3], x = 5 | [1,2,3,9,8,7] | Big ones first, all must move behind | O(n) |

## Hints and notes

- **Use it when:** you split into two groups keeping order
- **Clue words:** partition around x
- **Do not use it when:** you need full sorting
- **Common mistake:** forgetting to end the big chain, which makes a loop
- **Remember:** "Two baskets, then join"
