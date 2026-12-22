---
id: handson-paradigms-39-reverse-a-string-with-recursion
title: "Reverse a String with Recursion"
site: handson
level: paradigms
number: 39
topic: "Recursion"
data_structure: "Text"
method: "Last letter + reverse of the rest"
time: "O(n^2)"
space: "O(n)"
---

# 39. Reverse a String with Recursion

Hands-on · Paradigms · Sheet S.No 30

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

### 6. Recursion
- **What:** A function that calls itself on a smaller part, like opening a box inside a box.
- **Why:** Big problem = same small problem again. It must have a stop rule (base case).

**Python**
```python
def count(n):
    if n == 0:           # stop rule
        return 0
    return 1 + count(n - 1)  # call itself
```
**Java**
```java
static int count(int n) {
    if (n == 0) return 0;       // stop rule
    return 1 + count(n - 1);    // call itself
}
```

## The question

Design a recursive function to reverse a string without using loops.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text |
| Topic | Recursion |
| Method | Last letter + reverse of the rest |
| Time | O(n^2) |
| Space | O(n) |

## Real-life example

Take the last fruit from the line first, then do the same with the rest.

## Picture

```text
reverse(cat) = t + reverse(ca) = t + a + c
```

## The idea

The smallest case is one letter or nothing. Otherwise move the last letter to the front.

## Code

### Python
```python
def reverse(s):                      # text to reverse
    if len(s) <= 1:                  # stop rule
        return s                     # already reversed
    return s[-1] + reverse(s[:-1])   # last letter, then the rest

print(reverse('a'))  # best case
print(reverse('mango'))  # average case
print(reverse('watermelon'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String reverse(String s) {                        // text to reverse
        if (s.length() <= 1) return s;                       // stop rule
        return s.charAt(s.length() - 1) + reverse(s.substring(0, s.length() - 1)); // last letter, then the rest
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(reverse("a")));  // best case
        System.out.println(show(reverse("mango")));  // average case
        System.out.println(show(reverse("watermelon")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = 'mango'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `if len(s) <= 1:` | stop rule | s = 'mango' |
| 2 | `return s[-1] + reverse(s[:-1])` | last letter, then the rest | - |
| 3 | `if len(s) <= 1:` | stop rule | s = 'mang' |
| 4 | `return s[-1] + reverse(s[:-1])` | last letter, then the rest | - |
| 5 | `if len(s) <= 1:` | stop rule | s = 'man' |
| 6 | `return s[-1] + reverse(s[:-1])` | last letter, then the rest | - |
| 7 | `if len(s) <= 1:` | stop rule | s = 'ma' |
| 8 | `return s[-1] + reverse(s[:-1])` | last letter, then the rest | - |
| 9 | `if len(s) <= 1:` | stop rule | s = 'm' |
| 10 | `return s` | already reversed | - |

**Answer:** `"ognam"`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `mango` |

**Rule:** Up to 20 characters.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = 'a' | "a" | Stop rule at once | O(1) |
| Average | s = 'mango' | "ognam" | Five calls | O(n^2) |
| Worst | s = 'watermelon' | "nolemretaw" | Deeper recursion | O(n^2) |

## Hints and notes

- **Use it when:** you are asked for recursion
- **Clue words:** reverse without loops
- **Do not use it when:** the text is very long (stack overflow)
- **Common mistake:** missing the stop rule
- **Remember:** "Small problem, same steps"
