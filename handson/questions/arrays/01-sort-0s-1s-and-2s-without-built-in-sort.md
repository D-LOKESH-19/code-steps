---
id: handson-arrays-01-sort-0s-1s-and-2s-without-built-in-sort
title: "Sort 0s, 1s and 2s without built-in sort"
site: handson
level: arrays
number: 1
topic: "Counting"
data_structure: "Array"
method: "Count, then rewrite"
time: "O(n)"
space: "O(1)"
---

# 1. Sort 0s, 1s and 2s without built-in sort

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

### 5. range()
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

## The question

Given an array containing only 0, 1 and 2, sort it without using any built-in sort function.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Counting |
| Method | Count, then rewrite |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Sort apples, bananas and cherries: first count each kind, then put them back in order.

## Picture

```text
[2, 0, 1, 2, 0]
count: zeros=2  ones=1  twos=2
rewrite: 0 0 1 2 2
```

## The idea

There are only three values, so count each one and write them back.

## Code

### Python
```python
def sort012(nums):                      # array of 0, 1, 2
    count = [0, 0, 0]                   # how many of each value
    for x in nums:                      # read every number
        count[x] += 1                   # add one to its count
    i = 0                               # next place to write
    for value in range(3):              # write 0s, then 1s, then 2s
        for _ in range(count[value]):   # as many times as counted
            nums[i] = value             # write the value
            i += 1                      # next place
    return nums                         # sorted array

print(sort012([0]))  # best case
print(sort012([2, 0, 1, 2, 0]))  # average case
print(sort012([2, 2, 2, 1, 1, 0, 0]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int[] sort012(int[] nums) {              // array of 0, 1, 2
        int[] count = new int[3];                   // how many of each value
        for (int x : nums) count[x]++;              // add one to its count
        int i = 0;                                  // next place to write
        for (int value = 0; value < 3; value++)     // write 0s, then 1s, then 2s
            for (int k = 0; k < count[value]; k++)  // as many times as counted
                nums[i++] = value;                  // write the value
        return nums;                                // sorted array
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(sort012(new int[]{0})));  // best case
        System.out.println(show(sort012(new int[]{2, 0, 1, 2, 0})));  // average case
        System.out.println(show(sort012(new int[]{2, 2, 2, 1, 1, 0, 0})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [2,0,1,2,0]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `count = [0, 0, 0]` | how many of each value | nums = [2,0,1,2,0], count = [0,0,0] |
| 2 | `for x in nums:` | read every number | x = 2 |
| 3 | `count[x] += 1` | add one to its count | count = [0,0,1] |
| 4 | `for x in nums:` | read every number | x = 0 |
| 5 | `count[x] += 1` | add one to its count | count = [1,0,1] |
| 6 | `for x in nums:` | read every number | x = 1 |
| 7 | `count[x] += 1` | add one to its count | count = [1,1,1] |
| 8 | `for x in nums:` | read every number | x = 2 |
| 9 | `count[x] += 1` | add one to its count | count = [1,1,2] |
| 10 | `for x in nums:` | read every number | x = 0 |
| 11 | `count[x] += 1` | add one to its count | count = [2,1,2] |
| 12 | `for x in nums:` | read every number | - |
| 13 | `i = 0` | next place to write | i = 0 |
| 14 | `for value in range(3):` | write 0s, then 1s, then 2s | value = 0 |
| 15 | `for _ in range(count[value]):` | as many times as counted | _ = 0 |
| 16 | `nums[i] = value` | write the value | nums = [0,0,1,2,0] |
| 17 | `i += 1` | next place | i = 1 |
| 18 | `for _ in range(count[value]):` | as many times as counted | _ = 1 |
| 19 | `nums[i] = value` | write the value | - |
| 20 | `i += 1` | next place | i = 2 |
| 21 | `for _ in range(count[value]):` | as many times as counted | - |
| 22 | `for value in range(3):` | write 0s, then 1s, then 2s | value = 1 |
| 23 | `for _ in range(count[value]):` | as many times as counted | _ = 0 |
| 24 | `nums[i] = value` | write the value | - |
| 25 | `i += 1` | next place | i = 3 |
| 26 | `for _ in range(count[value]):` | as many times as counted | - |
| 27 | `for value in range(3):` | write 0s, then 1s, then 2s | value = 2 |
| 28 | `for _ in range(count[value]):` | as many times as counted | - |
| 29 | `nums[i] = value` | write the value | - |
| 30 | `i += 1` | next place | i = 4 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[0,0,1,2,2]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `2, 0, 1, 2, 0` |

**Rule:** Only 0, 1 and 2.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [0] | [0] | One item | O(1) |
| Average | nums = [2,0,1,2,0] | [0,0,1,2,2] | Mixed values | O(n) |
| Worst | nums = [2,2,2,1,1,0,0] | [0,0,1,1,2,2,2] | Fully reversed, still two passes | O(n) |

## Hints and notes

- **Use it when:** there are very few different values
- **Clue words:** only 0, 1, 2, no built-in sort
- **Do not use it when:** values can be any number
- **Common mistake:** using nested loops like bubble sort
- **Remember:** "Count, then rewrite"
