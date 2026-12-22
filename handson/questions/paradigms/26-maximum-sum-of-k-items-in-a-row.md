---
id: handson-paradigms-26-maximum-sum-of-k-items-in-a-row
title: "Maximum Sum of k Items in a Row"
site: handson
level: paradigms
number: 26
topic: "Sliding window"
data_structure: "Array"
method: "Add the new, drop the old"
time: "O(n)"
space: "O(1)"
---

# 26. Maximum Sum of k Items in a Row

Hands-on · Paradigms · Sheet S.No 24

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

### 6. range()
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

### 7. min() and max()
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

### 8. sum()
- **What:** Adds all numbers in a list.
- **Why:** To get a total quickly.

**Python**
```python
sum([1, 2, 3])          # 6
```
**Java**
```java
int total = 0;
for (int x : new int[]{1, 2, 3}) total += x;  // 6
```

## The question

Given an array of integers and an integer k, find the maximum sum of any contiguous subarray of size k.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Sliding window |
| Method | Add the new, drop the old |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Which 3 days in a row did the fruit shop earn the most?

## Picture

```text
[2,1,5,1,3,2], k=3
window 5+1+3 = 9  <- biggest
```

## The idea

Do not add the whole window again. Add the entering number and subtract the leaving one.

## Code

### Python
```python
def max_sum(nums, k):                   # array and window size
    window = sum(nums[:k])              # first window
    best = window                       # best so far
    for i in range(k, len(nums)):       # slide right
        window += nums[i] - nums[i - k] # add new, drop old
        best = max(best, window)        # keep the bigger
    return best                         # answer

print(max_sum([5], 1))  # best case
print(max_sum([2, 1, 5, 1, 3, 2], 3))  # average case
print(max_sum([1, 2, 3, 4, 5, 6, 7, 8], 2))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int maxSum(int[] nums, int k) {          // array and window size
        int window = 0;                             // current window
        for (int i = 0; i < k; i++) window += nums[i]; // first window
        int best = window;                          // best so far
        for (int i = k; i < nums.length; i++) {     // slide right
            window += nums[i] - nums[i - k];        // add new, drop old
            best = Math.max(best, window);          // keep the bigger
        }                                             // end of this block
        return best;                                // answer
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(maxSum(new int[]{5}, 1)));  // best case
        System.out.println(show(maxSum(new int[]{2, 1, 5, 1, 3, 2}, 3)));  // average case
        System.out.println(show(maxSum(new int[]{1, 2, 3, 4, 5, 6, 7, 8}, 2)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [2,1,5,1,3,2], k = 3

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `window = sum(nums[:k])` | first window | nums = [2,1,5,1,3,2], k = 3, window = 8 |
| 2 | `best = window` | best so far | best = 8 |
| 3 | `for i in range(k, len(nums)):` | slide right | i = 3 |
| 4 | `window += nums[i] - nums[i - k]` | add new, drop old | window = 7 |
| 5 | `best = max(best, window)` | keep the bigger | - |
| 6 | `for i in range(k, len(nums)):` | slide right | i = 4 |
| 7 | `window += nums[i] - nums[i - k]` | add new, drop old | window = 9 |
| 8 | `best = max(best, window)` | keep the bigger | best = 9 |
| 9 | `for i in range(k, len(nums)):` | slide right | i = 5 |
| 10 | `window += nums[i] - nums[i - k]` | add new, drop old | window = 6 |
| 11 | `best = max(best, window)` | keep the bigger | - |
| 12 | `for i in range(k, len(nums)):` | slide right | - |
| 13 | `return best` | answer | - |

**Answer:** `9`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `2, 1, 5, 1, 3, 2` |
| k | int | `3` |

**Rule:** k from 1 to the length of the array.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [5], k = 1 | 5 | One item | O(1) |
| Average | nums = [2,1,5,1,3,2], k = 3 | 9 | Normal case | O(n) |
| Worst | nums = [1,2,3,4,5,6,7,8], k = 2 | 15 | Best window is at the end | O(n) |

## Hints and notes

- **Use it when:** the window size is fixed
- **Clue words:** contiguous, size k, maximum sum
- **Do not use it when:** the size can change
- **Common mistake:** adding the whole window each time
- **Remember:** "One in, one out"
