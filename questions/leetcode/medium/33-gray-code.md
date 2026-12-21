---
id: leetcode-medium-33-gray-code
title: "Gray Code"
site: leetcode
level: medium
number: 33
topic: "Bit manipulation"
data_structure: "Numbers"
method: "i XOR (i shifted by 1)"
time: "O(2^n)"
space: "O(2^n)"
---

# 33. Gray Code

LeetCode · Medium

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

### 6. Add to / remove from the end of a list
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

Return all n-bit numbers in an order where neighbours differ in **exactly one bit**.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Numbers |
| Topic | Bit manipulation |
| Method | i XOR (i shifted by 1) |
| Time | O(2^n) |
| Space | O(2^n) |

## Real-life example

Switches on a fruit machine: change only one switch at a time and see every combination.

## Picture

```text
n = 2:  00  01  11  10   ->  0 1 3 2
```

## The idea

The i-th code is `i ^ (i >> 1)`: XOR the number with itself moved one bit to the right.

## Code

### Python
```python
def gray_code(n):                    # number of bits
    codes = []                       # the sequence
    for i in range(1 << n):          # 1 << n means 2 to the power n
        codes.append(i ^ (i >> 1))   # XOR with its right shift
    return codes                     # give the codes

print(gray_code(1))  # best case
print(gray_code(3))  # average case
print(gray_code(4))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> grayCode(int n) {       // number of bits
        List<Integer> codes = new ArrayList<>(); // the sequence
        for (int i = 0; i < (1 << n); i++)       // 1 << n means 2 to the power n
            codes.add(i ^ (i >> 1));             // XOR with its right shift
        return codes;                            // give the codes
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(grayCode(1)));  // best case
        System.out.println(show(grayCode(3)));  // average case
        System.out.println(show(grayCode(4)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 3

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `codes = []` | the sequence | n = 3, codes = [] |
| 2 | `for i in range(1 << n):` | 1 << n means 2 to the power n | i = 0 |
| 3 | `codes.append(i ^ (i >> 1))` | XOR with its right shift | codes = [0] |
| 4 | `for i in range(1 << n):` | 1 << n means 2 to the power n | i = 1 |
| 5 | `codes.append(i ^ (i >> 1))` | XOR with its right shift | codes = [0,1] |
| 6 | `for i in range(1 << n):` | 1 << n means 2 to the power n | i = 2 |
| 7 | `codes.append(i ^ (i >> 1))` | XOR with its right shift | codes = [0,1,3] |
| 8 | `for i in range(1 << n):` | 1 << n means 2 to the power n | i = 3 |
| 9 | `codes.append(i ^ (i >> 1))` | XOR with its right shift | codes = [0,1,3,2] |
| 10 | `for i in range(1 << n):` | 1 << n means 2 to the power n | i = 4 |
| 11 | `codes.append(i ^ (i >> 1))` | XOR with its right shift | codes = [0,1,3,2,6] |
| 12 | `for i in range(1 << n):` | 1 << n means 2 to the power n | i = 5 |
| 13 | `codes.append(i ^ (i >> 1))` | XOR with its right shift | codes = [0,1,3,2,6,7] |
| 14 | `for i in range(1 << n):` | 1 << n means 2 to the power n | i = 6 |
| 15 | `codes.append(i ^ (i >> 1))` | XOR with its right shift | codes = [0,1,3,2,6,7,5] |
| 16 | `for i in range(1 << n):` | 1 << n means 2 to the power n | i = 7 |
| 17 | `codes.append(i ^ (i >> 1))` | XOR with its right shift | codes = [0,1,3,2,6,7,5,4] |
| 18 | `for i in range(1 << n):` | 1 << n means 2 to the power n | - |
| 19 | `return codes` | give the codes | - |

**Answer:** `[0,1,3,2,6,7,5,4]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `3` |

**Rule:** n from 1 to 6.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 1 | [0,1] | One bit | O(2) |
| Average | n = 3 | [0,1,3,2,6,7,5,4] | Three bits, 8 codes | O(2^n) |
| Worst | n = 4 | [0,1,3,2,6,7,5,4,12,13,15,14,10,11,9,8] | Four bits, 16 codes | O(2^n) |

## Hints and notes

- **Use it when:** neighbours must differ by one bit
- **Clue words:** gray code, one bit change
- **Do not use it when:** you only need all numbers in normal order
- **Common mistake:** confusing ^ with power
- **Remember:** "XOR with half"
