---
id: handson-maths-more-45-choosing-a-team-combinations
title: "Choosing a Team (Combinations)"
site: handson
level: maths-more
number: 45
topic: "Combinatorics"
data_structure: "Numbers"
method: "C(n, r)"
time: "O(r)"
space: "O(1)"
---

# 45. Choosing a Team (Combinations)

Hands-on · Maths More · Sheet S.No 64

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

### 6. Recursion
- **What:** A function that calls itself on a smaller part, like opening a box inside a box.
- **Why:** Big problem = same small problem again. It must have a stop rule (base case).

**Python**
```python
def count(n):
    if n == 0:           # stop rule
        return 0
    return 1 + count(n - 1)  # call itself
```
**Java**
```java
static int count(int n) {
    if (n == 0) return 0;       // stop rule
    return 1 + count(n - 1);    // call itself
}
```

## The question

From 12 players select a team of 5. How many ways? How many if one specific player must be included?

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Numbers |
| Topic | Combinatorics |
| Method | C(n, r) |
| Time | O(r) |
| Space | O(1) |

## Real-life example

How many fruit salads of 5 can you make from 12 fruits?

## Picture

```text
C(12,5) = 792
one player fixed: C(11,4) = 330
```

## The idea

Order does not matter. With one player fixed, choose the other r-1 from n-1.

## Code

### Python
```python
def teams(n, r):                              # players and team size
    def choose(n, r):                         # ways to choose r of n
        ways = 1                              # start
        for i in range(1, r + 1):             # build step by step
            ways = ways * (n - r + i) // i    # exact at every step
        return ways                           # C(n, r)
    return [choose(n, r), choose(n - 1, r - 1)]  # any team, one player fixed

print(teams(1, 1))  # best case
print(teams(12, 5))  # average case
print(teams(30, 15))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int[] teams(int n, int r) {                        // players and team size
        return new int[]{choose(n, r), choose(n - 1, r - 1)}; // any team, one player fixed
    }                                                 // end of this block
    static int choose(int n, int r) {                         // ways to choose r of n
        long ways = 1;                                        // start
        for (int i = 1; i <= r; i++) ways = ways * (n - r + i) / i; // exact at every step
        return (int) ways;                                    // C(n, r)
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(teams(1, 1)));  // best case
        System.out.println(show(teams(12, 5)));  // average case
        System.out.println(show(teams(30, 15)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 12, r = 5

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `def choose(n, r):` | ways to choose r of n | n = 12, r = 5 |
| 2 | `return [choose(n, r), choose(n - 1, r - 1)]` | any team, one player fixed | - |
| 3 | `ways = 1` | start | n = 12, r = 5, ways = 1 |
| 4 | `for i in range(1, r + 1):` | build step by step | i = 1 |
| 5 | `ways = ways * (n - r + i) // i` | exact at every step | ways = 8 |
| 6 | `for i in range(1, r + 1):` | build step by step | i = 2 |
| 7 | `ways = ways * (n - r + i) // i` | exact at every step | ways = 36 |
| 8 | `for i in range(1, r + 1):` | build step by step | i = 3 |
| 9 | `ways = ways * (n - r + i) // i` | exact at every step | ways = 120 |
| 10 | `for i in range(1, r + 1):` | build step by step | i = 4 |
| 11 | `ways = ways * (n - r + i) // i` | exact at every step | ways = 330 |
| 12 | `for i in range(1, r + 1):` | build step by step | i = 5 |
| 13 | `ways = ways * (n - r + i) // i` | exact at every step | ways = 792 |
| 14 | `for i in range(1, r + 1):` | build step by step | - |
| 15 | `return ways` | C(n, r) | - |
| 16 | `ways = 1` | start | n = 11, r = 4, ways = 1 |
| 17 | `for i in range(1, r + 1):` | build step by step | i = 1 |
| 18 | `ways = ways * (n - r + i) // i` | exact at every step | ways = 8 |
| 19 | `for i in range(1, r + 1):` | build step by step | i = 2 |
| 20 | `ways = ways * (n - r + i) // i` | exact at every step | ways = 36 |
| 21 | `for i in range(1, r + 1):` | build step by step | i = 3 |
| 22 | `ways = ways * (n - r + i) // i` | exact at every step | ways = 120 |
| 23 | `for i in range(1, r + 1):` | build step by step | i = 4 |
| 24 | `ways = ways * (n - r + i) // i` | exact at every step | ways = 330 |
| 25 | `for i in range(1, r + 1):` | build step by step | - |
| 26 | `return ways` | C(n, r) | - |

**Answer:** `[792,330]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `12` |
| r | int | `5` |

**Rule:** n from 1 to 30, r from 1 to n.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 1, r = 1 | [1,1] | One player | O(1) |
| Average | n = 12, r = 5 | [792,330] | The sheet's example | O(r) |
| Worst | n = 30, r = 15 | [155117520,77558760] | Large team | O(r) |

## Hints and notes

- **Use it when:** order does not matter
- **Clue words:** how many ways to select
- **Do not use it when:** order matters (permutations)
- **Common mistake:** using factorials that overflow
- **Remember:** "Fixed player: shrink both by one"
