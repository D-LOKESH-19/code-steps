---
id: handson-paradigms-32-sort-0s-1s-and-2s-with-pointers
title: "Sort 0s, 1s and 2s with Pointers"
site: handson
level: paradigms
number: 32
topic: "Two pointers (Dutch flag)"
data_structure: "Array"
method: "Three zones"
time: "O(n)"
space: "O(1)"
---

# 32. Sort 0s, 1s and 2s with Pointers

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

### 6. while loop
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

## The question

Given an array with values 0, 1 and 2, sort it in place so all 0s come first, then 1s, then 2s using pointers.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Two pointers (Dutch flag) |
| Method | Three zones |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Push red fruits to the left, green to the right, and yellow stay in the middle.

## Picture

```text
[ 0s | 1s | unknown | 2s ]
      low  mid     high
```

## The idea

`mid` looks at each item. 0 goes left, 2 goes right, 1 stays.

## Code

### Python
```python
def dutch(nums):                              # values 0, 1, 2
    low, mid, high = 0, 0, len(nums) - 1      # three pointers
    while mid <= high:                        # unknown part remains
        if nums[mid] == 0:                    # belongs on the left
            nums[low], nums[mid] = nums[mid], nums[low]  # swap to left
            low += 1                          # grow 0 zone
            mid += 1                          # next item
        elif nums[mid] == 2:                  # belongs on the right
            nums[mid], nums[high] = nums[high], nums[mid]  # swap to right
            high -= 1                         # grow 2 zone
        else:                                 # it is 1
            mid += 1                          # leave it
    return nums                               # sorted

print(dutch([1]))  # best case
print(dutch([2, 0, 2, 1, 1, 0]))  # average case
print(dutch([2, 2, 2, 0, 0, 0]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int[] dutch(int[] nums) {                          // values 0, 1, 2
        int low = 0, mid = 0, high = nums.length - 1;         // three pointers
        while (mid <= high) {                                 // unknown part remains
            if (nums[mid] == 0) {                             // belongs on the left
                int t = nums[low]; nums[low] = nums[mid]; nums[mid] = t; // swap to left
                low++; mid++;                                 // next item
            } else if (nums[mid] == 2) {                      // belongs on the right
                int t = nums[high]; nums[high] = nums[mid]; nums[mid] = t; // swap to right
                high--;                                       // grow 2 zone
            } else mid++;                                     // leave it
        }                                             // end of this block
        return nums;                                          // sorted
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(dutch(new int[]{1})));  // best case
        System.out.println(show(dutch(new int[]{2, 0, 2, 1, 1, 0})));  // average case
        System.out.println(show(dutch(new int[]{2, 2, 2, 0, 0, 0})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [2,0,2,1,1,0]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `low, mid, high = 0, 0, len(nums) - 1` | three pointers | nums = [2,0,2,1,1,0], low = 0, mid = 0, high = 5 |
| 2 | `while mid <= high:` | unknown part remains | - |
| 3 | `if nums[mid] == 0:` | belongs on the left | - |
| 4 | `elif nums[mid] == 2:` | belongs on the right | - |
| 5 | `nums[mid], nums[high] = nums[high], nums[mid]` | swap to right | nums = [0,0,2,1,1,2] |
| 6 | `high -= 1` | grow 2 zone | high = 4 |
| 7 | `while mid <= high:` | unknown part remains | - |
| 8 | `if nums[mid] == 0:` | belongs on the left | - |
| 9 | `nums[low], nums[mid] = nums[mid], nums[low]` | swap to left | - |
| 10 | `low += 1` | grow 0 zone | low = 1 |
| 11 | `mid += 1` | next item | mid = 1 |
| 12 | `while mid <= high:` | unknown part remains | - |
| 13 | `if nums[mid] == 0:` | belongs on the left | - |
| 14 | `nums[low], nums[mid] = nums[mid], nums[low]` | swap to left | - |
| 15 | `low += 1` | grow 0 zone | low = 2 |
| 16 | `mid += 1` | next item | mid = 2 |
| 17 | `while mid <= high:` | unknown part remains | - |
| 18 | `if nums[mid] == 0:` | belongs on the left | - |
| 19 | `elif nums[mid] == 2:` | belongs on the right | - |
| 20 | `nums[mid], nums[high] = nums[high], nums[mid]` | swap to right | nums = [0,0,1,1,2,2] |
| 21 | `high -= 1` | grow 2 zone | high = 3 |
| 22 | `while mid <= high:` | unknown part remains | - |
| 23 | `if nums[mid] == 0:` | belongs on the left | - |
| 24 | `elif nums[mid] == 2:` | belongs on the right | - |
| 25 | `mid += 1` | leave it | mid = 3 |
| 26 | `while mid <= high:` | unknown part remains | - |
| 27 | `if nums[mid] == 0:` | belongs on the left | - |
| 28 | `elif nums[mid] == 2:` | belongs on the right | - |
| 29 | `mid += 1` | leave it | mid = 4 |
| 30 | `while mid <= high:` | unknown part remains | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[0,0,1,1,2,2]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `2, 0, 2, 1, 1, 0` |

**Rule:** Only 0, 1 and 2.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [1] | [1] | One item | O(1) |
| Average | nums = [2,0,2,1,1,0] | [0,0,1,1,2,2] | Mixed | O(n) |
| Worst | nums = [2,2,2,0,0,0] | [0,0,0,2,2,2] | Many swaps, still one pass | O(n) |

## Hints and notes

- **Use it when:** three groups must be separated in one pass
- **Clue words:** Dutch national flag
- **Do not use it when:** more than a few different values
- **Common mistake:** moving mid after swapping with high
- **Remember:** "0 left, 2 right"
