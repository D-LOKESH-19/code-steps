---
id: leetcode-medium-30-unique-paths
title: "Unique Paths"
site: leetcode
level: medium
number: 30
topic: "Dynamic programming"
data_structure: "2D grid as 1D row"
method: "Paths = top + left"
time: "O(m * n)"
space: "O(n)"
---

# 30. Unique Paths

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

A robot starts at the top left of an m x n grid and moves only right or down. How many paths reach the bottom right?

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | 2D grid as 1D row |
| Topic | Dynamic programming |
| Method | Paths = top + left |
| Time | O(m * n) |
| Space | O(n) |

## Real-life example

An ant walks on fruit box squares to the sweet at the far corner, only right or down.

## Picture

```text
3 x 3 grid counts
1 1 1
1 2 3
1 3 6   -> 6 paths
```

## The idea

Each cell's count is the count above plus the count on the left. One row is enough.

## Code

### Python
```python
def unique_paths(m, n):               # rows and columns
    row = [1] * n                     # first row: one way each
    for _ in range(1, m):             # go row by row
        for c in range(1, n):         # go column by column
            row[c] += row[c - 1]      # above + left
    return row[-1]                    # bottom right cell

print(unique_paths(1, 7))  # best case
print(unique_paths(3, 3))  # average case
print(unique_paths(10, 10))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int uniquePaths(int m, int n) {      // rows and columns
        int[] row = new int[n];                 // one row of counts
        Arrays.fill(row, 1);                    // first row: one way each
        for (int r = 1; r < m; r++)             // go row by row
            for (int c = 1; c < n; c++)         // go column by column
                row[c] += row[c - 1];           // above + left
        return row[n - 1];                      // bottom right cell
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(uniquePaths(1, 7)));  // best case
        System.out.println(show(uniquePaths(3, 3)));  // average case
        System.out.println(show(uniquePaths(10, 10)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): m = 3, n = 3

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `row = [1] * n` | first row: one way each | m = 3, n = 3, row = [1,1,1] |
| 2 | `for _ in range(1, m):` | go row by row | _ = 1 |
| 3 | `for c in range(1, n):` | go column by column | c = 1 |
| 4 | `row[c] += row[c - 1]` | above + left | row = [1,2,1] |
| 5 | `for c in range(1, n):` | go column by column | c = 2 |
| 6 | `row[c] += row[c - 1]` | above + left | row = [1,2,3] |
| 7 | `for c in range(1, n):` | go column by column | - |
| 8 | `for _ in range(1, m):` | go row by row | _ = 2 |
| 9 | `for c in range(1, n):` | go column by column | c = 1 |
| 10 | `row[c] += row[c - 1]` | above + left | row = [1,3,3] |
| 11 | `for c in range(1, n):` | go column by column | c = 2 |
| 12 | `row[c] += row[c - 1]` | above + left | row = [1,3,6] |
| 13 | `for c in range(1, n):` | go column by column | - |
| 14 | `for _ in range(1, m):` | go row by row | - |
| 15 | `return row[-1]` | bottom right cell | - |

**Answer:** `6`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| m | int | `3` |
| n | int | `3` |

**Rule:** m and n from 1 to 10.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | m = 1, n = 7 | 1 | One row, only one path | O(n) |
| Average | m = 3, n = 3 | 6 | Small grid | O(m * n) |
| Worst | m = 10, n = 10 | 48620 | Bigger grid | O(m * n) |

## Hints and notes

- **Use it when:** you count routes on a grid
- **Clue words:** only right or down, count paths
- **Do not use it when:** there are only a few obstacles and huge sizes; think of maths
- **Common mistake:** starting the first row with zeros
- **Remember:** "From above plus from left"
