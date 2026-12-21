---
id: hackerrank-easy-10-min-tracking-stack-implementation
title: "Min-Tracking Stack Implementation"
site: hackerrank
level: easy
number: 10
topic: "Stack design"
data_structure: "Two stacks"
method: "Keep the minimum beside each item"
time: "O(1) per operation"
space: "O(n)"
---

# 10. Min-Tracking Stack Implementation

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

### 6. Add to / remove from the end of a list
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

### 7. Stack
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

### 8. min() and max()
- **What:** Gives the smaller or the bigger value.
- **Why:** To keep the best answer found so far.

**Python**
```python
max(4, 9)               # 9
min([4, 9, 1])          # 1
```
**Java**
```java
Math.max(4, 9);        // 9
Math.min(4, 9);        // 4
```

## The question

Make a stack that supports `push x`, `pop`, `top` and `min`, **each in O(1)**. `ops[i]` is the operation and `vals[i]` is its number (used by push only). Return the results of `top` and `min`.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Two stacks |
| Topic | Stack design |
| Method | Keep the minimum beside each item |
| Time | O(1) per operation |
| Space | O(n) |

## Real-life example

A pile of fruit boxes with price tags. On each box you also write the cheapest price from that box down to the floor.

## Picture

```text
push 5 -> (5, min 5)
push 2 -> (2, min 2)
push 8 -> (8, min 2)    top of pile
pop    -> min is still 2
```

## The idea

Save a pair `(value, smallest so far)`. Then the minimum is always on top, even after popping.

## Code

### Python
```python
def run_min_stack(ops, vals):          # operations and their numbers
    stack = []                         # each item is (value, minimum so far)
    out = []                           # answers to top and min
    for op, v in zip(ops, vals):       # do operations one by one
        if op == "push":               # add a number
            low = min(v, stack[-1][1]) if stack else v  # new minimum
            stack.append((v, low))     # store value with minimum
        elif op == "pop":              # remove the top
            stack.pop()                # drop it
        elif op == "top":              # read the top value
            out.append(stack[-1][0])   # save the value
        else:                          # the operation is min
            out.append(stack[-1][1])   # save the minimum
    return out                         # give all answers

print(run_min_stack(['push', 'min'], [3, 0]))  # best case
print(run_min_stack(['push', 'push', 'push', 'min', 'pop', 'top', 'min'], [5, 2, 8, 0, 0, 0, 0]))  # average case
print(run_min_stack(['push', 'push', 'push', 'push', 'min', 'pop', 'min'], [9, 7, 5, 3, 0, 0, 0]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> runMinStack(String[] ops, int[] vals) {  // operations and their numbers
        Deque<int[]> stack = new ArrayDeque<>();           // each item is {value, minimum so far}
        List<Integer> out = new ArrayList<>();             // answers to top and min
        for (int i = 0; i < ops.length; i++) {             // do operations one by one
            if (ops[i].equals("push")) {                   // add a number
                int low = stack.isEmpty() ? vals[i] : Math.min(vals[i], stack.peek()[1]); // new minimum
                stack.push(new int[]{vals[i], low});       // store value with minimum
            } else if (ops[i].equals("pop"))               // remove the top
                stack.pop();                               // drop it
            else if (ops[i].equals("top"))                 // read the top value
                out.add(stack.peek()[0]);                  // save the value
            else                                           // the operation is min
                out.add(stack.peek()[1]);                  // save the minimum
        }                                             // end of this block
        return out;                                        // give all answers
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(runMinStack(new String[]{"push", "min"}, new int[]{3, 0})));  // best case
        System.out.println(show(runMinStack(new String[]{"push", "push", "push", "min", "pop", "top", "min"}, new int[]{5, 2, 8, 0, 0, 0, 0})));  // average case
        System.out.println(show(runMinStack(new String[]{"push", "push", "push", "push", "min", "pop", "min"}, new int[]{9, 7, 5, 3, 0, 0, 0})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): ops = ["push","push","push","min","pop","to..., vals = [5,2,8,0,0,0,0]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `stack = []` | each item is (value, minimum so far) | ops = ["push","push","push","min","pop","to..., vals = [5,2,8,0,0,0,0], stack = [] |
| 2 | `out = []` | answers to top and min | out = [] |
| 3 | `for op, v in zip(ops, vals):` | do operations one by one | op = 'push', v = 5 |
| 4 | `if op == "push":` | add a number | - |
| 5 | `low = min(v, stack[-1][1]) if stack else v` | new minimum | low = 5 |
| 6 | `stack.append((v, low))` | store value with minimum | stack = [[5,5]] |
| 7 | `for op, v in zip(ops, vals):` | do operations one by one | v = 2 |
| 8 | `if op == "push":` | add a number | - |
| 9 | `low = min(v, stack[-1][1]) if stack else v` | new minimum | low = 2 |
| 10 | `stack.append((v, low))` | store value with minimum | stack = [[5,5],[2,2]] |
| 11 | `for op, v in zip(ops, vals):` | do operations one by one | v = 8 |
| 12 | `if op == "push":` | add a number | - |
| 13 | `low = min(v, stack[-1][1]) if stack else v` | new minimum | - |
| 14 | `stack.append((v, low))` | store value with minimum | stack = [[5,5],[2,2],[8,2]] |
| 15 | `for op, v in zip(ops, vals):` | do operations one by one | op = 'min', v = 0 |
| 16 | `if op == "push":` | add a number | - |
| 17 | `elif op == "pop":` | remove the top | - |
| 18 | `elif op == "top":` | read the top value | - |
| 19 | `out.append(stack[-1][1])` | save the minimum | out = [2] |
| 20 | `for op, v in zip(ops, vals):` | do operations one by one | op = 'pop' |
| 21 | `if op == "push":` | add a number | - |
| 22 | `elif op == "pop":` | remove the top | - |
| 23 | `stack.pop()` | drop it | stack = [[5,5],[2,2]] |
| 24 | `for op, v in zip(ops, vals):` | do operations one by one | op = 'top' |
| 25 | `if op == "push":` | add a number | - |
| 26 | `elif op == "pop":` | remove the top | - |
| 27 | `elif op == "top":` | read the top value | - |
| 28 | `out.append(stack[-1][0])` | save the value | out = [2,2] |
| 29 | `for op, v in zip(ops, vals):` | do operations one by one | op = 'min' |
| 30 | `if op == "push":` | add a number | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[2,2,2]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| ops | str[] | `push, push, push, min, pop, top, min` |
| vals | int[] | `5, 2, 8, 0, 0, 0, 0` |

**Rule:** Operations: push, pop, top, min. One number for each operation. No pop, top or min on an empty stack.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | ops = ["push","min"], vals = [3,0] | [3] | Very few operations | O(1) |
| Average | ops = ["push","push","push","min","pop","to..., vals = [5,2,8,0,0,0,0] | [2,2,2] | Mixed operations | O(1) each |
| Worst | ops = ["push","push","push","push","min","p..., vals = [9,7,5,3,0,0,0] | [3,5] | Every push is a new minimum | O(1) each |

## Hints and notes

- **Use it when:** you need the smallest item while adding and removing from one end
- **Clue words:** constant time getMin, stack design
- **Do not use it when:** you need the minimum of a sliding window; use a deque
- **Common mistake:** keeping only one minimum variable, which breaks after pop
- **Remember:** "Each box remembers its own minimum"
