---
id: leetcode-medium-19-minimum-operations-to-convert-all-elements-to-zero
title: "Minimum Operations to Convert All Elements to Zero"
site: leetcode
level: medium
number: 19
topic: "Monotonic stack"
data_structure: "Array and Stack"
method: "Count each new level"
time: "O(n)"
space: "O(n)"
---

# 19. Minimum Operations to Convert All Elements to Zero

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

All numbers are zero or more. In one operation, choose a part of the array and turn **all copies of its smallest non-zero number** in that part into 0. Find the fewest operations to make everything 0.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array and Stack |
| Topic | Monotonic stack |
| Method | Count each new level |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Fruit towers of different heights. One wipe removes all towers of the same lowest height in one stretch, but a shorter tower in between breaks the stretch.

## Picture

```text
[1, 2, 1, 2, 1, 2]
all the 1s go together      -> 1 operation
each 2 is now alone         -> 3 operations    total 4
```

## The idea

Keep a stack of increasing values. A value needs a new operation only if it is not already open on the stack. A smaller value closes all bigger ones.

## Code

### Python
```python
def min_operations(nums):                  # the numbers
    stack = []                             # open levels, increasing
    ops = 0                                # operations counted
    for x in nums:                         # read left to right
        while stack and stack[-1] > x:     # bigger levels cannot continue
            stack.pop()                    # close them
        if x > 0 and (not stack or stack[-1] < x):  # a new level starts
            ops += 1                       # it needs one operation
            stack.append(x)                # keep this level open
    return ops                             # give the count

print(min_operations([0]))  # best case
print(min_operations([1, 2, 1, 2, 1, 2]))  # average case
print(min_operations([1, 2, 3, 4, 5]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int minOperations(int[] nums) {            // the numbers
        Deque<Integer> stack = new ArrayDeque<>();    // open levels, increasing
        int ops = 0;                                  // operations counted
        for (int x : nums) {                          // read left to right
            while (!stack.isEmpty() && stack.peek() > x) // bigger levels cannot continue
                stack.pop();                          // close them
            if (x > 0 && (stack.isEmpty() || stack.peek() < x)) { // a new level starts
                ops++;                                // it needs one operation
                stack.push(x);                        // keep this level open
            }                                         // end of this block
        }                                             // end of this block
        return ops;                                   // give the count
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(minOperations(new int[]{0})));  // best case
        System.out.println(show(minOperations(new int[]{1, 2, 1, 2, 1, 2})));  // average case
        System.out.println(show(minOperations(new int[]{1, 2, 3, 4, 5})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,2,1,2,1,2]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `stack = []` | open levels, increasing | nums = [1,2,1,2,1,2], stack = [] |
| 2 | `ops = 0` | operations counted | ops = 0 |
| 3 | `for x in nums:` | read left to right | x = 1 |
| 4 | `while stack and stack[-1] > x:` | bigger levels cannot continue | - |
| 5 | `if x > 0 and (not stack or stack[-1] < x):` | a new level starts | - |
| 6 | `ops += 1` | it needs one operation | ops = 1 |
| 7 | `stack.append(x)` | keep this level open | stack = [1] |
| 8 | `for x in nums:` | read left to right | x = 2 |
| 9 | `while stack and stack[-1] > x:` | bigger levels cannot continue | - |
| 10 | `if x > 0 and (not stack or stack[-1] < x):` | a new level starts | - |
| 11 | `ops += 1` | it needs one operation | ops = 2 |
| 12 | `stack.append(x)` | keep this level open | stack = [1,2] |
| 13 | `for x in nums:` | read left to right | x = 1 |
| 14 | `while stack and stack[-1] > x:` | bigger levels cannot continue | - |
| 15 | `stack.pop()` | close them | stack = [1] |
| 16 | `while stack and stack[-1] > x:` | bigger levels cannot continue | - |
| 17 | `if x > 0 and (not stack or stack[-1] < x):` | a new level starts | - |
| 18 | `for x in nums:` | read left to right | x = 2 |
| 19 | `while stack and stack[-1] > x:` | bigger levels cannot continue | - |
| 20 | `if x > 0 and (not stack or stack[-1] < x):` | a new level starts | - |
| 21 | `ops += 1` | it needs one operation | ops = 3 |
| 22 | `stack.append(x)` | keep this level open | stack = [1,2] |
| 23 | `for x in nums:` | read left to right | x = 1 |
| 24 | `while stack and stack[-1] > x:` | bigger levels cannot continue | - |
| 25 | `stack.pop()` | close them | stack = [1] |
| 26 | `while stack and stack[-1] > x:` | bigger levels cannot continue | - |
| 27 | `if x > 0 and (not stack or stack[-1] < x):` | a new level starts | - |
| 28 | `for x in nums:` | read left to right | x = 2 |
| 29 | `while stack and stack[-1] > x:` | bigger levels cannot continue | - |
| 30 | `if x > 0 and (not stack or stack[-1] < x):` | a new level starts | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `4`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, 2, 1, 2, 1, 2` |

**Rule:** Numbers 0 or more.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [0] | 0 | Already zero | O(1) |
| Average | nums = [1,2,1,2,1,2] | 4 | Small values split big ones | O(n) |
| Worst | nums = [1,2,3,4,5] | 5 | Every value is a new level, the stack grows fully | O(n) |

## Hints and notes

- **Use it when:** equal values can be handled together unless something smaller is between
- **Clue words:** minimum operations, subarray minimum
- **Do not use it when:** the operation can remove any values anywhere
- **Common mistake:** counting each distinct value once only
- **Remember:** "A smaller number breaks the chain"
