---
id: handson-strings-19-check-anagrams-with-frequency-maps
title: "Check Anagrams with Frequency Maps"
site: handson
level: strings
number: 19
topic: "Frequency counting"
data_structure: "Two strings and Dictionary"
method: "Count up, then count down"
time: "O(n)"
space: "O(k)"
---

# 19. Check Anagrams with Frequency Maps

Hands-on · Strings · Sheet S.No 19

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

### 7. Dictionary (HashMap in Java)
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

## The question

Check if two strings are anagrams by comparing their character frequency maps.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Two strings and Dictionary |
| Topic | Frequency counting |
| Method | Count up, then count down |
| Time | O(n) |
| Space | O(k) |

## Real-life example

Two fruit bags are the same if each fruit appears the same number of times.

## Picture

```text
listen -> l1 i1 s1 t1 e1 n1
silent -> s1 i1 l1 e1 n1 t1   same
```

## The idea

Count letters of the first word, then take them away using the second.

## Code

### Python
```python
def is_anagram(a, b):                     # two words
    if len(a) != len(b):                  # different sizes
        return False                      # cannot be anagrams
    count = {}                            # letter -> count
    for c in a:                           # first word
        count[c] = count.get(c, 0) + 1    # count up
    for c in b:                           # second word
        if count.get(c, 0) == 0:          # letter not available
            return False                  # not anagrams
        count[c] -= 1                     # use it
    return True                           # everything matched

print(is_anagram('a', 'ab'))  # best case
print(is_anagram('listen', 'silent'))  # average case
print(is_anagram('aaaaab', 'aaaaaa'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean isAnagram(String a, String b) {         // two words
        if (a.length() != b.length()) return false;        // cannot be anagrams
        Map<Character, Integer> count = new HashMap<>();   // letter -> count
        for (char c : a.toCharArray()) count.merge(c, 1, Integer::sum); // count up
        for (char c : b.toCharArray()) {                   // second word
            if (count.getOrDefault(c, 0) == 0) return false; // not anagrams
            count.merge(c, -1, Integer::sum);              // use it
        }                                             // end of this block
        return true;                                       // everything matched
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(isAnagram("a", "ab")));  // best case
        System.out.println(show(isAnagram("listen", "silent")));  // average case
        System.out.println(show(isAnagram("aaaaab", "aaaaaa")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): a = 'listen', b = 'silent'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `if len(a) != len(b):` | different sizes | a = 'listen', b = 'silent' |
| 2 | `count = {}` | letter -> count | count = {} |
| 3 | `for c in a:` | first word | c = 'l' |
| 4 | `count[c] = count.get(c, 0) + 1` | count up | count = {"l":1} |
| 5 | `for c in a:` | first word | c = 'i' |
| 6 | `count[c] = count.get(c, 0) + 1` | count up | count = {"l":1,"i":1} |
| 7 | `for c in a:` | first word | c = 's' |
| 8 | `count[c] = count.get(c, 0) + 1` | count up | count = {"l":1,"i":1,"s":1} |
| 9 | `for c in a:` | first word | c = 't' |
| 10 | `count[c] = count.get(c, 0) + 1` | count up | count = {"l":1,"i":1,"s":1,"t":1} |
| 11 | `for c in a:` | first word | c = 'e' |
| 12 | `count[c] = count.get(c, 0) + 1` | count up | count = {"l":1,"i":1,"s":1,"t":1,"e":1} |
| 13 | `for c in a:` | first word | c = 'n' |
| 14 | `count[c] = count.get(c, 0) + 1` | count up | count = {"l":1,"i":1,"s":1,"t":1,"e":1,"n":1} |
| 15 | `for c in a:` | first word | - |
| 16 | `for c in b:` | second word | c = 's' |
| 17 | `if count.get(c, 0) == 0:` | letter not available | - |
| 18 | `count[c] -= 1` | use it | count = {"l":1,"i":1,"s":0,"t":1,"e":1,"n":1} |
| 19 | `for c in b:` | second word | c = 'i' |
| 20 | `if count.get(c, 0) == 0:` | letter not available | - |
| 21 | `count[c] -= 1` | use it | count = {"l":1,"i":0,"s":0,"t":1,"e":1,"n":1} |
| 22 | `for c in b:` | second word | c = 'l' |
| 23 | `if count.get(c, 0) == 0:` | letter not available | - |
| 24 | `count[c] -= 1` | use it | count = {"l":0,"i":0,"s":0,"t":1,"e":1,"n":1} |
| 25 | `for c in b:` | second word | c = 'e' |
| 26 | `if count.get(c, 0) == 0:` | letter not available | - |
| 27 | `count[c] -= 1` | use it | count = {"l":0,"i":0,"s":0,"t":1,"e":0,"n":1} |
| 28 | `for c in b:` | second word | c = 'n' |
| 29 | `if count.get(c, 0) == 0:` | letter not available | - |
| 30 | `count[c] -= 1` | use it | count = {"l":0,"i":0,"s":0,"t":1,"e":0,"n":0} |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| a | str | `listen` |
| b | str | `silent` |

**Rule:** Two words.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | a = 'a', b = 'ab' | false | Lengths differ | O(1) |
| Average | a = 'listen', b = 'silent' | true | Anagrams | O(n) |
| Worst | a = 'aaaaab', b = 'aaaaaa' | false | Fails only at the last letter | O(n) |

## Hints and notes

- **Use it when:** order does not matter but counts do
- **Clue words:** anagram, same letters
- **Do not use it when:** order matters
- **Common mistake:** using only a set, which ignores counts
- **Remember:** "Same letters, same counts"
