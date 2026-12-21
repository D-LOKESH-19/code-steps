---
id: hackerrank-easy-08-ways-to-fill-slots-with-single-or-double-coverage
title: "Ways to Fill Slots with Single or Double Coverage"
site: hackerrank
level: easy
number: 8
topic: "Dynamic programming"
data_structure: "Numbers"
method: "Ways(n) = Ways(n-1) + Ways(n-2)"
time: "O(n)"
space: "O(1)"
---

# 8. Ways to Fill Slots with Single or Double Coverage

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

### 3. for loop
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

### 4. range()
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

There are n slots in a row. A piece can cover 1 slot or 2 neighbouring slots. **Count the ways** to fill all slots.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Numbers |
| Topic | Dynamic programming |
| Method | Ways(n) = Ways(n-1) + Ways(n-2) |
| Time | O(n) |
| Space | O(1) |

## Real-life example

A tray has n places. A guava takes 1 place, a banana takes 2 places. In how many orders can you fill the tray?

## Picture

```text
n = 3
[1][1][1]
[1][ 2  ]
[ 2  ][1]     -> 3 ways
```

## The idea

Look at the last piece. If it is single, n-1 slots remain. If it is double, n-2 slots remain. Add both.

## Code

### Python
```python
def ways_to_fill(n):             # number of slots
    prev, curr = 1, 1            # ways for 0 slots and 1 slot
    for _ in range(2, n + 1):    # grow from 2 slots up to n
        prev, curr = curr, prev + curr  # last piece single or double
    return curr                  # ways for n slots

print(ways_to_fill(1))  # best case
print(ways_to_fill(5))  # average case
print(ways_to_fill(60))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static long waysToFill(int n) {              // number of slots
        long prev = 1, curr = 1;                 // ways for 0 slots and 1 slot
        for (int i = 2; i <= n; i++) {           // grow from 2 slots up to n
            long next = prev + curr;             // last piece single or double
            prev = curr; curr = next;            // move forward
        }                                             // end of this block
        return curr;                             // ways for n slots
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(waysToFill(1)));  // best case
        System.out.println(show(waysToFill(5)));  // average case
        System.out.println(show(waysToFill(60)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 5

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `prev, curr = 1, 1` | ways for 0 slots and 1 slot | n = 5, prev = 1, curr = 1 |
| 2 | `for _ in range(2, n + 1):` | grow from 2 slots up to n | _ = 2 |
| 3 | `prev, curr = curr, prev + curr` | last piece single or double | curr = 2 |
| 4 | `for _ in range(2, n + 1):` | grow from 2 slots up to n | _ = 3 |
| 5 | `prev, curr = curr, prev + curr` | last piece single or double | prev = 2, curr = 3 |
| 6 | `for _ in range(2, n + 1):` | grow from 2 slots up to n | _ = 4 |
| 7 | `prev, curr = curr, prev + curr` | last piece single or double | prev = 3, curr = 5 |
| 8 | `for _ in range(2, n + 1):` | grow from 2 slots up to n | _ = 5 |
| 9 | `prev, curr = curr, prev + curr` | last piece single or double | prev = 5, curr = 8 |
| 10 | `for _ in range(2, n + 1):` | grow from 2 slots up to n | - |
| 11 | `return curr` | ways for n slots | - |

**Answer:** `8`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `5` |

**Rule:** n from 1 to 70.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 1 | 1 | One slot, one way | O(1) |
| Average | n = 5 | 8 | Small tray | O(n) |
| Worst | n = 60 | 2504730781961 | Large n, the answer is very big | O(n) |

## Hints and notes

- **Use it when:** the last step can be of size 1 or 2
- **Clue words:** count the ways, fill, steps, tiles
- **Do not use it when:** the order of pieces does not matter
- **Common mistake:** forgetting that 0 slots has 1 way
- **Remember:** "Last piece decides the split"
