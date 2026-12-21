---
id: leetcode-easy-16-longest-common-prefix
title: "Longest Common Prefix"
site: leetcode
level: easy
number: 16
topic: "Strings"
data_structure: "List of text"
method: "Compare letter by letter"
time: "O(total letters)"
space: "O(1)"
---

# 16. Longest Common Prefix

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

Find the longest starting part shared by all words. If there is none, return an empty text.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | List of text |
| Topic | Strings |
| Method | Compare letter by letter |
| Time | O(total letters) |
| Space | O(1) |

## Real-life example

mango, mandarin and mangosteen all start with *man*.

## Picture

```text
m a n g o
m a n d a r i n
m a n g o s t e e n
= = = x          -> "man"
```

## The idea

Take the first word. Check its letters one position at a time in every other word. Stop at the first mismatch.

## Code

### Python
```python
def common_prefix(words):                 # list of words
    first = words[0]                      # use the first word as a guide
    for i in range(len(first)):           # each position of the guide
        for w in words[1:]:               # check every other word
            if i == len(w) or w[i] != first[i]:  # word ended or letter differs
                return first[:i]          # prefix ends here
    return first                          # the whole first word matches

print(common_prefix(['apple', 'kiwi', 'fig']))  # best case
print(common_prefix(['mango', 'mandarin', 'mangosteen']))  # average case
print(common_prefix(['banana', 'banana', 'banana']))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String commonPrefix(String[] words) {           // list of words
        String first = words[0];                           // use the first word as a guide
        for (int i = 0; i < first.length(); i++)           // each position of the guide
            for (String w : words)                         // check every word
                if (i == w.length() || w.charAt(i) != first.charAt(i)) // word ended or letter differs
                    return first.substring(0, i);          // prefix ends here
        return first;                                      // the whole first word matches
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(commonPrefix(new String[]{"apple", "kiwi", "fig"})));  // best case
        System.out.println(show(commonPrefix(new String[]{"mango", "mandarin", "mangosteen"})));  // average case
        System.out.println(show(commonPrefix(new String[]{"banana", "banana", "banana"})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): words = ["mango","mandarin","mangosteen"]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `first = words[0]` | use the first word as a guide | words = ["mango","mandarin","mangosteen"], first = 'mango' |
| 2 | `for i in range(len(first)):` | each position of the guide | i = 0 |
| 3 | `for w in words[1:]:` | check every other word | w = 'mandarin' |
| 4 | `if i == len(w) or w[i] != first[i]:` | word ended or letter differs | - |
| 5 | `for w in words[1:]:` | check every other word | w = 'mangosteen' |
| 6 | `if i == len(w) or w[i] != first[i]:` | word ended or letter differs | - |
| 7 | `for w in words[1:]:` | check every other word | - |
| 8 | `for i in range(len(first)):` | each position of the guide | i = 1 |
| 9 | `for w in words[1:]:` | check every other word | w = 'mandarin' |
| 10 | `if i == len(w) or w[i] != first[i]:` | word ended or letter differs | - |
| 11 | `for w in words[1:]:` | check every other word | w = 'mangosteen' |
| 12 | `if i == len(w) or w[i] != first[i]:` | word ended or letter differs | - |
| 13 | `for w in words[1:]:` | check every other word | - |
| 14 | `for i in range(len(first)):` | each position of the guide | i = 2 |
| 15 | `for w in words[1:]:` | check every other word | w = 'mandarin' |
| 16 | `if i == len(w) or w[i] != first[i]:` | word ended or letter differs | - |
| 17 | `for w in words[1:]:` | check every other word | w = 'mangosteen' |
| 18 | `if i == len(w) or w[i] != first[i]:` | word ended or letter differs | - |
| 19 | `for w in words[1:]:` | check every other word | - |
| 20 | `for i in range(len(first)):` | each position of the guide | i = 3 |
| 21 | `for w in words[1:]:` | check every other word | w = 'mandarin' |
| 22 | `if i == len(w) or w[i] != first[i]:` | word ended or letter differs | - |
| 23 | `return first[:i]` | prefix ends here | - |

**Answer:** `"man"`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| words | str[] | `mango, mandarin, mangosteen` |

**Rule:** At least one word, separated by commas.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | words = ["apple","kiwi","fig"] | "" | First letter differs | O(n) |
| Average | words = ["mango","mandarin","mangosteen"] | "man" | Some letters match | O(total letters) |
| Worst | words = ["banana","banana","banana"] | "banana" | All words equal, every letter is checked | O(total letters) |

## Hints and notes

- **Use it when:** you need the shared beginning
- **Clue words:** common prefix, starts with
- **Do not use it when:** you need a shared part in the middle
- **Common mistake:** not checking the length of the shorter word
- **Remember:** "Stop at the first difference"
