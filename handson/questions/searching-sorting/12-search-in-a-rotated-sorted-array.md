---
id: handson-searching-sorting-12-search-in-a-rotated-sorted-array
title: "Search in a Rotated Sorted Array"
site: handson
level: searching-sorting
number: 12
topic: "Binary search"
data_structure: "Rotated array"
method: "Find the sorted half"
time: "O(log n)"
space: "O(1)"
---

# 12. Search in a Rotated Sorted Array

Hands-on · Searching Sorting · Sheet S.No 13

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

Write an algorithm to find an element in a rotated sorted array using an efficient searching technique.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Rotated array |
| Topic | Binary search |
| Method | Find the sorted half |
| Time | O(log n) |
| Space | O(1) |

## Real-life example

Numbered baskets on a round table, counting started in the middle.

## Picture

```text
[6,7,8,1,2,3,4] , find 2 -> index 4
```

## The idea

One half is always sorted. Keep the half that can hold the target.

## Code

### Python
```python
def find(nums, target):                  # rotated array and target
    lo, hi = 0, len(nums) - 1            # full range
    while lo <= hi:                      # items remain
        mid = (lo + hi) // 2             # middle
        if nums[mid] == target:          # found
            return mid                   # give index
        if nums[lo] <= nums[mid]:        # left side sorted
            if nums[lo] <= target < nums[mid]:  # inside left
                hi = mid - 1             # keep left
            else:                        # otherwise
                lo = mid + 1             # keep right
        else:                            # right side sorted
            if nums[mid] < target <= nums[hi]:  # inside right
                lo = mid + 1             # keep right
            else:                        # otherwise
                hi = mid - 1             # keep left
    return -1                            # not found

print(find([6, 7, 8, 1, 2, 3, 4], 1))  # best case
print(find([6, 7, 8, 1, 2, 3, 4], 2))  # average case
print(find([6, 7, 8, 1, 2, 3, 4], 9))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int find(int[] nums, int target) {          // rotated array and target
        int lo = 0, hi = nums.length - 1;              // full range
        while (lo <= hi) {                             // items remain
            int mid = (lo + hi) / 2;                   // middle
            if (nums[mid] == target) return mid;       // give index
            if (nums[lo] <= nums[mid]) {               // left side sorted
                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; // keep left
                else lo = mid + 1;                     // keep right
            } else {                                   // right side sorted
                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; // keep right
                else hi = mid - 1;                     // keep left
            }                                         // end of this block
        }                                             // end of this block
        return -1;                                     // not found
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(find(new int[]{6, 7, 8, 1, 2, 3, 4}, 1)));  // best case
        System.out.println(show(find(new int[]{6, 7, 8, 1, 2, 3, 4}, 2)));  // average case
        System.out.println(show(find(new int[]{6, 7, 8, 1, 2, 3, 4}, 9)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [6,7,8,1,2,3,4], target = 2

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `lo, hi = 0, len(nums) - 1` | full range | nums = [6,7,8,1,2,3,4], target = 2, lo = 0, hi = 6 |
| 2 | `while lo <= hi:` | items remain | - |
| 3 | `mid = (lo + hi) // 2` | middle | mid = 3 |
| 4 | `if nums[mid] == target:` | found | - |
| 5 | `if nums[lo] <= nums[mid]:` | left side sorted | - |
| 6 | `if nums[mid] < target <= nums[hi]:` | inside right | - |
| 7 | `lo = mid + 1` | keep right | lo = 4 |
| 8 | `while lo <= hi:` | items remain | - |
| 9 | `mid = (lo + hi) // 2` | middle | mid = 5 |
| 10 | `if nums[mid] == target:` | found | - |
| 11 | `if nums[lo] <= nums[mid]:` | left side sorted | - |
| 12 | `if nums[lo] <= target < nums[mid]:` | inside left | - |
| 13 | `hi = mid - 1` | keep left | hi = 4 |
| 14 | `while lo <= hi:` | items remain | - |
| 15 | `mid = (lo + hi) // 2` | middle | mid = 4 |
| 16 | `if nums[mid] == target:` | found | - |
| 17 | `return mid` | give index | - |

**Answer:** `4`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `6, 7, 8, 1, 2, 3, 4` |
| target | int | `2` |

**Rule:** Different numbers, sorted then rotated.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [6,7,8,1,2,3,4], target = 1 | 3 | Found at the middle | O(1) |
| Average | nums = [6,7,8,1,2,3,4], target = 2 | 4 | A few halvings | O(log n) |
| Worst | nums = [6,7,8,1,2,3,4], target = 9 | -1 | Missing | O(log n) |

## Hints and notes

- **Use it when:** sorted data was rotated
- **Clue words:** rotated sorted array
- **Do not use it when:** there are many repeats
- **Common mistake:** wrong <= in the range test
- **Remember:** "Sorted half first"
