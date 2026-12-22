---
id: handson-strings-14-string-compression
title: "String Compression"
site: handson
level: strings
number: 14
topic: "Strings"
data_structure: "Text"
method: "Count repeated letters"
time: "O(n)"
space: "O(n)"
---

# 14. String Compression

Hands-on · Strings · Sheet S.No 16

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

### 5. while loop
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

### 6. Add to / remove from the end of a list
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

### 7. Text (String)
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

### 8. join() and StringBuilder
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

Compress a string by replacing consecutive repeating characters with the character followed by its count (e.g. "aaabb" → "a3b2").

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text |
| Topic | Strings |
| Method | Count repeated letters |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Instead of saying apple apple apple, say apple x3.

## Picture

```text
a a a b b  ->  a3 b2
```

## The idea

Count how long each run is, then write the letter and the count.

## Code

### Python
```python
def compress(s):                              # the text
    out = []                                  # pieces of the answer
    i = 0                                     # start of a run
    while i < len(s):                         # until the end
        j = i                                 # find the end of the run
        while j < len(s) and s[j] == s[i]:    # same letter
            j += 1                            # move on
        out.append(s[i] + str(j - i))         # letter and count
        i = j                                 # next run
    return "".join(out)                       # join the pieces

print(compress('a'))  # best case
print(compress('aaabb'))  # average case
print(compress('abcdef'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String compress(String s) {                    // the text
        StringBuilder out = new StringBuilder();          // answer
        int i = 0;                                        // start of a run
        while (i < s.length()) {                          // until the end
            int j = i;                                    // find the end of the run
            while (j < s.length() && s.charAt(j) == s.charAt(i)) j++; // same letter
            out.append(s.charAt(i)).append(j - i);        // letter and count
            i = j;                                        // next run
        }                                             // end of this block
        return out.toString();                            // give the text
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(compress("a")));  // best case
        System.out.println(show(compress("aaabb")));  // average case
        System.out.println(show(compress("abcdef")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = 'aaabb'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `out = []` | pieces of the answer | s = 'aaabb', out = [] |
| 2 | `i = 0` | start of a run | i = 0 |
| 3 | `while i < len(s):` | until the end | - |
| 4 | `j = i` | find the end of the run | j = 0 |
| 5 | `while j < len(s) and s[j] == s[i]:` | same letter | - |
| 6 | `j += 1` | move on | j = 1 |
| 7 | `while j < len(s) and s[j] == s[i]:` | same letter | - |
| 8 | `j += 1` | move on | j = 2 |
| 9 | `while j < len(s) and s[j] == s[i]:` | same letter | - |
| 10 | `j += 1` | move on | j = 3 |
| 11 | `while j < len(s) and s[j] == s[i]:` | same letter | - |
| 12 | `out.append(s[i] + str(j - i))` | letter and count | out = ["a3"] |
| 13 | `i = j` | next run | i = 3 |
| 14 | `while i < len(s):` | until the end | - |
| 15 | `j = i` | find the end of the run | - |
| 16 | `while j < len(s) and s[j] == s[i]:` | same letter | - |
| 17 | `j += 1` | move on | j = 4 |
| 18 | `while j < len(s) and s[j] == s[i]:` | same letter | - |
| 19 | `j += 1` | move on | j = 5 |
| 20 | `while j < len(s) and s[j] == s[i]:` | same letter | - |
| 21 | `out.append(s[i] + str(j - i))` | letter and count | out = ["a3","b2"] |
| 22 | `i = j` | next run | i = 5 |
| 23 | `while i < len(s):` | until the end | - |
| 24 | `return "".join(out)` | join the pieces | - |

**Answer:** `"a3b2"`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `aaabb` |

**Rule:** Any text up to 40 characters.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = 'a' | "a1" | One letter | O(1) |
| Average | s = 'aaabb' | "a3b2" | Two runs | O(n) |
| Worst | s = 'abcdef' | "a1b1c1d1e1f1" | No repeats, the output gets longer | O(n) |

## Hints and notes

- **Use it when:** the same symbol repeats in a row
- **Clue words:** compress, run length
- **Do not use it when:** letters repeat but not next to each other
- **Common mistake:** forgetting the last run
- **Remember:** "Count the run"
