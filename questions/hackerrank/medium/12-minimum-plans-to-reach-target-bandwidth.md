---
id: hackerrank-medium-12-minimum-plans-to-reach-target-bandwidth
title: "Minimum Plans to Reach Target Bandwidth"
site: hackerrank
level: medium
number: 12
topic: "Dynamic programming"
data_structure: "1D table"
method: "Fewest items to make each amount"
time: "O(target * m)"
space: "O(target)"
---

# 12. Minimum Plans to Reach Target Bandwidth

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

Each plan size can be bought any number of times. Find the **fewest plans** that add up to exactly the target, or -1.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | 1D table |
| Topic | Dynamic programming |
| Method | Fewest items to make each amount |
| Time | O(target * m) |
| Space | O(target) |

## Real-life example

Fruit boxes of 1, 3 and 4 pieces. What is the fewest boxes to get exactly 6 fruits?

## Picture

```text
boxes 1, 3, 4   target 6
greedy: 4+1+1 = 3 boxes
best  : 3+3   = 2 boxes
```

## The idea

The answer for amount a is 1 + the best answer for `a - plan`, over all plans.

## Code

### Python
```python
def min_plans(plans, target):          # plan sizes and the goal
    INF = target + 1                   # means impossible
    best = [0] + [INF] * target        # fewest plans for each amount
    for a in range(1, target + 1):     # build amounts from small to big
        for p in plans:                # try every plan
            if p <= a:                 # plan is not too big
                best[a] = min(best[a], best[a - p] + 1)  # use this plan once
    return best[target] if best[target] < INF else -1    # -1 if not possible

print(min_plans([5], 0))  # best case
print(min_plans([1, 3, 4], 6))  # average case
print(min_plans([5, 7], 9))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int minPlans(int[] plans, int target) {   // plan sizes and the goal
        int INF = target + 1;                        // means impossible
        int[] best = new int[target + 1];            // fewest plans for each amount
        Arrays.fill(best, INF);                      // start as impossible
        best[0] = 0;                                 // zero needs zero plans
        for (int a = 1; a <= target; a++)            // build amounts from small to big
            for (int p : plans)                      // try every plan
                if (p <= a)                          // plan is not too big
                    best[a] = Math.min(best[a], best[a - p] + 1); // use this plan once
        return best[target] < INF ? best[target] : -1; // -1 if not possible
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(minPlans(new int[]{5}, 0)));  // best case
        System.out.println(show(minPlans(new int[]{1, 3, 4}, 6)));  // average case
        System.out.println(show(minPlans(new int[]{5, 7}, 9)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): plans = [1,3,4], target = 6

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `INF = target + 1` | means impossible | plans = [1,3,4], target = 6, INF = 7 |
| 2 | `best = [0] + [INF] * target` | fewest plans for each amount | best = [0,7,7,7,7,7,7] |
| 3 | `for a in range(1, target + 1):` | build amounts from small to big | a = 1 |
| 4 | `for p in plans:` | try every plan | p = 1 |
| 5 | `if p <= a:` | plan is not too big | - |
| 6 | `best[a] = min(best[a], best[a - p] + 1)` | use this plan once | best = [0,1,7,7,7,7,7] |
| 7 | `for p in plans:` | try every plan | p = 3 |
| 8 | `if p <= a:` | plan is not too big | - |
| 9 | `for p in plans:` | try every plan | p = 4 |
| 10 | `if p <= a:` | plan is not too big | - |
| 11 | `for p in plans:` | try every plan | - |
| 12 | `for a in range(1, target + 1):` | build amounts from small to big | a = 2 |
| 13 | `for p in plans:` | try every plan | p = 1 |
| 14 | `if p <= a:` | plan is not too big | - |
| 15 | `best[a] = min(best[a], best[a - p] + 1)` | use this plan once | best = [0,1,2,7,7,7,7] |
| 16 | `for p in plans:` | try every plan | p = 3 |
| 17 | `if p <= a:` | plan is not too big | - |
| 18 | `for p in plans:` | try every plan | p = 4 |
| 19 | `if p <= a:` | plan is not too big | - |
| 20 | `for p in plans:` | try every plan | - |
| 21 | `for a in range(1, target + 1):` | build amounts from small to big | a = 3 |
| 22 | `for p in plans:` | try every plan | p = 1 |
| 23 | `if p <= a:` | plan is not too big | - |
| 24 | `best[a] = min(best[a], best[a - p] + 1)` | use this plan once | best = [0,1,2,3,7,7,7] |
| 25 | `for p in plans:` | try every plan | p = 3 |
| 26 | `if p <= a:` | plan is not too big | - |
| 27 | `best[a] = min(best[a], best[a - p] + 1)` | use this plan once | best = [0,1,2,1,7,7,7] |
| 28 | `for p in plans:` | try every plan | p = 4 |
| 29 | `if p <= a:` | plan is not too big | - |
| 30 | `for p in plans:` | try every plan | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `2`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| plans | int[] | `1, 3, 4` |
| target | int | `6` |

**Rule:** Plan sizes above 0, target 0 to 100.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | plans = [5], target = 0 | 0 | Target zero needs nothing | O(1) |
| Average | plans = [1,3,4], target = 6 | 2 | Greedy would fail here | O(target * m) |
| Worst | plans = [5,7], target = 9 | -1 | Impossible, the whole table is still filled | O(target * m) |

## Hints and notes

- **Use it when:** fewest items to reach an exact total
- **Clue words:** minimum coins, plans, exact sum
- **Do not use it when:** sizes are like 1, 5, 10 where greedy works and speed matters
- **Common mistake:** using greedy for any sizes
- **Remember:** "Solve small amounts first"
