---
id: hackerrank-medium-11-find-index-combinations-with-target-weight-sum
title: "Find Index Combinations with Target Weight Sum"
site: hackerrank
level: medium
number: 11
topic: "Backtracking"
data_structure: "Array"
method: "Take or skip each index"
time: "O(2^n)"
space: "O(n)"
---

# 11. Find Index Combinations with Target Weight Sum

HackerRank · Medium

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

### 8. Add to / remove from the end of a list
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

### 9. Recursion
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

All weights are positive. Return **every set of indexes** (each used once) whose weights add up to the target.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Backtracking |
| Method | Take or skip each index |
| Time | O(2^n) |
| Space | O(n) |

## Real-life example

Which groups of fruits weigh exactly 5 kg on the scale?

## Picture

```text
weights [2, 3, 1, 4], target 5
[0,1] = 2+3     [2,3] = 1+4
```

## The idea

Start with an empty bag. Add an index, go deeper, then take it out and try the next one.

## Code

### Python
```python
def find_combos(weights, target):      # weights and the wanted total
    result = []                        # all valid index sets
    path = []                          # indexes chosen now
    def go(start, left):               # choose from start, still need left
        if left == 0:                  # exact weight reached
            result.append(path[:])     # save a copy
            return                     # weights are positive, so stop
        for i in range(start, len(weights)):  # try each next index
            if weights[i] <= left:     # it fits
                path.append(i)         # choose it
                go(i + 1, left - weights[i])  # continue after it
                path.pop()             # remove it (undo)
    go(0, target)                      # start with everything needed
    return result                      # give all sets

print(find_combos([9, 8], 5))  # best case
print(find_combos([2, 3, 1, 4], 5))  # average case
print(find_combos([1, 1, 1, 1, 1], 3))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<List<Integer>> findCombos(int[] weights, int target) { // weights and the wanted total
        List<List<Integer>> result = new ArrayList<>();               // all valid index sets
        go(0, target, weights, new ArrayList<>(), result);            // start with everything needed
        return result;                                                // give all sets
    }                                                 // end of this block
    static void go(int start, int left, int[] weights, List<Integer> path, List<List<Integer>> result) { // choose from start, still need left
        if (left == 0) {                                              // exact weight reached
            result.add(new ArrayList<>(path));                        // save a copy
            return;                                                   // weights are positive, so stop
        }                                             // end of this block
        for (int i = start; i < weights.length; i++)                  // try each next index
            if (weights[i] <= left) {                                 // it fits
                path.add(i);                                          // choose it
                go(i + 1, left - weights[i], weights, path, result);  // continue after it
                path.remove(path.size() - 1);                         // remove it (undo)
            }                                         // end of this block
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(findCombos(new int[]{9, 8}, 5)));  // best case
        System.out.println(show(findCombos(new int[]{2, 3, 1, 4}, 5)));  // average case
        System.out.println(show(findCombos(new int[]{1, 1, 1, 1, 1}, 3)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): weights = [2,3,1,4], target = 5

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `result = []` | all valid index sets | weights = [2,3,1,4], target = 5, result = [] |
| 2 | `path = []` | indexes chosen now | path = [] |
| 3 | `def go(start, left):` | choose from start, still need left | - |
| 4 | `go(0, target)` | start with everything needed | result = [[0,1],[2,3]] |
| 5 | `if left == 0:` | exact weight reached | start = 0, left = 5, path = [], result = [] |
| 6 | `for i in range(start, len(weights)):` | try each next index | i = 0 |
| 7 | `if weights[i] <= left:` | it fits | - |
| 8 | `path.append(i)` | choose it | path = [0] |
| 9 | `go(i + 1, left - weights[i])` | continue after it | result = [[0,1]] |
| 10 | `if left == 0:` | exact weight reached | start = 1, left = 3, result = [] |
| 11 | `for i in range(start, len(weights)):` | try each next index | i = 1 |
| 12 | `if weights[i] <= left:` | it fits | - |
| 13 | `path.append(i)` | choose it | path = [0,1] |
| 14 | `go(i + 1, left - weights[i])` | continue after it | result = [[0,1]] |
| 15 | `if left == 0:` | exact weight reached | start = 2, left = 0, result = [] |
| 16 | `result.append(path[:])` | save a copy | result = [[0,1]] |
| 17 | `return` | weights are positive, so stop | - |
| 18 | `path.pop()` | remove it (undo) | start = 1, left = 3, i = 1, path = [0] |
| 19 | `for i in range(start, len(weights)):` | try each next index | i = 2 |
| 20 | `if weights[i] <= left:` | it fits | - |
| 21 | `path.append(i)` | choose it | path = [0,2] |
| 22 | `go(i + 1, left - weights[i])` | continue after it | - |
| 23 | `if left == 0:` | exact weight reached | start = 3, left = 2 |
| 24 | `for i in range(start, len(weights)):` | try each next index | i = 3 |
| 25 | `if weights[i] <= left:` | it fits | - |
| 26 | `for i in range(start, len(weights)):` | try each next index | - |
| 27 | `path.pop()` | remove it (undo) | start = 1, left = 3, i = 2, path = [0] |
| 28 | `for i in range(start, len(weights)):` | try each next index | i = 3 |
| 29 | `if weights[i] <= left:` | it fits | - |
| 30 | `for i in range(start, len(weights)):` | try each next index | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[[0,1],[2,3]]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| weights | int[] | `2, 3, 1, 4` |
| target | int | `5` |

**Rule:** Up to 12 weights, all positive. Target 1 to 100.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | weights = [9,8], target = 5 | [] | Nothing fits | O(n) |
| Average | weights = [2,3,1,4], target = 5 | [[0,1],[2,3]] | Two answers | O(2^n) |
| Worst | weights = [1,1,1,1,1], target = 3 | [[0,1,2],[0,1,3],[0,1,4],[0,2,3],[0,2,4],[0,3,4],[1,2,3],[1,2,4],[1,3,4],[2,3,4]] | Many equal weights give many answers | O(2^n) |

## Hints and notes

- **Use it when:** you must list all groups, not just count
- **Clue words:** all combinations, sum equals target
- **Do not use it when:** you only need yes/no or a count; use DP
- **Common mistake:** saving the path itself instead of a copy
- **Remember:** "Choose, explore, un-choose"
