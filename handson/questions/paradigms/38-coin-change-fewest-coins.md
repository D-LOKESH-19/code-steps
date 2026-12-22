---
id: handson-paradigms-38-coin-change-fewest-coins
title: "Coin Change: Fewest Coins"
site: handson
level: paradigms
number: 38
topic: "Dynamic programming"
data_structure: "1D table"
method: "Build from small amounts"
time: "O(amount * m)"
space: "O(amount)"
---

# 38. Coin Change: Fewest Coins

Hands-on · Paradigms · Sheet S.No 29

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

## The question

Given coin values and a target amount, use DP to find the minimum number of coins needed, or -1.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | 1D table |
| Topic | Dynamic programming |
| Method | Build from small amounts |
| Time | O(amount * m) |
| Space | O(amount) |

## Real-life example

Give change with the fewest coins.

## Picture

```text
coins 1,3,4  amount 6 -> 3+3 = 2 coins
```

## The idea

Best for amount a is 1 + best for `a - coin`.

## Code

### Python
```python
def fewest(coins, amount):                  # coin values and target
    big = amount + 1                        # means impossible
    dp = [0] + [big] * amount               # fewest coins per amount
    for a in range(1, amount + 1):          # small to big
        for c in coins:                     # try each coin
            if c <= a and dp[a - c] + 1 < dp[a]:  # better way
                dp[a] = dp[a - c] + 1       # save it
    return dp[amount] if dp[amount] < big else -1  # answer or -1

print(fewest([1], 0))  # best case
print(fewest([1, 3, 4], 6))  # average case
print(fewest([5, 7], 9))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int fewest(int[] coins, int amount) {        // coin values and target
        int big = amount + 1;                           // means impossible
        int[] dp = new int[amount + 1];                 // fewest coins per amount
        Arrays.fill(dp, big);                           // start impossible
        dp[0] = 0;                                      // zero needs none
        for (int a = 1; a <= amount; a++)               // small to big
            for (int c : coins)                         // try each coin
                if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1; // better way
        return dp[amount] < big ? dp[amount] : -1;      // answer or -1
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(fewest(new int[]{1}, 0)));  // best case
        System.out.println(show(fewest(new int[]{1, 3, 4}, 6)));  // average case
        System.out.println(show(fewest(new int[]{5, 7}, 9)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): coins = [1,3,4], amount = 6

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `big = amount + 1` | means impossible | coins = [1,3,4], amount = 6, big = 7 |
| 2 | `dp = [0] + [big] * amount` | fewest coins per amount | dp = [0,7,7,7,7,7,7] |
| 3 | `for a in range(1, amount + 1):` | small to big | a = 1 |
| 4 | `for c in coins:` | try each coin | c = 1 |
| 5 | `if c <= a and dp[a - c] + 1 < dp[a]:` | better way | - |
| 6 | `dp[a] = dp[a - c] + 1` | save it | dp = [0,1,7,7,7,7,7] |
| 7 | `for c in coins:` | try each coin | c = 3 |
| 8 | `if c <= a and dp[a - c] + 1 < dp[a]:` | better way | - |
| 9 | `for c in coins:` | try each coin | c = 4 |
| 10 | `if c <= a and dp[a - c] + 1 < dp[a]:` | better way | - |
| 11 | `for c in coins:` | try each coin | - |
| 12 | `for a in range(1, amount + 1):` | small to big | a = 2 |
| 13 | `for c in coins:` | try each coin | c = 1 |
| 14 | `if c <= a and dp[a - c] + 1 < dp[a]:` | better way | - |
| 15 | `dp[a] = dp[a - c] + 1` | save it | dp = [0,1,2,7,7,7,7] |
| 16 | `for c in coins:` | try each coin | c = 3 |
| 17 | `if c <= a and dp[a - c] + 1 < dp[a]:` | better way | - |
| 18 | `for c in coins:` | try each coin | c = 4 |
| 19 | `if c <= a and dp[a - c] + 1 < dp[a]:` | better way | - |
| 20 | `for c in coins:` | try each coin | - |
| 21 | `for a in range(1, amount + 1):` | small to big | a = 3 |
| 22 | `for c in coins:` | try each coin | c = 1 |
| 23 | `if c <= a and dp[a - c] + 1 < dp[a]:` | better way | - |
| 24 | `dp[a] = dp[a - c] + 1` | save it | dp = [0,1,2,3,7,7,7] |
| 25 | `for c in coins:` | try each coin | c = 3 |
| 26 | `if c <= a and dp[a - c] + 1 < dp[a]:` | better way | - |
| 27 | `dp[a] = dp[a - c] + 1` | save it | dp = [0,1,2,1,7,7,7] |
| 28 | `for c in coins:` | try each coin | c = 4 |
| 29 | `if c <= a and dp[a - c] + 1 < dp[a]:` | better way | - |
| 30 | `for c in coins:` | try each coin | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `2`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| coins | int[] | `1, 3, 4` |
| amount | int | `6` |

**Rule:** Coins above 0, amount 0 to 60.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | coins = [1], amount = 0 | 0 | Amount zero | O(1) |
| Average | coins = [1,3,4], amount = 6 | 2 | Greedy would give 3 | O(amount * m) |
| Worst | coins = [5,7], amount = 9 | -1 | Impossible | O(amount * m) |

## Hints and notes

- **Use it when:** fewest items with reusable values
- **Clue words:** minimum coins
- **Do not use it when:** only the standard 1, 2, 5 coins where greedy works
- **Common mistake:** using greedy for any coins
- **Remember:** "Small answers build big ones"
