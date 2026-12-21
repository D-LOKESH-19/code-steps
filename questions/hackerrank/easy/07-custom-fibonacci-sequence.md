---
id: hackerrank-easy-07-custom-fibonacci-sequence
title: "Custom Fibonacci Sequence"
site: hackerrank
level: easy
number: 7
topic: "Dynamic programming"
data_structure: "Numbers"
method: "Keep only the last two values"
time: "O(n)"
space: "O(1)"
---

# 7. Custom Fibonacci Sequence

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

### 5. range()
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

A sequence starts with `a` and `b`. Every next term is the sum of the previous two. Return the term at position n (positions start at 0).

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Numbers |
| Topic | Dynamic programming |
| Method | Keep only the last two values |
| Time | O(n) |
| Space | O(1) |

## Real-life example

A fruit plant: today's new fruits equal yesterday's plus the day before's.

## Picture

```text
a = 2, b = 3
position: 0  1  2  3  4   5
value:    2  3  5  8  13  21
```

## The idea

We only need the last two values to make the next one, so we keep two variables and slide them forward.

## Code

### Python
```python
def custom_fib(a, b, n):        # first two terms and the position
    if n == 0:                  # position 0 is the first term
        return a                # give it directly
    for _ in range(n - 1):      # build terms one by one
        a, b = b, a + b         # slide the window forward
    return b                    # term at position n

print(custom_fib(2, 3, 0))  # best case
print(custom_fib(2, 3, 5))  # average case
print(custom_fib(1, 1, 50))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static long customFib(int a, int b, int n) {   // first two terms and the position
        if (n == 0) return a;                      // position 0 is the first term
        long x = a, y = b;                         // last two terms
        for (int i = 0; i < n - 1; i++) {          // build terms one by one
            long next = x + y;                     // next term
            x = y; y = next;                       // slide the window forward
        }                                             // end of this block
        return y;                                  // term at position n
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(customFib(2, 3, 0)));  // best case
        System.out.println(show(customFib(2, 3, 5)));  // average case
        System.out.println(show(customFib(1, 1, 50)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): a = 2, b = 3, n = 5

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `if n == 0:` | position 0 is the first term | a = 2, b = 3, n = 5 |
| 2 | `for _ in range(n - 1):` | build terms one by one | _ = 0 |
| 3 | `a, b = b, a + b` | slide the window forward | a = 3, b = 5 |
| 4 | `for _ in range(n - 1):` | build terms one by one | _ = 1 |
| 5 | `a, b = b, a + b` | slide the window forward | a = 5, b = 8 |
| 6 | `for _ in range(n - 1):` | build terms one by one | _ = 2 |
| 7 | `a, b = b, a + b` | slide the window forward | a = 8, b = 13 |
| 8 | `for _ in range(n - 1):` | build terms one by one | _ = 3 |
| 9 | `a, b = b, a + b` | slide the window forward | a = 13, b = 21 |
| 10 | `for _ in range(n - 1):` | build terms one by one | - |
| 11 | `return b` | term at position n | - |

**Answer:** `21`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| a | int | `2` |
| b | int | `3` |
| n | int | `5` |

**Rule:** n from 0 to 60, a and b from -1000 to 1000.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | a = 2, b = 3, n = 0 | 2 | Position 0, answered at once | O(1) |
| Average | a = 2, b = 3, n = 5 | 21 | A few turns | O(n) |
| Worst | a = 1, b = 1, n = 50 | 20365011074 | Large n needs long in Java | O(n) |

## Hints and notes

- **Use it when:** each value depends only on a few previous values
- **Clue words:** next term is sum of previous, series
- **Do not use it when:** n is huge like 10^18; use matrix power
- **Common mistake:** using int in Java, which overflows
- **Remember:** "Two boxes are enough"
