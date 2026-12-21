---
id: hackerrank-easy-12-count-number-pairs
title: "Count Number Pairs"
site: hackerrank
level: easy
number: 12
topic: "Hashing"
data_structure: "Array and Dictionary"
method: "Count partners seen before"
time: "O(n)"
space: "O(n)"
---

# 12. Count Number Pairs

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

### 5. Dictionary (HashMap in Java)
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

## The question

Count the pairs of positions (i < j) whose numbers **add up to k**.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array and Dictionary |
| Topic | Hashing |
| Method | Count partners seen before |
| Time | O(n) |
| Space | O(n) |

## Real-life example

How many ways can two fruit prices make exactly k rupees? Every earlier partner makes one new pair.

## Picture

```text
nums = [1, 5, 1, 5], k = 6
pairs: (1,5) (1,5) (5,1) (1,5) -> 4
```

## The idea

While reading, ask how many times the partner `k - x` has appeared, add that, then record x.

## Code

### Python
```python
def count_pairs(nums, k):            # numbers and the wanted sum
    freq = {}                        # number -> how many times seen
    pairs = 0                        # answer
    for x in nums:                   # read each number
        pairs += freq.get(k - x, 0)  # each earlier partner makes a pair
        freq[x] = freq.get(x, 0) + 1 # record this number
    return pairs                     # give the count

print(count_pairs([1], 6))  # best case
print(count_pairs([1, 5, 1, 5], 6))  # average case
print(count_pairs([3, 3, 3, 3, 3], 6))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static long countPairs(int[] nums, int k) {          // numbers and the wanted sum
        Map<Integer, Integer> freq = new HashMap<>();    // number -> how many times seen
        long pairs = 0;                                  // answer
        for (int x : nums) {                             // read each number
            pairs += freq.getOrDefault(k - x, 0);        // each earlier partner makes a pair
            freq.merge(x, 1, Integer::sum);              // record this number
        }                                             // end of this block
        return pairs;                                    // give the count
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(countPairs(new int[]{1}, 6)));  // best case
        System.out.println(show(countPairs(new int[]{1, 5, 1, 5}, 6)));  // average case
        System.out.println(show(countPairs(new int[]{3, 3, 3, 3, 3}, 6)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,5,1,5], k = 6

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `freq = {}` | number -> how many times seen | nums = [1,5,1,5], k = 6, freq = {} |
| 2 | `pairs = 0` | answer | pairs = 0 |
| 3 | `for x in nums:` | read each number | x = 1 |
| 4 | `pairs += freq.get(k - x, 0)` | each earlier partner makes a pair | - |
| 5 | `freq[x] = freq.get(x, 0) + 1` | record this number | freq = {"1":1} |
| 6 | `for x in nums:` | read each number | x = 5 |
| 7 | `pairs += freq.get(k - x, 0)` | each earlier partner makes a pair | pairs = 1 |
| 8 | `freq[x] = freq.get(x, 0) + 1` | record this number | freq = {"1":1,"5":1} |
| 9 | `for x in nums:` | read each number | x = 1 |
| 10 | `pairs += freq.get(k - x, 0)` | each earlier partner makes a pair | pairs = 2 |
| 11 | `freq[x] = freq.get(x, 0) + 1` | record this number | freq = {"1":2,"5":1} |
| 12 | `for x in nums:` | read each number | x = 5 |
| 13 | `pairs += freq.get(k - x, 0)` | each earlier partner makes a pair | pairs = 4 |
| 14 | `freq[x] = freq.get(x, 0) + 1` | record this number | freq = {"1":2,"5":2} |
| 15 | `for x in nums:` | read each number | - |
| 16 | `return pairs` | give the count | - |

**Answer:** `4`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, 5, 1, 5` |
| k | int | `6` |

**Rule:** Any values of the shown type.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [1], k = 6 | 0 | One number cannot make a pair | O(1) |
| Average | nums = [1,5,1,5], k = 6 | 4 | Several pairs | O(n) |
| Worst | nums = [3,3,3,3,3], k = 6 | 10 | Every pair works, so the answer is large | O(n) |

## Hints and notes

- **Use it when:** you count pairs instead of finding one
- **Clue words:** number of pairs, sum equals k, difference k
- **Do not use it when:** the question asks for unique value pairs; use a set
- **Common mistake:** recording x before looking, which pairs x with itself
- **Remember:** "Look first, then record. Check if your version wants difference k"
