---
id: leetcode-medium-20-zigzag-conversion
title: "Zigzag Conversion"
site: leetcode
level: medium
number: 20
topic: "Strings"
data_structure: "Text and List"
method: "Simulate rows going down and up"
time: "O(n)"
space: "O(n)"
---

# 20. Zigzag Conversion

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

### 6. Text (String)
- **What:** A line of letters. Each letter has a position starting at 0.
- **Why:** To read, check and build words.

**Python**
```python
s = 'mango'
s[0]                    # 'm'
s[1:3]                  # 'an' (end not included)
```
**Java**
```java
String s = "mango";
s.charAt(0);           // 'm'
s.substring(1, 3);     // "an"
```

### 7. join() and StringBuilder
- **What:** Glues many small texts into one.
- **Why:** Faster than adding to a string again and again.

**Python**
```python
''.join(['a', 'b'])     # 'ab'
```
**Java**
```java
StringBuilder sb = new StringBuilder();
sb.append("a");              // add text
sb.append("b");              // add text
sb.toString();               // "ab"
```

## The question

Write the text in a zigzag over the given number of rows, then read it row by row.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text and List |
| Topic | Strings |
| Method | Simulate rows going down and up |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Place fruits on shelves going down, then up, then down again. Then read shelf by shelf.

## Picture

```text
PAYPALISHIRING, 3 rows
P   A   H   N
A P L S I I G
Y   I   R        -> PAHNAPLSIIGYIR
```

## The idea

Keep one string per row. Move down until the last row, then up until the first.

## Code

### Python
```python
def zigzag(s, rows):               # text and number of rows
    if rows == 1:                  # only one row
        return s                   # nothing changes
    lines = [""] * rows            # one text per row
    r, step = 0, 1                 # current row and direction
    for ch in s:                   # place each letter
        lines[r] += ch             # add to this row
        if r == 0:                 # at the top
            step = 1               # go down
        elif r == rows - 1:        # at the bottom
            step = -1              # go up
        r += step                  # move to the next row
    return "".join(lines)          # read row by row

print(zigzag('MANGO', 1))  # best case
print(zigzag('PAYPALISHIRING', 3))  # average case
print(zigzag('PAYPALISHIRING', 4))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String convert(String s, int rows) {             // text and number of rows
        if (rows == 1) return s;                            // nothing changes
        StringBuilder[] lines = new StringBuilder[rows];    // one text per row
        for (int i = 0; i < rows; i++) lines[i] = new StringBuilder(); // start empty
        int r = 0, step = 1;                                // current row and direction
        for (char ch : s.toCharArray()) {                   // place each letter
            lines[r].append(ch);                            // add to this row
            if (r == 0) step = 1;                           // go down
            else if (r == rows - 1) step = -1;              // go up
            r += step;                                      // move to the next row
        }                                             // end of this block
        StringBuilder out = new StringBuilder();            // final answer
        for (StringBuilder line : lines) out.append(line);  // read row by row
        return out.toString();                              // give the text
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(convert("MANGO", 1)));  // best case
        System.out.println(show(convert("PAYPALISHIRING", 3)));  // average case
        System.out.println(show(convert("PAYPALISHIRING", 4)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = 'PAYPALISHIRING', rows = 3

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `if rows == 1:` | only one row | s = 'PAYPALISHIRING', rows = 3 |
| 2 | `lines = [""] * rows` | one text per row | lines = ["","",""] |
| 3 | `r, step = 0, 1` | current row and direction | r = 0, step = 1 |
| 4 | `for ch in s:` | place each letter | ch = 'P' |
| 5 | `lines[r] += ch` | add to this row | lines = ["P","",""] |
| 6 | `if r == 0:` | at the top | - |
| 7 | `step = 1` | go down | - |
| 8 | `r += step` | move to the next row | r = 1 |
| 9 | `for ch in s:` | place each letter | ch = 'A' |
| 10 | `lines[r] += ch` | add to this row | lines = ["P","A",""] |
| 11 | `if r == 0:` | at the top | - |
| 12 | `elif r == rows - 1:` | at the bottom | - |
| 13 | `r += step` | move to the next row | r = 2 |
| 14 | `for ch in s:` | place each letter | ch = 'Y' |
| 15 | `lines[r] += ch` | add to this row | lines = ["P","A","Y"] |
| 16 | `if r == 0:` | at the top | - |
| 17 | `elif r == rows - 1:` | at the bottom | - |
| 18 | `step = -1` | go up | step = -1 |
| 19 | `r += step` | move to the next row | r = 1 |
| 20 | `for ch in s:` | place each letter | ch = 'P' |
| 21 | `lines[r] += ch` | add to this row | lines = ["P","AP","Y"] |
| 22 | `if r == 0:` | at the top | - |
| 23 | `elif r == rows - 1:` | at the bottom | - |
| 24 | `r += step` | move to the next row | r = 0 |
| 25 | `for ch in s:` | place each letter | ch = 'A' |
| 26 | `lines[r] += ch` | add to this row | lines = ["PA","AP","Y"] |
| 27 | `if r == 0:` | at the top | - |
| 28 | `step = 1` | go down | step = 1 |
| 29 | `r += step` | move to the next row | r = 1 |
| 30 | `for ch in s:` | place each letter | ch = 'L' |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `"PAHNAPLSIIGYIR"`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `PAYPALISHIRING` |
| rows | int | `3` |

**Rule:** Some text, rows from 1 to 10.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = 'MANGO', rows = 1 | "MANGO" | One row, returned at once | O(1) |
| Average | s = 'PAYPALISHIRING', rows = 3 | "PAHNAPLSIIGYIR" | Three rows | O(n) |
| Worst | s = 'PAYPALISHIRING', rows = 4 | "PINALSIGYAHRPI" | More rows, same single pass | O(n) |

## Hints and notes

- **Use it when:** the pattern can be followed step by step
- **Clue words:** zigzag, rows
- **Do not use it when:** you only need one character; use the cycle formula
- **Common mistake:** forgetting the one row case
- **Remember:** "Down, then up"
