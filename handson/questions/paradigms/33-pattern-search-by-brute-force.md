---
id: handson-paradigms-33-pattern-search-by-brute-force
title: "Pattern Search by Brute Force"
site: handson
level: paradigms
number: 33
topic: "Brute force"
data_structure: "Text and pattern"
method: "Try every start"
time: "O(n * m)"
space: "O(1)"
---

# 33. Pattern Search by Brute Force

Hands-on · Paradigms · Sheet S.No 26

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

Given a text and a pattern, check if the pattern exists in the text by comparing every substring with it. Return the first start index, or -1.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text and pattern |
| Topic | Brute force |
| Method | Try every start |
| Time | O(n * m) |
| Space | O(1) |

## Real-life example

Slide a stencil over a sentence, one letter at a time.

## Picture

```text
text    : a b a b c
pattern :     a b c     found at 2
```

## The idea

For each start, compare letter by letter.

## Code

### Python
```python
def search(text, pattern):                    # where to look and what
    n, m = len(text), len(pattern)            # lengths
    for start in range(n - m + 1):            # every possible start
        j = 0                                 # letters matched
        while j < m and text[start + j] == pattern[j]:  # letters agree
            j += 1                            # next letter
        if j == m:                            # all matched
            return start                      # found
    return -1                                 # not found

print(search('abc', 'abc'))  # best case
print(search('ababc', 'abc'))  # average case
print(search('aaaaaaaaaa', 'aaab'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int search(String text, String pattern) {             // where to look and what
        int n = text.length(), m = pattern.length();             // lengths
        for (int start = 0; start <= n - m; start++) {           // every possible start
            int j = 0;                                           // letters matched
            while (j < m && text.charAt(start + j) == pattern.charAt(j)) j++; // letters agree
            if (j == m) return start;                            // found
        }                                             // end of this block
        return -1;                                               // not found
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(search("abc", "abc")));  // best case
        System.out.println(show(search("ababc", "abc")));  // average case
        System.out.println(show(search("aaaaaaaaaa", "aaab")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): text = 'ababc', pattern = 'abc'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `n, m = len(text), len(pattern)` | lengths | text = 'ababc', pattern = 'abc', n = 5, m = 3 |
| 2 | `for start in range(n - m + 1):` | every possible start | start = 0 |
| 3 | `j = 0` | letters matched | j = 0 |
| 4 | `while j < m and text[start + j] == pattern[j]:` | letters agree | - |
| 5 | `j += 1` | next letter | j = 1 |
| 6 | `while j < m and text[start + j] == pattern[j]:` | letters agree | - |
| 7 | `j += 1` | next letter | j = 2 |
| 8 | `while j < m and text[start + j] == pattern[j]:` | letters agree | - |
| 9 | `if j == m:` | all matched | - |
| 10 | `for start in range(n - m + 1):` | every possible start | start = 1 |
| 11 | `j = 0` | letters matched | j = 0 |
| 12 | `while j < m and text[start + j] == pattern[j]:` | letters agree | - |
| 13 | `if j == m:` | all matched | - |
| 14 | `for start in range(n - m + 1):` | every possible start | start = 2 |
| 15 | `j = 0` | letters matched | - |
| 16 | `while j < m and text[start + j] == pattern[j]:` | letters agree | - |
| 17 | `j += 1` | next letter | j = 1 |
| 18 | `while j < m and text[start + j] == pattern[j]:` | letters agree | - |
| 19 | `j += 1` | next letter | j = 2 |
| 20 | `while j < m and text[start + j] == pattern[j]:` | letters agree | - |
| 21 | `j += 1` | next letter | j = 3 |
| 22 | `while j < m and text[start + j] == pattern[j]:` | letters agree | - |
| 23 | `if j == m:` | all matched | - |
| 24 | `return start` | found | - |

**Answer:** `2`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| text | str | `ababc` |
| pattern | str | `abc` |

**Rule:** Two texts, pattern not empty.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | text = 'abc', pattern = 'abc' | 0 | Matches at the start | O(m) |
| Average | text = 'ababc', pattern = 'abc' | 2 | Matches later | O(n * m) |
| Worst | text = 'aaaaaaaaaa', pattern = 'aaab' | -1 | Almost matches everywhere | O(n * m) |

## Hints and notes

- **Use it when:** the text is short or you need simple code
- **Clue words:** substring, exists
- **Do not use it when:** the text is huge; use KMP
- **Common mistake:** looping past n - m
- **Remember:** "Try every start"
