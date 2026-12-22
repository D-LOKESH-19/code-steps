---
id: handson-paradigms-40-recursive-binary-search
title: "Recursive Binary Search"
site: handson
level: paradigms
number: 40
topic: "Recursion and Binary search"
data_structure: "Sorted array"
method: "Call on one half"
time: "O(log n)"
space: "O(log n)"
---

# 40. Recursive Binary Search

Hands-on · Paradigms · Sheet S.No 30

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

Write a recursive version of binary search for a sorted array.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Sorted array |
| Topic | Recursion and Binary search |
| Method | Call on one half |
| Time | O(log n) |
| Space | O(log n) |

## Real-life example

Open a dictionary in the middle, then repeat on one half.

## Picture

```text
[1,3,5,7,9,11] find 9 -> index 4
```

## The idea

Instead of a loop, the function calls itself with a smaller range.

## Code

### Python
```python
def find(nums, target):                      # sorted array and target
    def go(lo, hi):                          # search lo..hi
        if lo > hi:                          # empty range
            return -1                        # not found
        mid = (lo + hi) // 2                 # middle
        if nums[mid] == target:              # found
            return mid                       # index
        if nums[mid] < target:               # too small
            return go(mid + 1, hi)           # search right
        return go(lo, mid - 1)               # search left
    return go(0, len(nums) - 1)              # full range

print(find([1, 3, 5, 7, 9, 11], 5))  # best case
print(find([1, 3, 5, 7, 9, 11], 9))  # average case
print(find([1, 3, 5, 7, 9, 11], 4))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int find(int[] nums, int target) {                  // sorted array and target
        return go(nums, target, 0, nums.length - 1);           // full range
    }                                                 // end of this block
    static int go(int[] nums, int target, int lo, int hi) {    // search lo..hi
        if (lo > hi) return -1;                                // not found
        int mid = (lo + hi) / 2;                               // middle
        if (nums[mid] == target) return mid;                   // index
        if (nums[mid] < target) return go(nums, target, mid + 1, hi); // search right
        return go(nums, target, lo, mid - 1);                  // search left
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(find(new int[]{1, 3, 5, 7, 9, 11}, 5)));  // best case
        System.out.println(show(find(new int[]{1, 3, 5, 7, 9, 11}, 9)));  // average case
        System.out.println(show(find(new int[]{1, 3, 5, 7, 9, 11}, 4)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,3,5,7,9,11], target = 9

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `def go(lo, hi):` | search lo..hi | nums = [1,3,5,7,9,11], target = 9 |
| 2 | `return go(0, len(nums) - 1)` | full range | - |
| 3 | `if lo > hi:` | empty range | lo = 0, hi = 5, nums = [1,3,5,7,9,11], target = 9 |
| 4 | `mid = (lo + hi) // 2` | middle | mid = 2 |
| 5 | `if nums[mid] == target:` | found | - |
| 6 | `if nums[mid] < target:` | too small | - |
| 7 | `return go(mid + 1, hi)` | search right | - |
| 8 | `if lo > hi:` | empty range | lo = 3 |
| 9 | `mid = (lo + hi) // 2` | middle | mid = 4 |
| 10 | `if nums[mid] == target:` | found | - |
| 11 | `return mid` | index | - |

**Answer:** `4`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, 3, 5, 7, 9, 11` |
| target | int | `9` |

**Rule:** Sorted numbers, no repeats.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [1,3,5,7,9,11], target = 5 | 2 | Found at the first middle | O(1) |
| Average | nums = [1,3,5,7,9,11], target = 9 | 4 | A few calls | O(log n) |
| Worst | nums = [1,3,5,7,9,11], target = 4 | -1 | Missing | O(log n) |

## Hints and notes

- **Use it when:** sorted data and recursion is asked
- **Clue words:** recursive binary search
- **Do not use it when:** memory is tight; use a loop
- **Common mistake:** forgetting to return the recursive call
- **Remember:** "Half the range, call again"
