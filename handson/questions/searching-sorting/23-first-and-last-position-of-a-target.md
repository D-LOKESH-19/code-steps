---
id: handson-searching-sorting-23-first-and-last-position-of-a-target
title: "First and Last Position of a Target"
site: handson
level: searching-sorting
number: 23
topic: "Binary search"
data_structure: "Sorted array"
method: "Search twice"
time: "O(log n)"
space: "O(1)"
---

# 23. First and Last Position of a Target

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

Given a sorted array and a target, return the starting and ending position of the target using binary search.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Sorted array |
| Topic | Binary search |
| Method | Search twice |
| Time | O(log n) |
| Space | O(1) |

## Real-life example

Same priced apples sit together. Where does the group start and end?

## Picture

```text
[5,7,7,8,8,10] , 8 -> [3,4]
```

## The idea

One search finds the first place not smaller than the target, another finds the first place bigger.

## Code

### Python
```python
def first_last(nums, target):             # sorted array and target
    def bound(x):                         # first index with value >= x
        lo, hi = 0, len(nums)             # search range
        while lo < hi:                    # range not empty
            mid = (lo + hi) // 2          # middle
            if nums[mid] < x:             # too small
                lo = mid + 1              # go right
            else:                         # big enough
                hi = mid                  # go left
        return lo                         # boundary
    start = bound(target)                 # first position
    if start == len(nums) or nums[start] != target:  # not there
        return [-1, -1]                   # missing
    return [start, bound(target + 1) - 1]  # last is just before bigger ones

print(first_last([], 8))  # best case
print(first_last([5, 7, 7, 8, 8, 10], 8))  # average case
print(first_last([8, 8, 8, 8, 8, 8, 8, 8], 8))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int[] firstLast(int[] nums, int target) {       // sorted array and target
        int start = bound(nums, target);                   // first position
        if (start == nums.length || nums[start] != target) return new int[]{-1, -1}; // missing
        return new int[]{start, bound(nums, target + 1) - 1}; // last is just before bigger ones
    }                                                 // end of this block
    static int bound(int[] nums, int x) {                  // first index with value >= x
        int lo = 0, hi = nums.length;                      // search range
        while (lo < hi) {                                  // range not empty
            int mid = (lo + hi) / 2;                       // middle
            if (nums[mid] < x) lo = mid + 1;               // go right
            else hi = mid;                                 // go left
        }                                             // end of this block
        return lo;                                         // boundary
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(firstLast(new int[]{}, 8)));  // best case
        System.out.println(show(firstLast(new int[]{5, 7, 7, 8, 8, 10}, 8)));  // average case
        System.out.println(show(firstLast(new int[]{8, 8, 8, 8, 8, 8, 8, 8}, 8)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [5,7,7,8,8,10], target = 8

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `def bound(x):` | first index with value >= x | nums = [5,7,7,8,8,10], target = 8 |
| 2 | `start = bound(target)` | first position | start = 3 |
| 3 | `lo, hi = 0, len(nums)` | search range | x = 8, lo = 0, hi = 6, nums = [5,7,7,8,8,10] |
| 4 | `while lo < hi:` | range not empty | - |
| 5 | `mid = (lo + hi) // 2` | middle | mid = 3 |
| 6 | `if nums[mid] < x:` | too small | - |
| 7 | `hi = mid` | go left | hi = 3 |
| 8 | `while lo < hi:` | range not empty | - |
| 9 | `mid = (lo + hi) // 2` | middle | mid = 1 |
| 10 | `if nums[mid] < x:` | too small | - |
| 11 | `lo = mid + 1` | go right | lo = 2 |
| 12 | `while lo < hi:` | range not empty | - |
| 13 | `mid = (lo + hi) // 2` | middle | mid = 2 |
| 14 | `if nums[mid] < x:` | too small | - |
| 15 | `lo = mid + 1` | go right | lo = 3 |
| 16 | `while lo < hi:` | range not empty | - |
| 17 | `return lo` | boundary | - |
| 18 | `if start == len(nums) or nums[start] != target:` | not there | - |
| 19 | `return [start, bound(target + 1) - 1]` | last is just before bigger ones | - |
| 20 | `lo, hi = 0, len(nums)` | search range | x = 9, lo = 0, hi = 6 |
| 21 | `while lo < hi:` | range not empty | - |
| 22 | `mid = (lo + hi) // 2` | middle | mid = 3 |
| 23 | `if nums[mid] < x:` | too small | - |
| 24 | `lo = mid + 1` | go right | lo = 4 |
| 25 | `while lo < hi:` | range not empty | - |
| 26 | `mid = (lo + hi) // 2` | middle | mid = 5 |
| 27 | `if nums[mid] < x:` | too small | - |
| 28 | `hi = mid` | go left | hi = 5 |
| 29 | `while lo < hi:` | range not empty | - |
| 30 | `mid = (lo + hi) // 2` | middle | mid = 4 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[3,4]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `5, 7, 7, 8, 8, 10` |
| target | int | `8` |

**Rule:** Sorted numbers.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [], target = 8 | [-1,-1] | Empty array | O(1) |
| Average | nums = [5,7,7,8,8,10], target = 8 | [3,4] | Found twice | O(log n) |
| Worst | nums = [8,8,8,8,8,8,8,8], target = 8 | [0,7] | All equal, still halving | O(log n) |

## Hints and notes

- **Use it when:** sorted data has repeats and you need the range
- **Clue words:** first and last occurrence
- **Do not use it when:** the data is unsorted
- **Common mistake:** walking left and right one by one, which is O(n)
- **Remember:** "Two boundaries"
