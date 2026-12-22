---
id: handson-paradigms-35-fractional-knapsack
title: "Fractional Knapsack"
site: handson
level: paradigms
number: 35
topic: "Greedy"
data_structure: "Arrays"
method: "Best value per kg first"
time: "O(n log n)"
space: "O(n)"
---

# 35. Fractional Knapsack

Hands-on · Paradigms · Sheet S.No 27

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

### 6. Sorting
- **What:** Arranging items in order, like apples from small to big.
- **Why:** Many problems become easy after sorting. It costs O(n log n).

**Python**
```python
sorted([3, 1, 2])       # new list [1, 2, 3]
a = [3, 1]; a.sort()    # changes a itself
```
**Java**
```java
int[] a = {3, 1, 2};
Arrays.sort(a);        // a is now 1, 2, 3
```

### 7. min() and max()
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

Given weights and values of n items and a capacity W, find the maximum value by taking fractions of items.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Arrays |
| Topic | Greedy |
| Method | Best value per kg first |
| Time | O(n log n) |
| Space | O(n) |

## Real-life example

Your bag holds 50 kg of dry fruits. Take the costliest per kg first, and cut the last packet.

## Picture

```text
item  A    B    C
kg    10   20   30
value 60  100  120     W=50 -> 240
```

## The idea

Sort by value per weight. Take whole items while they fit, then a part of the next.

## Code

### Python
```python
def knapsack(weights, values, capacity):     # items and bag size
    items = sorted(zip(weights, values), key=lambda it: -it[1] / it[0])  # best rate first
    total = 0.0                              # value in the bag
    for w, v in items:                       # take in that order
        take = min(w, capacity)              # whole item or what fits
        total += v * take / w                # value of that part
        capacity -= take                     # less space
        if capacity == 0:                    # bag is full
            break                            # stop
    return round(total, 2)                   # two decimals

print(knapsack([5], [10], 5))  # best case
print(knapsack([10, 20, 30], [60, 100, 120], 50))  # average case
print(knapsack([1, 2, 3, 4], [1, 2, 3, 4], 100))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static double knapsack(int[] weights, int[] values, int capacity) { // items and bag size
        Integer[] order = new Integer[weights.length];                  // item numbers
        for (int i = 0; i < order.length; i++) order[i] = i;            // fill 0, 1, 2
        Arrays.sort(order, (a, b) -> Double.compare((double) values[b] / weights[b], (double) values[a] / weights[a])); // best rate first
        double total = 0;                                               // value in the bag
        for (int i : order) {                                           // take in that order
            int take = Math.min(weights[i], capacity);                  // whole item or what fits
            total += (double) values[i] * take / weights[i];            // value of that part
            capacity -= take;                                           // less space
            if (capacity == 0) break;                                   // bag is full
        }                                             // end of this block
        return Math.round(total * 100) / 100.0;                         // two decimals
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(knapsack(new int[]{5}, new int[]{10}, 5)));  // best case
        System.out.println(show(knapsack(new int[]{10, 20, 30}, new int[]{60, 100, 120}, 50)));  // average case
        System.out.println(show(knapsack(new int[]{1, 2, 3, 4}, new int[]{1, 2, 3, 4}, 100)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): weights = [10,20,30], values = [60,100,120], capacity = 50

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `items = sorted(zip(weights, values), key=lambda it: -it[1] / it[0])` | best rate first | weights = [10,20,30], values = [60,100,120], capacity = 50, items = [[10,60],[20,100],[30,120]] |
| 2 | `total = 0.0` | value in the bag | total = 0.0 |
| 3 | `for w, v in items:` | take in that order | w = 10, v = 60 |
| 4 | `take = min(w, capacity)` | whole item or what fits | take = 10 |
| 5 | `total += v * take / w` | value of that part | total = 60.0 |
| 6 | `capacity -= take` | less space | capacity = 40 |
| 7 | `if capacity == 0:` | bag is full | - |
| 8 | `for w, v in items:` | take in that order | w = 20, v = 100 |
| 9 | `take = min(w, capacity)` | whole item or what fits | take = 20 |
| 10 | `total += v * take / w` | value of that part | total = 160.0 |
| 11 | `capacity -= take` | less space | capacity = 20 |
| 12 | `if capacity == 0:` | bag is full | - |
| 13 | `for w, v in items:` | take in that order | w = 30, v = 120 |
| 14 | `take = min(w, capacity)` | whole item or what fits | - |
| 15 | `total += v * take / w` | value of that part | total = 240.0 |
| 16 | `capacity -= take` | less space | capacity = 0 |
| 17 | `if capacity == 0:` | bag is full | - |
| 18 | `break` | stop | - |
| 19 | `return round(total, 2)` | two decimals | - |

**Answer:** `240.0`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| weights | int[] | `10, 20, 30` |
| values | int[] | `60, 100, 120` |
| capacity | int | `50` |

**Rule:** Same count in both lists, weights above 0, capacity 1 to 1000.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | weights = [5], values = [10], capacity = 5 | 10.0 | One item fits exactly | O(1) |
| Average | weights = [10,20,30], values = [60,100,120], capacity = 50 | 240.0 | Last item is cut | O(n log n) |
| Worst | weights = [1,2,3,4], values = [1,2,3,4], capacity = 100 | 10.0 | Everything fits | O(n log n) |

## Hints and notes

- **Use it when:** items can be divided
- **Clue words:** fractional knapsack, maximum value
- **Do not use it when:** items cannot be cut (0/1); use DP
- **Common mistake:** sorting by value only
- **Remember:** "Best rate first"
