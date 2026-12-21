---
id: leetcode-medium-21-string-to-integer-atoi
title: "String to Integer (atoi)"
site: leetcode
level: medium
number: 21
topic: "Strings"
data_structure: "Text"
method: "Spaces, sign, digits, limit"
time: "O(n)"
space: "O(1)"
---

# 21. String to Integer (atoi)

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

### 6. while loop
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

### 7. min() and max()
- **What:** Gives the smaller or the bigger value.
- **Why:** To keep the best answer found so far.

**Python**
```python
max(4, 9)               # 9
min([4, 9, 1])          # 1
```
**Java**
```java
Math.max(4, 9);        // 9
Math.min(4, 9);        // 4
```

## The question

Turn text into a 32-bit integer: skip leading spaces, read an optional sign, read digits until a non-digit, and keep the result inside the int limits.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text |
| Topic | Strings |
| Method | Spaces, sign, digits, limit |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Reading a price tag: ignore the gap, see the minus sign, read digits, stop at the word *rupees*.

## Picture

```text
"   -042kg"
 ^^^ spaces   - sign   042 digits   kg stop   -> -42
```

## The idea

Do the steps in order with one pointer. Cap the value as soon as it crosses the limit.

## Code

### Python
```python
def my_atoi(s):                              # the text
    i, n = 0, len(s)                         # pointer and length
    while i < n and s[i] == " ":             # skip spaces
        i += 1                               # move ahead
    sign = 1                                 # positive unless told
    if i < n and s[i] in ("+", "-"):         # a sign is present
        sign = -1 if s[i] == "-" else 1      # read it
        i += 1                               # move ahead
    num = 0                                  # number built so far
    while i < n and "0" <= s[i] <= "9":      # while digits come
        num = num * 10 + int(s[i])           # add the digit
        i += 1                               # move ahead
        if num > 2147483648:                 # already too big
            break                            # stop early
    return max(-2147483648, min(2147483647, sign * num))  # keep inside limits

print(my_atoi('words'))  # best case
print(my_atoi('   -042kg'))  # average case
print(my_atoi('99999999999'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int myAtoi(String s) {                          // the text
        int i = 0, n = s.length();                         // pointer and length
        while (i < n && s.charAt(i) == ' ') i++;           // skip spaces
        int sign = 1;                                      // positive unless told
        if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) // a sign is present
            sign = s.charAt(i++) == '-' ? -1 : 1;          // read it
        long num = 0;                                      // number built so far
        while (i < n && s.charAt(i) >= '0' && s.charAt(i) <= '9') { // while digits come
            num = num * 10 + (s.charAt(i++) - '0');        // add the digit
            if (num > 2147483648L) break;                  // stop early
        }                                             // end of this block
        long result = sign * num;                          // apply the sign
        return (int) Math.max(Integer.MIN_VALUE, Math.min(Integer.MAX_VALUE, result)); // keep inside limits
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(myAtoi("words")));  // best case
        System.out.println(show(myAtoi("   -042kg")));  // average case
        System.out.println(show(myAtoi("99999999999")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = '   -042kg'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `i, n = 0, len(s)` | pointer and length | s = '   -042kg', i = 0, n = 9 |
| 2 | `while i < n and s[i] == " ":` | skip spaces | - |
| 3 | `i += 1` | move ahead | i = 1 |
| 4 | `while i < n and s[i] == " ":` | skip spaces | - |
| 5 | `i += 1` | move ahead | i = 2 |
| 6 | `while i < n and s[i] == " ":` | skip spaces | - |
| 7 | `i += 1` | move ahead | i = 3 |
| 8 | `while i < n and s[i] == " ":` | skip spaces | - |
| 9 | `sign = 1` | positive unless told | sign = 1 |
| 10 | `if i < n and s[i] in ("+", "-"):` | a sign is present | - |
| 11 | `sign = -1 if s[i] == "-" else 1` | read it | sign = -1 |
| 12 | `i += 1` | move ahead | i = 4 |
| 13 | `num = 0` | number built so far | num = 0 |
| 14 | `while i < n and "0" <= s[i] <= "9":` | while digits come | - |
| 15 | `num = num * 10 + int(s[i])` | add the digit | - |
| 16 | `i += 1` | move ahead | i = 5 |
| 17 | `if num > 2147483648:` | already too big | - |
| 18 | `while i < n and "0" <= s[i] <= "9":` | while digits come | - |
| 19 | `num = num * 10 + int(s[i])` | add the digit | num = 4 |
| 20 | `i += 1` | move ahead | i = 6 |
| 21 | `if num > 2147483648:` | already too big | - |
| 22 | `while i < n and "0" <= s[i] <= "9":` | while digits come | - |
| 23 | `num = num * 10 + int(s[i])` | add the digit | num = 42 |
| 24 | `i += 1` | move ahead | i = 7 |
| 25 | `if num > 2147483648:` | already too big | - |
| 26 | `while i < n and "0" <= s[i] <= "9":` | while digits come | - |
| 27 | `return max(-2147483648, min(2147483647, sign * num))` | keep inside limits | - |

**Answer:** `-42`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `   -042kg` |

**Rule:** Any text up to 40 characters.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = 'words' | 0 | Starts with a letter, stop at once | O(1) |
| Average | s = '   -042kg' | -42 | Spaces, sign, digits, letters | O(n) |
| Worst | s = '99999999999' | 2147483647 | Too big, capped at the limit | O(n) |

## Hints and notes

- **Use it when:** you must read text by strict rules
- **Clue words:** convert string to number, atoi
- **Do not use it when:** a built-in parser is allowed and input is clean
- **Common mistake:** forgetting overflow
- **Remember:** "Space, sign, digits, limit"
