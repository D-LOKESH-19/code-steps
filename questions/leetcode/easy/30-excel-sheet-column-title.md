---
id: leetcode-easy-30-excel-sheet-column-title
title: "Excel Sheet Column Title"
site: leetcode
level: easy
number: 30
topic: "Math"
data_structure: "Numbers and Text"
method: "Base 26 without zero"
time: "O(log n)"
space: "O(log n)"
---

# 30. Excel Sheet Column Title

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

### 3. while loop
- **What:** Repeats as long as something is true. Keep eating while apples are left.
- **Why:** When we do not know the number of turns before starting.

**Python**
```python
n = 3
while n > 0:            # repeat while true
    n -= 1              # make n smaller by 1
```
**Java**
```java
int n = 3;
while (n > 0) {        // repeat while true
    n--;               // make n smaller by 1
}
```

### 4. Text (String)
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

### 5. Letter codes: ord() and chr()
- **What:** Every letter has a number: 'A' is 65.
- **Why:** To turn a number into a letter and back.

**Python**
```python
ord('A')                # 65
chr(66)                 # 'B'
```
**Java**
```java
int n = 'A';              // 65
char c = (char) 66;       // 'B'
```

## The question

Excel names columns A, B, ... Z, AA, AB ... Return the name of column number n.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Numbers and Text |
| Topic | Math |
| Method | Base 26 without zero |
| Time | O(log n) |
| Space | O(log n) |

## Real-life example

Number fruit crates with letters: after crate Z comes crate AA.

## Picture

```text
1 = A    26 = Z    27 = AA    28 = AB    701 = ZY
```

## The idea

It is like base 26, but letters start at 1. Subtract 1 before each step, take the remainder as a letter, then divide.

## Code

### Python
```python
def column_title(n):                       # column number
    letters = ""                           # name built so far
    while n > 0:                           # digits remain
        n -= 1                             # make it start from 0
        letters = chr(ord("A") + n % 26) + letters  # add letter in front
        n //= 26                           # move to the next digit
    return letters                         # give the name

print(column_title(1))  # best case
print(column_title(701))  # average case
print(column_title(2147483647))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String convertToTitle(int n) {                 // column number
        StringBuilder letters = new StringBuilder();      // name built so far
        while (n > 0) {                                   // digits remain
            n--;                                          // make it start from 0
            letters.insert(0, (char) ('A' + n % 26));     // add letter in front
            n /= 26;                                      // move to the next digit
        }                                             // end of this block
        return letters.toString();                        // give the name
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(convertToTitle(1)));  // best case
        System.out.println(show(convertToTitle(701)));  // average case
        System.out.println(show(convertToTitle(2147483647)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 701

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `letters = ""` | name built so far | n = 701, letters = '' |
| 2 | `while n > 0:` | digits remain | - |
| 3 | `n -= 1` | make it start from 0 | n = 700 |
| 4 | `letters = chr(ord("A") + n % 26) + letters` | add letter in front | letters = 'Y' |
| 5 | `n //= 26` | move to the next digit | n = 26 |
| 6 | `while n > 0:` | digits remain | - |
| 7 | `n -= 1` | make it start from 0 | n = 25 |
| 8 | `letters = chr(ord("A") + n % 26) + letters` | add letter in front | letters = 'ZY' |
| 9 | `n //= 26` | move to the next digit | n = 0 |
| 10 | `while n > 0:` | digits remain | - |
| 11 | `return letters` | give the name | - |

**Answer:** `"ZY"`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `701` |

**Rule:** n from 1 to 2147483647.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 1 | "A" | One letter | O(1) |
| Average | n = 701 | "ZY" | Two letters | O(log n) |
| Worst | n = 2147483647 | "FXSHRXW" | The largest number | O(log n) |

## Hints and notes

- **Use it when:** you convert a number to letters
- **Clue words:** column title, base 26
- **Do not use it when:** the system has a zero digit (normal base conversion)
- **Common mistake:** forgetting n minus 1, so Z comes out wrong
- **Remember:** "Subtract one, then divide"
