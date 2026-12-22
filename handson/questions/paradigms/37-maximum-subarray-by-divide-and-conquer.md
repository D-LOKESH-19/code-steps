---
id: handson-paradigms-37-maximum-subarray-by-divide-and-conquer
title: "Maximum Subarray by Divide and Conquer"
site: handson
level: paradigms
number: 37
topic: "Divide and conquer"
data_structure: "Array"
method: "Left, right or crossing"
time: "O(n log n)"
space: "O(log n)"
---

# 37. Maximum Subarray by Divide and Conquer

Hands-on · Paradigms · Sheet S.No 28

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

### 6. for loop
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

### 7. range()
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

### 8. min() and max()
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

### 9. Recursion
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

Apply divide and conquer to find the maximum sum of a contiguous subarray.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Divide and conquer |
| Method | Left, right or crossing |
| Time | O(n log n) |
| Space | O(log n) |

## Real-life example

Best run of profit days: it is in the first half, the second half, or across the middle.

## Picture

```text
[-2,1,-3,4,-1,2,1,-5,4] -> 6  (4,-1,2,1)
```

## The idea

Solve both halves, then find the best sum that crosses the middle. Take the largest of the three.

## Code

### Python
```python
def max_sub(nums):                          # array with negatives
    def solve(lo, hi):                      # best inside lo..hi
        if lo == hi:                        # one item
            return nums[lo]                 # that is the best
        mid = (lo + hi) // 2                # middle
        left = right = -10**9               # best crossing halves
        total = 0                           # running sum
        for i in range(mid, lo - 1, -1):    # go left from middle
            total += nums[i]                # add
            left = max(left, total)         # keep best
        total = 0                           # reset
        for i in range(mid + 1, hi + 1):    # go right from middle
            total += nums[i]                # add
            right = max(right, total)       # keep best
        return max(solve(lo, mid), solve(mid + 1, hi), left + right)  # largest of three
    return solve(0, len(nums) - 1)          # whole array

print(max_sub([5]))  # best case
print(max_sub([-2, 1, -3, 4, -1, 2, 1, -5, 4]))  # average case
print(max_sub([-5, -4, -3, -2, -1]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int maxSub(int[] nums) {                       // array with negatives
        return solve(nums, 0, nums.length - 1);           // whole array
    }                                                 // end of this block
    static int solve(int[] nums, int lo, int hi) {        // best inside lo..hi
        if (lo == hi) return nums[lo];                    // one item
        int mid = (lo + hi) / 2;                          // middle
        int left = -1000000000, right = -1000000000, total = 0; // best crossing halves
        for (int i = mid; i >= lo; i--) { total += nums[i]; left = Math.max(left, total); }   // go left
        total = 0;                                        // reset
        for (int i = mid + 1; i <= hi; i++) { total += nums[i]; right = Math.max(right, total); } // go right
        return Math.max(Math.max(solve(nums, lo, mid), solve(nums, mid + 1, hi)), left + right); // largest of three
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(maxSub(new int[]{5})));  // best case
        System.out.println(show(maxSub(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4})));  // average case
        System.out.println(show(maxSub(new int[]{-5, -4, -3, -2, -1})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [-2,1,-3,4,-1,2,1,-5,4]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `def solve(lo, hi):` | best inside lo..hi | nums = [-2,1,-3,4,-1,2,1,-5,4] |
| 2 | `return solve(0, len(nums) - 1)` | whole array | - |
| 3 | `if lo == hi:` | one item | lo = 0, hi = 8, nums = [-2,1,-3,4,-1,2,1,-5,4] |
| 4 | `mid = (lo + hi) // 2` | middle | mid = 4 |
| 5 | `left = right = -10**9` | best crossing halves | left = -1000000000, right = -1000000000 |
| 6 | `total = 0` | running sum | total = 0 |
| 7 | `for i in range(mid, lo - 1, -1):` | go left from middle | i = 4 |
| 8 | `total += nums[i]` | add | total = -1 |
| 9 | `left = max(left, total)` | keep best | left = -1 |
| 10 | `for i in range(mid, lo - 1, -1):` | go left from middle | i = 3 |
| 11 | `total += nums[i]` | add | total = 3 |
| 12 | `left = max(left, total)` | keep best | left = 3 |
| 13 | `for i in range(mid, lo - 1, -1):` | go left from middle | i = 2 |
| 14 | `total += nums[i]` | add | total = 0 |
| 15 | `left = max(left, total)` | keep best | - |
| 16 | `for i in range(mid, lo - 1, -1):` | go left from middle | i = 1 |
| 17 | `total += nums[i]` | add | total = 1 |
| 18 | `left = max(left, total)` | keep best | - |
| 19 | `for i in range(mid, lo - 1, -1):` | go left from middle | i = 0 |
| 20 | `total += nums[i]` | add | total = -1 |
| 21 | `left = max(left, total)` | keep best | - |
| 22 | `for i in range(mid, lo - 1, -1):` | go left from middle | - |
| 23 | `total = 0` | reset | total = 0 |
| 24 | `for i in range(mid + 1, hi + 1):` | go right from middle | i = 5 |
| 25 | `total += nums[i]` | add | total = 2 |
| 26 | `right = max(right, total)` | keep best | right = 2 |
| 27 | `for i in range(mid + 1, hi + 1):` | go right from middle | i = 6 |
| 28 | `total += nums[i]` | add | total = 3 |
| 29 | `right = max(right, total)` | keep best | right = 3 |
| 30 | `for i in range(mid + 1, hi + 1):` | go right from middle | i = 7 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `6`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `-2, 1, -3, 4, -1, 2, 1, -5, 4` |

**Rule:** At least one number.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [5] | 5 | One item | O(1) |
| Average | nums = [-2,1,-3,4,-1,2,1,-5,4] | 6 | Classic case | O(n log n) |
| Worst | nums = [-5,-4,-3,-2,-1] | -1 | All negative | O(n log n) |

## Hints and notes

- **Use it when:** you are asked to use divide and conquer
- **Clue words:** maximum subarray
- **Do not use it when:** speed matters; Kadane is O(n)
- **Common mistake:** forgetting the crossing part
- **Remember:** "Left, right, middle"
