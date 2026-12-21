---
id: leetcode-easy-17-remove-element
title: "Remove Element"
site: leetcode
level: easy
number: 17
topic: "Two pointers"
data_structure: "Array"
method: "Write pointer keeps good items"
time: "O(n)"
space: "O(1)"
---

# 17. Remove Element

LeetCode · Easy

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

### 4. if / else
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

## The question

Remove every `val` from the array **in place**. Return k, the number of items kept (they must be at the front).

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Two pointers |
| Method | Write pointer keeps good items |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Take out all rotten fruits and push the good ones to the front of the same crate.

## Picture

```text
[3, 2, 2, 3], val = 3
 k moves only for good fruit -> [2, 2, _, _], k = 2
```

## The idea

Read every item. Copy it to position k only if it is not `val`.

## Code

### Python
```python
def remove_element(nums, val):   # array and value to remove
    k = 0                        # next place for a good item
    for x in nums:               # read every item
        if x != val:             # it should be kept
            nums[k] = x          # write it in front
            k += 1               # move the write place
    return k                     # number of items kept

print(remove_element([1], 1))  # best case
print(remove_element([3, 2, 2, 3], 3))  # average case
print(remove_element([1, 2, 3, 4, 5, 6], 9))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int removeElement(int[] nums, int val) {  // array and value to remove
        int k = 0;                                   // next place for a good item
        for (int x : nums)                           // read every item
            if (x != val)                            // it should be kept
                nums[k++] = x;                       // write it in front and move
        return k;                                    // number of items kept
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(removeElement(new int[]{1}, 1)));  // best case
        System.out.println(show(removeElement(new int[]{3, 2, 2, 3}, 3)));  // average case
        System.out.println(show(removeElement(new int[]{1, 2, 3, 4, 5, 6}, 9)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [3,2,2,3], val = 3

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `k = 0` | next place for a good item | nums = [3,2,2,3], val = 3, k = 0 |
| 2 | `for x in nums:` | read every item | x = 3 |
| 3 | `if x != val:` | it should be kept | - |
| 4 | `for x in nums:` | read every item | x = 2 |
| 5 | `if x != val:` | it should be kept | - |
| 6 | `nums[k] = x` | write it in front | nums = [2,2,2,3] |
| 7 | `k += 1` | move the write place | k = 1 |
| 8 | `for x in nums:` | read every item | - |
| 9 | `if x != val:` | it should be kept | - |
| 10 | `nums[k] = x` | write it in front | - |
| 11 | `k += 1` | move the write place | k = 2 |
| 12 | `for x in nums:` | read every item | x = 3 |
| 13 | `if x != val:` | it should be kept | - |
| 14 | `for x in nums:` | read every item | - |
| 15 | `return k` | number of items kept | - |

**Answer:** `2`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `3, 2, 2, 3` |
| val | int | `3` |

**Rule:** Any values of the shown type.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [1], val = 1 | 0 | One item | O(1) |
| Average | nums = [3,2,2,3], val = 3 | 2 | Half removed | O(n) |
| Worst | nums = [1,2,3,4,5,6], val = 9 | 6 | Nothing removed, every item is rewritten | O(n) |

## Hints and notes

- **Use it when:** you must filter without a new array
- **Clue words:** in place, remove, return new length
- **Do not use it when:** the original array must stay unchanged
- **Common mistake:** deleting inside the loop, which skips items
- **Remember:** "Read fast, write slow"
