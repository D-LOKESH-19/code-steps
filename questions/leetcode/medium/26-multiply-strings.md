---
id: leetcode-medium-26-multiply-strings
title: "Multiply Strings"
site: leetcode
level: medium
number: 26
topic: "Math"
data_structure: "Array of digits"
method: "School multiplication"
time: "O(m * n)"
space: "O(m + n)"
---

# 26. Multiply Strings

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

### 8. Text (String)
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

### 9. join() and StringBuilder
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

Multiply two big numbers given as text, without turning the whole text into an integer.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array of digits |
| Topic | Math |
| Method | School multiplication |
| Time | O(m * n) |
| Space | O(m + n) |

## Real-life example

Count fruits in huge crates by multiplying digit by digit, as you learnt in school.

## Picture

```text
     1 2 3
   x   4 5
   -------
     6 1 5
 + 4 9 2 0
   -------
   5 5 3 5
```

## The idea

The digits at positions i and j add into positions i+j and i+j+1 of the result. Carry the tens to the left.

## Code

### Python
```python
def multiply(a, b):                           # two numbers as text
    if a == "0" or b == "0":                  # anything times zero
        return "0"                            # is zero
    res = [0] * (len(a) + len(b))             # places for answer digits
    for i in range(len(a) - 1, -1, -1):       # digits of a from right
        for j in range(len(b) - 1, -1, -1):   # digits of b from right
            total = int(a[i]) * int(b[j]) + res[i + j + 1]  # product plus old value
            res[i + j + 1] = total % 10       # keep the unit digit
            res[i + j] += total // 10         # carry to the left
    return "".join(map(str, res)).lstrip("0") # join and remove front zeros

print(multiply('0', '52'))  # best case
print(multiply('123', '45'))  # average case
print(multiply('999', '999'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String multiply(String a, String b) {          // two numbers as text
        if (a.equals("0") || b.equals("0")) return "0";   // anything times zero
        int[] res = new int[a.length() + b.length()];     // places for answer digits
        for (int i = a.length() - 1; i >= 0; i--)         // digits of a from right
            for (int j = b.length() - 1; j >= 0; j--) {   // digits of b from right
                int total = (a.charAt(i) - '0') * (b.charAt(j) - '0') + res[i + j + 1]; // product plus old value
                res[i + j + 1] = total % 10;              // keep the unit digit
                res[i + j] += total / 10;                 // carry to the left
            }                                         // end of this block
        StringBuilder out = new StringBuilder();          // answer text
        for (int d : res)                                 // go through digits
            if (!(out.length() == 0 && d == 0)) out.append(d); // remove front zeros
        return out.toString();                            // give the answer
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(multiply("0", "52")));  // best case
        System.out.println(show(multiply("123", "45")));  // average case
        System.out.println(show(multiply("999", "999")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): a = '123', b = '45'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `if a == "0" or b == "0":` | anything times zero | a = '123', b = '45' |
| 2 | `res = [0] * (len(a) + len(b))` | places for answer digits | res = [0,0,0,0,0] |
| 3 | `for i in range(len(a) - 1, -1, -1):` | digits of a from right | i = 2 |
| 4 | `for j in range(len(b) - 1, -1, -1):` | digits of b from right | j = 1 |
| 5 | `total = int(a[i]) * int(b[j]) + res[i + j + 1]` | product plus old value | total = 15 |
| 6 | `res[i + j + 1] = total % 10` | keep the unit digit | res = [0,0,0,0,5] |
| 7 | `res[i + j] += total // 10` | carry to the left | res = [0,0,0,1,5] |
| 8 | `for j in range(len(b) - 1, -1, -1):` | digits of b from right | j = 0 |
| 9 | `total = int(a[i]) * int(b[j]) + res[i + j + 1]` | product plus old value | total = 13 |
| 10 | `res[i + j + 1] = total % 10` | keep the unit digit | res = [0,0,0,3,5] |
| 11 | `res[i + j] += total // 10` | carry to the left | res = [0,0,1,3,5] |
| 12 | `for j in range(len(b) - 1, -1, -1):` | digits of b from right | - |
| 13 | `for i in range(len(a) - 1, -1, -1):` | digits of a from right | i = 1 |
| 14 | `for j in range(len(b) - 1, -1, -1):` | digits of b from right | j = 1 |
| 15 | `total = int(a[i]) * int(b[j]) + res[i + j + 1]` | product plus old value | - |
| 16 | `res[i + j + 1] = total % 10` | keep the unit digit | - |
| 17 | `res[i + j] += total // 10` | carry to the left | res = [0,0,2,3,5] |
| 18 | `for j in range(len(b) - 1, -1, -1):` | digits of b from right | j = 0 |
| 19 | `total = int(a[i]) * int(b[j]) + res[i + j + 1]` | product plus old value | total = 10 |
| 20 | `res[i + j + 1] = total % 10` | keep the unit digit | res = [0,0,0,3,5] |
| 21 | `res[i + j] += total // 10` | carry to the left | res = [0,1,0,3,5] |
| 22 | `for j in range(len(b) - 1, -1, -1):` | digits of b from right | - |
| 23 | `for i in range(len(a) - 1, -1, -1):` | digits of a from right | i = 0 |
| 24 | `for j in range(len(b) - 1, -1, -1):` | digits of b from right | j = 1 |
| 25 | `total = int(a[i]) * int(b[j]) + res[i + j + 1]` | product plus old value | total = 5 |
| 26 | `res[i + j + 1] = total % 10` | keep the unit digit | res = [0,1,5,3,5] |
| 27 | `res[i + j] += total // 10` | carry to the left | - |
| 28 | `for j in range(len(b) - 1, -1, -1):` | digits of b from right | j = 0 |
| 29 | `total = int(a[i]) * int(b[j]) + res[i + j + 1]` | product plus old value | - |
| 30 | `res[i + j + 1] = total % 10` | keep the unit digit | res = [0,5,5,3,5] |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `"5535"`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| a | str | `123` |
| b | str | `45` |

**Rule:** Two numbers, digits only, up to 10 digits, no leading zero.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | a = '0', b = '52' | "0" | Zero, answered at once | O(1) |
| Average | a = '123', b = '45' | "5535" | Normal numbers | O(m * n) |
| Worst | a = '999', b = '999' | "998001" | Every step carries | O(m * n) |

## Hints and notes

- **Use it when:** numbers are too big for normal types
- **Clue words:** multiply strings, big integer
- **Do not use it when:** built-in big numbers are allowed
- **Common mistake:** wrong position of the carry
- **Remember:** "i + j + 1 gets the unit"
