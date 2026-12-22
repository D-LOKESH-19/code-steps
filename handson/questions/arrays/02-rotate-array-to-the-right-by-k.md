---
id: handson-arrays-02-rotate-array-to-the-right-by-k
title: "Rotate Array to the Right by K"
site: handson
level: arrays
number: 2
topic: "Array reversal"
data_structure: "Array"
method: "Reverse three times"
time: "O(n)"
space: "O(1)"
---

# 2. Rotate Array to the Right by K

Hands-on · Arrays · Sheet S.No 2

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

### 5. while loop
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

Given an array and an integer k, rotate the array to the right by k steps efficiently.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Array reversal |
| Method | Reverse three times |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Fruits on a round plate: turn it k steps and the last k fruits come to the front.

## Picture

```text
[1,2,3,4,5], k = 2
reverse all    : 5 4 3 2 1
reverse first 2: 4 5 3 2 1
reverse rest   : 4 5 1 2 3
```

## The idea

Reversing the whole array brings the last k to the front, but backwards. Reverse both parts again to fix the order.

## Code

### Python
```python
def rotate(nums, k):                    # array and number of steps
    n = len(nums)                       # length
    k %= n                              # full turns change nothing
    def flip(i, j):                     # reverse from i to j
        while i < j:                    # two ends have not met
            nums[i], nums[j] = nums[j], nums[i]  # swap the ends
            i += 1                      # move inward
            j -= 1                      # move inward
    flip(0, n - 1)                      # reverse everything
    flip(0, k - 1)                      # reverse the first k
    flip(k, n - 1)                      # reverse the rest
    return nums                         # rotated array

print(rotate([1], 5))  # best case
print(rotate([1, 2, 3, 4, 5], 2))  # average case
print(rotate([1, 2, 3, 4, 5, 6], 1000000))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int[] rotate(int[] nums, int k) {          // array and number of steps
        int n = nums.length;                          // length
        k %= n;                                       // full turns change nothing
        flip(nums, 0, n - 1);                         // reverse everything
        flip(nums, 0, k - 1);                         // reverse the first k
        flip(nums, k, n - 1);                         // reverse the rest
        return nums;                                  // rotated array
    }                                                 // end of this block
    static void flip(int[] nums, int i, int j) {      // reverse from i to j
        while (i < j) {                               // two ends have not met
            int t = nums[i]; nums[i] = nums[j]; nums[j] = t; // swap the ends
            i++; j--;                                 // move inward
        }                                             // end of this block
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(rotate(new int[]{1}, 5)));  // best case
        System.out.println(show(rotate(new int[]{1, 2, 3, 4, 5}, 2)));  // average case
        System.out.println(show(rotate(new int[]{1, 2, 3, 4, 5, 6}, 1000000)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,2,3,4,5], k = 2

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `n = len(nums)` | length | nums = [1,2,3,4,5], k = 2, n = 5 |
| 2 | `k %= n` | full turns change nothing | - |
| 3 | `def flip(i, j):` | reverse from i to j | - |
| 4 | `flip(0, n - 1)` | reverse everything | nums = [5,4,3,2,1] |
| 5 | `while i < j:` | two ends have not met | i = 0, j = 4, nums = [1,2,3,4,5] |
| 6 | `nums[i], nums[j] = nums[j], nums[i]` | swap the ends | nums = [5,2,3,4,1] |
| 7 | `i += 1` | move inward | i = 1 |
| 8 | `j -= 1` | move inward | j = 3 |
| 9 | `while i < j:` | two ends have not met | - |
| 10 | `nums[i], nums[j] = nums[j], nums[i]` | swap the ends | nums = [5,4,3,2,1] |
| 11 | `i += 1` | move inward | i = 2 |
| 12 | `j -= 1` | move inward | j = 2 |
| 13 | `while i < j:` | two ends have not met | - |
| 14 | `flip(0, k - 1)` | reverse the first k | nums = [4,5,3,2,1] |
| 15 | `while i < j:` | two ends have not met | i = 0, j = 1 |
| 16 | `nums[i], nums[j] = nums[j], nums[i]` | swap the ends | nums = [4,5,3,2,1] |
| 17 | `i += 1` | move inward | i = 1 |
| 18 | `j -= 1` | move inward | j = 0 |
| 19 | `while i < j:` | two ends have not met | - |
| 20 | `flip(k, n - 1)` | reverse the rest | nums = [4,5,1,2,3] |
| 21 | `while i < j:` | two ends have not met | i = 2, j = 4 |
| 22 | `nums[i], nums[j] = nums[j], nums[i]` | swap the ends | nums = [4,5,1,2,3] |
| 23 | `i += 1` | move inward | i = 3 |
| 24 | `j -= 1` | move inward | j = 3 |
| 25 | `while i < j:` | two ends have not met | - |
| 26 | `return nums` | rotated array | - |

**Answer:** `[4,5,1,2,3]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, 2, 3, 4, 5` |
| k | int | `2` |

**Rule:** At least one number, k is 0 or more.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [1], k = 5 | [1] | One item | O(1) |
| Average | nums = [1,2,3,4,5], k = 2 | [4,5,1,2,3] | Normal rotate | O(n) |
| Worst | nums = [1,2,3,4,5,6], k = 1000000 | [3,4,5,6,1,2] | Very large k, the remainder helps | O(n) |

## Hints and notes

- **Use it when:** items move round in a circle
- **Clue words:** rotate by k steps
- **Do not use it when:** you may use a new array and want simpler code
- **Common mistake:** forgetting k % n
- **Remember:** "Reverse all, then both parts"
