---
id: leetcode-easy-18-search-insert-position
title: "Search Insert Position"
site: leetcode
level: easy
number: 18
topic: "Binary search"
data_structure: "Sorted array"
method: "Cut the list in half"
time: "O(log n)"
space: "O(1)"
---

# 18. Search Insert Position

LeetCode · Easy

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

In a sorted list of different numbers, return the index of the target, or the index where it should be inserted. It must be O(log n).

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Sorted array |
| Topic | Binary search |
| Method | Cut the list in half |
| Time | O(log n) |
| Space | O(1) |

## Real-life example

Apples are kept lightest to heaviest. Where does a new apple go? Check the middle one and drop half.

## Picture

```text
Position:  0    1    2    3    4    5    6
Weight:   10   20   30   40   50   60   70
```

## The idea

Check the middle. Smaller target: go left. Bigger target: go right. When low passes high, low is the answer.

## Code

### Python
```python
def search_insert(nums, target):     # sorted list and the number we want
    low, high = 0, len(nums) - 1     # search the full list
    while low <= high:               # while at least one box is left
        mid = (low + high) // 2      # pick the middle box
        if nums[mid] == target:      # is it our number?
            return mid               # yes: give its position
        elif nums[mid] < target:     # middle is smaller
            low = mid + 1            # search the right half
        else:                        # middle is bigger
            high = mid - 1           # search the left half
    return low                       # place where it should go

print(search_insert([10, 20, 30, 40, 50, 60, 70], 40))  # best case
print(search_insert([10, 20, 30, 40, 50, 60, 70], 35))  # average case
print(search_insert([10, 20, 30, 40, 50, 60, 70], 75))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int searchInsert(int[] nums, int target) {   // sorted list and the number we want
        int low = 0, high = nums.length - 1;            // search the full list
        while (low <= high) {                           // while at least one box is left
            int mid = low + (high - low) / 2;           // pick the middle box
            if (nums[mid] == target) return mid;        // yes: give its position
            else if (nums[mid] < target) low = mid + 1; // search the right half
            else high = mid - 1;                        // search the left half
        }                                             // end of this block
        return low;                                     // place where it should go
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(searchInsert(new int[]{10, 20, 30, 40, 50, 60, 70}, 40)));  // best case
        System.out.println(show(searchInsert(new int[]{10, 20, 30, 40, 50, 60, 70}, 35)));  // average case
        System.out.println(show(searchInsert(new int[]{10, 20, 30, 40, 50, 60, 70}, 75)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [10,20,30,40,50,60,70], target = 35

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `low, high = 0, len(nums) - 1` | search the full list | nums = [10,20,30,40,50,60,70], target = 35, low = 0, high = 6 |
| 2 | `while low <= high:` | while at least one box is left | - |
| 3 | `mid = (low + high) // 2` | pick the middle box | mid = 3 |
| 4 | `if nums[mid] == target:` | is it our number? | - |
| 5 | `elif nums[mid] < target:` | middle is smaller | - |
| 6 | `high = mid - 1` | search the left half | high = 2 |
| 7 | `while low <= high:` | while at least one box is left | - |
| 8 | `mid = (low + high) // 2` | pick the middle box | mid = 1 |
| 9 | `if nums[mid] == target:` | is it our number? | - |
| 10 | `elif nums[mid] < target:` | middle is smaller | - |
| 11 | `low = mid + 1` | search the right half | low = 2 |
| 12 | `while low <= high:` | while at least one box is left | - |
| 13 | `mid = (low + high) // 2` | pick the middle box | mid = 2 |
| 14 | `if nums[mid] == target:` | is it our number? | - |
| 15 | `elif nums[mid] < target:` | middle is smaller | - |
| 16 | `low = mid + 1` | search the right half | low = 3 |
| 17 | `while low <= high:` | while at least one box is left | - |
| 18 | `return low` | place where it should go | - |

**Answer:** `3`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `10, 20, 30, 40, 50, 60, 70` |
| target | int | `35` |

**Rule:** Sorted numbers, no repeats.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [10,20,30,40,50,60,70], target = 40 | 3 | Found at the first middle | O(1) |
| Average | nums = [10,20,30,40,50,60,70], target = 35 | 3 | Three halvings | O(log n) |
| Worst | nums = [10,20,30,40,50,60,70], target = 75 | 7 | Bigger than all | O(log n) |

## Hints and notes

- **Use it when:** the data is sorted and you must find a place
- **Clue words:** sorted, insert position, O(log n)
- **Do not use it when:** the list is not sorted
- **Common mistake:** writing low < high and skipping the last box
- **Remember:** "Check the middle, throw away half"
