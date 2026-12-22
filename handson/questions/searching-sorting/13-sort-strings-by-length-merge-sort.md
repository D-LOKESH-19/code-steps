---
id: handson-searching-sorting-13-sort-strings-by-length-merge-sort
title: "Sort Strings by Length (Merge Sort)"
site: handson
level: searching-sorting
number: 13
topic: "Sorting"
data_structure: "List of strings"
method: "Merge sort"
time: "O(n log n)"
space: "O(n)"
---

# 13. Sort Strings by Length (Merge Sort)

Hands-on · Searching Sorting · Sheet S.No 14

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

### 8. Recursion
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

Given a list of strings, sort them by their length using an efficient sorting technique.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | List of strings |
| Topic | Sorting |
| Method | Merge sort |
| Time | O(n log n) |
| Space | O(n) |

## Real-life example

Line up vegetables from shortest name to longest name.

## Picture

```text
[banana, fig, apple, kiwi]
split -> sort halves -> merge
result: fig kiwi apple banana
```

## The idea

Split into halves, sort each, then merge by taking the shorter word first. Equal lengths keep their order.

## Code

### Python
```python
def by_length(words):                        # list of words
    if len(words) <= 1:                      # already sorted
        return words                         # nothing to do
    mid = len(words) // 2                    # middle
    left = by_length(words[:mid])            # sort left half
    right = by_length(words[mid:])           # sort right half
    out, i, j = [], 0, 0                     # merged list and pointers
    while i < len(left) and j < len(right):  # both have words
        if len(left[i]) <= len(right[j]):    # left is shorter or equal
            out.append(left[i])              # take from left
            i += 1                           # move left pointer
        else:                                # right is shorter
            out.append(right[j])             # take from right
            j += 1                           # move right pointer
    return out + left[i:] + right[j:]        # add what remains

print(by_length(['fig']))  # best case
print(by_length(['banana', 'fig', 'apple', 'kiwi']))  # average case
print(by_length(['watermelon', 'pineapple', 'papaya', 'grape', 'pear', 'fig']))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String[] byLength(String[] words) {                // list of words
        if (words.length <= 1) return words;                  // already sorted
        int mid = words.length / 2;                           // middle
        String[] left = byLength(Arrays.copyOfRange(words, 0, mid)); // sort left half
        String[] right = byLength(Arrays.copyOfRange(words, mid, words.length)); // sort right half
        String[] out = new String[words.length];              // merged list
        int i = 0, j = 0, k = 0;                              // pointers
        while (i < left.length && j < right.length)           // both have words
            out[k++] = left[i].length() <= right[j].length() ? left[i++] : right[j++]; // take the shorter
        while (i < left.length) out[k++] = left[i++];         // add left remainder
        while (j < right.length) out[k++] = right[j++];       // add right remainder
        return out;                                           // sorted words
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(byLength(new String[]{"fig"})));  // best case
        System.out.println(show(byLength(new String[]{"banana", "fig", "apple", "kiwi"})));  // average case
        System.out.println(show(byLength(new String[]{"watermelon", "pineapple", "papaya", "grape", "pear", "fig"})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): words = ["banana","fig","apple","kiwi"]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `if len(words) <= 1:` | already sorted | words = ["banana","fig","apple","kiwi"] |
| 2 | `mid = len(words) // 2` | middle | mid = 2 |
| 3 | `left = by_length(words[:mid])` | sort left half | left = ["fig","banana"] |
| 4 | `if len(words) <= 1:` | already sorted | words = ["banana","fig"] |
| 5 | `mid = len(words) // 2` | middle | mid = 1 |
| 6 | `left = by_length(words[:mid])` | sort left half | left = ["banana"] |
| 7 | `if len(words) <= 1:` | already sorted | words = ["banana"] |
| 8 | `return words` | nothing to do | - |
| 9 | `right = by_length(words[mid:])` | sort right half | words = ["banana","fig"], mid = 1, left = ["banana"], right = ["fig"] |
| 10 | `if len(words) <= 1:` | already sorted | words = ["fig"] |
| 11 | `return words` | nothing to do | - |
| 12 | `out, i, j = [], 0, 0` | merged list and pointers | words = ["banana","fig"], mid = 1, left = ["banana"], right = ["fig"] |
| 13 | `while i < len(left) and j < len(right):` | both have words | - |
| 14 | `if len(left[i]) <= len(right[j]):` | left is shorter or equal | - |
| 15 | `out.append(right[j])` | take from right | out = ["fig"] |
| 16 | `j += 1` | move right pointer | j = 1 |
| 17 | `while i < len(left) and j < len(right):` | both have words | - |
| 18 | `return out + left[i:] + right[j:]` | add what remains | - |
| 19 | `right = by_length(words[mid:])` | sort right half | words = ["banana","fig","apple","kiwi"], mid = 2, left = ["fig","banana"], right = ["kiwi","apple"] |
| 20 | `if len(words) <= 1:` | already sorted | words = ["apple","kiwi"] |
| 21 | `mid = len(words) // 2` | middle | mid = 1 |
| 22 | `left = by_length(words[:mid])` | sort left half | left = ["apple"] |
| 23 | `if len(words) <= 1:` | already sorted | words = ["apple"] |
| 24 | `return words` | nothing to do | - |
| 25 | `right = by_length(words[mid:])` | sort right half | words = ["apple","kiwi"], mid = 1, left = ["apple"], right = ["kiwi"] |
| 26 | `if len(words) <= 1:` | already sorted | words = ["kiwi"] |
| 27 | `return words` | nothing to do | - |
| 28 | `out, i, j = [], 0, 0` | merged list and pointers | words = ["apple","kiwi"], mid = 1, left = ["apple"], right = ["kiwi"] |
| 29 | `while i < len(left) and j < len(right):` | both have words | - |
| 30 | `if len(left[i]) <= len(right[j]):` | left is shorter or equal | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `["fig","kiwi","apple","banana"]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| words | str[] | `banana, fig, apple, kiwi` |

**Rule:** Words separated by commas.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | words = ["fig"] | ["fig"] | One word | O(1) |
| Average | words = ["banana","fig","apple","kiwi"] | ["fig","kiwi","apple","banana"] | Mixed lengths | O(n log n) |
| Worst | words = ["watermelon","pineapple","papaya","g... | ["fig","pear","grape","papaya","pineapple","watermelon"] | Fully reversed | O(n log n) |

## Hints and notes

- **Use it when:** you must sort by your own rule
- **Clue words:** sort by length, custom order
- **Do not use it when:** built-in sorted with key=len is allowed
- **Common mistake:** losing the order of equal lengths
- **Remember:** "Split, sort, merge"
