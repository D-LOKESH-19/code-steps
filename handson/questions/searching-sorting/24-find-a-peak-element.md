---
id: handson-searching-sorting-24-find-a-peak-element
title: "Find a Peak Element"
site: handson
level: searching-sorting
number: 24
topic: "Binary search"
data_structure: "Array"
method: "Walk uphill"
time: "O(log n)"
space: "O(1)"
---

# 24. Find a Peak Element

Hands-on · Searching Sorting · Sheet S.No 22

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

### 6. while loop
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

Find a peak element (greater than its neighbours) using binary search in O(log n). Neighbours are different. Return its index.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Binary search |
| Method | Walk uphill |
| Time | O(log n) |
| Space | O(1) |

## Real-life example

Climb a hill: keep going up and you must reach a top.

## Picture

```text
[1,2,1,3,5,6,4]  -> index 5 (value 6)
```

## The idea

If the right neighbour is bigger, a peak is on the right. Otherwise it is here or on the left.

## Code

### Python
```python
def peak(nums):                        # neighbours differ
    lo, hi = 0, len(nums) - 1          # full range
    while lo < hi:                     # more than one place
        mid = (lo + hi) // 2           # middle
        if nums[mid] < nums[mid + 1]:  # going up
            lo = mid + 1               # peak on the right
        else:                          # going down
            hi = mid                   # peak here or left
    return lo                          # index of a peak

print(peak([1]))  # best case
print(peak([1, 2, 1, 3, 5, 6, 4]))  # average case
print(peak([1, 2, 3, 4, 5, 6, 7, 8]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int peak(int[] nums) {                 // neighbours differ
        int lo = 0, hi = nums.length - 1;         // full range
        while (lo < hi) {                         // more than one place
            int mid = (lo + hi) / 2;              // middle
            if (nums[mid] < nums[mid + 1]) lo = mid + 1; // peak on the right
            else hi = mid;                        // peak here or left
        }                                             // end of this block
        return lo;                                // index of a peak
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(peak(new int[]{1})));  // best case
        System.out.println(show(peak(new int[]{1, 2, 1, 3, 5, 6, 4})));  // average case
        System.out.println(show(peak(new int[]{1, 2, 3, 4, 5, 6, 7, 8})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,2,1,3,5,6,4]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `lo, hi = 0, len(nums) - 1` | full range | nums = [1,2,1,3,5,6,4], lo = 0, hi = 6 |
| 2 | `while lo < hi:` | more than one place | - |
| 3 | `mid = (lo + hi) // 2` | middle | mid = 3 |
| 4 | `if nums[mid] < nums[mid + 1]:` | going up | - |
| 5 | `lo = mid + 1` | peak on the right | lo = 4 |
| 6 | `while lo < hi:` | more than one place | - |
| 7 | `mid = (lo + hi) // 2` | middle | mid = 5 |
| 8 | `if nums[mid] < nums[mid + 1]:` | going up | - |
| 9 | `hi = mid` | peak here or left | hi = 5 |
| 10 | `while lo < hi:` | more than one place | - |
| 11 | `mid = (lo + hi) // 2` | middle | mid = 4 |
| 12 | `if nums[mid] < nums[mid + 1]:` | going up | - |
| 13 | `lo = mid + 1` | peak on the right | lo = 5 |
| 14 | `while lo < hi:` | more than one place | - |
| 15 | `return lo` | index of a peak | - |

**Answer:** `5`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, 2, 1, 3, 5, 6, 4` |

**Rule:** At least one number, neighbours must be different.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [1] | 0 | One item | O(1) |
| Average | nums = [1,2,1,3,5,6,4] | 5 | Several peaks, any one is fine | O(log n) |
| Worst | nums = [1,2,3,4,5,6,7,8] | 7 | Peak at the end | O(log n) |

## Hints and notes

- **Use it when:** any local top will do
- **Clue words:** peak element, O(log n)
- **Do not use it when:** you need the largest value in random data
- **Common mistake:** reading mid + 1 with lo <= hi
- **Remember:** "Go uphill"
