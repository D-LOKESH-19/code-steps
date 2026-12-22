---
id: handson-strings-22-find-product-ids-that-repeat
title: "Find Product IDs that Repeat"
site: handson
level: strings
number: 22
topic: "Frequency counting"
data_structure: "Array and Dictionary"
method: "Count, keep those above 1"
time: "O(n)"
space: "O(n)"
---

# 22. Find Product IDs that Repeat

Hands-on · Strings · Sheet S.No 20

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

## The question

Given a list of product IDs, use frequency counting to find which IDs appear more than once.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array and Dictionary |
| Topic | Frequency counting |
| Method | Count, keep those above 1 |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Which roll numbers got written twice in the register?

## Picture

```text
[101,102,101,103,102,101] -> [101,102]
```

## The idea

Count all, then keep IDs with count above 1.

## Code

### Python
```python
def repeated(ids):                        # product ids
    count = {}                            # id -> times
    for x in ids:                         # read all
        count[x] = count.get(x, 0) + 1    # count it
    return [x for x in count if count[x] > 1]  # ids seen twice or more

print(repeated([7]))  # best case
print(repeated([101, 102, 101, 103, 102, 101]))  # average case
print(repeated([1, 2, 3, 4, 5, 6]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> repeated(int[] ids) {                 // product ids
        Map<Integer, Integer> count = new LinkedHashMap<>();   // id -> times
        for (int x : ids) count.merge(x, 1, Integer::sum);     // count it
        List<Integer> out = new ArrayList<>();                 // answer
        for (int x : count.keySet()) if (count.get(x) > 1) out.add(x); // seen twice or more
        return out;                                            // give the ids
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(repeated(new int[]{7})));  // best case
        System.out.println(show(repeated(new int[]{101, 102, 101, 103, 102, 101})));  // average case
        System.out.println(show(repeated(new int[]{1, 2, 3, 4, 5, 6})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): ids = [101,102,101,103,102,101]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `count = {}` | id -> times | ids = [101,102,101,103,102,101], count = {} |
| 2 | `for x in ids:` | read all | x = 101 |
| 3 | `count[x] = count.get(x, 0) + 1` | count it | count = {"101":1} |
| 4 | `for x in ids:` | read all | x = 102 |
| 5 | `count[x] = count.get(x, 0) + 1` | count it | count = {"101":1,"102":1} |
| 6 | `for x in ids:` | read all | x = 101 |
| 7 | `count[x] = count.get(x, 0) + 1` | count it | count = {"101":2,"102":1} |
| 8 | `for x in ids:` | read all | x = 103 |
| 9 | `count[x] = count.get(x, 0) + 1` | count it | count = {"101":2,"102":1,"103":1} |
| 10 | `for x in ids:` | read all | x = 102 |
| 11 | `count[x] = count.get(x, 0) + 1` | count it | count = {"101":2,"102":2,"103":1} |
| 12 | `for x in ids:` | read all | x = 101 |
| 13 | `count[x] = count.get(x, 0) + 1` | count it | count = {"101":3,"102":2,"103":1} |
| 14 | `for x in ids:` | read all | - |
| 15 | `return [x for x in count if count[x] > 1]` | ids seen twice or more | - |
| 16 | `return [x for x in count if count[x] > 1]` | ids seen twice or more | x = 102 |
| 17 | `return [x for x in count if count[x] > 1]` | ids seen twice or more | x = 103 |
| 18 | `return [x for x in count if count[x] > 1]` | ids seen twice or more | x = 101 |

**Answer:** `[101,102]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| ids | int[] | `101, 102, 101, 103, 102, 101` |

**Rule:** Any whole numbers.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | ids = [7] | [] | One id | O(1) |
| Average | ids = [101,102,101,103,102,101] | [101,102] | Two repeat | O(n) |
| Worst | ids = [1,2,3,4,5,6] | [] | None repeat, the map holds all | O(n) |

## Hints and notes

- **Use it when:** you must find duplicates
- **Clue words:** appear more than once
- **Do not use it when:** memory must be O(1); sort first
- **Common mistake:** adding the same id twice to the answer
- **Remember:** "Count above one"
