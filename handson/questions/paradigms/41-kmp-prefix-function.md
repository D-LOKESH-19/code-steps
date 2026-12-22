---
id: handson-paradigms-41-kmp-prefix-function
title: "KMP Prefix Function"
site: handson
level: paradigms
number: 41
topic: "Constructive algorithm"
data_structure: "Text"
method: "Reuse the previous match"
time: "O(n)"
space: "O(n)"
---

# 41. KMP Prefix Function

Hands-on · Paradigms · Sheet S.No 31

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

### 8. while loop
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

## The question

Write a constructive algorithm to build the prefix function for KMP string matching.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text |
| Topic | Constructive algorithm |
| Method | Reuse the previous match |
| Time | O(n) |
| Space | O(n) |

## Real-life example

When a song repeats its start, you do not need to begin again from zero.

## Picture

```text
a b a b c a
0 0 1 2 0 1
```

## The idea

`pi[i]` is the length of the longest start of the pattern that also ends at i. On a mismatch, fall back to the previous value.

## Code

### Python
```python
def prefix(pattern):                               # the pattern
    pi = [0] * len(pattern)                        # answers
    k = 0                                          # current match length
    for i in range(1, len(pattern)):               # build left to right
        while k > 0 and pattern[i] != pattern[k]:  # mismatch
            k = pi[k - 1]                          # fall back
        if pattern[i] == pattern[k]:               # letters agree
            k += 1                                 # match grows
        pi[i] = k                                  # save it
    return pi                                      # prefix table

print(prefix('a'))  # best case
print(prefix('ababca'))  # average case
print(prefix('aaaaaaaa'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int[] prefix(String pattern) {                        // the pattern
        int[] pi = new int[pattern.length()];                    // answers
        int k = 0;                                               // current match length
        for (int i = 1; i < pattern.length(); i++) {             // build left to right
            while (k > 0 && pattern.charAt(i) != pattern.charAt(k)) k = pi[k - 1]; // fall back
            if (pattern.charAt(i) == pattern.charAt(k)) k++;     // match grows
            pi[i] = k;                                           // save it
        }                                             // end of this block
        return pi;                                               // prefix table
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(prefix("a")));  // best case
        System.out.println(show(prefix("ababca")));  // average case
        System.out.println(show(prefix("aaaaaaaa")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): pattern = 'ababca'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `pi = [0] * len(pattern)` | answers | pattern = 'ababca', pi = [0,0,0,0,0,0] |
| 2 | `k = 0` | current match length | k = 0 |
| 3 | `for i in range(1, len(pattern)):` | build left to right | i = 1 |
| 4 | `while k > 0 and pattern[i] != pattern[k]:` | mismatch | - |
| 5 | `if pattern[i] == pattern[k]:` | letters agree | - |
| 6 | `pi[i] = k` | save it | - |
| 7 | `for i in range(1, len(pattern)):` | build left to right | i = 2 |
| 8 | `while k > 0 and pattern[i] != pattern[k]:` | mismatch | - |
| 9 | `if pattern[i] == pattern[k]:` | letters agree | - |
| 10 | `k += 1` | match grows | k = 1 |
| 11 | `pi[i] = k` | save it | pi = [0,0,1,0,0,0] |
| 12 | `for i in range(1, len(pattern)):` | build left to right | i = 3 |
| 13 | `while k > 0 and pattern[i] != pattern[k]:` | mismatch | - |
| 14 | `if pattern[i] == pattern[k]:` | letters agree | - |
| 15 | `k += 1` | match grows | k = 2 |
| 16 | `pi[i] = k` | save it | pi = [0,0,1,2,0,0] |
| 17 | `for i in range(1, len(pattern)):` | build left to right | i = 4 |
| 18 | `while k > 0 and pattern[i] != pattern[k]:` | mismatch | - |
| 19 | `k = pi[k - 1]` | fall back | k = 0 |
| 20 | `while k > 0 and pattern[i] != pattern[k]:` | mismatch | - |
| 21 | `if pattern[i] == pattern[k]:` | letters agree | - |
| 22 | `pi[i] = k` | save it | - |
| 23 | `for i in range(1, len(pattern)):` | build left to right | i = 5 |
| 24 | `while k > 0 and pattern[i] != pattern[k]:` | mismatch | - |
| 25 | `if pattern[i] == pattern[k]:` | letters agree | - |
| 26 | `k += 1` | match grows | k = 1 |
| 27 | `pi[i] = k` | save it | pi = [0,0,1,2,0,1] |
| 28 | `for i in range(1, len(pattern)):` | build left to right | - |
| 29 | `return pi` | prefix table | - |

**Answer:** `[0,0,1,2,0,1]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| pattern | str | `ababca` |

**Rule:** At least one letter.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | pattern = 'a' | [0] | One letter | O(1) |
| Average | pattern = 'ababca' | [0,0,1,2,0,1] | Repeats and a fall back | O(n) |
| Worst | pattern = 'aaaaaaaa' | [0,1,2,3,4,5,6,7] | Match grows every step | O(n) |

## Hints and notes

- **Use it when:** you search long text quickly
- **Clue words:** prefix function, KMP
- **Do not use it when:** the text is tiny; brute force is enough
- **Common mistake:** resetting k to 0 instead of falling back
- **Remember:** "Fall back, do not restart"
