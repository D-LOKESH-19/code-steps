---
id: leetcode-easy-27-best-time-to-buy-and-sell-stock
title: "Best Time to Buy and Sell Stock"
site: leetcode
level: easy
number: 27
topic: "Greedy"
data_structure: "Array"
method: "Track the lowest price so far"
time: "O(n)"
space: "O(1)"
---

# 27. Best Time to Buy and Sell Stock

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

### 5. min() and max()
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

Prices are given day by day. Buy once and sell later once. Return the **biggest profit**, or 0.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Greedy |
| Method | Track the lowest price so far |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Buy mangoes on the cheapest day and sell on a later costly day.

## Picture

```text
price: 7  1  5  3  6  4
          buy         sell  -> 6 - 1 = 5
```

## The idea

Each day, remember the cheapest price so far and check the profit if you sell today.

## Code

### Python
```python
def max_profit(prices):                  # price of each day
    lowest = prices[0]                   # cheapest price so far
    best = 0                             # biggest profit so far
    for p in prices:                     # go day by day
        lowest = min(lowest, p)          # update the cheapest
        best = max(best, p - lowest)     # sell today?
    return best                          # give the profit

print(max_profit([5]))  # best case
print(max_profit([7, 1, 5, 3, 6, 4]))  # average case
print(max_profit([7, 6, 4, 3, 1]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int maxProfit(int[] prices) {          // price of each day
        int lowest = prices[0];                   // cheapest price so far
        int best = 0;                             // biggest profit so far
        for (int p : prices) {                    // go day by day
            lowest = Math.min(lowest, p);         // update the cheapest
            best = Math.max(best, p - lowest);    // sell today?
        }                                             // end of this block
        return best;                              // give the profit
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(maxProfit(new int[]{5})));  // best case
        System.out.println(show(maxProfit(new int[]{7, 1, 5, 3, 6, 4})));  // average case
        System.out.println(show(maxProfit(new int[]{7, 6, 4, 3, 1})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): prices = [7,1,5,3,6,4]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `lowest = prices[0]` | cheapest price so far | prices = [7,1,5,3,6,4], lowest = 7 |
| 2 | `best = 0` | biggest profit so far | best = 0 |
| 3 | `for p in prices:` | go day by day | p = 7 |
| 4 | `lowest = min(lowest, p)` | update the cheapest | - |
| 5 | `best = max(best, p - lowest)` | sell today? | - |
| 6 | `for p in prices:` | go day by day | p = 1 |
| 7 | `lowest = min(lowest, p)` | update the cheapest | lowest = 1 |
| 8 | `best = max(best, p - lowest)` | sell today? | - |
| 9 | `for p in prices:` | go day by day | p = 5 |
| 10 | `lowest = min(lowest, p)` | update the cheapest | - |
| 11 | `best = max(best, p - lowest)` | sell today? | best = 4 |
| 12 | `for p in prices:` | go day by day | p = 3 |
| 13 | `lowest = min(lowest, p)` | update the cheapest | - |
| 14 | `best = max(best, p - lowest)` | sell today? | - |
| 15 | `for p in prices:` | go day by day | p = 6 |
| 16 | `lowest = min(lowest, p)` | update the cheapest | - |
| 17 | `best = max(best, p - lowest)` | sell today? | best = 5 |
| 18 | `for p in prices:` | go day by day | p = 4 |
| 19 | `lowest = min(lowest, p)` | update the cheapest | - |
| 20 | `best = max(best, p - lowest)` | sell today? | - |
| 21 | `for p in prices:` | go day by day | - |
| 22 | `return best` | give the profit | - |

**Answer:** `5`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| prices | int[] | `7, 1, 5, 3, 6, 4` |

**Rule:** At least one price, none negative.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | prices = [5] | 0 | One day, no sale | O(1) |
| Average | prices = [7,1,5,3,6,4] | 5 | Buy at 1, sell at 6 | O(n) |
| Worst | prices = [7,6,4,3,1] | 0 | Price only falls, profit stays 0 | O(n) |

## Hints and notes

- **Use it when:** you need the best later minus earlier
- **Clue words:** buy, sell, maximum difference
- **Do not use it when:** you may trade many times
- **Common mistake:** taking max minus min without checking order
- **Remember:** "Cheapest so far, sell today"
