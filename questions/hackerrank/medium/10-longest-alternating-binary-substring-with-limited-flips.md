---
id: hackerrank-medium-10-longest-alternating-binary-substring-with-limited-flips
title: "Longest Alternating Binary Substring with Limited Flips"
site: hackerrank
level: medium
number: 10
topic: "Sliding window"
data_structure: "Binary text"
method: "Count mismatches against two patterns"
time: "O(n)"
space: "O(1)"
---

# 10. Longest Alternating Binary Substring with Limited Flips

HackerRank · Medium

> **Assumed version.** The original HackerRank statement was not available. Check it against your link, especially the input and output format.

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

## The question

You get a text of 0s and 1s and may flip at most k characters. Find the longest part that **alternates** (0101... or 1010...).

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Binary text |
| Topic | Sliding window |
| Method | Count mismatches against two patterns |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Arrange apple, orange, apple, orange. You may swap at most k wrong fruits.

## Picture

```text
s = 0 0 1 0 1 1,  k = 1
pattern 0101: 0 1 0 1 0 1
wrong places:   x x x     ...
```

## The idea

An alternating part must match pattern `0101...` or `1010...`. For each pattern keep a window with at most k wrong places.

## Code

### Python
```python
def longest_alt(s, k):                 # binary text and allowed flips
    best = 0                           # longest length
    for first in "01":                 # try both patterns
        left = 0                       # start of window
        bad = 0                        # wrong places inside window
        for right in range(len(s)):    # grow the window
            want = first if right % 2 == 0 else str(1 - int(first))  # expected letter
            bad += s[right] != want    # count a mismatch
            while bad > k:             # too many flips needed
                old = first if left % 2 == 0 else str(1 - int(first))  # expected at left
                bad -= s[left] != old  # remove its mismatch
                left += 1              # shrink the window
            best = max(best, right - left + 1)  # update the answer
    return best                        # give the length

print(longest_alt('0', 0))  # best case
print(longest_alt('001011', 1))  # average case
print(longest_alt('00000000', 2))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int longestAlt(String s, int k) {                 // binary text and allowed flips
        int best = 0;                                        // longest length
        for (int first = 0; first < 2; first++) {            // try both patterns
            int left = 0, bad = 0;                           // start of window and wrong places
            for (int right = 0; right < s.length(); right++) { // grow the window
                if (s.charAt(right) - '0' != (first + right) % 2) bad++; // count a mismatch
                while (bad > k) {                            // too many flips needed
                    if (s.charAt(left) - '0' != (first + left) % 2) bad--; // remove its mismatch
                    left++;                                  // shrink the window
                }                                     // end of this block
                best = Math.max(best, right - left + 1);     // update the answer
            }                                         // end of this block
        }                                             // end of this block
        return best;                                         // give the length
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(longestAlt("0", 0)));  // best case
        System.out.println(show(longestAlt("001011", 1)));  // average case
        System.out.println(show(longestAlt("00000000", 2)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = '001011', k = 1

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `best = 0` | longest length | s = '001011', k = 1, best = 0 |
| 2 | `for first in "01":` | try both patterns | first = '0' |
| 3 | `left = 0` | start of window | left = 0 |
| 4 | `bad = 0` | wrong places inside window | bad = 0 |
| 5 | `for right in range(len(s)):` | grow the window | right = 0 |
| 6 | `want = first if right % 2 == 0 else str(1 - int(first))` | expected letter | want = '0' |
| 7 | `bad += s[right] != want` | count a mismatch | - |
| 8 | `while bad > k:` | too many flips needed | - |
| 9 | `best = max(best, right - left + 1)` | update the answer | best = 1 |
| 10 | `for right in range(len(s)):` | grow the window | right = 1 |
| 11 | `want = first if right % 2 == 0 else str(1 - int(first))` | expected letter | want = '1' |
| 12 | `bad += s[right] != want` | count a mismatch | bad = 1 |
| 13 | `while bad > k:` | too many flips needed | - |
| 14 | `best = max(best, right - left + 1)` | update the answer | best = 2 |
| 15 | `for right in range(len(s)):` | grow the window | right = 2 |
| 16 | `want = first if right % 2 == 0 else str(1 - int(first))` | expected letter | want = '0' |
| 17 | `bad += s[right] != want` | count a mismatch | bad = 2 |
| 18 | `while bad > k:` | too many flips needed | - |
| 19 | `old = first if left % 2 == 0 else str(1 - int(first))` | expected at left | old = '0' |
| 20 | `bad -= s[left] != old` | remove its mismatch | - |
| 21 | `left += 1` | shrink the window | left = 1 |
| 22 | `while bad > k:` | too many flips needed | - |
| 23 | `old = first if left % 2 == 0 else str(1 - int(first))` | expected at left | old = '1' |
| 24 | `bad -= s[left] != old` | remove its mismatch | bad = 1 |
| 25 | `left += 1` | shrink the window | left = 2 |
| 26 | `while bad > k:` | too many flips needed | - |
| 27 | `best = max(best, right - left + 1)` | update the answer | - |
| 28 | `for right in range(len(s)):` | grow the window | right = 3 |
| 29 | `want = first if right % 2 == 0 else str(1 - int(first))` | expected letter | want = '1' |
| 30 | `bad += s[right] != want` | count a mismatch | bad = 2 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `5`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `001011` |
| k | int | `1` |

**Rule:** Only 0 and 1, k is 0 or more.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = '0', k = 0 | 1 | One letter | O(1) |
| Average | s = '001011', k = 1 | 5 | One flip allowed | O(n) |
| Worst | s = '00000000', k = 2 | 5 | All same, the window shrinks often | O(n) |

## Hints and notes

- **Use it when:** longest part with at most k changes
- **Clue words:** at most k flips, longest substring
- **Do not use it when:** flips are unlimited; the answer is the whole length
- **Common mistake:** forgetting the second pattern
- **Remember:** "At most k wrong inside the window"
