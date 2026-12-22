---
id: handson-paradigms-42-longest-common-subsequence-dp-table
title: "Longest Common Subsequence (DP Table)"
site: handson
level: paradigms
number: 42
topic: "Dynamic programming"
data_structure: "2D table"
method: "Match: diagonal + 1"
time: "O(m * n)"
space: "O(m * n)"
---

# 42. Longest Common Subsequence (DP Table)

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

### 9. min() and max()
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

### 10. Text (String)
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

## The question

For the Longest Common Subsequence problem, construct the DP table step by step.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | 2D table |
| Topic | Dynamic programming |
| Method | Match: diagonal + 1 |
| Time | O(m * n) |
| Space | O(m * n) |

## Real-life example

Two shopping lists: the longest set of items both have in the same order.

## Picture

```text
a = abcde   b = ace
answer: ace (length 3)
```

## The idea

Cell [i][j] is the answer for the first i letters of a and first j of b. Same letter: diagonal + 1. Else: best of top and left. Walk back to read the letters.

## Code

### Python
```python
def lcs(a, b):                                    # two words
    m, n = len(a), len(b)                         # lengths
    dp = [[0] * (n + 1) for _ in range(m + 1)]    # table of zeros
    for i in range(1, m + 1):                     # rows
        for j in range(1, n + 1):                 # columns
            if a[i - 1] == b[j - 1]:              # same letter
                dp[i][j] = dp[i - 1][j - 1] + 1   # diagonal plus one
            else:                                 # different
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])  # top or left
    out, i, j = "", m, n                          # walk back
    while i > 0 and j > 0:                        # inside the table
        if a[i - 1] == b[j - 1]:                  # part of answer
            out = a[i - 1] + out                  # add in front
            i, j = i - 1, j - 1                   # go diagonal
        elif dp[i - 1][j] >= dp[i][j - 1]:        # top is better
            i -= 1                                # go up
        else:                                     # left is better
            j -= 1                                # go left
    return out                                    # the subsequence

print(lcs('a', 'b'))  # best case
print(lcs('abcde', 'ace'))  # average case
print(lcs('abcdefgh', 'abcdefgh'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String lcs(String a, String b) {                     // two words
        int m = a.length(), n = b.length();                     // lengths
        int[][] dp = new int[m + 1][n + 1];                     // table of zeros
        for (int i = 1; i <= m; i++)                            // rows
            for (int j = 1; j <= n; j++)                        // columns
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1] + 1; // diagonal plus one
                else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); // top or left
        String out = "";                                        // answer
        int i = m, j = n;                                       // walk back
        while (i > 0 && j > 0) {                                // inside the table
            if (a.charAt(i - 1) == b.charAt(j - 1)) { out = a.charAt(i - 1) + out; i--; j--; } // go diagonal
            else if (dp[i - 1][j] >= dp[i][j - 1]) i--;         // go up
            else j--;                                           // go left
        }                                             // end of this block
        return out;                                             // the subsequence
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(lcs("a", "b")));  // best case
        System.out.println(show(lcs("abcde", "ace")));  // average case
        System.out.println(show(lcs("abcdefgh", "abcdefgh")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): a = 'abcde', b = 'ace'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `m, n = len(a), len(b)` | lengths | a = 'abcde', b = 'ace', m = 5, n = 3 |
| 2 | `dp = [[0] * (n + 1) for _ in range(m + 1)]` | table of zeros | _ = 0 |
| 3 | `dp = [[0] * (n + 1) for _ in range(m + 1)]` | table of zeros | _ = 1 |
| 4 | `dp = [[0] * (n + 1) for _ in range(m + 1)]` | table of zeros | _ = 2 |
| 5 | `dp = [[0] * (n + 1) for _ in range(m + 1)]` | table of zeros | _ = 3 |
| 6 | `dp = [[0] * (n + 1) for _ in range(m + 1)]` | table of zeros | _ = 4 |
| 7 | `dp = [[0] * (n + 1) for _ in range(m + 1)]` | table of zeros | _ = 5 |
| 8 | `dp = [[0] * (n + 1) for _ in range(m + 1)]` | table of zeros | dp = [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0... |
| 9 | `for i in range(1, m + 1):` | rows | i = 1 |
| 10 | `for j in range(1, n + 1):` | columns | j = 1 |
| 11 | `if a[i - 1] == b[j - 1]:` | same letter | - |
| 12 | `dp[i][j] = dp[i - 1][j - 1] + 1` | diagonal plus one | dp = [[0,0,0,0],[0,1,0,0],[0,0,0,0],[0,0,0... |
| 13 | `for j in range(1, n + 1):` | columns | j = 2 |
| 14 | `if a[i - 1] == b[j - 1]:` | same letter | - |
| 15 | `dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])` | top or left | dp = [[0,0,0,0],[0,1,1,0],[0,0,0,0],[0,0,0... |
| 16 | `for j in range(1, n + 1):` | columns | j = 3 |
| 17 | `if a[i - 1] == b[j - 1]:` | same letter | - |
| 18 | `dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])` | top or left | dp = [[0,0,0,0],[0,1,1,1],[0,0,0,0],[0,0,0... |
| 19 | `for j in range(1, n + 1):` | columns | - |
| 20 | `for i in range(1, m + 1):` | rows | i = 2 |
| 21 | `for j in range(1, n + 1):` | columns | j = 1 |
| 22 | `if a[i - 1] == b[j - 1]:` | same letter | - |
| 23 | `dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])` | top or left | dp = [[0,0,0,0],[0,1,1,1],[0,1,0,0],[0,0,0... |
| 24 | `for j in range(1, n + 1):` | columns | j = 2 |
| 25 | `if a[i - 1] == b[j - 1]:` | same letter | - |
| 26 | `dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])` | top or left | dp = [[0,0,0,0],[0,1,1,1],[0,1,1,0],[0,0,0... |
| 27 | `for j in range(1, n + 1):` | columns | j = 3 |
| 28 | `if a[i - 1] == b[j - 1]:` | same letter | - |
| 29 | `dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])` | top or left | dp = [[0,0,0,0],[0,1,1,1],[0,1,1,1],[0,0,0... |
| 30 | `for j in range(1, n + 1):` | columns | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `"ace"`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| a | str | `abcde` |
| b | str | `ace` |

**Rule:** Words up to 8 letters.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | a = 'a', b = 'b' | "" | Nothing common | O(1) |
| Average | a = 'abcde', b = 'ace' | "ace" | Three letters | O(m * n) |
| Worst | a = 'abcdefgh', b = 'abcdefgh' | "abcdefgh" | Identical words | O(m * n) |

## Hints and notes

- **Use it when:** two sequences must be compared in order
- **Clue words:** longest common subsequence
- **Do not use it when:** the letters must be next to each other
- **Common mistake:** mixing up i and i - 1
- **Remember:** "Match: diagonal. Else: best neighbour"
