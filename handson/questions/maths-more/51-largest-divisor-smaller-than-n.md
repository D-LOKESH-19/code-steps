---
id: handson-maths-more-51-largest-divisor-smaller-than-n
title: "Largest Divisor Smaller than n"
site: handson
level: maths-more
number: 51
topic: "Number theory"
data_structure: "Numbers"
method: "Find the smallest divisor first"
time: "O(sqrt n)"
space: "O(1)"
---

# 51. Largest Divisor Smaller than n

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

Find the largest divisor of n that is less than n. n = 100 → 50.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Numbers |
| Topic | Number theory |
| Method | Find the smallest divisor first |
| Time | O(sqrt n) |
| Space | O(1) |

## Real-life example

Cut a cake into the fewest equal shares (more than one): how big is each share?

## Picture

```text
100 = 2 x 50  -> answer 50
```

## The idea

The largest divisor is n divided by the smallest divisor above 1. A prime gives 1.

## Code

### Python
```python
def largest_divisor(n):              # number, 2 or more
    d = 2                            # smallest possible
    while d * d <= n:                # up to square root
        if n % d == 0:               # first divisor
            return n // d            # its partner is the biggest
        d += 1                       # next
    return 1                         # n is prime

print(largest_divisor(100))  # best case
print(largest_divisor(91))  # average case
print(largest_divisor(9973))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int largestDivisor(int n) {                // number, 2 or more
        for (int d = 2; (long) d * d <= n; d++)       // up to square root
            if (n % d == 0) return n / d;             // its partner is the biggest
        return 1;                                     // n is prime
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(largestDivisor(100)));  // best case
        System.out.println(show(largestDivisor(91)));  // average case
        System.out.println(show(largestDivisor(9973)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 91

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `d = 2` | smallest possible | n = 91, d = 2 |
| 2 | `while d * d <= n:` | up to square root | - |
| 3 | `if n % d == 0:` | first divisor | - |
| 4 | `d += 1` | next | d = 3 |
| 5 | `while d * d <= n:` | up to square root | - |
| 6 | `if n % d == 0:` | first divisor | - |
| 7 | `d += 1` | next | d = 4 |
| 8 | `while d * d <= n:` | up to square root | - |
| 9 | `if n % d == 0:` | first divisor | - |
| 10 | `d += 1` | next | d = 5 |
| 11 | `while d * d <= n:` | up to square root | - |
| 12 | `if n % d == 0:` | first divisor | - |
| 13 | `d += 1` | next | d = 6 |
| 14 | `while d * d <= n:` | up to square root | - |
| 15 | `if n % d == 0:` | first divisor | - |
| 16 | `d += 1` | next | d = 7 |
| 17 | `while d * d <= n:` | up to square root | - |
| 18 | `if n % d == 0:` | first divisor | - |
| 19 | `return n // d` | its partner is the biggest | - |

**Answer:** `13`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `91` |

**Rule:** n from 2 to 100000.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 100 | 50 | Even number, found at once | O(1) |
| Average | n = 91 | 13 | Takes a few tries | O(sqrt n) |
| Worst | n = 9973 | 1 | Prime, we try everything | O(sqrt n) |

## Hints and notes

- **Use it when:** you need the biggest factor
- **Clue words:** largest divisor
- **Do not use it when:** you need all divisors
- **Common mistake:** returning n itself
- **Remember:** "Smallest factor gives the biggest partner"
