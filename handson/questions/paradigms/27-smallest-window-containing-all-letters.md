---
id: handson-paradigms-27-smallest-window-containing-all-letters
title: "Smallest Window Containing All Letters"
site: handson
level: paradigms
number: 27
topic: "Sliding window"
data_structure: "Two strings and Dictionary"
method: "Grow, then shrink"
time: "O(n)"
space: "O(k)"
---

# 27. Smallest Window Containing All Letters

Hands-on · Paradigms · Sheet S.No 24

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

### 7. while loop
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

### 8. Dictionary (HashMap in Java)
- **What:** Stores pairs: key -> value. Like a price list: mango -> 80.
- **Why:** To find a value very fast by its key, in O(1) on average.

**Python**
```python
d = {}
d['mango'] = 80         # save
print('mango' in d)     # True
d.get('kiwi', 0)        # 0 if missing
```
**Java**
```java
Map<String, Integer> d = new HashMap<>();
d.put("mango", 80);               // save
d.containsKey("mango");           // true
d.getOrDefault("kiwi", 0);        // 0 if missing
```

### 9. enumerate()
- **What:** Gives the position and the value together.
- **Why:** So we do not need a separate counter.

**Python**
```python
for i, x in enumerate(['a', 'b']):  # (0,'a') then (1,'b')
    print(i, x)
```
**Java**
```java
String[] f = {"a", "b"};
for (int i = 0; i < f.length; i++) {   // i is position
    System.out.println(i + f[i]);       // f[i] is value
}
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

Given two strings s and t, find the smallest substring of s that contains all characters of t.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Two strings and Dictionary |
| Topic | Sliding window |
| Method | Grow, then shrink |
| Time | O(n) |
| Space | O(k) |

## Real-life example

Find the shortest stretch of a fruit line that has everything on your shopping list.

## Picture

```text
s = ADOBECODEBANC , t = ABC
answer: BANC
```

## The idea

Move the right edge until everything is inside, then move the left edge while it still is.

## Code

### Python
```python
def min_window(s, t):                        # text and needed letters
    need = {}                                # letter -> still needed
    for c in t:                              # count what we need
        need[c] = need.get(c, 0) + 1         # add one
    missing = len(t)                         # letters still missing
    left, best = 0, ""                       # window start and best answer
    for right, c in enumerate(s):            # grow the window
        if need.get(c, 0) > 0:               # a needed letter
            missing -= 1                     # one less missing
        need[c] = need.get(c, 0) - 1         # use it
        while missing == 0:                  # everything is inside
            if best == "" or right - left + 1 < len(best):  # shorter window
                best = s[left:right + 1]     # remember it
            need[s[left]] += 1               # give back the left letter
            if need[s[left]] > 0:            # now it is missing
                missing += 1                 # window is incomplete
            left += 1                        # shrink
    return best                              # smallest window

print(min_window('a', 'a'))  # best case
print(min_window('ADOBECODEBANC', 'ABC'))  # average case
print(min_window('aaaaaaaa', 'b'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String minWindow(String s, String t) {               // text and needed letters
        Map<Character, Integer> need = new HashMap<>();         // letter -> still needed
        for (char c : t.toCharArray()) need.merge(c, 1, Integer::sum); // count what we need
        int missing = t.length(), left = 0;                     // missing letters and start
        String best = "";                                       // best answer
        for (int right = 0; right < s.length(); right++) {      // grow the window
            char c = s.charAt(right);                           // new letter
            if (need.getOrDefault(c, 0) > 0) missing--;         // one less missing
            need.merge(c, -1, Integer::sum);                    // use it
            while (missing == 0) {                              // everything is inside
                if (best.isEmpty() || right - left + 1 < best.length()) best = s.substring(left, right + 1); // remember it
                char out = s.charAt(left);                      // leaving letter
                need.merge(out, 1, Integer::sum);               // give it back
                if (need.get(out) > 0) missing++;               // window is incomplete
                left++;                                         // shrink
            }                                         // end of this block
        }                                             // end of this block
        return best;                                            // smallest window
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(minWindow("a", "a")));  // best case
        System.out.println(show(minWindow("ADOBECODEBANC", "ABC")));  // average case
        System.out.println(show(minWindow("aaaaaaaa", "b")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = 'ADOBECODEBANC', t = 'ABC'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `need = {}` | letter -> still needed | s = 'ADOBECODEBANC', t = 'ABC', need = {} |
| 2 | `for c in t:` | count what we need | c = 'A' |
| 3 | `need[c] = need.get(c, 0) + 1` | add one | need = {"A":1} |
| 4 | `for c in t:` | count what we need | c = 'B' |
| 5 | `need[c] = need.get(c, 0) + 1` | add one | need = {"A":1,"B":1} |
| 6 | `for c in t:` | count what we need | c = 'C' |
| 7 | `need[c] = need.get(c, 0) + 1` | add one | need = {"A":1,"B":1,"C":1} |
| 8 | `for c in t:` | count what we need | - |
| 9 | `missing = len(t)` | letters still missing | missing = 3 |
| 10 | `left, best = 0, ""` | window start and best answer | left = 0, best = '' |
| 11 | `for right, c in enumerate(s):` | grow the window | c = 'A', right = 0 |
| 12 | `if need.get(c, 0) > 0:` | a needed letter | - |
| 13 | `missing -= 1` | one less missing | missing = 2 |
| 14 | `need[c] = need.get(c, 0) - 1` | use it | need = {"A":0,"B":1,"C":1} |
| 15 | `while missing == 0:` | everything is inside | - |
| 16 | `for right, c in enumerate(s):` | grow the window | c = 'D', right = 1 |
| 17 | `if need.get(c, 0) > 0:` | a needed letter | - |
| 18 | `need[c] = need.get(c, 0) - 1` | use it | need = {"A":0,"B":1,"C":1,"D":-1} |
| 19 | `while missing == 0:` | everything is inside | - |
| 20 | `for right, c in enumerate(s):` | grow the window | c = 'O', right = 2 |
| 21 | `if need.get(c, 0) > 0:` | a needed letter | - |
| 22 | `need[c] = need.get(c, 0) - 1` | use it | need = {"A":0,"B":1,"C":1,"D":-1,"O":-1} |
| 23 | `while missing == 0:` | everything is inside | - |
| 24 | `for right, c in enumerate(s):` | grow the window | c = 'B', right = 3 |
| 25 | `if need.get(c, 0) > 0:` | a needed letter | - |
| 26 | `missing -= 1` | one less missing | missing = 1 |
| 27 | `need[c] = need.get(c, 0) - 1` | use it | need = {"A":0,"B":0,"C":1,"D":-1,"O":-1} |
| 28 | `while missing == 0:` | everything is inside | - |
| 29 | `for right, c in enumerate(s):` | grow the window | c = 'E', right = 4 |
| 30 | `if need.get(c, 0) > 0:` | a needed letter | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `"BANC"`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `ADOBECODEBANC` |
| t | str | `ABC` |

**Rule:** Two texts.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = 'a', t = 'a' | "a" | One letter | O(1) |
| Average | s = 'ADOBECODEBANC', t = 'ABC' | "BANC" | Classic case | O(n) |
| Worst | s = 'aaaaaaaa', t = 'b' | "" | Never found | O(n) |

## Hints and notes

- **Use it when:** you need the shortest part that has everything
- **Clue words:** smallest substring containing
- **Do not use it when:** letters must be in order
- **Common mistake:** forgetting repeated letters in t
- **Remember:** "Grow till valid, shrink till not"
