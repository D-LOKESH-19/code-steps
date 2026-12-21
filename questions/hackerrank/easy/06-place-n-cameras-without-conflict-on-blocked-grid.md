---
id: hackerrank-easy-06-place-n-cameras-without-conflict-on-blocked-grid
title: "Place N Cameras Without Conflict on Blocked Grid"
site: hackerrank
level: easy
number: 6
topic: "Backtracking"
data_structure: "2D grid"
method: "Place one row at a time and undo"
time: "O(n!)"
space: "O(n)"
---

# 6. Place N Cameras Without Conflict on Blocked Grid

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

### 6. Set (HashSet in Java)
- **What:** A bag that never keeps the same thing twice.
- **Why:** To check very fast if we saw something before.

**Python**
```python
s = set()
s.add(5)                # put in
print(5 in s)           # True
```
**Java**
```java
Set<Integer> s = new HashSet<>();
s.add(5);              // put in
s.contains(5);         // true
```

### 7. Recursion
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

On an n x n grid, place n cameras so that no two share a row, column or diagonal. Some cells are blocked. **Count the valid ways.** `blocked` lists cells as [row, column].

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | 2D grid |
| Topic | Backtracking |
| Method | Place one row at a time and undo |
| Time | O(n!) |
| Space | O(n) |

## Real-life example

Put n fruit bowls on a tray of squares. No two bowls may be in the same line, straight or slanted. Some squares are wet, so no bowl there.

## Picture

```text
4 x 4, one valid way (C = camera)
. C . .
. . . C
C . . .
. . C .
```

## The idea

Try each column in row 0, then row 1, and so on. If a column or diagonal is taken, skip it. After trying, remove the camera and try the next. This is *try, go deeper, undo*.

## Code

### Python
```python
def count_ways(n, blocked):               # grid size and blocked cells
    bad = set((r, c) for r, c in blocked) # blocked cells for fast check
    cols, d1, d2 = set(), set(), set()    # used columns and two diagonals
    def place(row):                       # put a camera in this row
        if row == n:                      # all rows are filled
            return 1                      # one valid way found
        ways = 0                          # ways from this row
        for c in range(n):                # try every column
            if (row, c) in bad or c in cols or row - c in d1 or row + c in d2:  # not safe
                continue                  # skip this column
            cols.add(c); d1.add(row - c); d2.add(row + c)  # place the camera
            ways += place(row + 1)        # fill the next row
            cols.remove(c); d1.remove(row - c); d2.remove(row + c)  # remove it (undo)
        return ways                       # total ways for this row
    return place(0)                       # start from the first row

print(count_ways(1, []))  # best case
print(count_ways(4, []))  # average case
print(count_ways(6, []))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int countWays(int n, int[][] blocked) {          // grid size and blocked cells
        boolean[][] bad = new boolean[n][n];                // blocked cells for fast check
        for (int[] b : blocked) bad[b[0]][b[1]] = true;     // mark each blocked cell
        return place(0, n, bad, new HashSet<>(), new HashSet<>(), new HashSet<>()); // start from the first row
    }                                                 // end of this block
    static int place(int row, int n, boolean[][] bad, Set<Integer> cols, Set<Integer> d1, Set<Integer> d2) { // put a camera in this row
        if (row == n) return 1;                             // one valid way found
        int ways = 0;                                       // ways from this row
        for (int c = 0; c < n; c++) {                       // try every column
            if (bad[row][c] || cols.contains(c) || d1.contains(row - c) || d2.contains(row + c)) // not safe
                continue;                                   // skip this column
            cols.add(c); d1.add(row - c); d2.add(row + c);  // place the camera
            ways += place(row + 1, n, bad, cols, d1, d2);   // fill the next row
            cols.remove(c); d1.remove(row - c); d2.remove(row + c); // remove it (undo)
        }                                             // end of this block
        return ways;                                        // total ways for this row
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(countWays(1, new int[][]{})));  // best case
        System.out.println(show(countWays(4, new int[][]{})));  // average case
        System.out.println(show(countWays(6, new int[][]{})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 4, blocked = []

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `bad = set((r, c) for r, c in blocked)` | blocked cells for fast check | n = 4, blocked = [], bad = [] |
| 2 | `cols, d1, d2 = set(), set(), set()` | used columns and two diagonals | cols = [], d1 = [], d2 = [] |
| 3 | `def place(row):` | put a camera in this row | - |
| 4 | `return place(0)` | start from the first row | - |
| 5 | `if row == n:` | all rows are filled | row = 0, bad = [], cols = [], d1 = [] |
| 6 | `ways = 0` | ways from this row | ways = 0 |
| 7 | `for c in range(n):` | try every column | c = 0 |
| 8 | `if (row, c) in bad or c in cols or row - c in d1 or row + c in d2:` | not safe | - |
| 9 | `cols.add(c); d1.add(row - c); d2.add(row + c)` | place the camera | cols = [0], d1 = [0], d2 = [0] |
| 10 | `ways += place(row + 1)` | fill the next row | - |
| 11 | `if row == n:` | all rows are filled | row = 1 |
| 12 | `ways = 0` | ways from this row | ways = 0 |
| 13 | `for c in range(n):` | try every column | c = 0 |
| 14 | `if (row, c) in bad or c in cols or row - c in d1 or row + c in d2:` | not safe | - |
| 15 | `continue` | skip this column | - |
| 16 | `for c in range(n):` | try every column | c = 1 |
| 17 | `if (row, c) in bad or c in cols or row - c in d1 or row + c in d2:` | not safe | - |
| 18 | `continue` | skip this column | - |
| 19 | `for c in range(n):` | try every column | c = 2 |
| 20 | `if (row, c) in bad or c in cols or row - c in d1 or row + c in d2:` | not safe | - |
| 21 | `cols.add(c); d1.add(row - c); d2.add(row + c)` | place the camera | cols = [0,2], d1 = [-1,0], d2 = [0,3] |
| 22 | `ways += place(row + 1)` | fill the next row | - |
| 23 | `if row == n:` | all rows are filled | row = 2 |
| 24 | `ways = 0` | ways from this row | ways = 0 |
| 25 | `for c in range(n):` | try every column | c = 0 |
| 26 | `if (row, c) in bad or c in cols or row - c in d1 or row + c in d2:` | not safe | - |
| 27 | `continue` | skip this column | - |
| 28 | `for c in range(n):` | try every column | c = 1 |
| 29 | `if (row, c) in bad or c in cols or row - c in d1 or row + c in d2:` | not safe | - |
| 30 | `continue` | skip this column | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `2`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `4` |
| blocked | int[][] | `(empty)` |

**Rule:** n from 1 to 6. Blocked cells as [row, column] inside the grid, or empty.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 1, blocked = [] | 1 | Only one cell | O(1) |
| Average | n = 4, blocked = [] | 2 | Normal 4 x 4 grid gives 2 ways | O(n!) |
| Worst | n = 6, blocked = [] | 4 | Bigger grid with nothing blocked means the most trying | O(n!) |

## Hints and notes

- **Use it when:** you must try many arrangements under rules
- **Clue words:** place, no conflict, count all ways, n-queens
- **Do not use it when:** n is large (above about 15)
- **Common mistake:** forgetting to undo after the recursive call
- **Remember:** "Choose, explore, un-choose"
