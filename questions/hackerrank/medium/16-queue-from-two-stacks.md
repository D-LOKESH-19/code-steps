---
id: hackerrank-medium-16-queue-from-two-stacks
title: "Queue from Two Stacks"
site: hackerrank
level: medium
number: 16
topic: "Design"
data_structure: "Two stacks"
method: "Move items only when the out stack is empty"
time: "O(1) average"
space: "O(n)"
---

# 16. Queue from Two Stacks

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

### 8. Stack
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

## The question

Build a queue using **only two stacks**. Operations: `push x`, `pop`, `peek`. Return the results of `pop` and `peek`.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Two stacks |
| Topic | Design |
| Method | Move items only when the out stack is empty |
| Time | O(1) average |
| Space | O(n) |

## Real-life example

One basket takes fruits in. When you want the oldest, pour it into another basket: the order flips.

## Picture

```text
in stack: 1 2 3 (3 on top)
pour ->  out stack: 3 2 1 (1 on top)  -> first in, first out
```

## The idea

Push into `inbox`. For pop or peek, use `outbox`; refill it from `inbox` only when it is empty.

## Code

### Python
```python
def run_queue(ops, vals):            # operations and numbers
    inbox, outbox = [], []           # two stacks
    result = []                      # answers from pop and peek
    for op, v in zip(ops, vals):     # do operations one by one
        if op == "push":             # add to the queue
            inbox.append(v)          # put on the in stack
        else:                        # pop or peek
            if not outbox:           # out stack is empty
                while inbox:         # move everything
                    outbox.append(inbox.pop())  # order gets reversed
            result.append(outbox[-1])  # oldest item is on top
            if op == "pop":          # it must be removed
                outbox.pop()         # remove it
    return result                    # give the answers

print(run_queue(['push', 'peek'], [5, 0]))  # best case
print(run_queue(['push', 'push', 'pop', 'push', 'peek', 'pop'], [1, 2, 0, 3, 0, 0]))  # average case
print(run_queue(['push', 'push', 'push', 'push', 'pop'], [1, 2, 3, 4, 0]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> runQueue(String[] ops, int[] vals) {  // operations and numbers
        Deque<Integer> inbox = new ArrayDeque<>(), outbox = new ArrayDeque<>(); // two stacks
        List<Integer> result = new ArrayList<>();             // answers from pop and peek
        for (int i = 0; i < ops.length; i++) {                // do operations one by one
            if (ops[i].equals("push")) inbox.push(vals[i]);   // put on the in stack
            else {                                            // pop or peek
                if (outbox.isEmpty())                         // out stack is empty
                    while (!inbox.isEmpty()) outbox.push(inbox.pop()); // order gets reversed
                result.add(outbox.peek());                    // oldest item is on top
                if (ops[i].equals("pop")) outbox.pop();       // remove it
            }                                         // end of this block
        }                                             // end of this block
        return result;                                        // give the answers
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(runQueue(new String[]{"push", "peek"}, new int[]{5, 0})));  // best case
        System.out.println(show(runQueue(new String[]{"push", "push", "pop", "push", "peek", "pop"}, new int[]{1, 2, 0, 3, 0, 0})));  // average case
        System.out.println(show(runQueue(new String[]{"push", "push", "push", "push", "pop"}, new int[]{1, 2, 3, 4, 0})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): ops = ["push","push","pop","push","peek","p..., vals = [1,2,0,3,0,0]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `inbox, outbox = [], []` | two stacks | ops = ["push","push","pop","push","peek","p..., vals = [1,2,0,3,0,0], inbox = [], outbox = [] |
| 2 | `result = []` | answers from pop and peek | result = [] |
| 3 | `for op, v in zip(ops, vals):` | do operations one by one | op = 'push', v = 1 |
| 4 | `if op == "push":` | add to the queue | - |
| 5 | `inbox.append(v)` | put on the in stack | inbox = [1] |
| 6 | `for op, v in zip(ops, vals):` | do operations one by one | v = 2 |
| 7 | `if op == "push":` | add to the queue | - |
| 8 | `inbox.append(v)` | put on the in stack | inbox = [1,2] |
| 9 | `for op, v in zip(ops, vals):` | do operations one by one | op = 'pop', v = 0 |
| 10 | `if op == "push":` | add to the queue | - |
| 11 | `if not outbox:` | out stack is empty | - |
| 12 | `while inbox:` | move everything | - |
| 13 | `outbox.append(inbox.pop())` | order gets reversed | inbox = [1], outbox = [2] |
| 14 | `while inbox:` | move everything | - |
| 15 | `outbox.append(inbox.pop())` | order gets reversed | inbox = [], outbox = [2,1] |
| 16 | `while inbox:` | move everything | - |
| 17 | `result.append(outbox[-1])` | oldest item is on top | result = [1] |
| 18 | `if op == "pop":` | it must be removed | - |
| 19 | `outbox.pop()` | remove it | outbox = [2] |
| 20 | `for op, v in zip(ops, vals):` | do operations one by one | op = 'push', v = 3 |
| 21 | `if op == "push":` | add to the queue | - |
| 22 | `inbox.append(v)` | put on the in stack | inbox = [3] |
| 23 | `for op, v in zip(ops, vals):` | do operations one by one | op = 'peek', v = 0 |
| 24 | `if op == "push":` | add to the queue | - |
| 25 | `if not outbox:` | out stack is empty | - |
| 26 | `result.append(outbox[-1])` | oldest item is on top | result = [1,2] |
| 27 | `if op == "pop":` | it must be removed | - |
| 28 | `for op, v in zip(ops, vals):` | do operations one by one | op = 'pop' |
| 29 | `if op == "push":` | add to the queue | - |
| 30 | `if not outbox:` | out stack is empty | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[1,2,2]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| ops | str[] | `push, push, pop, push, peek, pop` |
| vals | int[] | `1, 2, 0, 3, 0, 0` |

**Rule:** Operations: push, pop, peek. One number for each. No pop or peek on an empty queue.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | ops = ["push","peek"], vals = [5,0] | [5] | One item | O(1) |
| Average | ops = ["push","push","pop","push","peek","p..., vals = [1,2,0,3,0,0] | [1,2,2] | Mixed use | O(1) average |
| Worst | ops = ["push","push","push","push","pop"], vals = [1,2,3,4,0] | [1] | The first pop moves every item | O(n) once |

## Hints and notes

- **Use it when:** you need FIFO but have only stacks
- **Clue words:** implement queue using stacks
- **Do not use it when:** a normal queue is allowed
- **Common mistake:** moving items while outbox still has some
- **Remember:** "Pour only when empty"
