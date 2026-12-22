---
id: handson-paradigms-28-longest-subarray-with-sum-at-most-k
title: "Longest Subarray with Sum at most k"
site: handson
level: paradigms
number: 28
topic: "Sliding window"
data_structure: "Array of positives"
method: "Grow, shrink when too big"
time: "O(n)"
space: "O(1)"
---

# 28. Longest Subarray with Sum at most k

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

### 4. for loop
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

### 6. min() and max()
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

### 7. enumerate()
- **What:** Gives the position and the value together.
- **Why:** So we do not need a separate counter.

**Python**
```python
for i, x in enumerate(['a', 'b']):  # (0,'a') then (1,'b')
    print(i, x)
```
**Java**
```java
String[] f = {"a", "b"};
for (int i = 0; i < f.length; i++) {   // i is position
    System.out.println(i + f[i]);       // f[i] is value
}
```

## The question

Given an array of positive integers and an integer k, find the length of the longest contiguous subarray whose sum is at most k.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array of positives |
| Topic | Sliding window |
| Method | Grow, shrink when too big |
| Time | O(n) |
| Space | O(1) |

## Real-life example

How many fruits in a row can you pack without crossing the weight limit?

## Picture

```text
[3,1,2,1,1,4], k=5
[2,1,1] sum 4 ... [1,2,1,1] sum 5 -> 4
```

## The idea

Because all numbers are positive, shrinking from the left always lowers the sum.

## Code

### Python
```python
def longest(nums, k):                   # positive numbers and limit
    left = total = best = 0             # window start, sum, best length
    for right, x in enumerate(nums):    # grow the window
        total += x                      # add new number
        while total > k:                # too heavy
            total -= nums[left]         # remove from the left
            left += 1                   # shrink
        best = max(best, right - left + 1)  # keep the longest
    return best                         # answer

print(longest([2], 5))  # best case
print(longest([3, 1, 2, 1, 1, 4], 5))  # average case
print(longest([9, 9, 9, 9], 5))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int longest(int[] nums, int k) {               // positive numbers and limit
        int left = 0, total = 0, best = 0;                // window start, sum, best length
        for (int right = 0; right < nums.length; right++) { // grow the window
            total += nums[right];                         // add new number
            while (total > k) total -= nums[left++];      // remove from the left
            best = Math.max(best, right - left + 1);      // keep the longest
        }                                             // end of this block
        return best;                                      // answer
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(longest(new int[]{2}, 5)));  // best case
        System.out.println(show(longest(new int[]{3, 1, 2, 1, 1, 4}, 5)));  // average case
        System.out.println(show(longest(new int[]{9, 9, 9, 9}, 5)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [3,1,2,1,1,4], k = 5

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `left = total = best = 0` | window start, sum, best length | nums = [3,1,2,1,1,4], k = 5, left = 0, total = 0 |
| 2 | `for right, x in enumerate(nums):` | grow the window | right = 0, x = 3 |
| 3 | `total += x` | add new number | total = 3 |
| 4 | `while total > k:` | too heavy | - |
| 5 | `best = max(best, right - left + 1)` | keep the longest | best = 1 |
| 6 | `for right, x in enumerate(nums):` | grow the window | right = 1, x = 1 |
| 7 | `total += x` | add new number | total = 4 |
| 8 | `while total > k:` | too heavy | - |
| 9 | `best = max(best, right - left + 1)` | keep the longest | best = 2 |
| 10 | `for right, x in enumerate(nums):` | grow the window | right = 2, x = 2 |
| 11 | `total += x` | add new number | total = 6 |
| 12 | `while total > k:` | too heavy | - |
| 13 | `total -= nums[left]` | remove from the left | total = 3 |
| 14 | `left += 1` | shrink | left = 1 |
| 15 | `while total > k:` | too heavy | - |
| 16 | `best = max(best, right - left + 1)` | keep the longest | - |
| 17 | `for right, x in enumerate(nums):` | grow the window | right = 3, x = 1 |
| 18 | `total += x` | add new number | total = 4 |
| 19 | `while total > k:` | too heavy | - |
| 20 | `best = max(best, right - left + 1)` | keep the longest | best = 3 |
| 21 | `for right, x in enumerate(nums):` | grow the window | right = 4 |
| 22 | `total += x` | add new number | total = 5 |
| 23 | `while total > k:` | too heavy | - |
| 24 | `best = max(best, right - left + 1)` | keep the longest | best = 4 |
| 25 | `for right, x in enumerate(nums):` | grow the window | right = 5, x = 4 |
| 26 | `total += x` | add new number | total = 9 |
| 27 | `while total > k:` | too heavy | - |
| 28 | `total -= nums[left]` | remove from the left | total = 8 |
| 29 | `left += 1` | shrink | left = 2 |
| 30 | `while total > k:` | too heavy | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `4`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `3, 1, 2, 1, 1, 4` |
| k | int | `5` |

**Rule:** Positive numbers, k 0 or more.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [2], k = 5 | 1 | One item fits | O(1) |
| Average | nums = [3,1,2,1,1,4], k = 5 | 4 | Window moves | O(n) |
| Worst | nums = [9,9,9,9], k = 5 | 0 | Nothing fits, shrink every time | O(n) |

## Hints and notes

- **Use it when:** all values are positive and you want the longest part
- **Clue words:** sum at most k, longest
- **Do not use it when:** there are negative numbers; use prefix sums
- **Common mistake:** using if instead of while
- **Remember:** "Too big: shrink"
