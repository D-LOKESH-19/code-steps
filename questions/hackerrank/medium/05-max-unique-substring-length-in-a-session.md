---
id: hackerrank-medium-05-max-unique-substring-length-in-a-session
title: "Max Unique Substring Length in a Session"
site: hackerrank
level: medium
number: 5
topic: "Sliding window"
data_structure: "Text and Dictionary"
method: "Move left edge past the repeat"
time: "O(n)"
space: "O(k)"
---

# 5. Max Unique Substring Length in a Session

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

### 4. if / else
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

### 5. for loop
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

### 6. Dictionary (HashMap in Java)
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

### 8. enumerate()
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

## The question

Find the length of the longest part of the text with **no repeated character**.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text and Dictionary |
| Topic | Sliding window |
| Method | Move left edge past the repeat |
| Time | O(n) |
| Space | O(k) |

## Real-life example

Pick fruits in a row into your bag. When a fruit repeats, drop fruits from the start until the old one is out.

## Picture

```text
a b c a b
[a b c]        length 3
  [b c a]      length 3
```

## The idea

Keep a window. Remember where each letter was last seen, and jump the left edge after it.

## Code

### Python
```python
def longest_unique(s):              # the session text
    last = {}                       # letter -> last position
    left = 0                        # start of the window
    best = 0                        # longest window so far
    for right, ch in enumerate(s):  # grow the window
        if ch in last and last[ch] >= left:  # repeat inside window
            left = last[ch] + 1     # jump past the old copy
        last[ch] = right            # remember this position
        best = max(best, right - left + 1)   # update the answer
    return best                     # give the length

print(longest_unique('a'))  # best case
print(longest_unique('abcabcbb'))  # average case
print(longest_unique('abcdefgh'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int longestUnique(String s) {                  // the session text
        Map<Character, Integer> last = new HashMap<>();   // letter -> last position
        int left = 0, best = 0;                           // start of window and best length
        for (int right = 0; right < s.length(); right++) { // grow the window
            char ch = s.charAt(right);                    // current letter
            if (last.containsKey(ch) && last.get(ch) >= left) // repeat inside window
                left = last.get(ch) + 1;                  // jump past the old copy
            last.put(ch, right);                          // remember this position
            best = Math.max(best, right - left + 1);      // update the answer
        }                                             // end of this block
        return best;                                      // give the length
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(longestUnique("a")));  // best case
        System.out.println(show(longestUnique("abcabcbb")));  // average case
        System.out.println(show(longestUnique("abcdefgh")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = 'abcabcbb'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `last = {}` | letter -> last position | s = 'abcabcbb', last = {} |
| 2 | `left = 0` | start of the window | left = 0 |
| 3 | `best = 0` | longest window so far | best = 0 |
| 4 | `for right, ch in enumerate(s):` | grow the window | right = 0, ch = 'a' |
| 5 | `if ch in last and last[ch] >= left:` | repeat inside window | - |
| 6 | `last[ch] = right` | remember this position | last = {"a":0} |
| 7 | `best = max(best, right - left + 1)` | update the answer | best = 1 |
| 8 | `for right, ch in enumerate(s):` | grow the window | right = 1, ch = 'b' |
| 9 | `if ch in last and last[ch] >= left:` | repeat inside window | - |
| 10 | `last[ch] = right` | remember this position | last = {"a":0,"b":1} |
| 11 | `best = max(best, right - left + 1)` | update the answer | best = 2 |
| 12 | `for right, ch in enumerate(s):` | grow the window | right = 2, ch = 'c' |
| 13 | `if ch in last and last[ch] >= left:` | repeat inside window | - |
| 14 | `last[ch] = right` | remember this position | last = {"a":0,"b":1,"c":2} |
| 15 | `best = max(best, right - left + 1)` | update the answer | best = 3 |
| 16 | `for right, ch in enumerate(s):` | grow the window | right = 3, ch = 'a' |
| 17 | `if ch in last and last[ch] >= left:` | repeat inside window | - |
| 18 | `left = last[ch] + 1` | jump past the old copy | left = 1 |
| 19 | `last[ch] = right` | remember this position | last = {"a":3,"b":1,"c":2} |
| 20 | `best = max(best, right - left + 1)` | update the answer | - |
| 21 | `for right, ch in enumerate(s):` | grow the window | right = 4, ch = 'b' |
| 22 | `if ch in last and last[ch] >= left:` | repeat inside window | - |
| 23 | `left = last[ch] + 1` | jump past the old copy | left = 2 |
| 24 | `last[ch] = right` | remember this position | last = {"a":3,"b":4,"c":2} |
| 25 | `best = max(best, right - left + 1)` | update the answer | - |
| 26 | `for right, ch in enumerate(s):` | grow the window | right = 5, ch = 'c' |
| 27 | `if ch in last and last[ch] >= left:` | repeat inside window | - |
| 28 | `left = last[ch] + 1` | jump past the old copy | left = 3 |
| 29 | `last[ch] = right` | remember this position | last = {"a":3,"b":4,"c":5} |
| 30 | `best = max(best, right - left + 1)` | update the answer | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `3`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `abcabcbb` |

**Rule:** Up to 40 characters.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = 'a' | 1 | One letter | O(1) |
| Average | s = 'abcabcbb' | 3 | Some repeats | O(n) |
| Worst | s = 'abcdefgh' | 8 | No repeats, window grows to the end | O(n) |

## Hints and notes

- **Use it when:** you need the longest continuous part with a rule
- **Clue words:** longest substring, without repeating
- **Do not use it when:** the letters need not be next to each other
- **Common mistake:** moving left backwards
- **Remember:** "Grow right, shrink left"
