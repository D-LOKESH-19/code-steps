---
id: hackerrank-medium-07-zero-sum-triplets-within-sliding-window
title: "Zero-Sum Triplets within Sliding Window"
site: hackerrank
level: medium
number: 7
topic: "Hashing"
data_structure: "Array and Dictionary"
method: "Fix the first, count the third"
time: "O(n * w)"
space: "O(w)"
---

# 7. Zero-Sum Triplets within Sliding Window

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

### 6. range()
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

### 7. Dictionary (HashMap in Java)
- **What:** Stores pairs: key -> value. Like a price list: mango -> 80.
- **Why:** To find a value very fast by its key, in O(1) on average.

**Python**
```python
d = {}
d['mango'] = 80         # save
print('mango' in d)     # True
d.get('kiwi', 0)        # 0 if missing
```
**Java**
```java
Map<String, Integer> d = new HashMap<>();
d.put("mango", 80);               // save
d.containsKey("mango");           // true
d.getOrDefault("kiwi", 0);        // 0 if missing
```

### 8. min() and max()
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

Count index triplets i < j < k with `nums[i] + nums[j] + nums[k] = 0` and all three inside a window of size w (k - i < w).

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array and Dictionary |
| Topic | Hashing |
| Method | Fix the first, count the third |
| Time | O(n * w) |
| Space | O(w) |

## Real-life example

Profit and loss on fruits: find three nearby days that together cancel to zero.

## Picture

```text
[1, -1, 0, 2, -2], w = 3
window [1,-1,0] sums to 0
window [0,2,-2] sums to 0     -> 2
```

## The idea

Fix the first index. Walk the next items: the needed third value is `-(first + current)`; count how often it appeared in between.

## Code

### Python
```python
def count_triplets(nums, w):           # numbers and window size
    total = 0                          # number of triplets
    n = len(nums)                      # length of the list
    for i in range(n):                 # first element
        seen = {}                      # values between i and the third
        for k in range(i + 1, min(n, i + w)):  # third element inside window
            need = -(nums[i] + nums[k])        # middle value needed
            total += seen.get(need, 0)         # count matching middles
            seen[nums[k]] = seen.get(nums[k], 0) + 1  # now it can be a middle
    return total                       # give the count

print(count_triplets([1, 2], 3))  # best case
print(count_triplets([1, -1, 0, 2, -2], 3))  # average case
print(count_triplets([0, 0, 0, 0, 0], 5))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static long countTriplets(int[] nums, int w) {        // numbers and window size
        long total = 0;                                   // number of triplets
        int n = nums.length;                              // length of the list
        for (int i = 0; i < n; i++) {                     // first element
            Map<Integer, Integer> seen = new HashMap<>(); // values between i and the third
            for (int k = i + 1; k < Math.min(n, i + w); k++) { // third element inside window
                int need = -(nums[i] + nums[k]);          // middle value needed
                total += seen.getOrDefault(need, 0);      // count matching middles
                seen.merge(nums[k], 1, Integer::sum);     // now it can be a middle
            }                                         // end of this block
        }                                             // end of this block
        return total;                                     // give the count
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(countTriplets(new int[]{1, 2}, 3)));  // best case
        System.out.println(show(countTriplets(new int[]{1, -1, 0, 2, -2}, 3)));  // average case
        System.out.println(show(countTriplets(new int[]{0, 0, 0, 0, 0}, 5)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,-1,0,2,-2], w = 3

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `total = 0` | number of triplets | nums = [1,-1,0,2,-2], w = 3, total = 0 |
| 2 | `n = len(nums)` | length of the list | n = 5 |
| 3 | `for i in range(n):` | first element | i = 0 |
| 4 | `seen = {}` | values between i and the third | seen = {} |
| 5 | `for k in range(i + 1, min(n, i + w)):` | third element inside window | k = 1 |
| 6 | `need = -(nums[i] + nums[k])` | middle value needed | need = 0 |
| 7 | `total += seen.get(need, 0)` | count matching middles | - |
| 8 | `seen[nums[k]] = seen.get(nums[k], 0) + 1` | now it can be a middle | seen = {"-1":1} |
| 9 | `for k in range(i + 1, min(n, i + w)):` | third element inside window | k = 2 |
| 10 | `need = -(nums[i] + nums[k])` | middle value needed | need = -1 |
| 11 | `total += seen.get(need, 0)` | count matching middles | total = 1 |
| 12 | `seen[nums[k]] = seen.get(nums[k], 0) + 1` | now it can be a middle | seen = {"-1":1,"0":1} |
| 13 | `for k in range(i + 1, min(n, i + w)):` | third element inside window | - |
| 14 | `for i in range(n):` | first element | i = 1 |
| 15 | `seen = {}` | values between i and the third | seen = {} |
| 16 | `for k in range(i + 1, min(n, i + w)):` | third element inside window | - |
| 17 | `need = -(nums[i] + nums[k])` | middle value needed | need = 1 |
| 18 | `total += seen.get(need, 0)` | count matching middles | - |
| 19 | `seen[nums[k]] = seen.get(nums[k], 0) + 1` | now it can be a middle | seen = {"0":1} |
| 20 | `for k in range(i + 1, min(n, i + w)):` | third element inside window | k = 3 |
| 21 | `need = -(nums[i] + nums[k])` | middle value needed | need = -1 |
| 22 | `total += seen.get(need, 0)` | count matching middles | - |
| 23 | `seen[nums[k]] = seen.get(nums[k], 0) + 1` | now it can be a middle | seen = {"0":1,"2":1} |
| 24 | `for k in range(i + 1, min(n, i + w)):` | third element inside window | - |
| 25 | `for i in range(n):` | first element | i = 2 |
| 26 | `seen = {}` | values between i and the third | seen = {} |
| 27 | `for k in range(i + 1, min(n, i + w)):` | third element inside window | - |
| 28 | `need = -(nums[i] + nums[k])` | middle value needed | need = -2 |
| 29 | `total += seen.get(need, 0)` | count matching middles | - |
| 30 | `seen[nums[k]] = seen.get(nums[k], 0) + 1` | now it can be a middle | seen = {"2":1} |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `2`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, -1, 0, 2, -2` |
| w | int | `3` |

**Rule:** w from 1 to 20.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [1,2], w = 3 | 0 | Fewer than three numbers | O(n) |
| Average | nums = [1,-1,0,2,-2], w = 3 | 2 | Two triplets | O(n * w) |
| Worst | nums = [0,0,0,0,0], w = 5 | 10 | Every triplet works and the window is the whole list | O(n^2) |

## Hints and notes

- **Use it when:** triplets must be close in position
- **Clue words:** zero sum, within window, k - i < w
- **Do not use it when:** there is no window; sort and use two pointers
- **Common mistake:** counting the same triplet twice
- **Remember:** "Fix one end, count the rest"
