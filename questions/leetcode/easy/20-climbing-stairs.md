---
id: leetcode-easy-20-climbing-stairs
title: "Climbing Stairs"
site: leetcode
level: easy
number: 20
topic: "Dynamic programming"
data_structure: "Numbers"
method: "Fibonacci pattern"
time: "O(n)"
space: "O(1)"
---

# 20. Climbing Stairs

LeetCode · Easy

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

## The question

A staircase has n steps. You climb 1 or 2 steps at a time. How many different ways reach the top?

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Numbers |
| Topic | Dynamic programming |
| Method | Fibonacci pattern |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Eating n grapes, one or two at a time. In how many orders can you finish?

## Picture

```text
n = 3 : 1+1+1, 1+2, 2+1  -> 3 ways
```

## The idea

To reach step n you came from step n-1 or n-2, so add their ways.

## Code

### Python
```python
def climb(n):                    # number of steps
    a, b = 1, 1                  # ways for step 0 and step 1
    for _ in range(n - 1):       # move up one step at a time
        a, b = b, a + b          # new ways = last two added
    return b                     # ways to reach the top

print(climb(1))  # best case
print(climb(5))  # average case
print(climb(45))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int climbStairs(int n) {          // number of steps
        int a = 1, b = 1;                    // ways for step 0 and step 1
        for (int i = 1; i < n; i++) {        // move up one step at a time
            int next = a + b;                // new ways = last two added
            a = b; b = next;                 // slide forward
        }                                             // end of this block
        return b;                            // ways to reach the top
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(climbStairs(1)));  // best case
        System.out.println(show(climbStairs(5)));  // average case
        System.out.println(show(climbStairs(45)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 5

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `a, b = 1, 1` | ways for step 0 and step 1 | n = 5, a = 1, b = 1 |
| 2 | `for _ in range(n - 1):` | move up one step at a time | _ = 0 |
| 3 | `a, b = b, a + b` | new ways = last two added | b = 2 |
| 4 | `for _ in range(n - 1):` | move up one step at a time | _ = 1 |
| 5 | `a, b = b, a + b` | new ways = last two added | a = 2, b = 3 |
| 6 | `for _ in range(n - 1):` | move up one step at a time | _ = 2 |
| 7 | `a, b = b, a + b` | new ways = last two added | a = 3, b = 5 |
| 8 | `for _ in range(n - 1):` | move up one step at a time | _ = 3 |
| 9 | `a, b = b, a + b` | new ways = last two added | a = 5, b = 8 |
| 10 | `for _ in range(n - 1):` | move up one step at a time | - |
| 11 | `return b` | ways to reach the top | - |

**Answer:** `8`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `5` |

**Rule:** n from 1 to 45.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 1 | 1 | One step | O(1) |
| Average | n = 5 | 8 | Small staircase | O(n) |
| Worst | n = 45 | 1836311903 | The largest input | O(n) |

## Hints and notes

- **Use it when:** each step depends on the previous two
- **Clue words:** ways to climb, 1 or 2 steps
- **Do not use it when:** the step sizes are many; use a full dp table
- **Common mistake:** plain recursion, which repeats work and is very slow
- **Remember:** "Came from one below or two below"
