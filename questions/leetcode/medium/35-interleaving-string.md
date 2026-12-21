---
id: leetcode-medium-35-interleaving-string
title: "Interleaving String"
site: leetcode
level: medium
number: 35
topic: "Dynamic programming"
data_structure: "Two texts, 1D table"
method: "Can the first i + j letters be made?"
time: "O(m * n)"
space: "O(n)"
---

# 35. Interleaving String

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

## The question

Can `s3` be made by mixing `s1` and `s2`, keeping the letter order of each?

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Two texts, 1D table |
| Topic | Dynamic programming |
| Method | Can the first i + j letters be made? |
| Time | O(m * n) |
| Space | O(n) |

## Real-life example

Two lines of fruits merge into one line. Nobody can jump ahead in their own line.

## Picture

```text
s1 = abc    s2 = xy    s3 = axbyc  -> yes
```

## The idea

`ok[j]` says whether the first i letters of s1 and first j of s2 can make the first i+j letters of s3. The last letter comes from s1 or s2.

## Code

### Python
```python
def is_interleave(s1, s2, s3):               # two parts and the mix
    m, n = len(s1), len(s2)                  # their lengths
    if m + n != len(s3):                     # lengths must add up
        return False                         # impossible
    ok = [False] * (n + 1)                   # one row of answers
    for i in range(m + 1):                   # letters used from s1
        for j in range(n + 1):               # letters used from s2
            if i == 0 and j == 0:            # nothing used
                ok[j] = True                 # always possible
            else:                            # last letter from s1 or s2
                ok[j] = (i > 0 and ok[j] and s1[i - 1] == s3[i + j - 1]) or (j > 0 and ok[j - 1] and s2[j - 1] == s3[i + j - 1])  # either works
    return ok[n]                             # both used fully

print(is_interleave('a', 'b', 'abc'))  # best case
print(is_interleave('abc', 'xy', 'axbyc'))  # average case
print(is_interleave('aaaa', 'aaaa', 'aaaaaaab'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean isInterleave(String s1, String s2, String s3) { // two parts and the mix
        int m = s1.length(), n = s2.length();                 // their lengths
        if (m + n != s3.length()) return false;               // impossible
        boolean[] ok = new boolean[n + 1];                    // one row of answers
        for (int i = 0; i <= m; i++)                          // letters used from s1
            for (int j = 0; j <= n; j++) {                    // letters used from s2
                if (i == 0 && j == 0) ok[j] = true;           // always possible
                else                                          // last letter from s1 or s2
                    ok[j] = (i > 0 && ok[j] && s1.charAt(i - 1) == s3.charAt(i + j - 1)) || (j > 0 && ok[j - 1] && s2.charAt(j - 1) == s3.charAt(i + j - 1)); // either works
            }                                         // end of this block
        return ok[n];                                         // both used fully
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(isInterleave("a", "b", "abc")));  // best case
        System.out.println(show(isInterleave("abc", "xy", "axbyc")));  // average case
        System.out.println(show(isInterleave("aaaa", "aaaa", "aaaaaaab")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s1 = 'abc', s2 = 'xy', s3 = 'axbyc'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `m, n = len(s1), len(s2)` | their lengths | s1 = 'abc', s2 = 'xy', s3 = 'axbyc', m = 3 |
| 2 | `if m + n != len(s3):` | lengths must add up | - |
| 3 | `ok = [False] * (n + 1)` | one row of answers | ok = [false,false,false] |
| 4 | `for i in range(m + 1):` | letters used from s1 | i = 0 |
| 5 | `for j in range(n + 1):` | letters used from s2 | j = 0 |
| 6 | `if i == 0 and j == 0:` | nothing used | - |
| 7 | `ok[j] = True` | always possible | ok = [true,false,false] |
| 8 | `for j in range(n + 1):` | letters used from s2 | j = 1 |
| 9 | `if i == 0 and j == 0:` | nothing used | - |
| 10 | `ok[j] = (i > 0 and ok[j] and s1[i - 1] == s3[i + j - 1]) or (j > 0 and ok[j - 1] and s2[j - 1] == s3[i + j - 1])` | either works | - |
| 11 | `for j in range(n + 1):` | letters used from s2 | j = 2 |
| 12 | `if i == 0 and j == 0:` | nothing used | - |
| 13 | `ok[j] = (i > 0 and ok[j] and s1[i - 1] == s3[i + j - 1]) or (j > 0 and ok[j - 1] and s2[j - 1] == s3[i + j - 1])` | either works | - |
| 14 | `for j in range(n + 1):` | letters used from s2 | - |
| 15 | `for i in range(m + 1):` | letters used from s1 | i = 1 |
| 16 | `for j in range(n + 1):` | letters used from s2 | j = 0 |
| 17 | `if i == 0 and j == 0:` | nothing used | - |
| 18 | `ok[j] = (i > 0 and ok[j] and s1[i - 1] == s3[i + j - 1]) or (j > 0 and ok[j - 1] and s2[j - 1] == s3[i + j - 1])` | either works | - |
| 19 | `for j in range(n + 1):` | letters used from s2 | j = 1 |
| 20 | `if i == 0 and j == 0:` | nothing used | - |
| 21 | `ok[j] = (i > 0 and ok[j] and s1[i - 1] == s3[i + j - 1]) or (j > 0 and ok[j - 1] and s2[j - 1] == s3[i + j - 1])` | either works | ok = [true,true,false] |
| 22 | `for j in range(n + 1):` | letters used from s2 | j = 2 |
| 23 | `if i == 0 and j == 0:` | nothing used | - |
| 24 | `ok[j] = (i > 0 and ok[j] and s1[i - 1] == s3[i + j - 1]) or (j > 0 and ok[j - 1] and s2[j - 1] == s3[i + j - 1])` | either works | - |
| 25 | `for j in range(n + 1):` | letters used from s2 | - |
| 26 | `for i in range(m + 1):` | letters used from s1 | i = 2 |
| 27 | `for j in range(n + 1):` | letters used from s2 | j = 0 |
| 28 | `if i == 0 and j == 0:` | nothing used | - |
| 29 | `ok[j] = (i > 0 and ok[j] and s1[i - 1] == s3[i + j - 1]) or (j > 0 and ok[j - 1] and s2[j - 1] == s3[i + j - 1])` | either works | ok = [false,true,false] |
| 30 | `for j in range(n + 1):` | letters used from s2 | j = 1 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s1 | str | `abc` |
| s2 | str | `xy` |
| s3 | str | `axbyc` |

**Rule:** s1 and s2 up to 10 letters each.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s1 = 'a', s2 = 'b', s3 = 'abc' | false | Lengths differ, answered at once | O(1) |
| Average | s1 = 'abc', s2 = 'xy', s3 = 'axbyc' | true | A valid mix | O(m * n) |
| Worst | s1 = 'aaaa', s2 = 'aaaa', s3 = 'aaaaaaab' | false | Fails only at the last letter | O(m * n) |

## Hints and notes

- **Use it when:** two sequences merge while keeping order
- **Clue words:** interleave, mix, merge order
- **Do not use it when:** one string only needs to be a subsequence
- **Common mistake:** greedy choosing, which fails when letters are equal
- **Remember:** "Last letter came from one of two"
