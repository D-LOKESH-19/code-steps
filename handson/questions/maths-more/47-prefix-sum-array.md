---
id: handson-maths-more-47-prefix-sum-array
title: "Prefix Sum Array"
site: handson
level: maths-more
number: 47
topic: "Cumulative sum"
data_structure: "Array"
method: "Add to the previous total"
time: "O(n)"
space: "O(n)"
---

# 47. Prefix Sum Array

Hands-on · Maths More · Sheet S.No 67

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

### 5. Add to / remove from the end of a list
- **What:** `append` adds at the end. `pop` removes the last one and gives it to you.
- **Why:** To grow or shrink a list while working.

**Python**
```python
a = [1]
a.append(2)             # [1, 2]
a.pop()                 # gives 2, list is [1]
```
**Java**
```java
List<Integer> a = new ArrayList<>();  // a growable array
a.add(1);                             // add at the end
a.remove(a.size() - 1);               // remove the last one
```

## The question

Build a prefix sum array where element i is the sum of elements 0 to i. [2,4,6,8] → [2,6,12,20].

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Cumulative sum |
| Method | Add to the previous total |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Your piggy bank total after each day.

## Picture

```text
2  4   6   8
2  6  12  20
```

## The idea

Keep a running total and write it at every step.

## Code

### Python
```python
def prefix_sum(nums):              # numbers
    out, total = [], 0             # result and running total
    for x in nums:                 # read each
        total += x                 # add it
        out.append(total)          # write the total so far
    return out                     # prefix array

print(prefix_sum([]))  # best case
print(prefix_sum([2, 4, 6, 8]))  # average case
print(prefix_sum([5, -3, 7, -1, 2, 9]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> prefixSum(int[] nums) {     // numbers
        List<Integer> out = new ArrayList<>();       // result
        int total = 0;                               // running total
        for (int x : nums) {                         // read each
            total += x;                              // add it
            out.add(total);                          // write the total so far
        }                                             // end of this block
        return out;                                  // prefix array
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(prefixSum(new int[]{})));  // best case
        System.out.println(show(prefixSum(new int[]{2, 4, 6, 8})));  // average case
        System.out.println(show(prefixSum(new int[]{5, -3, 7, -1, 2, 9})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [2,4,6,8]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `out, total = [], 0` | result and running total | nums = [2,4,6,8], out = [], total = 0 |
| 2 | `for x in nums:` | read each | x = 2 |
| 3 | `total += x` | add it | total = 2 |
| 4 | `out.append(total)` | write the total so far | out = [2] |
| 5 | `for x in nums:` | read each | x = 4 |
| 6 | `total += x` | add it | total = 6 |
| 7 | `out.append(total)` | write the total so far | out = [2,6] |
| 8 | `for x in nums:` | read each | x = 6 |
| 9 | `total += x` | add it | total = 12 |
| 10 | `out.append(total)` | write the total so far | out = [2,6,12] |
| 11 | `for x in nums:` | read each | x = 8 |
| 12 | `total += x` | add it | total = 20 |
| 13 | `out.append(total)` | write the total so far | out = [2,6,12,20] |
| 14 | `for x in nums:` | read each | - |
| 15 | `return out` | prefix array | - |

**Answer:** `[2,6,12,20]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `2, 4, 6, 8` |

**Rule:** Any whole numbers.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [] | [] | Empty | O(1) |
| Average | nums = [2,4,6,8] | [2,6,12,20] | The sheet's example | O(n) |
| Worst | nums = [5,-3,7,-1,2,9] | [5,2,9,8,10,19] | With negatives | O(n) |

## Hints and notes

- **Use it when:** you ask many range sums
- **Clue words:** cumulative, prefix
- **Do not use it when:** the data keeps changing; use a Fenwick tree
- **Common mistake:** adding from the start every time
- **Remember:** "Old total plus new"
