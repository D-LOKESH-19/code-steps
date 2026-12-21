---
id: hackerrank-medium-01-merge-and-sort-intervals
title: "Merge and Sort Intervals"
site: hackerrank
level: medium
number: 1
topic: "Intervals"
data_structure: "2D array"
method: "Sort by start, then merge"
time: "O(n log n)"
space: "O(n)"
---

# 1. Merge and Sort Intervals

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

### 6. Add to / remove from the end of a list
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

### 7. Sorting
- **What:** Arranging items in order, like apples from small to big.
- **Why:** Many problems become easy after sorting. It costs O(n log n).

**Python**
```python
sorted([3, 1, 2])       # new list [1, 2, 3]
a = [3, 1]; a.sort()    # changes a itself
```
**Java**
```java
int[] a = {3, 1, 2};
Arrays.sort(a);        // a is now 1, 2, 3
```

### 8. min() and max()
- **What:** Gives the smaller or the bigger value.
- **Why:** To keep the best answer found so far.

**Python**
```python
max(4, 9)               # 9
min([4, 9, 1])          # 1
```
**Java**
```java
Math.max(4, 9);        // 9
Math.min(4, 9);        // 4
```

## The question

You get intervals `[start, end]`. Merge all that overlap and return them sorted.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | 2D array |
| Topic | Intervals |
| Method | Sort by start, then merge |
| Time | O(n log n) |
| Space | O(n) |

## Real-life example

Fruit stall visit times: 1 to 3 o'clock and 2 to 6 o'clock overlap, so the stall was busy from 1 to 6.

## Picture

```text
1---3
  2------6
              8--10
result: 1------6   8--10
```

## The idea

After sorting by start, an interval can only overlap the last merged one.

## Code

### Python
```python
def merge_intervals(intervals):          # list of [start, end]
    result = []                          # merged intervals
    for start, end in sorted(intervals): # go in order of start
        if result and start <= result[-1][1]:  # overlaps the last one
            result[-1][1] = max(result[-1][1], end)  # stretch the end
        else:                            # there is a gap
            result.append([start, end])  # begin a new interval
    return result                        # give merged list

print(merge_intervals([[1, 2]]))  # best case
print(merge_intervals([[2, 6], [1, 3], [8, 10]]))  # average case
print(merge_intervals([[9, 10], [7, 8], [5, 6], [3, 4], [1, 2]]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int[][] mergeIntervals(int[][] intervals) {     // list of {start, end}
        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);     // go in order of start
        List<int[]> result = new ArrayList<>();            // merged intervals
        for (int[] x : intervals) {                        // take each interval
            if (!result.isEmpty() && x[0] <= result.get(result.size() - 1)[1]) // overlaps the last one
                result.get(result.size() - 1)[1] = Math.max(result.get(result.size() - 1)[1], x[1]); // stretch the end
            else                                           // there is a gap
                result.add(new int[]{x[0], x[1]});         // begin a new interval
        }                                             // end of this block
        return result.toArray(new int[0][]);               // give merged list
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(mergeIntervals(new int[][]{{1, 2}})));  // best case
        System.out.println(show(mergeIntervals(new int[][]{{2, 6}, {1, 3}, {8, 10}})));  // average case
        System.out.println(show(mergeIntervals(new int[][]{{9, 10}, {7, 8}, {5, 6}, {3, 4}, {1, 2}})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): intervals = [[2,6],[1,3],[8,10]]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `result = []` | merged intervals | intervals = [[2,6],[1,3],[8,10]], result = [] |
| 2 | `for start, end in sorted(intervals):` | go in order of start | start = 1, end = 3 |
| 3 | `if result and start <= result[-1][1]:` | overlaps the last one | - |
| 4 | `result.append([start, end])` | begin a new interval | result = [[1,3]] |
| 5 | `for start, end in sorted(intervals):` | go in order of start | start = 2, end = 6 |
| 6 | `if result and start <= result[-1][1]:` | overlaps the last one | - |
| 7 | `result[-1][1] = max(result[-1][1], end)` | stretch the end | result = [[1,6]] |
| 8 | `for start, end in sorted(intervals):` | go in order of start | start = 8, end = 10 |
| 9 | `if result and start <= result[-1][1]:` | overlaps the last one | - |
| 10 | `result.append([start, end])` | begin a new interval | result = [[1,6],[8,10]] |
| 11 | `for start, end in sorted(intervals):` | go in order of start | - |
| 12 | `return result` | give merged list | - |

**Answer:** `[[1,6],[8,10]]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| intervals | int[][] | `[2, 6], [1, 3], [8, 10]` |

**Rule:** At least one [start, end] with start not after end.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | intervals = [[1,2]] | [[1,2]] | Only one interval | O(1) |
| Average | intervals = [[2,6],[1,3],[8,10]] | [[1,6],[8,10]] | One overlap | O(n log n) |
| Worst | intervals = [[9,10],[7,8],[5,6],[3,4],[1,2]] | [[1,2],[3,4],[5,6],[7,8],[9,10]] | Reverse order and nothing merges | O(n log n) |

## Hints and notes

- **Use it when:** time ranges may overlap
- **Clue words:** merge, overlapping, meetings, bookings
- **Do not use it when:** you only need to know if one point is covered
- **Common mistake:** not using max for the end
- **Remember:** "Sort first, then look only at the last one"
