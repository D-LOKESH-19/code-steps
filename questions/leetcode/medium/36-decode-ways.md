---
id: leetcode-medium-36-decode-ways
title: "Decode Ways"
site: leetcode
level: medium
number: 36
topic: "Dynamic programming"
data_structure: "Text"
method: "One digit or two digits"
time: "O(n)"
space: "O(1)"
---

# 36. Decode Ways

LeetCode · Medium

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

### 4. Length of a list or text
- **What:** Tells how many items there are.
- **Why:** To know where to stop.

**Python**
```python
print(len([4, 5, 6]))   # 3
```
**Java**
```java
int[] a = {4, 5, 6};
System.out.println(a.length);        // arrays: no brackets
System.out.println("hi".length());   // text: with brackets
```

### 5. if / else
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

### 6. for loop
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

### 7. range()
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

A = 1, B = 2 ... Z = 26. How many ways can a digit text be turned back into letters?

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text |
| Topic | Dynamic programming |
| Method | One digit or two digits |
| Time | O(n) |
| Space | O(1) |

## Real-life example

A secret fruit code: 12 can mean A then B, or the single letter L.

## Picture

```text
"226" -> 2 2 6 (BBF), 22 6 (VF), 2 26 (BZ) = 3 ways
```

## The idea

Like climbing stairs: take one digit (not 0) or two digits (10 to 26), and add the ways.

## Code

### Python
```python
def num_decodings(s):                    # digit text
    two_back, one_back = 0, 1            # ways before the start
    for i in range(len(s)):              # read each digit
        ways = 0                         # ways ending here
        if s[i] != "0":                  # single digit is a letter
            ways += one_back             # use it alone
        if i > 0 and 10 <= int(s[i - 1:i + 1]) <= 26:  # pair is a letter
            ways += two_back if i > 1 else 1           # use the pair
        two_back, one_back = one_back, ways            # slide forward
    return one_back                      # total ways

print(num_decodings('0'))  # best case
print(num_decodings('226'))  # average case
print(num_decodings('1111111111'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int numDecodings(String s) {            // digit text
        int twoBack = 0, oneBack = 1;              // ways before the start
        for (int i = 0; i < s.length(); i++) {     // read each digit
            int ways = 0;                          // ways ending here
            if (s.charAt(i) != '0') ways += oneBack; // use it alone
            if (i > 0) {                           // a pair exists
                int pair = Integer.parseInt(s.substring(i - 1, i + 1)); // value of the pair
                if (pair >= 10 && pair <= 26) ways += i > 1 ? twoBack : 1; // use the pair
            }                                         // end of this block
            twoBack = oneBack; oneBack = ways;     // slide forward
        }                                             // end of this block
        return oneBack;                            // total ways
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(numDecodings("0")));  // best case
        System.out.println(show(numDecodings("226")));  // average case
        System.out.println(show(numDecodings("1111111111")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = '226'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `two_back, one_back = 0, 1` | ways before the start | s = '226', two_back = 0, one_back = 1 |
| 2 | `for i in range(len(s)):` | read each digit | i = 0 |
| 3 | `ways = 0` | ways ending here | ways = 0 |
| 4 | `if s[i] != "0":` | single digit is a letter | - |
| 5 | `ways += one_back` | use it alone | ways = 1 |
| 6 | `if i > 0 and 10 <= int(s[i - 1:i + 1]) <= 26:` | pair is a letter | - |
| 7 | `two_back, one_back = one_back, ways` | slide forward | two_back = 1 |
| 8 | `for i in range(len(s)):` | read each digit | i = 1 |
| 9 | `ways = 0` | ways ending here | ways = 0 |
| 10 | `if s[i] != "0":` | single digit is a letter | - |
| 11 | `ways += one_back` | use it alone | ways = 1 |
| 12 | `if i > 0 and 10 <= int(s[i - 1:i + 1]) <= 26:` | pair is a letter | - |
| 13 | `ways += two_back if i > 1 else 1` | use the pair | ways = 2 |
| 14 | `two_back, one_back = one_back, ways` | slide forward | one_back = 2 |
| 15 | `for i in range(len(s)):` | read each digit | i = 2 |
| 16 | `ways = 0` | ways ending here | ways = 0 |
| 17 | `if s[i] != "0":` | single digit is a letter | - |
| 18 | `ways += one_back` | use it alone | ways = 2 |
| 19 | `if i > 0 and 10 <= int(s[i - 1:i + 1]) <= 26:` | pair is a letter | - |
| 20 | `ways += two_back if i > 1 else 1` | use the pair | ways = 3 |
| 21 | `two_back, one_back = one_back, ways` | slide forward | two_back = 2, one_back = 3 |
| 22 | `for i in range(len(s)):` | read each digit | - |
| 23 | `return one_back` | total ways | - |

**Answer:** `3`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `226` |

**Rule:** 1 to 20 digits.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = '0' | 0 | A lone zero has no letter | O(1) |
| Average | s = '226' | 3 | Three ways | O(n) |
| Worst | s = '1111111111' | 89 | Every pair is valid, many ways | O(n) |

## Hints and notes

- **Use it when:** each step uses one or two symbols
- **Clue words:** decode ways, count
- **Do not use it when:** the mapping allows longer codes
- **Common mistake:** treating 06 as a valid pair
- **Remember:** "Zero never stands alone"
