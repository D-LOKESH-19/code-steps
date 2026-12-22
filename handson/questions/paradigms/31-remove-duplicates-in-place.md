---
id: handson-paradigms-31-remove-duplicates-in-place
title: "Remove Duplicates In Place"
site: handson
level: paradigms
number: 31
topic: "Two pointers"
data_structure: "Sorted array"
method: "Reader and writer"
time: "O(n)"
space: "O(1)"
---

# 31. Remove Duplicates In Place

Hands-on · Paradigms · Sheet S.No 25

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

Given a sorted array, remove duplicates in place and return the new length using two pointers.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Sorted array |
| Topic | Two pointers |
| Method | Reader and writer |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Keep only one of each fruit at the front of the crate.

## Picture

```text
[1,1,2,2,3] -> [1,2,3,..]  length 3
```

## The idea

Copy a number forward only when it differs from the last one kept.

## Code

### Python
```python
def dedupe(nums):                        # sorted array
    if not nums:                         # empty
        return 0                         # length zero
    k = 1                                # next write place
    for i in range(1, len(nums)):        # read pointer
        if nums[i] != nums[k - 1]:       # a new value
            nums[k] = nums[i]            # write it
            k += 1                       # move writer
    return k                             # new length

print(dedupe([]))  # best case
print(dedupe([1, 1, 2, 2, 3]))  # average case
print(dedupe([1, 2, 3, 4, 5, 6]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int dedupe(int[] nums) {                 // sorted array
        if (nums.length == 0) return 0;             // length zero
        int k = 1;                                  // next write place
        for (int i = 1; i < nums.length; i++)       // read pointer
            if (nums[i] != nums[k - 1])             // a new value
                nums[k++] = nums[i];                // write it and move
        return k;                                   // new length
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(dedupe(new int[]{})));  // best case
        System.out.println(show(dedupe(new int[]{1, 1, 2, 2, 3})));  // average case
        System.out.println(show(dedupe(new int[]{1, 2, 3, 4, 5, 6})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,1,2,2,3]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `if not nums:` | empty | nums = [1,1,2,2,3] |
| 2 | `k = 1` | next write place | k = 1 |
| 3 | `for i in range(1, len(nums)):` | read pointer | i = 1 |
| 4 | `if nums[i] != nums[k - 1]:` | a new value | - |
| 5 | `for i in range(1, len(nums)):` | read pointer | i = 2 |
| 6 | `if nums[i] != nums[k - 1]:` | a new value | - |
| 7 | `nums[k] = nums[i]` | write it | nums = [1,2,2,2,3] |
| 8 | `k += 1` | move writer | k = 2 |
| 9 | `for i in range(1, len(nums)):` | read pointer | i = 3 |
| 10 | `if nums[i] != nums[k - 1]:` | a new value | - |
| 11 | `for i in range(1, len(nums)):` | read pointer | i = 4 |
| 12 | `if nums[i] != nums[k - 1]:` | a new value | - |
| 13 | `nums[k] = nums[i]` | write it | nums = [1,2,3,2,3] |
| 14 | `k += 1` | move writer | k = 3 |
| 15 | `for i in range(1, len(nums)):` | read pointer | - |
| 16 | `return k` | new length | - |

**Answer:** `3`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, 1, 2, 2, 3` |

**Rule:** Sorted numbers.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [] | 0 | Empty | O(1) |
| Average | nums = [1,1,2,2,3] | 3 | Some repeats | O(n) |
| Worst | nums = [1,2,3,4,5,6] | 6 | No repeats, everything is written | O(n) |

## Hints and notes

- **Use it when:** sorted data must keep one of each
- **Clue words:** remove duplicates in place
- **Do not use it when:** unsorted data; use a set
- **Common mistake:** comparing with the wrong element
- **Remember:** "Write only new values"
