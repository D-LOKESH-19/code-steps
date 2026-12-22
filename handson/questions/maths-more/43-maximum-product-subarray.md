---
id: handson-maths-more-43-maximum-product-subarray
title: "Maximum Product Subarray"
site: handson
level: maths-more
number: 43
topic: "Dynamic programming"
data_structure: "Array with negatives"
method: "Keep max and min"
time: "O(n)"
space: "O(1)"
---

# 43. Maximum Product Subarray

Hands-on · Maths More · Sheet S.No 60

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

### 5. min() and max()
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

## The question

Find the maximum product of a contiguous subarray (with negatives and zeros). Example: [2,3,-2,4] → 6.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array with negatives |
| Topic | Dynamic programming |
| Method | Keep max and min |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Two bad luck cards (negatives) together turn into good luck.

## Picture

```text
[2, 3, -2, 4] -> 6  (2 x 3)
```

## The idea

A very small negative can become the biggest after another negative, so track both.

## Code

### Python
```python
def max_product(nums):                        # numbers
    high = low = best = nums[0]               # max, min ending here, answer
    for x in nums[1:]:                        # go right
        a, b = high * x, low * x              # extend both
        high = max(x, a, b)                   # biggest ending here
        low = min(x, a, b)                    # smallest ending here
        best = max(best, high)                # keep the answer
    return best                               # maximum product

print(max_product([5]))  # best case
print(max_product([2, 3, -2, 4]))  # average case
print(max_product([-2, 3, -4, 0, -1]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int maxProduct(int[] nums) {                  // numbers
        int high = nums[0], low = nums[0], best = nums[0]; // max, min ending here, answer
        for (int i = 1; i < nums.length; i++) {          // go right
            int x = nums[i], a = high * x, b = low * x;  // extend both
            high = Math.max(x, Math.max(a, b));          // biggest ending here
            low = Math.min(x, Math.min(a, b));           // smallest ending here
            best = Math.max(best, high);                 // keep the answer
        }                                             // end of this block
        return best;                                     // maximum product
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(maxProduct(new int[]{5})));  // best case
        System.out.println(show(maxProduct(new int[]{2, 3, -2, 4})));  // average case
        System.out.println(show(maxProduct(new int[]{-2, 3, -4, 0, -1})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [2,3,-2,4]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `high = low = best = nums[0]` | max, min ending here, answer | nums = [2,3,-2,4], high = 2, low = 2, best = 2 |
| 2 | `for x in nums[1:]:` | go right | x = 3 |
| 3 | `a, b = high * x, low * x` | extend both | a = 6, b = 6 |
| 4 | `high = max(x, a, b)` | biggest ending here | high = 6 |
| 5 | `low = min(x, a, b)` | smallest ending here | low = 3 |
| 6 | `best = max(best, high)` | keep the answer | best = 6 |
| 7 | `for x in nums[1:]:` | go right | x = -2 |
| 8 | `a, b = high * x, low * x` | extend both | a = -12, b = -6 |
| 9 | `high = max(x, a, b)` | biggest ending here | high = -2 |
| 10 | `low = min(x, a, b)` | smallest ending here | low = -12 |
| 11 | `best = max(best, high)` | keep the answer | - |
| 12 | `for x in nums[1:]:` | go right | x = 4 |
| 13 | `a, b = high * x, low * x` | extend both | a = -8, b = -48 |
| 14 | `high = max(x, a, b)` | biggest ending here | high = 4 |
| 15 | `low = min(x, a, b)` | smallest ending here | low = -48 |
| 16 | `best = max(best, high)` | keep the answer | - |
| 17 | `for x in nums[1:]:` | go right | - |
| 18 | `return best` | maximum product | - |

**Answer:** `6`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `2, 3, -2, 4` |

**Rule:** 1 to 10 numbers between -10 and 10.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [5] | 5 | One item | O(1) |
| Average | nums = [2,3,-2,4] | 6 | The sheet's example | O(n) |
| Worst | nums = [-2,3,-4,0,-1] | 24 | Negatives and a zero | O(n) |

## Hints and notes

- **Use it when:** products with negative numbers
- **Clue words:** maximum product subarray
- **Do not use it when:** only positives (multiply all)
- **Common mistake:** tracking only the maximum
- **Remember:** "Keep the smallest too"
