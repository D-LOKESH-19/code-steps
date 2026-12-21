---
id: hackerrank-medium-08-maximize-revenue-from-video-streams-with-bandwidth-limit
title: "Maximize Revenue from Video Streams with Bandwidth Limit"
site: hackerrank
level: medium
number: 8
topic: "Dynamic programming"
data_structure: "1D table"
method: "0/1 knapsack"
time: "O(n * C)"
space: "O(C)"
---

# 8. Maximize Revenue from Video Streams with Bandwidth Limit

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

Each stream needs some bandwidth and earns some money. Each can be taken once. **Earn the most** without crossing the bandwidth limit.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | 1D table |
| Topic | Dynamic programming |
| Method | 0/1 knapsack |
| Time | O(n * C) |
| Space | O(C) |

## Real-life example

Your bag holds 5 kg. Each fruit box has a weight and a selling price. Which boxes earn the most?

## Picture

```text
box:     A  B  C
weight:  2  3  4
price:   3  4  5     limit 5 -> take A + B = 7
```

## The idea

For every capacity, decide: skip the stream, or take it and use the best value of the remaining capacity. Go from big to small so a stream is used only once.

## Code

### Python
```python
def max_revenue(bandwidth, revenue, limit):   # sizes, earnings, capacity
    best = [0] * (limit + 1)                  # best money for each capacity
    for w, v in zip(bandwidth, revenue):      # consider each stream
        for c in range(limit, w - 1, -1):     # big to small: use once
            best[c] = max(best[c], best[c - w] + v)  # skip or take
    return best[limit]                        # best for full capacity

print(max_revenue([9], [10], 5))  # best case
print(max_revenue([2, 3, 4], [3, 4, 5], 5))  # average case
print(max_revenue([1, 1, 1, 1, 1, 1], [1, 2, 3, 4, 5, 6], 6))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int maxRevenue(int[] bandwidth, int[] revenue, int limit) { // sizes, earnings, capacity
        int[] best = new int[limit + 1];                  // best money for each capacity
        for (int i = 0; i < bandwidth.length; i++)        // consider each stream
            for (int c = limit; c >= bandwidth[i]; c--)   // big to small: use once
                best[c] = Math.max(best[c], best[c - bandwidth[i]] + revenue[i]); // skip or take
        return best[limit];                               // best for full capacity
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(maxRevenue(new int[]{9}, new int[]{10}, 5)));  // best case
        System.out.println(show(maxRevenue(new int[]{2, 3, 4}, new int[]{3, 4, 5}, 5)));  // average case
        System.out.println(show(maxRevenue(new int[]{1, 1, 1, 1, 1, 1}, new int[]{1, 2, 3, 4, 5, 6}, 6)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): bandwidth = [2,3,4], revenue = [3,4,5], limit = 5

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `best = [0] * (limit + 1)` | best money for each capacity | bandwidth = [2,3,4], revenue = [3,4,5], limit = 5, best = [0,0,0,0,0,0] |
| 2 | `for w, v in zip(bandwidth, revenue):` | consider each stream | w = 2, v = 3 |
| 3 | `for c in range(limit, w - 1, -1):` | big to small: use once | c = 5 |
| 4 | `best[c] = max(best[c], best[c - w] + v)` | skip or take | best = [0,0,0,0,0,3] |
| 5 | `for c in range(limit, w - 1, -1):` | big to small: use once | c = 4 |
| 6 | `best[c] = max(best[c], best[c - w] + v)` | skip or take | best = [0,0,0,0,3,3] |
| 7 | `for c in range(limit, w - 1, -1):` | big to small: use once | c = 3 |
| 8 | `best[c] = max(best[c], best[c - w] + v)` | skip or take | best = [0,0,0,3,3,3] |
| 9 | `for c in range(limit, w - 1, -1):` | big to small: use once | c = 2 |
| 10 | `best[c] = max(best[c], best[c - w] + v)` | skip or take | best = [0,0,3,3,3,3] |
| 11 | `for c in range(limit, w - 1, -1):` | big to small: use once | - |
| 12 | `for w, v in zip(bandwidth, revenue):` | consider each stream | w = 3, v = 4 |
| 13 | `for c in range(limit, w - 1, -1):` | big to small: use once | c = 5 |
| 14 | `best[c] = max(best[c], best[c - w] + v)` | skip or take | best = [0,0,3,3,3,7] |
| 15 | `for c in range(limit, w - 1, -1):` | big to small: use once | c = 4 |
| 16 | `best[c] = max(best[c], best[c - w] + v)` | skip or take | best = [0,0,3,3,4,7] |
| 17 | `for c in range(limit, w - 1, -1):` | big to small: use once | c = 3 |
| 18 | `best[c] = max(best[c], best[c - w] + v)` | skip or take | best = [0,0,3,4,4,7] |
| 19 | `for c in range(limit, w - 1, -1):` | big to small: use once | - |
| 20 | `for w, v in zip(bandwidth, revenue):` | consider each stream | w = 4, v = 5 |
| 21 | `for c in range(limit, w - 1, -1):` | big to small: use once | c = 5 |
| 22 | `best[c] = max(best[c], best[c - w] + v)` | skip or take | - |
| 23 | `for c in range(limit, w - 1, -1):` | big to small: use once | c = 4 |
| 24 | `best[c] = max(best[c], best[c - w] + v)` | skip or take | best = [0,0,3,4,5,7] |
| 25 | `for c in range(limit, w - 1, -1):` | big to small: use once | - |
| 26 | `for w, v in zip(bandwidth, revenue):` | consider each stream | - |
| 27 | `return best[limit]` | best for full capacity | - |

**Answer:** `7`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| bandwidth | int[] | `2, 3, 4` |
| revenue | int[] | `3, 4, 5` |
| limit | int | `5` |

**Rule:** Same count in both lists, sizes above 0, limit 0 to 100.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | bandwidth = [9], revenue = [10], limit = 5 | 0 | The stream does not fit | O(n) |
| Average | bandwidth = [2,3,4], revenue = [3,4,5], limit = 5 | 7 | Choose the best two | O(n * C) |
| Worst | bandwidth = [1,1,1,1,1,1], revenue = [1,2,3,4,5,6], limit = 6 | 21 | Everything fits, the whole table is filled | O(n * C) |

## Hints and notes

- **Use it when:** choose items under one limit, each once
- **Clue words:** maximize, capacity, budget, limit
- **Do not use it when:** items can be cut into parts; use greedy by ratio
- **Common mistake:** looping capacity upward, which reuses an item
- **Remember:** "Take it or leave it"
