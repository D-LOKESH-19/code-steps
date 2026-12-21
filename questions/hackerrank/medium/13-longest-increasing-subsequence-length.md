---
id: hackerrank-medium-13-longest-increasing-subsequence-length
title: "Longest Increasing Subsequence Length"
site: hackerrank
level: medium
number: 13
topic: "Dynamic programming and Binary search"
data_structure: "Array"
method: "Keep the smallest tail for each length"
time: "O(n log n)"
space: "O(n)"
---

# 13. Longest Increasing Subsequence Length

HackerRank · Medium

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

### 7. while loop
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

### 8. Add to / remove from the end of a list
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

Find the length of the longest **strictly increasing** subsequence (order kept, items may be skipped).

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Dynamic programming and Binary search |
| Method | Keep the smallest tail for each length |
| Time | O(n log n) |
| Space | O(n) |

## Real-life example

Stack fruits so each new one is bigger, picking from a line without changing order.

## Picture

```text
[10, 9, 2, 5, 3, 7]
 picked      2,   3, 7  -> length 3
```

## The idea

`tails[i]` is the smallest last value of an increasing chain of length i+1. A smaller tail is better. Use binary search to place each number.

## Code

### Python
```python
def lis_length(nums):              # the numbers
    tails = []                     # smallest ending value per length
    for x in nums:                 # read in order
        low, high = 0, len(tails)  # search inside tails
        while low < high:          # find first tail >= x
            mid = (low + high) // 2    # middle position
            if tails[mid] < x:     # too small
                low = mid + 1      # go right
            else:                  # big enough
                high = mid         # go left
        if low == len(tails):      # x is bigger than all
            tails.append(x)        # longer chain found
        else:                      # x fits inside
            tails[low] = x         # make that tail smaller
    return len(tails)              # number of tails = length

print(lis_length([7]))  # best case
print(lis_length([10, 9, 2, 5, 3, 7]))  # average case
print(lis_length([1, 2, 3, 4, 5, 6, 7]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int lisLength(int[] nums) {          // the numbers
        int[] tails = new int[nums.length];     // smallest ending value per length
        int size = 0;                           // how many tails are used
        for (int x : nums) {                    // read in order
            int low = 0, high = size;           // search inside tails
            while (low < high) {                // find first tail >= x
                int mid = (low + high) / 2;     // middle position
                if (tails[mid] < x) low = mid + 1; // go right
                else high = mid;                // go left
            }                                         // end of this block
            tails[low] = x;                     // make that tail smaller
            if (low == size) size++;            // longer chain found
        }                                             // end of this block
        return size;                            // number of tails = length
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(lisLength(new int[]{7})));  // best case
        System.out.println(show(lisLength(new int[]{10, 9, 2, 5, 3, 7})));  // average case
        System.out.println(show(lisLength(new int[]{1, 2, 3, 4, 5, 6, 7})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [10,9,2,5,3,7]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `tails = []` | smallest ending value per length | nums = [10,9,2,5,3,7], tails = [] |
| 2 | `for x in nums:` | read in order | x = 10 |
| 3 | `low, high = 0, len(tails)` | search inside tails | low = 0, high = 0 |
| 4 | `while low < high:` | find first tail >= x | - |
| 5 | `if low == len(tails):` | x is bigger than all | - |
| 6 | `tails.append(x)` | longer chain found | tails = [10] |
| 7 | `for x in nums:` | read in order | x = 9 |
| 8 | `low, high = 0, len(tails)` | search inside tails | high = 1 |
| 9 | `while low < high:` | find first tail >= x | - |
| 10 | `mid = (low + high) // 2` | middle position | mid = 0 |
| 11 | `if tails[mid] < x:` | too small | - |
| 12 | `high = mid` | go left | high = 0 |
| 13 | `while low < high:` | find first tail >= x | - |
| 14 | `if low == len(tails):` | x is bigger than all | - |
| 15 | `tails[low] = x` | make that tail smaller | tails = [9] |
| 16 | `for x in nums:` | read in order | x = 2 |
| 17 | `low, high = 0, len(tails)` | search inside tails | high = 1 |
| 18 | `while low < high:` | find first tail >= x | - |
| 19 | `mid = (low + high) // 2` | middle position | - |
| 20 | `if tails[mid] < x:` | too small | - |
| 21 | `high = mid` | go left | high = 0 |
| 22 | `while low < high:` | find first tail >= x | - |
| 23 | `if low == len(tails):` | x is bigger than all | - |
| 24 | `tails[low] = x` | make that tail smaller | tails = [2] |
| 25 | `for x in nums:` | read in order | x = 5 |
| 26 | `low, high = 0, len(tails)` | search inside tails | high = 1 |
| 27 | `while low < high:` | find first tail >= x | - |
| 28 | `mid = (low + high) // 2` | middle position | - |
| 29 | `if tails[mid] < x:` | too small | - |
| 30 | `low = mid + 1` | go right | low = 1 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `3`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `10, 9, 2, 5, 3, 7` |

**Rule:** Any values of the shown type.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [7] | 1 | One number | O(1) |
| Average | nums = [10,9,2,5,3,7] | 3 | Ups and downs | O(n log n) |
| Worst | nums = [1,2,3,4,5,6,7] | 7 | Already increasing, tails grows every time | O(n log n) |

## Hints and notes

- **Use it when:** the longest growing chain with skips
- **Clue words:** increasing subsequence
- **Do not use it when:** the items must be next to each other; just count runs
- **Common mistake:** thinking tails is the real subsequence
- **Remember:** "Smaller tail, better chance"
