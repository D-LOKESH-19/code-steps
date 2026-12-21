---
id: hackerrank-medium-02-longest-arithmetic-subsequence-with-given-difference
title: "Longest Arithmetic Subsequence with Given Difference"
site: hackerrank
level: medium
number: 2
topic: "Dynamic programming"
data_structure: "Array and Dictionary"
method: "best[x] = best[x - d] + 1"
time: "O(n)"
space: "O(n)"
---

# 2. Longest Arithmetic Subsequence with Given Difference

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

### 6. min() and max()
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

Find the length of the longest subsequence (order kept, items may be skipped) where each next number is **exactly d more** than the one before.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array and Dictionary |
| Topic | Dynamic programming |
| Method | best[x] = best[x - d] + 1 |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Mango weights must grow by exactly 2 kg each time. You pick some mangoes from the line without changing their order.

## Picture

```text
nums = [1, 5, 3, 9, 5, 7], d = 2
picked: 1 . 3 . 5 7   -> length 4
```

## The idea

For each number x, the chain ending at x is one longer than the chain ending at x - d.

## Code

### Python
```python
def longest_diff(nums, d):          # numbers and the fixed step
    best = {}                       # value -> longest chain ending there
    answer = 0                      # longest chain found
    for x in nums:                  # read in order
        best[x] = best.get(x - d, 0) + 1  # extend the chain before x
        answer = max(answer, best[x])     # keep the longest
    return answer                   # give the length

print(longest_diff([7], 2))  # best case
print(longest_diff([1, 5, 3, 9, 5, 7], 2))  # average case
print(longest_diff([1, 2, 3, 4, 5, 6], 1))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int longestDiff(int[] nums, int d) {        // numbers and the fixed step
        Map<Integer, Integer> best = new HashMap<>();  // value -> longest chain ending there
        int answer = 0;                                // longest chain found
        for (int x : nums) {                           // read in order
            best.put(x, best.getOrDefault(x - d, 0) + 1); // extend the chain before x
            answer = Math.max(answer, best.get(x));    // keep the longest
        }                                             // end of this block
        return answer;                                 // give the length
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(longestDiff(new int[]{7}, 2)));  // best case
        System.out.println(show(longestDiff(new int[]{1, 5, 3, 9, 5, 7}, 2)));  // average case
        System.out.println(show(longestDiff(new int[]{1, 2, 3, 4, 5, 6}, 1)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,5,3,9,5,7], d = 2

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `best = {}` | value -> longest chain ending there | nums = [1,5,3,9,5,7], d = 2, best = {} |
| 2 | `answer = 0` | longest chain found | answer = 0 |
| 3 | `for x in nums:` | read in order | x = 1 |
| 4 | `best[x] = best.get(x - d, 0) + 1` | extend the chain before x | best = {"1":1} |
| 5 | `answer = max(answer, best[x])` | keep the longest | answer = 1 |
| 6 | `for x in nums:` | read in order | x = 5 |
| 7 | `best[x] = best.get(x - d, 0) + 1` | extend the chain before x | best = {"1":1,"5":1} |
| 8 | `answer = max(answer, best[x])` | keep the longest | - |
| 9 | `for x in nums:` | read in order | x = 3 |
| 10 | `best[x] = best.get(x - d, 0) + 1` | extend the chain before x | best = {"1":1,"5":1,"3":2} |
| 11 | `answer = max(answer, best[x])` | keep the longest | answer = 2 |
| 12 | `for x in nums:` | read in order | x = 9 |
| 13 | `best[x] = best.get(x - d, 0) + 1` | extend the chain before x | best = {"1":1,"5":1,"3":2,"9":1} |
| 14 | `answer = max(answer, best[x])` | keep the longest | - |
| 15 | `for x in nums:` | read in order | x = 5 |
| 16 | `best[x] = best.get(x - d, 0) + 1` | extend the chain before x | best = {"1":1,"5":3,"3":2,"9":1} |
| 17 | `answer = max(answer, best[x])` | keep the longest | answer = 3 |
| 18 | `for x in nums:` | read in order | x = 7 |
| 19 | `best[x] = best.get(x - d, 0) + 1` | extend the chain before x | best = {"1":1,"5":3,"3":2,"9":1,"7":4} |
| 20 | `answer = max(answer, best[x])` | keep the longest | answer = 4 |
| 21 | `for x in nums:` | read in order | - |
| 22 | `return answer` | give the length | - |

**Answer:** `4`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, 5, 3, 9, 5, 7` |
| d | int | `2` |

**Rule:** Any values of the shown type.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [7], d = 2 | 1 | One number | O(1) |
| Average | nums = [1,5,3,9,5,7], d = 2 | 4 | Chain with skipped items | O(n) |
| Worst | nums = [1,2,3,4,5,6], d = 1 | 6 | The whole list is one chain | O(n) |

## Hints and notes

- **Use it when:** each element extends an earlier one with a known value
- **Clue words:** arithmetic, difference, subsequence
- **Do not use it when:** the difference is not given; use dp with a map per index
- **Common mistake:** sorting the array, which breaks the order
- **Remember:** "Look back by value, not by position"
