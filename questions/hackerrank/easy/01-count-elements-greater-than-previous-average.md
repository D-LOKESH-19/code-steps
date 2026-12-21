---
id: hackerrank-easy-01-count-elements-greater-than-previous-average
title: "Count Elements Greater Than Previous Average"
site: hackerrank
level: easy
number: 1
topic: "Running total"
data_structure: "Array"
method: "One pass with a running sum"
time: "O(n)"
space: "O(1)"
---

# 1. Count Elements Greater Than Previous Average

HackerRank · Easy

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

## The question

You get a list of positive numbers. Count how many numbers are **greater than the average of all the numbers before them**. The first number has nothing before it, so it is not counted.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Running total |
| Method | One pass with a running sum |
| Time | O(n) |
| Space | O(1) |

## Real-life example

You buy mangoes day by day. Each day you ask: is today's price more than the average price of the earlier days?

## Picture

```text
prices:   100   200   150   300
avg before -    100   150   150
bigger?    -    yes   no    yes   -> 2
```

## The idea

Do not add the old numbers again and again. Keep one running total. To compare `x > total / count` without decimals, check `x * count > total`.

## Code

### Python
```python
def count_above(nums):                  # nums is the list of numbers
    total = 0                           # sum of numbers seen before
    count = 0                           # answer: how many beat the average
    for i in range(len(nums)):          # visit every position
        if i > 0 and nums[i] * i > total:  # same as nums[i] > total / i
            count += 1                  # this number beats the average
        total += nums[i]                # add it for the next turn
    return count                        # give the answer

print(count_above([5]))  # best case
print(count_above([100, 200, 150, 300]))  # average case
print(count_above([1, 2, 3, 4, 5, 6]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int countAbove(int[] nums) {             // nums is the list of numbers
        long total = 0;                             // sum of numbers seen before
        int count = 0;                              // answer: how many beat the average
        for (int i = 0; i < nums.length; i++) {     // visit every position
            if (i > 0 && (long) nums[i] * i > total) // same as nums[i] > total / i
                count++;                            // this number beats the average
            total += nums[i];                       // add it for the next turn
        }                                             // end of this block
        return count;                               // give the answer
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(countAbove(new int[]{5})));  // best case
        System.out.println(show(countAbove(new int[]{100, 200, 150, 300})));  // average case
        System.out.println(show(countAbove(new int[]{1, 2, 3, 4, 5, 6})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [100,200,150,300]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `total = 0` | sum of numbers seen before | nums = [100,200,150,300], total = 0 |
| 2 | `count = 0` | answer: how many beat the average | count = 0 |
| 3 | `for i in range(len(nums)):` | visit every position | i = 0 |
| 4 | `if i > 0 and nums[i] * i > total:` | same as nums[i] > total / i | - |
| 5 | `total += nums[i]` | add it for the next turn | total = 100 |
| 6 | `for i in range(len(nums)):` | visit every position | i = 1 |
| 7 | `if i > 0 and nums[i] * i > total:` | same as nums[i] > total / i | - |
| 8 | `count += 1` | this number beats the average | count = 1 |
| 9 | `total += nums[i]` | add it for the next turn | total = 300 |
| 10 | `for i in range(len(nums)):` | visit every position | i = 2 |
| 11 | `if i > 0 and nums[i] * i > total:` | same as nums[i] > total / i | - |
| 12 | `total += nums[i]` | add it for the next turn | total = 450 |
| 13 | `for i in range(len(nums)):` | visit every position | i = 3 |
| 14 | `if i > 0 and nums[i] * i > total:` | same as nums[i] > total / i | - |
| 15 | `count += 1` | this number beats the average | count = 2 |
| 16 | `total += nums[i]` | add it for the next turn | total = 750 |
| 17 | `for i in range(len(nums)):` | visit every position | - |
| 18 | `return count` | give the answer | - |

**Answer:** `2`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `100, 200, 150, 300` |

**Rule:** At least one number, all positive.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [5] | 0 | Only one number, nothing to compare | O(1) |
| Average | nums = [100,200,150,300] | 2 | Some numbers beat the average | O(n) |
| Worst | nums = [1,2,3,4,5,6] | 5 | Long list where every number beats it; we still visit each once | O(n) |

## Hints and notes

- **Use it when:** you compare each item with everything before it
- **Clue words:** average so far, previous elements, running
- **Do not use it when:** you need the middle value (median), not the average
- **Common mistake:** dividing with whole numbers and losing decimals
- **Remember:** "Keep a running total, do not add again"
