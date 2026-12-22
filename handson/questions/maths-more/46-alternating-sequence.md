---
id: handson-maths-more-46-alternating-sequence
title: "Alternating Sequence"
site: handson
level: maths-more
number: 46
topic: "Constructive"
data_structure: "Array"
method: "Odd positions up, even negative down"
time: "O(n)"
space: "O(n)"
---

# 46. Alternating Sequence

Hands-on · Maths More · Sheet S.No 66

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

### 7. Add to / remove from the end of a list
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

## The question

Create a sequence of length n: odd positions hold increasing positive integers, even positions decreasing negative integers. n = 6 → [1,-1,2,-2,3,-3].

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Constructive |
| Method | Odd positions up, even negative down |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Clap, stamp, clap, stamp, with the count going up every pair.

## Picture

```text
position 1  2  3  4  5  6
value    1 -1  2 -2  3 -3
```

## The idea

Position i uses the number (i + 1) // 2, with a minus sign on even positions.

## Code

### Python
```python
def sequence(n):                          # length wanted
    out = []                              # the sequence
    for pos in range(1, n + 1):           # positions from 1
        value = (pos + 1) // 2            # 1,1,2,2,3,3
        if pos % 2 == 0:                  # even position
            value = -value                # make it negative
        out.append(value)                 # add it
    return out                            # done

print(sequence(1))  # best case
print(sequence(6))  # average case
print(sequence(11))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> sequence(int n) {            // length wanted
        List<Integer> out = new ArrayList<>();        // the sequence
        for (int pos = 1; pos <= n; pos++) {          // positions from 1
            int value = (pos + 1) / 2;                // 1,1,2,2,3,3
            if (pos % 2 == 0) value = -value;         // make it negative
            out.add(value);                           // add it
        }                                             // end of this block
        return out;                                   // done
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(sequence(1)));  // best case
        System.out.println(show(sequence(6)));  // average case
        System.out.println(show(sequence(11)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 6

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `out = []` | the sequence | n = 6, out = [] |
| 2 | `for pos in range(1, n + 1):` | positions from 1 | pos = 1 |
| 3 | `value = (pos + 1) // 2` | 1,1,2,2,3,3 | value = 1 |
| 4 | `if pos % 2 == 0:` | even position | - |
| 5 | `out.append(value)` | add it | out = [1] |
| 6 | `for pos in range(1, n + 1):` | positions from 1 | pos = 2 |
| 7 | `value = (pos + 1) // 2` | 1,1,2,2,3,3 | - |
| 8 | `if pos % 2 == 0:` | even position | - |
| 9 | `value = -value` | make it negative | value = -1 |
| 10 | `out.append(value)` | add it | out = [1,-1] |
| 11 | `for pos in range(1, n + 1):` | positions from 1 | pos = 3 |
| 12 | `value = (pos + 1) // 2` | 1,1,2,2,3,3 | value = 2 |
| 13 | `if pos % 2 == 0:` | even position | - |
| 14 | `out.append(value)` | add it | out = [1,-1,2] |
| 15 | `for pos in range(1, n + 1):` | positions from 1 | pos = 4 |
| 16 | `value = (pos + 1) // 2` | 1,1,2,2,3,3 | - |
| 17 | `if pos % 2 == 0:` | even position | - |
| 18 | `value = -value` | make it negative | value = -2 |
| 19 | `out.append(value)` | add it | out = [1,-1,2,-2] |
| 20 | `for pos in range(1, n + 1):` | positions from 1 | pos = 5 |
| 21 | `value = (pos + 1) // 2` | 1,1,2,2,3,3 | value = 3 |
| 22 | `if pos % 2 == 0:` | even position | - |
| 23 | `out.append(value)` | add it | out = [1,-1,2,-2,3] |
| 24 | `for pos in range(1, n + 1):` | positions from 1 | pos = 6 |
| 25 | `value = (pos + 1) // 2` | 1,1,2,2,3,3 | - |
| 26 | `if pos % 2 == 0:` | even position | - |
| 27 | `value = -value` | make it negative | value = -3 |
| 28 | `out.append(value)` | add it | out = [1,-1,2,-2,3,-3] |
| 29 | `for pos in range(1, n + 1):` | positions from 1 | - |
| 30 | `return out` | done | - |

**Answer:** `[1,-1,2,-2,3,-3]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `6` |

**Rule:** n from 1 to 30.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 1 | [1] | One number | O(1) |
| Average | n = 6 | [1,-1,2,-2,3,-3] | The sheet's example | O(n) |
| Worst | n = 11 | [1,-1,2,-2,3,-3,4,-4,5,-5,6] | Odd length | O(n) |

## Hints and notes

- **Use it when:** a pattern can be built directly
- **Clue words:** generate a sequence
- **Do not use it when:** the values depend on input data
- **Common mistake:** counting positions from 0
- **Remember:** "Pair number, then sign"
