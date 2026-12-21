---
id: hackerrank-medium-03-pivoted-search
title: "Pivoted Search"
site: hackerrank
level: medium
number: 3
topic: "Binary search"
data_structure: "Rotated sorted array"
method: "One half is always sorted"
time: "O(log n)"
space: "O(1)"
---

# 3. Pivoted Search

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

A sorted list of **different** numbers was rotated. Find the index of the target, or -1.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Rotated sorted array |
| Topic | Binary search |
| Method | One half is always sorted |
| Time | O(log n) |
| Space | O(1) |

## Real-life example

Fruit crates numbered in order on a round table, but counting starts from the middle.

## Picture

```text
[4, 5, 6, 7, 0, 1, 2]
 sorted left | sorted right
```

## The idea

Look at the middle. At least one side is sorted. Check if the target lies inside that side, and keep the correct side.

## Code

### Python
```python
def pivot_search(nums, target):          # rotated list and target
    low, high = 0, len(nums) - 1         # search the whole list
    while low <= high:                   # while boxes remain
        mid = (low + high) // 2          # middle position
        if nums[mid] == target:          # found it
            return mid                   # give the position
        if nums[low] <= nums[mid]:       # left half is sorted
            if nums[low] <= target < nums[mid]:  # target is inside left half
                high = mid - 1           # keep the left half
            else:                        # not inside left
                low = mid + 1            # keep the right half
        elif nums[mid] < target <= nums[high]:  # right is sorted and holds target
            low = mid + 1                # keep the right half
        else:                            # not inside right
            high = mid - 1               # keep the left half
    return -1                            # not present

print(pivot_search([4, 5, 6, 7, 0, 1, 2], 7))  # best case
print(pivot_search([4, 5, 6, 7, 0, 1, 2], 0))  # average case
print(pivot_search([4, 5, 6, 7, 0, 1, 2], 3))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int pivotSearch(int[] nums, int target) {       // rotated list and target
        int low = 0, high = nums.length - 1;               // search the whole list
        while (low <= high) {                              // while boxes remain
            int mid = (low + high) / 2;                    // middle position
            if (nums[mid] == target) return mid;           // found it
            if (nums[low] <= nums[mid]) {                  // left half is sorted
                if (nums[low] <= target && target < nums[mid]) // target is inside left half
                    high = mid - 1;                        // keep the left half
                else low = mid + 1;                        // keep the right half
            } else if (nums[mid] < target && target <= nums[high]) // right is sorted and holds target
                low = mid + 1;                             // keep the right half
            else high = mid - 1;                           // keep the left half
        }                                             // end of this block
        return -1;                                         // not present
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(pivotSearch(new int[]{4, 5, 6, 7, 0, 1, 2}, 7)));  // best case
        System.out.println(show(pivotSearch(new int[]{4, 5, 6, 7, 0, 1, 2}, 0)));  // average case
        System.out.println(show(pivotSearch(new int[]{4, 5, 6, 7, 0, 1, 2}, 3)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [4,5,6,7,0,1,2], target = 0

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `low, high = 0, len(nums) - 1` | search the whole list | nums = [4,5,6,7,0,1,2], target = 0, low = 0, high = 6 |
| 2 | `while low <= high:` | while boxes remain | - |
| 3 | `mid = (low + high) // 2` | middle position | mid = 3 |
| 4 | `if nums[mid] == target:` | found it | - |
| 5 | `if nums[low] <= nums[mid]:` | left half is sorted | - |
| 6 | `if nums[low] <= target < nums[mid]:` | target is inside left half | - |
| 7 | `low = mid + 1` | keep the right half | low = 4 |
| 8 | `while low <= high:` | while boxes remain | - |
| 9 | `mid = (low + high) // 2` | middle position | mid = 5 |
| 10 | `if nums[mid] == target:` | found it | - |
| 11 | `if nums[low] <= nums[mid]:` | left half is sorted | - |
| 12 | `if nums[low] <= target < nums[mid]:` | target is inside left half | - |
| 13 | `high = mid - 1` | keep the left half | high = 4 |
| 14 | `while low <= high:` | while boxes remain | - |
| 15 | `mid = (low + high) // 2` | middle position | mid = 4 |
| 16 | `if nums[mid] == target:` | found it | - |
| 17 | `return mid` | give the position | - |

**Answer:** `4`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `4, 5, 6, 7, 0, 1, 2` |
| target | int | `0` |

**Rule:** Different numbers, sorted then rotated.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [4,5,6,7,0,1,2], target = 7 | 3 | Target is in the middle | O(1) |
| Average | nums = [4,5,6,7,0,1,2], target = 0 | 4 | A few halvings | O(log n) |
| Worst | nums = [4,5,6,7,0,1,2], target = 3 | -1 | Target is missing | O(log n) |

## Hints and notes

- **Use it when:** sorted data that was rotated
- **Clue words:** rotated, pivot, O(log n)
- **Do not use it when:** there are many duplicates
- **Common mistake:** using < instead of <= for the sorted-half test
- **Remember:** "Find the sorted half first"
