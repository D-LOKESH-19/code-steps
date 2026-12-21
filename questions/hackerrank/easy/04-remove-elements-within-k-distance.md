---
id: hackerrank-easy-04-remove-elements-within-k-distance
title: "Remove Elements Within K Distance"
site: hackerrank
level: easy
number: 4
topic: "Hashing"
data_structure: "Array and Dictionary"
method: "Remember the last kept position of each value"
time: "O(n)"
space: "O(n)"
---

# 4. Remove Elements Within K Distance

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

### 8. enumerate()
- **What:** Gives the position and the value together.
- **Why:** So we do not need a separate counter.

**Python**
```python
for i, x in enumerate(['a', 'b']):  # (0,'a') then (1,'b')
    print(i, x)
```
**Java**
```java
String[] f = {"a", "b"};
for (int i = 0; i < f.length; i++) {   // i is position
    System.out.println(i + f[i]);       // f[i] is value
}
```

## The question

Walk through the list. Remove a number if the **same number was kept within the last k positions** of the original list. Return the numbers that remain.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array and Dictionary |
| Topic | Hashing |
| Method | Remember the last kept position of each value |
| Time | O(n) |
| Space | O(n) |

## Real-life example

A shop does not put the same fruit twice close together. If a banana was placed less than k steps ago, skip this banana.

## Picture

```text
nums = [1, 2, 1, 3, 1], k = 2
index   0  1  2  3  4
keep    1  2  x  3  1   -> [1, 2, 3, 1]
```

## The idea

Store, for each value, the index where we last **kept** it. Compare the distance with k.

## Code

### Python
```python
def remove_close(nums, k):            # list and the distance limit
    last = {}                         # value -> index where we last kept it
    result = []                       # numbers we keep
    for i, x in enumerate(nums):      # position and value
        if x not in last or i - last[x] > k:  # new value, or far enough
            result.append(x)          # keep it
            last[x] = i               # remember where we kept it
    return result                     # give the kept numbers

print(remove_close([1, 2, 3], 2))  # best case
print(remove_close([1, 2, 1, 3, 1], 2))  # average case
print(remove_close([7, 7, 7, 7, 7], 10))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> removeClose(int[] nums, int k) {   // list and the distance limit
        Map<Integer, Integer> last = new HashMap<>();       // value -> index where we last kept it
        List<Integer> result = new ArrayList<>();           // numbers we keep
        for (int i = 0; i < nums.length; i++) {             // position and value
            int x = nums[i];                                // current value
            if (!last.containsKey(x) || i - last.get(x) > k) { // new value, or far enough
                result.add(x);                              // keep it
                last.put(x, i);                             // remember where we kept it
            }                                         // end of this block
        }                                             // end of this block
        return result;                                      // give the kept numbers
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(removeClose(new int[]{1, 2, 3}, 2)));  // best case
        System.out.println(show(removeClose(new int[]{1, 2, 1, 3, 1}, 2)));  // average case
        System.out.println(show(removeClose(new int[]{7, 7, 7, 7, 7}, 10)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,2,1,3,1], k = 2

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `last = {}` | value -> index where we last kept it | nums = [1,2,1,3,1], k = 2, last = {} |
| 2 | `result = []` | numbers we keep | result = [] |
| 3 | `for i, x in enumerate(nums):` | position and value | i = 0, x = 1 |
| 4 | `if x not in last or i - last[x] > k:` | new value, or far enough | - |
| 5 | `result.append(x)` | keep it | result = [1] |
| 6 | `last[x] = i` | remember where we kept it | last = {"1":0} |
| 7 | `for i, x in enumerate(nums):` | position and value | i = 1, x = 2 |
| 8 | `if x not in last or i - last[x] > k:` | new value, or far enough | - |
| 9 | `result.append(x)` | keep it | result = [1,2] |
| 10 | `last[x] = i` | remember where we kept it | last = {"1":0,"2":1} |
| 11 | `for i, x in enumerate(nums):` | position and value | i = 2, x = 1 |
| 12 | `if x not in last or i - last[x] > k:` | new value, or far enough | - |
| 13 | `for i, x in enumerate(nums):` | position and value | i = 3, x = 3 |
| 14 | `if x not in last or i - last[x] > k:` | new value, or far enough | - |
| 15 | `result.append(x)` | keep it | result = [1,2,3] |
| 16 | `last[x] = i` | remember where we kept it | last = {"1":0,"2":1,"3":3} |
| 17 | `for i, x in enumerate(nums):` | position and value | i = 4, x = 1 |
| 18 | `if x not in last or i - last[x] > k:` | new value, or far enough | - |
| 19 | `result.append(x)` | keep it | result = [1,2,3,1] |
| 20 | `last[x] = i` | remember where we kept it | last = {"1":4,"2":1,"3":3} |
| 21 | `for i, x in enumerate(nums):` | position and value | - |
| 22 | `return result` | give the kept numbers | - |

**Answer:** `[1,2,3,1]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, 2, 1, 3, 1` |
| k | int | `2` |

**Rule:** k must be 0 or more.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [1,2,3], k = 2 | [1,2,3] | All different, nothing removed | O(n) |
| Average | nums = [1,2,1,3,1], k = 2 | [1,2,3,1] | One repeat is too close | O(n) |
| Worst | nums = [7,7,7,7,7], k = 10 | [7] | Almost everything is removed; we still read all | O(n) |

## Hints and notes

- **Use it when:** the rule depends on how far apart equal values are
- **Clue words:** within k distance, nearby duplicate
- **Do not use it when:** only exact duplicates matter anywhere; use a set
- **Common mistake:** updating the index even for removed items
- **Remember:** "Ask your HackerRank version: keep the first one or remove both"
