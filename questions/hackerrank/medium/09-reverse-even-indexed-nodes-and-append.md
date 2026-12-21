---
id: hackerrank-medium-09-reverse-even-indexed-nodes-and-append
title: "Reverse Even-Indexed Nodes and Append"
site: hackerrank
level: medium
number: 9
topic: "Linked list"
data_structure: "Linked list"
method: "Split, reverse, join"
time: "O(n)"
space: "O(1)"
---

# 9. Reverse Even-Indexed Nodes and Append

HackerRank · Medium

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

Positions start at 0. Take out the nodes at **even positions**, reverse them, and attach them after the odd-position nodes.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Linked list |
| Topic | Linked list |
| Method | Split, reverse, join |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Fruits in a line: pull out every other fruit, turn that group around and place it at the back.

## Picture

```text
index:  0  1  2  3  4
list:   1  2  3  4  5
odd  : 2 4        even reversed: 5 3 1
result: 2 4 5 3 1
```

## The idea

Walk once. Odd nodes are joined at the end of one chain. Even nodes are pushed to the front of another chain, which reverses them.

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

def reverse_even_append(head):       # start of the list
    odd = tail = ListNode(0)         # chain for odd positions
    even = None                      # reversed chain for even positions
    i = 0                            # current position
    while head:                      # visit every node
        nxt = head.next              # remember the rest
        if i % 2 == 0:               # even position
            head.next = even         # point back to the earlier even
            even = head              # this is the new front
        else:                        # odd position
            tail.next = head         # join at the end
            tail = head              # move the end
        head = nxt                   # go to the next node
        i += 1                       # next position
    tail.next = even                 # attach the reversed evens
    return odd.next                  # start of the result

print(show_list(reverse_even_append(build_list([1]))))  # best case
print(show_list(reverse_even_append(build_list([1, 2, 3, 4, 5]))))  # average case
print(show_list(reverse_even_append(build_list([1, 2, 3, 4, 5, 6, 7, 8]))))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static ListNode reverseEvenAppend(ListNode head) {   // start of the list
        ListNode odd = new ListNode(0), tail = odd;      // chain for odd positions
        ListNode even = null;                            // reversed chain for even positions
        int i = 0;                                       // current position
        while (head != null) {                           // visit every node
            ListNode nxt = head.next;                    // remember the rest
            if (i % 2 == 0) {                            // even position
                head.next = even;                        // point back to the earlier even
                even = head;                             // this is the new front
            } else {                                     // odd position
                tail.next = head;                        // join at the end
                tail = head;                             // move the end
            }                                         // end of this block
            head = nxt;                                  // go to the next node
            i++;                                         // next position
        }                                             // end of this block
        tail.next = even;                                // attach the reversed evens
        return odd.next;                                 // start of the result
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
        System.out.println(show(reverseEvenAppend(buildList(new int[]{1}))));  // best case
        System.out.println(show(reverseEvenAppend(buildList(new int[]{1, 2, 3, 4, 5}))));  // average case
        System.out.println(show(reverseEvenAppend(buildList(new int[]{1, 2, 3, 4, 5, 6, 7, 8}))));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): head = [1,2,3,4,5]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `odd = tail = ListNode(0)` | chain for odd positions | head = [1,2,3,4,5], odd = [0], tail = [0] |
| 2 | `even = None` | reversed chain for even positions | even = null |
| 3 | `i = 0` | current position | i = 0 |
| 4 | `while head:` | visit every node | - |
| 5 | `nxt = head.next` | remember the rest | nxt = [2,3,4,5] |
| 6 | `if i % 2 == 0:` | even position | - |
| 7 | `head.next = even` | point back to the earlier even | head = [1] |
| 8 | `even = head` | this is the new front | even = [1] |
| 9 | `head = nxt` | go to the next node | head = [2,3,4,5] |
| 10 | `i += 1` | next position | i = 1 |
| 11 | `while head:` | visit every node | - |
| 12 | `nxt = head.next` | remember the rest | nxt = [3,4,5] |
| 13 | `if i % 2 == 0:` | even position | - |
| 14 | `tail.next = head` | join at the end | odd = [0,2,3,4,5], tail = [0,2,3,4,5] |
| 15 | `tail = head` | move the end | tail = [2,3,4,5] |
| 16 | `head = nxt` | go to the next node | head = [3,4,5] |
| 17 | `i += 1` | next position | i = 2 |
| 18 | `while head:` | visit every node | - |
| 19 | `nxt = head.next` | remember the rest | nxt = [4,5] |
| 20 | `if i % 2 == 0:` | even position | - |
| 21 | `head.next = even` | point back to the earlier even | head = [3,1], odd = [0,2,3,1], tail = [2,3,1] |
| 22 | `even = head` | this is the new front | even = [3,1] |
| 23 | `head = nxt` | go to the next node | head = [4,5] |
| 24 | `i += 1` | next position | i = 3 |
| 25 | `while head:` | visit every node | - |
| 26 | `nxt = head.next` | remember the rest | nxt = [5] |
| 27 | `if i % 2 == 0:` | even position | - |
| 28 | `tail.next = head` | join at the end | odd = [0,2,4,5], tail = [2,4,5] |
| 29 | `tail = head` | move the end | tail = [4,5] |
| 30 | `head = nxt` | go to the next node | head = [5] |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[2,4,5,3,1]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| head | list | `1, 2, 3, 4, 5` |

**Rule:** Any values of the shown type.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | head = [1] | [1] | One node | O(1) |
| Average | head = [1,2,3,4,5] | [2,4,5,3,1] | Mixed positions | O(n) |
| Worst | head = [1,2,3,4,5,6,7,8] | [2,4,6,8,7,5,3,1] | Long list, every link changes | O(n) |

## Hints and notes

- **Use it when:** you must regroup nodes by position
- **Clue words:** even index, reverse, append
- **Do not use it when:** values may be copied into an array and memory is free
- **Common mistake:** losing the rest of the list before saving next
- **Remember:** "Save next, then relink"
