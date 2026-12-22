---
id: handson-maths-more-50-count-proper-divisors
title: "Count Proper Divisors"
site: handson
level: maths-more
number: 50
topic: "Number theory"
data_structure: "Numbers"
method: "Check up to the square root"
time: "O(sqrt n)"
space: "O(1)"
---

# 50. Count Proper Divisors

Hands-on · Maths More · Sheet S.No 70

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

## The question

Find the count of proper divisors of n (excluding n). 28 → 5 (1, 2, 4, 7, 14).

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Numbers |
| Topic | Number theory |
| Method | Check up to the square root |
| Time | O(sqrt n) |
| Space | O(1) |

## Real-life example

In how many equal group sizes can you share 28 sweets, not counting one group of all 28?

## Picture

```text
28: 1x28  2x14  4x7  -> 6 divisors, minus 28 = 5
```

## The idea

Divisors come in pairs, so checking up to the square root is enough.

## Code

### Python
```python
def count_divisors(n):                 # positive number
    total = 0                          # all divisors
    d = 1                              # start
    while d * d <= n:                  # up to square root
        if n % d == 0:                 # d divides n
            total += 1 if d * d == n else 2  # count the pair
        d += 1                         # next
    return total - 1                   # leave out n itself

print(count_divisors(1))  # best case
print(count_divisors(28))  # average case
print(count_divisors(9973))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int countDivisors(int n) {                  // positive number
        int total = 0;                                 // all divisors
        for (int d = 1; (long) d * d <= n; d++)        // up to square root
            if (n % d == 0)                            // d divides n
                total += (long) d * d == n ? 1 : 2;    // count the pair
        return total - 1;                              // leave out n itself
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(countDivisors(1)));  // best case
        System.out.println(show(countDivisors(28)));  // average case
        System.out.println(show(countDivisors(9973)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 28

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `total = 0` | all divisors | n = 28, total = 0 |
| 2 | `d = 1` | start | d = 1 |
| 3 | `while d * d <= n:` | up to square root | - |
| 4 | `if n % d == 0:` | d divides n | - |
| 5 | `total += 1 if d * d == n else 2` | count the pair | total = 2 |
| 6 | `d += 1` | next | d = 2 |
| 7 | `while d * d <= n:` | up to square root | - |
| 8 | `if n % d == 0:` | d divides n | - |
| 9 | `total += 1 if d * d == n else 2` | count the pair | total = 4 |
| 10 | `d += 1` | next | d = 3 |
| 11 | `while d * d <= n:` | up to square root | - |
| 12 | `if n % d == 0:` | d divides n | - |
| 13 | `d += 1` | next | d = 4 |
| 14 | `while d * d <= n:` | up to square root | - |
| 15 | `if n % d == 0:` | d divides n | - |
| 16 | `total += 1 if d * d == n else 2` | count the pair | total = 6 |
| 17 | `d += 1` | next | d = 5 |
| 18 | `while d * d <= n:` | up to square root | - |
| 19 | `if n % d == 0:` | d divides n | - |
| 20 | `d += 1` | next | d = 6 |
| 21 | `while d * d <= n:` | up to square root | - |
| 22 | `return total - 1` | leave out n itself | - |

**Answer:** `5`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `28` |

**Rule:** n from 1 to 100000.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 1 | 0 | No proper divisor | O(1) |
| Average | n = 28 | 5 | The sheet's example | O(sqrt n) |
| Worst | n = 9973 | 1 | A prime has only 1 | O(sqrt n) |

## Hints and notes

- **Use it when:** you count factors
- **Clue words:** proper divisors
- **Do not use it when:** many queries; precompute
- **Common mistake:** counting a square root twice
- **Remember:** "Pairs up to the root"
