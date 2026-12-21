---
id: leetcode-medium-31-search-in-rotated-sorted-array-ii
title: "Search in Rotated Sorted Array II"
site: leetcode
level: medium
number: 31
topic: "Binary search"
data_structure: "Rotated array with repeats"
method: "Shrink when unsure"
time: "O(log n) average, O(n) worst"
space: "O(1)"
---

# 31. Search in Rotated Sorted Array II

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

Same as rotated search, but numbers **may repeat**. Return true if the target exists.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Rotated array with repeats |
| Topic | Binary search |
| Method | Shrink when unsure |
| Time | O(log n) average, O(n) worst |
| Space | O(1) |

## Real-life example

Crates on a round table, and some crates have the same number.

## Picture

```text
[1, 1, 1, 0, 1]   low, mid, high are all 1 -> cannot tell the sorted side
```

## The idea

If low, mid and high are equal we cannot decide, so drop one from each side. Otherwise use the sorted half.

## Code

### Python
```python
def search2(nums, target):               # rotated array with repeats
    low, high = 0, len(nums) - 1         # full range
    while low <= high:                   # while items remain
        mid = (low + high) // 2          # middle
        if nums[mid] == target:          # found
            return True                  # yes
        if nums[low] == nums[mid] == nums[high]:  # cannot decide
            low += 1                     # shrink left
            high -= 1                    # shrink right
        elif nums[low] <= nums[mid]:     # left half is sorted
            if nums[low] <= target < nums[mid]:   # target is in it
                high = mid - 1           # go left
            else:                        # not in it
                low = mid + 1            # go right
        else:                            # right half is sorted
            if nums[mid] < target <= nums[high]:  # target is in it
                low = mid + 1            # go right
            else:                        # not in it
                high = mid - 1           # go left
    return False                         # not found

print(search2([2, 5, 6, 0, 0, 1, 2], 0))  # best case
print(search2([2, 5, 6, 0, 0, 1, 2], 5))  # average case
print(search2([1, 1, 1, 1, 1, 1, 1], 2))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean search(int[] nums, int target) {   // rotated array with repeats
        int low = 0, high = nums.length - 1;          // full range
        while (low <= high) {                         // while items remain
            int mid = (low + high) / 2;               // middle
            if (nums[mid] == target) return true;     // yes
            if (nums[low] == nums[mid] && nums[mid] == nums[high]) { // cannot decide
                low++;                                // shrink left
                high--;                               // shrink right
            } else if (nums[low] <= nums[mid]) {      // left half is sorted
                if (nums[low] <= target && target < nums[mid]) high = mid - 1; // go left
                else low = mid + 1;                   // go right
            } else {                                  // right half is sorted
                if (nums[mid] < target && target <= nums[high]) low = mid + 1; // go right
                else high = mid - 1;                  // go left
            }                                         // end of this block
        }                                             // end of this block
        return false;                                 // not found
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(search(new int[]{2, 5, 6, 0, 0, 1, 2}, 0)));  // best case
        System.out.println(show(search(new int[]{2, 5, 6, 0, 0, 1, 2}, 5)));  // average case
        System.out.println(show(search(new int[]{1, 1, 1, 1, 1, 1, 1}, 2)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [2,5,6,0,0,1,2], target = 5

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `low, high = 0, len(nums) - 1` | full range | nums = [2,5,6,0,0,1,2], target = 5, low = 0, high = 6 |
| 2 | `while low <= high:` | while items remain | - |
| 3 | `mid = (low + high) // 2` | middle | mid = 3 |
| 4 | `if nums[mid] == target:` | found | - |
| 5 | `if nums[low] == nums[mid] == nums[high]:` | cannot decide | - |
| 6 | `elif nums[low] <= nums[mid]:` | left half is sorted | - |
| 7 | `if nums[mid] < target <= nums[high]:` | target is in it | - |
| 8 | `high = mid - 1` | go left | high = 2 |
| 9 | `while low <= high:` | while items remain | - |
| 10 | `mid = (low + high) // 2` | middle | mid = 1 |
| 11 | `if nums[mid] == target:` | found | - |
| 12 | `return True` | yes | - |

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `2, 5, 6, 0, 0, 1, 2` |
| target | int | `5` |

**Rule:** Sorted then rotated, repeats allowed.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [2,5,6,0,0,1,2], target = 0 | true | Found at the middle | O(1) |
| Average | nums = [2,5,6,0,0,1,2], target = 5 | true | Normal halving | O(log n) |
| Worst | nums = [1,1,1,1,1,1,1], target = 2 | false | All equal: we can only shrink slowly | O(n) |

## Hints and notes

- **Use it when:** rotated data that has duplicates
- **Clue words:** rotated, duplicates allowed
- **Do not use it when:** values are unique (use the faster version)
- **Common mistake:** assuming it is always O(log n)
- **Remember:** "When unsure, shrink both ends"
