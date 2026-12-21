---
id: leetcode-medium-28-spiral-matrix
title: "Spiral Matrix"
site: leetcode
level: medium
number: 28
topic: "Simulation"
data_structure: "2D grid"
method: "Four walls that move inward"
time: "O(m * n)"
space: "O(1) extra"
---

# 28. Spiral Matrix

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

## The question

Return all numbers of a grid in spiral order, clockwise from the top left.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | 2D grid |
| Topic | Simulation |
| Method | Four walls that move inward |
| Time | O(m * n) |
| Space | O(1) extra |

## Real-life example

Eating a square cake from the outer edge to the middle.

## Picture

```text
1 2 3
4 5 6   ->  1 2 3 6 9 8 7 4 5
7 8 9
```

## The idea

Keep four walls: top, bottom, left, right. Walk one side, move that wall inward, repeat.

## Code

### Python
```python
def spiral(matrix):                          # the grid
    out = []                                 # numbers in spiral order
    top, bottom = 0, len(matrix) - 1         # top and bottom walls
    left, right = 0, len(matrix[0]) - 1      # left and right walls
    while top <= bottom and left <= right:   # something is left
        for c in range(left, right + 1):     # go right along the top
            out.append(matrix[top][c])       # take it
        top += 1                             # top wall moves down
        for r in range(top, bottom + 1):     # go down the right side
            out.append(matrix[r][right])     # take it
        right -= 1                           # right wall moves left
        if top <= bottom:                    # a bottom row remains
            for c in range(right, left - 1, -1):  # go left
                out.append(matrix[bottom][c])     # take it
            bottom -= 1                      # bottom wall moves up
        if left <= right:                    # a left column remains
            for r in range(bottom, top - 1, -1):  # go up
                out.append(matrix[r][left])       # take it
            left += 1                        # left wall moves right
    return out                               # give the order

print(spiral([[7]]))  # best case
print(spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]]))  # average case
print(spiral([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> spiralOrder(int[][] matrix) {      // the grid
        List<Integer> out = new ArrayList<>();              // numbers in spiral order
        int top = 0, bottom = matrix.length - 1;            // top and bottom walls
        int left = 0, right = matrix[0].length - 1;         // left and right walls
        while (top <= bottom && left <= right) {            // something is left
            for (int c = left; c <= right; c++) out.add(matrix[top][c]);   // go right along the top
            top++;                                          // top wall moves down
            for (int r = top; r <= bottom; r++) out.add(matrix[r][right]); // go down the right side
            right--;                                        // right wall moves left
            if (top <= bottom) {                            // a bottom row remains
                for (int c = right; c >= left; c--) out.add(matrix[bottom][c]); // go left
                bottom--;                                   // bottom wall moves up
            }                                         // end of this block
            if (left <= right) {                            // a left column remains
                for (int r = bottom; r >= top; r--) out.add(matrix[r][left]);   // go up
                left++;                                     // left wall moves right
            }                                         // end of this block
        }                                             // end of this block
        return out;                                         // give the order
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(spiralOrder(new int[][]{{7}})));  // best case
        System.out.println(show(spiralOrder(new int[][]{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}})));  // average case
        System.out.println(show(spiralOrder(new int[][]{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): matrix = [[1,2,3],[4,5,6],[7,8,9]]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `out = []` | numbers in spiral order | matrix = [[1,2,3],[4,5,6],[7,8,9]], out = [] |
| 2 | `top, bottom = 0, len(matrix) - 1` | top and bottom walls | top = 0, bottom = 2 |
| 3 | `left, right = 0, len(matrix[0]) - 1` | left and right walls | left = 0, right = 2 |
| 4 | `while top <= bottom and left <= right:` | something is left | - |
| 5 | `for c in range(left, right + 1):` | go right along the top | c = 0 |
| 6 | `out.append(matrix[top][c])` | take it | out = [1] |
| 7 | `for c in range(left, right + 1):` | go right along the top | c = 1 |
| 8 | `out.append(matrix[top][c])` | take it | out = [1,2] |
| 9 | `for c in range(left, right + 1):` | go right along the top | c = 2 |
| 10 | `out.append(matrix[top][c])` | take it | out = [1,2,3] |
| 11 | `for c in range(left, right + 1):` | go right along the top | - |
| 12 | `top += 1` | top wall moves down | top = 1 |
| 13 | `for r in range(top, bottom + 1):` | go down the right side | r = 1 |
| 14 | `out.append(matrix[r][right])` | take it | out = [1,2,3,6] |
| 15 | `for r in range(top, bottom + 1):` | go down the right side | r = 2 |
| 16 | `out.append(matrix[r][right])` | take it | out = [1,2,3,6,9] |
| 17 | `for r in range(top, bottom + 1):` | go down the right side | - |
| 18 | `right -= 1` | right wall moves left | right = 1 |
| 19 | `if top <= bottom:` | a bottom row remains | - |
| 20 | `for c in range(right, left - 1, -1):` | go left | c = 1 |
| 21 | `out.append(matrix[bottom][c])` | take it | out = [1,2,3,6,9,8] |
| 22 | `for c in range(right, left - 1, -1):` | go left | c = 0 |
| 23 | `out.append(matrix[bottom][c])` | take it | out = [1,2,3,6,9,8,7] |
| 24 | `for c in range(right, left - 1, -1):` | go left | - |
| 25 | `bottom -= 1` | bottom wall moves up | bottom = 1 |
| 26 | `if left <= right:` | a left column remains | - |
| 27 | `for r in range(bottom, top - 1, -1):` | go up | r = 1 |
| 28 | `out.append(matrix[r][left])` | take it | out = [1,2,3,6,9,8,7,4] |
| 29 | `for r in range(bottom, top - 1, -1):` | go up | - |
| 30 | `left += 1` | left wall moves right | left = 1 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[1,2,3,6,9,8,7,4,5]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| matrix | int[][] | `[1, 2, 3], [4, 5, 6], [7, 8, 9]` |

**Rule:** A rectangle: every row the same length.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | matrix = [[7]] | [7] | One cell | O(1) |
| Average | matrix = [[1,2,3],[4,5,6],[7,8,9]] | [1,2,3,6,9,8,7,4,5] | Square grid | O(m * n) |
| Worst | matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]] | [1,2,3,4,8,12,11,10,9,5,6,7] | Wide grid, every cell once | O(m * n) |

## Hints and notes

- **Use it when:** you walk a grid layer by layer
- **Clue words:** spiral, clockwise
- **Do not use it when:** you need normal row order
- **Common mistake:** reading a row or column twice in thin grids
- **Remember:** "Walk a wall, then shrink it"
