---
id: handson-stacks-queues-05-next-greater-element-in-a-circular-array
title: "Next Greater Element in a Circular Array"
site: handson
level: stacks-queues
number: 5
topic: "Monotonic stack"
data_structure: "Circular array and Stack"
method: "Go round twice"
time: "O(n)"
space: "O(n)"
---

# 5. Next Greater Element in a Circular Array

Hands-on · Stacks Queues · Sheet S.No 5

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

### 10. Stack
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

For a circular array (the element after the last is the first), find the Next Greater Element for each index using a stack. Use -1 if none.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Circular array and Stack |
| Topic | Monotonic stack |
| Method | Go round twice |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Children in a circle: each looks clockwise for the first taller child.

## Picture

```text
[1, 2, 1]  ->  [2, -1, 2]
(the last 1 goes round to find 2)
```

## The idea

Walk the array twice using `i % n`. The stack holds indexes still waiting for a bigger number.

## Code

### Python
```python
def next_greater(nums):                  # circular array
    n = len(nums)                        # length
    res = [-1] * n                       # answers, -1 by default
    stack = []                           # indexes still waiting
    for i in range(2 * n):               # go round twice
        x = nums[i % n]                  # current number
        while stack and nums[stack[-1]] < x:  # x is bigger
            res[stack.pop()] = x         # they found their answer
        if i < n:                        # first round only
            stack.append(i)              # this index waits
    return res                           # all answers

print(next_greater([5]))  # best case
print(next_greater([1, 2, 1]))  # average case
print(next_greater([5, 4, 3, 2, 1]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int[] nextGreater(int[] nums) {                // circular array
        int n = nums.length;                              // length
        int[] res = new int[n];                           // answers
        Arrays.fill(res, -1);                             // -1 by default
        Deque<Integer> stack = new ArrayDeque<>();        // indexes still waiting
        for (int i = 0; i < 2 * n; i++) {                 // go round twice
            int x = nums[i % n];                          // current number
            while (!stack.isEmpty() && nums[stack.peek()] < x) // x is bigger
                res[stack.pop()] = x;                     // they found their answer
            if (i < n) stack.push(i);                     // this index waits
        }                                             // end of this block
        return res;                                       // all answers
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(nextGreater(new int[]{5})));  // best case
        System.out.println(show(nextGreater(new int[]{1, 2, 1})));  // average case
        System.out.println(show(nextGreater(new int[]{5, 4, 3, 2, 1})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,2,1]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `n = len(nums)` | length | nums = [1,2,1], n = 3 |
| 2 | `res = [-1] * n` | answers, -1 by default | res = [-1,-1,-1] |
| 3 | `stack = []` | indexes still waiting | stack = [] |
| 4 | `for i in range(2 * n):` | go round twice | i = 0 |
| 5 | `x = nums[i % n]` | current number | x = 1 |
| 6 | `while stack and nums[stack[-1]] < x:` | x is bigger | - |
| 7 | `if i < n:` | first round only | - |
| 8 | `stack.append(i)` | this index waits | stack = [0] |
| 9 | `for i in range(2 * n):` | go round twice | i = 1 |
| 10 | `x = nums[i % n]` | current number | x = 2 |
| 11 | `while stack and nums[stack[-1]] < x:` | x is bigger | - |
| 12 | `res[stack.pop()] = x` | they found their answer | res = [2,-1,-1], stack = [] |
| 13 | `while stack and nums[stack[-1]] < x:` | x is bigger | - |
| 14 | `if i < n:` | first round only | - |
| 15 | `stack.append(i)` | this index waits | stack = [1] |
| 16 | `for i in range(2 * n):` | go round twice | i = 2 |
| 17 | `x = nums[i % n]` | current number | x = 1 |
| 18 | `while stack and nums[stack[-1]] < x:` | x is bigger | - |
| 19 | `if i < n:` | first round only | - |
| 20 | `stack.append(i)` | this index waits | stack = [1,2] |
| 21 | `for i in range(2 * n):` | go round twice | i = 3 |
| 22 | `x = nums[i % n]` | current number | - |
| 23 | `while stack and nums[stack[-1]] < x:` | x is bigger | - |
| 24 | `if i < n:` | first round only | - |
| 25 | `for i in range(2 * n):` | go round twice | i = 4 |
| 26 | `x = nums[i % n]` | current number | x = 2 |
| 27 | `while stack and nums[stack[-1]] < x:` | x is bigger | - |
| 28 | `res[stack.pop()] = x` | they found their answer | res = [2,-1,2], stack = [1] |
| 29 | `while stack and nums[stack[-1]] < x:` | x is bigger | - |
| 30 | `if i < n:` | first round only | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[2,-1,2]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, 2, 1` |

**Rule:** At least one number.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [5] | [-1] | One item has no greater | O(1) |
| Average | nums = [1,2,1] | [2,-1,2] | One goes round | O(n) |
| Worst | nums = [5,4,3,2,1] | [-1,5,5,5,5] | Everyone waits for the second round | O(n) |

## Hints and notes

- **Use it when:** each item needs the next bigger one
- **Clue words:** next greater, circular
- **Do not use it when:** you only need the single maximum
- **Common mistake:** pushing indexes again in round two
- **Remember:** "Wait on the stack until someone bigger comes"
