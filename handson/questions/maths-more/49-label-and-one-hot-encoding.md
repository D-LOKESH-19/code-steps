---
id: handson-maths-more-49-label-and-one-hot-encoding
title: "Label and One-Hot Encoding"
site: handson
level: maths-more
number: 49
topic: "Preprocessing"
data_structure: "List and Dictionary"
method: "Give each category a number"
time: "O(n * k)"
space: "O(n * k)"
---

# 49. Label and One-Hot Encoding

Hands-on · Maths More · Sheet S.No 69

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

### 6. Add to / remove from the end of a list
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

### 8. Set (HashSet in Java)
- **What:** A bag that never keeps the same thing twice.
- **Why:** To check very fast if we saw something before.

**Python**
```python
s = set()
s.add(5)                # put in
print(5 in s)           # True
```
**Java**
```java
Set<Integer> s = new HashSet<>();
s.add(5);              // put in
s.contains(5);         // true
```

### 9. Sorting
- **What:** Arranging items in order, like apples from small to big.
- **Why:** Many problems become easy after sorting. It costs O(n log n).

**Python**
```python
sorted([3, 1, 2])       # new list [1, 2, 3]
a = [3, 1]; a.sort()    # changes a itself
```
**Java**
```java
int[] a = {3, 1, 2};
Arrays.sort(a);        // a is now 1, 2, 3
```

### 10. enumerate()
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

### 11. Text (String)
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

### 12. join() and StringBuilder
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

A dataset has columns like Gender or City. Implement Label Encoding and One-Hot Encoding. Labels follow alphabetical order.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | List and Dictionary |
| Topic | Preprocessing |
| Method | Give each category a number |
| Time | O(n * k) |
| Space | O(n * k) |

## Real-life example

Give each fruit a locker number (label), or a row of switches with one switch on (one-hot).

## Picture

```text
City    label   London? NewYork? Paris? Tokyo?
Paris     1        0       1       0    (example for 3 cities)
```

## The idea

Sort the unique values and number them. One-hot is a list of zeros with a single 1 at that number.

## Code

### Python
```python
def encode(column):                                # one column of text
    names = sorted(set(column))                    # unique values in order
    label = {name: i for i, name in enumerate(names)}  # value -> number
    out = []                                       # one line per row
    for value in column:                           # each row
        hot = [0] * len(names)                     # all switches off
        hot[label[value]] = 1                      # switch one on
        out.append("%s label=%d onehot=%s" % (value, label[value], "".join(map(str, hot))))  # row text
    return out                                     # encoded rows

print(encode(['Male']))  # best case
print(encode(['New York', 'Paris', 'Tokyo', 'Paris']))  # average case
print(encode(['Male', 'Female', 'Female', 'Male', 'Male']))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<String> encode(String[] column) {                 // one column of text
        List<String> names = new ArrayList<>(new TreeSet<>(Arrays.asList(column))); // unique values in order
        List<String> out = new ArrayList<>();                     // one line per row
        for (String value : column) {                             // each row
            int label = names.indexOf(value);                     // value -> number
            StringBuilder hot = new StringBuilder("0".repeat(names.size())); // all switches off
            hot.setCharAt(label, '1');                            // switch one on
            out.add(value + " label=" + label + " onehot=" + hot); // row text
        }                                             // end of this block
        return out;                                               // encoded rows
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(encode(new String[]{"Male"})));  // best case
        System.out.println(show(encode(new String[]{"New York", "Paris", "Tokyo", "Paris"})));  // average case
        System.out.println(show(encode(new String[]{"Male", "Female", "Female", "Male", "Male"})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): column = ["New York","Paris","Tokyo","Paris"]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `names = sorted(set(column))` | unique values in order | column = ["New York","Paris","Tokyo","Paris"], names = ["New York","Paris","Tokyo"] |
| 2 | `label = {name: i for i, name in enumerate(names)}` | value -> number | i = 0, name = 'New York' |
| 3 | `label = {name: i for i, name in enumerate(names)}` | value -> number | i = 1, name = 'Paris' |
| 4 | `label = {name: i for i, name in enumerate(names)}` | value -> number | i = 2, name = 'Tokyo' |
| 5 | `label = {name: i for i, name in enumerate(names)}` | value -> number | label = {"New York":0,"Paris":1,"Tokyo":2} |
| 6 | `out = []` | one line per row | out = [] |
| 7 | `for value in column:` | each row | value = 'New York' |
| 8 | `hot = [0] * len(names)` | all switches off | hot = [0,0,0] |
| 9 | `hot[label[value]] = 1` | switch one on | hot = [1,0,0] |
| 10 | `out.append("%s label=%d onehot=%s" % (value, label[value], "".join(map(str, hot))))` | row text | out = ["New York label=0 onehot=100"] |
| 11 | `for value in column:` | each row | value = 'Paris' |
| 12 | `hot = [0] * len(names)` | all switches off | hot = [0,0,0] |
| 13 | `hot[label[value]] = 1` | switch one on | hot = [0,1,0] |
| 14 | `out.append("%s label=%d onehot=%s" % (value, label[value], "".join(map(str, hot))))` | row text | out = ["New York label=0 onehot=100","Paris... |
| 15 | `for value in column:` | each row | value = 'Tokyo' |
| 16 | `hot = [0] * len(names)` | all switches off | hot = [0,0,0] |
| 17 | `hot[label[value]] = 1` | switch one on | hot = [0,0,1] |
| 18 | `out.append("%s label=%d onehot=%s" % (value, label[value], "".join(map(str, hot))))` | row text | out = ["New York label=0 onehot=100","Paris... |
| 19 | `for value in column:` | each row | value = 'Paris' |
| 20 | `hot = [0] * len(names)` | all switches off | hot = [0,0,0] |
| 21 | `hot[label[value]] = 1` | switch one on | hot = [0,1,0] |
| 22 | `out.append("%s label=%d onehot=%s" % (value, label[value], "".join(map(str, hot))))` | row text | out = ["New York label=0 onehot=100","Paris... |
| 23 | `for value in column:` | each row | - |
| 24 | `return out` | encoded rows | - |

**Answer:** `["New York label=0 onehot=100","Paris label=1 onehot=010","Tokyo label=2 onehot=001","Paris label=1 onehot=010"]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| column | str[] | `New York, Paris, Tokyo, Paris` |

**Rule:** Values separated by commas.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | column = ["Male"] | ["Male label=0 onehot=1"] | One category | O(1) |
| Average | column = ["New York","Paris","Tokyo","Paris"] | ["New York label=0 onehot=100","Paris label=1 onehot=010","Tokyo label=2 onehot=001","Paris label=1 onehot=010"] | Three cities | O(n * k) |
| Worst | column = ["Male","Female","Female","Male","Male"] | ["Male label=1 onehot=01","Female label=0 onehot=10","Female label=0 onehot=10","Male label=1 onehot=01","Male label=1 onehot=01"] | Two categories, more rows | O(n * k) |

## Hints and notes

- **Use it when:** a model needs numbers instead of words
- **Clue words:** label encoding, one-hot
- **Do not use it when:** there are thousands of categories; one-hot gets too wide
- **Common mistake:** treating labels as sizes
- **Remember:** "Label is one number, one-hot is a row"
