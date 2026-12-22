---
id: handson-paradigms-34-subset-sum-by-brute-force
title: "Subset Sum by Brute Force"
site: handson
level: paradigms
number: 34
topic: "Brute force and Bit mask"
data_structure: "Array"
method: "Try all 2^n subsets"
time: "O(n * 2^n)"
space: "O(1)"
---

# 34. Subset Sum by Brute Force

Hands-on · Paradigms · Sheet S.No 26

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

Given a set of integers and a target sum, decide if any subset sums to the target by trying all subsets.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Brute force and Bit mask |
| Method | Try all 2^n subsets |
| Time | O(n * 2^n) |
| Space | O(1) |

## Real-life example

Try every combination of coins until the total is right.

## Picture

```text
[3,4,5], target 9
masks: 000, 001, ... 101 ...  -> 4+5 = 9
```

## The idea

Each number is in or out. The bits of a number from 0 to 2^n - 1 say which ones are in.

## Code

### Python
```python
def subset(nums, target):                   # numbers and target
    n = len(nums)                           # how many
    for mask in range(1 << n):              # every subset
        total = 0                           # sum of this subset
        for i in range(n):                  # every position
            if mask & (1 << i):             # bit i is on
                total += nums[i]            # include it
        if total == target:                 # found
            return True                     # yes
    return False                            # no subset works

print(subset([3, 4, 5], 0))  # best case
print(subset([3, 4, 5], 9))  # average case
print(subset([1, 2, 3, 4, 5], 100))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean subset(int[] nums, int target) {       // numbers and target
        int n = nums.length;                              // how many
        for (int mask = 0; mask < (1 << n); mask++) {     // every subset
            int total = 0;                                // sum of this subset
            for (int i = 0; i < n; i++)                   // every position
                if ((mask & (1 << i)) != 0) total += nums[i]; // include it
            if (total == target) return true;             // yes
        }                                             // end of this block
        return false;                                     // no subset works
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(subset(new int[]{3, 4, 5}, 0)));  // best case
        System.out.println(show(subset(new int[]{3, 4, 5}, 9)));  // average case
        System.out.println(show(subset(new int[]{1, 2, 3, 4, 5}, 100)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [3,4,5], target = 9

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `n = len(nums)` | how many | nums = [3,4,5], target = 9, n = 3 |
| 2 | `for mask in range(1 << n):` | every subset | mask = 0 |
| 3 | `total = 0` | sum of this subset | total = 0 |
| 4 | `for i in range(n):` | every position | i = 0 |
| 5 | `if mask & (1 << i):` | bit i is on | - |
| 6 | `for i in range(n):` | every position | i = 1 |
| 7 | `if mask & (1 << i):` | bit i is on | - |
| 8 | `for i in range(n):` | every position | i = 2 |
| 9 | `if mask & (1 << i):` | bit i is on | - |
| 10 | `for i in range(n):` | every position | - |
| 11 | `if total == target:` | found | - |
| 12 | `for mask in range(1 << n):` | every subset | mask = 1 |
| 13 | `total = 0` | sum of this subset | - |
| 14 | `for i in range(n):` | every position | i = 0 |
| 15 | `if mask & (1 << i):` | bit i is on | - |
| 16 | `total += nums[i]` | include it | total = 3 |
| 17 | `for i in range(n):` | every position | i = 1 |
| 18 | `if mask & (1 << i):` | bit i is on | - |
| 19 | `for i in range(n):` | every position | i = 2 |
| 20 | `if mask & (1 << i):` | bit i is on | - |
| 21 | `for i in range(n):` | every position | - |
| 22 | `if total == target:` | found | - |
| 23 | `for mask in range(1 << n):` | every subset | mask = 2 |
| 24 | `total = 0` | sum of this subset | total = 0 |
| 25 | `for i in range(n):` | every position | i = 0 |
| 26 | `if mask & (1 << i):` | bit i is on | - |
| 27 | `for i in range(n):` | every position | i = 1 |
| 28 | `if mask & (1 << i):` | bit i is on | - |
| 29 | `total += nums[i]` | include it | total = 4 |
| 30 | `for i in range(n):` | every position | i = 2 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `3, 4, 5` |
| target | int | `9` |

**Rule:** Up to 8 numbers.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [3,4,5], target = 0 | true | The empty subset works | O(1) |
| Average | nums = [3,4,5], target = 9 | true | Found after some tries | O(n * 2^n) |
| Worst | nums = [1,2,3,4,5], target = 100 | false | All 32 subsets fail | O(n * 2^n) |

## Hints and notes

- **Use it when:** n is small (up to about 20)
- **Clue words:** any subset, all combinations
- **Do not use it when:** n is large; use dynamic programming
- **Common mistake:** using ^ for power
- **Remember:** "In or out"
