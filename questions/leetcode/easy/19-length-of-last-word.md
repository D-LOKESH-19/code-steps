---
id: leetcode-easy-19-length-of-last-word
title: "Length of Last Word"
site: leetcode
level: easy
number: 19
topic: "Strings"
data_structure: "Text"
method: "Read from the end"
time: "O(n)"
space: "O(1)"
---

# 19. Length of Last Word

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

## The question

Return the length of the **last word** in a text. Words are separated by spaces, and there may be extra spaces at the end.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text |
| Topic | Strings |
| Method | Read from the end |
| Time | O(n) |
| Space | O(1) |

## Real-life example

In a shopping list, how long is the name of the last fruit?

## Picture

```text
"buy sweet mango   "
            ^^^^^     -> 5
```

## The idea

Start at the end. Skip spaces, then count letters until the next space.

## Code

### Python
```python
def last_word_length(s):              # the sentence
    i = len(s) - 1                    # start at the last letter
    while i >= 0 and s[i] == " ":     # skip spaces at the end
        i -= 1                        # move left
    count = 0                         # letters in the last word
    while i >= 0 and s[i] != " ":     # walk through the word
        count += 1                    # count one letter
        i -= 1                        # move left
    return count                      # length of the word

print(last_word_length('a'))  # best case
print(last_word_length('buy sweet mango   '))  # average case
print(last_word_length('watermelonwatermelon'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int lastWordLength(String s) {            // the sentence
        int i = s.length() - 1;                      // start at the last letter
        while (i >= 0 && s.charAt(i) == ' ') i--;    // skip spaces at the end
        int count = 0;                               // letters in the last word
        while (i >= 0 && s.charAt(i) != ' ') {       // walk through the word
            count++;                                 // count one letter
            i--;                                     // move left
        }                                             // end of this block
        return count;                                // length of the word
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(lastWordLength("a")));  // best case
        System.out.println(show(lastWordLength("buy sweet mango   ")));  // average case
        System.out.println(show(lastWordLength("watermelonwatermelon")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = 'buy sweet mango   '

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `i = len(s) - 1` | start at the last letter | s = 'buy sweet mango   ', i = 17 |
| 2 | `while i >= 0 and s[i] == " ":` | skip spaces at the end | - |
| 3 | `i -= 1` | move left | i = 16 |
| 4 | `while i >= 0 and s[i] == " ":` | skip spaces at the end | - |
| 5 | `i -= 1` | move left | i = 15 |
| 6 | `while i >= 0 and s[i] == " ":` | skip spaces at the end | - |
| 7 | `i -= 1` | move left | i = 14 |
| 8 | `while i >= 0 and s[i] == " ":` | skip spaces at the end | - |
| 9 | `count = 0` | letters in the last word | count = 0 |
| 10 | `while i >= 0 and s[i] != " ":` | walk through the word | - |
| 11 | `count += 1` | count one letter | count = 1 |
| 12 | `i -= 1` | move left | i = 13 |
| 13 | `while i >= 0 and s[i] != " ":` | walk through the word | - |
| 14 | `count += 1` | count one letter | count = 2 |
| 15 | `i -= 1` | move left | i = 12 |
| 16 | `while i >= 0 and s[i] != " ":` | walk through the word | - |
| 17 | `count += 1` | count one letter | count = 3 |
| 18 | `i -= 1` | move left | i = 11 |
| 19 | `while i >= 0 and s[i] != " ":` | walk through the word | - |
| 20 | `count += 1` | count one letter | count = 4 |
| 21 | `i -= 1` | move left | i = 10 |
| 22 | `while i >= 0 and s[i] != " ":` | walk through the word | - |
| 23 | `count += 1` | count one letter | count = 5 |
| 24 | `i -= 1` | move left | i = 9 |
| 25 | `while i >= 0 and s[i] != " ":` | walk through the word | - |
| 26 | `return count` | length of the word | - |

**Answer:** `5`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `buy sweet mango   ` |

**Rule:** Words with spaces, at least one letter.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = 'a' | 1 | One letter | O(1) |
| Average | s = 'buy sweet mango   ' | 5 | Spaces at the end | O(n) |
| Worst | s = 'watermelonwatermelon' | 20 | One long word, read fully | O(n) |

## Hints and notes

- **Use it when:** only the end of the text matters
- **Clue words:** last word, trailing spaces
- **Do not use it when:** you need every word; split the text
- **Common mistake:** forgetting the spaces at the end
- **Remember:** "Start where the answer is"
