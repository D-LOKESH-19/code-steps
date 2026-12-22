---
id: handson-paradigms-29-find-all-anagram-start-positions
title: "Find All Anagram Start Positions"
site: handson
level: paradigms
number: 29
topic: "Sliding window"
data_structure: "Two strings and Dictionary"
method: "Fixed window of counts"
time: "O(n)"
space: "O(k)"
---

# 29. Find All Anagram Start Positions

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

### 7. Add to / remove from the end of a list
- **What:** `append` adds at the end. `pop` removes the last one and gives it to you.
- **Why:** To grow or shrink a list while working.

**Python**
```python
a = [1]
a.append(2)             # [1, 2]
a.pop()                 # gives 2, list is [1]
```
**Java**
```java
List<Integer> a = new ArrayList<>();  // a growable array
a.add(1);                             // add at the end
a.remove(a.size() - 1);               // remove the last one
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

## The question

Given a string s and a pattern p, return all starting indices of p's anagrams in s.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Two strings and Dictionary |
| Topic | Sliding window |
| Method | Fixed window of counts |
| Time | O(n) |
| Space | O(k) |

## Real-life example

Look through a fruit line with a fixed size frame for the same mix of fruits.

## Picture

```text
s = cbaebabacd , p = abc  ->  [0, 6]
```

## The idea

Keep the counts of the current window of size len(p) and compare with the counts of p.

## Code

### Python
```python
def anagram_starts(s, p):                     # text and pattern
    want, have, out = {}, {}, []              # counts and answers
    for c in p:                               # count pattern
        want[c] = want.get(c, 0) + 1          # add one
    for i, c in enumerate(s):                 # slide over text
        have[c] = have.get(c, 0) + 1          # letter enters
        if i >= len(p):                       # window too big
            old = s[i - len(p)]               # letter leaving
            have[old] -= 1                    # remove it
            if have[old] == 0:                # none left
                del have[old]                 # delete the key
        if have == want:                      # same letters
            out.append(i - len(p) + 1)        # save start
    return out                                # all starts

print(anagram_starts('ab', 'abc'))  # best case
print(anagram_starts('cbaebabacd', 'abc'))  # average case
print(anagram_starts('aaaaaaaa', 'aa'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> anagramStarts(String s, String p) {       // text and pattern
        Map<Character, Integer> want = new HashMap<>(), have = new HashMap<>(); // counts
        List<Integer> out = new ArrayList<>();                     // answers
        for (char c : p.toCharArray()) want.merge(c, 1, Integer::sum); // count pattern
        for (int i = 0; i < s.length(); i++) {                     // slide over text
            have.merge(s.charAt(i), 1, Integer::sum);              // letter enters
            if (i >= p.length()) {                                 // window too big
                char old = s.charAt(i - p.length());               // letter leaving
                have.merge(old, -1, Integer::sum);                 // remove it
                if (have.get(old) == 0) have.remove(old);          // delete the key
            }                                         // end of this block
            if (have.equals(want)) out.add(i - p.length() + 1);    // save start
        }                                             // end of this block
        return out;                                                // all starts
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(anagramStarts("ab", "abc")));  // best case
        System.out.println(show(anagramStarts("cbaebabacd", "abc")));  // average case
        System.out.println(show(anagramStarts("aaaaaaaa", "aa")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = 'cbaebabacd', p = 'abc'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `want, have, out = {}, {}, []` | counts and answers | s = 'cbaebabacd', p = 'abc', want = {}, have = {} |
| 2 | `for c in p:` | count pattern | c = 'a' |
| 3 | `want[c] = want.get(c, 0) + 1` | add one | want = {"a":1} |
| 4 | `for c in p:` | count pattern | c = 'b' |
| 5 | `want[c] = want.get(c, 0) + 1` | add one | want = {"a":1,"b":1} |
| 6 | `for c in p:` | count pattern | c = 'c' |
| 7 | `want[c] = want.get(c, 0) + 1` | add one | want = {"a":1,"b":1,"c":1} |
| 8 | `for c in p:` | count pattern | - |
| 9 | `for i, c in enumerate(s):` | slide over text | i = 0 |
| 10 | `have[c] = have.get(c, 0) + 1` | letter enters | have = {"c":1} |
| 11 | `if i >= len(p):` | window too big | - |
| 12 | `if have == want:` | same letters | - |
| 13 | `for i, c in enumerate(s):` | slide over text | c = 'b', i = 1 |
| 14 | `have[c] = have.get(c, 0) + 1` | letter enters | have = {"c":1,"b":1} |
| 15 | `if i >= len(p):` | window too big | - |
| 16 | `if have == want:` | same letters | - |
| 17 | `for i, c in enumerate(s):` | slide over text | c = 'a', i = 2 |
| 18 | `have[c] = have.get(c, 0) + 1` | letter enters | have = {"c":1,"b":1,"a":1} |
| 19 | `if i >= len(p):` | window too big | - |
| 20 | `if have == want:` | same letters | - |
| 21 | `out.append(i - len(p) + 1)` | save start | out = [0] |
| 22 | `for i, c in enumerate(s):` | slide over text | c = 'e', i = 3 |
| 23 | `have[c] = have.get(c, 0) + 1` | letter enters | have = {"c":1,"b":1,"a":1,"e":1} |
| 24 | `if i >= len(p):` | window too big | - |
| 25 | `old = s[i - len(p)]` | letter leaving | old = 'c' |
| 26 | `have[old] -= 1` | remove it | have = {"c":0,"b":1,"a":1,"e":1} |
| 27 | `if have[old] == 0:` | none left | - |
| 28 | `del have[old]` | delete the key | have = {"b":1,"a":1,"e":1} |
| 29 | `if have == want:` | same letters | - |
| 30 | `for i, c in enumerate(s):` | slide over text | c = 'b', i = 4 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[0,6]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `cbaebabacd` |
| p | str | `abc` |

**Rule:** Pattern has at least one letter.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = 'ab', p = 'abc' | [] | Pattern longer than text | O(n) |
| Average | s = 'cbaebabacd', p = 'abc' | [0,6] | Two places | O(n) |
| Worst | s = 'aaaaaaaa', p = 'aa' | [0,1,2,3,4,5,6] | Every place matches | O(n) |

## Hints and notes

- **Use it when:** you look for any order of a pattern
- **Clue words:** all anagrams, start indices
- **Do not use it when:** the order must be exact
- **Common mistake:** leaving zero counts in the map
- **Remember:** "Fixed frame, compare counts"
