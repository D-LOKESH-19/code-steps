---
id: hackerrank-medium-14-top-k-frequent-events-with-order-preservation
title: "Top K Frequent Events with Order Preservation"
site: hackerrank
level: medium
number: 14
topic: "Hashing and Sorting"
data_structure: "Text list and Dictionary"
method: "Count, then stable sort"
time: "O(n + u log u)"
space: "O(u)"
---

# 14. Top K Frequent Events with Order Preservation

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

### 4. for loop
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

### 5. Dictionary (HashMap in Java)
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

### 6. Sorting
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

## The question

Return the k most frequent events, most frequent first. If two have the same count, the one that **appeared first** comes first.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text list and Dictionary |
| Topic | Hashing and Sorting |
| Method | Count, then stable sort |
| Time | O(n + u log u) |
| Space | O(u) |

## Real-life example

Which fruits sold the most today? On a tie, the fruit sold first is listed first.

## Picture

```text
kiwi apple kiwi fig apple kiwi
kiwi:3  apple:2  fig:1     top 2 -> kiwi, apple
```

## The idea

Count with a dictionary that remembers insertion order, then sort by count only. A stable sort keeps first-seen order for ties.

## Code

### Python
```python
def top_k(events, k):                  # event names and how many to return
    count = {}                         # name -> times, in first-seen order
    for e in events:                   # read each event
        count[e] = count.get(e, 0) + 1 # add one
    names = sorted(count, key=lambda e: -count[e])  # biggest count first, ties stay
    return names[:k]                   # first k names

print(top_k(['a'], 1))  # best case
print(top_k(['kiwi', 'apple', 'kiwi', 'fig', 'apple', 'kiwi'], 2))  # average case
print(top_k(['a', 'b', 'c', 'd', 'e'], 3))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<String> topK(String[] events, int k) {          // event names and how many to return
        Map<String, Integer> count = new LinkedHashMap<>();     // name -> times, in first-seen order
        for (String e : events) count.merge(e, 1, Integer::sum); // add one
        List<String> names = new ArrayList<>(count.keySet());   // names in first-seen order
        names.sort((a, b) -> count.get(b) - count.get(a));      // biggest count first, ties stay
        return names.subList(0, Math.min(k, names.size()));     // first k names
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(topK(new String[]{"a"}, 1)));  // best case
        System.out.println(show(topK(new String[]{"kiwi", "apple", "kiwi", "fig", "apple", "kiwi"}, 2)));  // average case
        System.out.println(show(topK(new String[]{"a", "b", "c", "d", "e"}, 3)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): events = ["kiwi","apple","kiwi","fig","apple",..., k = 2

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `count = {}` | name -> times, in first-seen order | events = ["kiwi","apple","kiwi","fig","apple",..., k = 2, count = {} |
| 2 | `for e in events:` | read each event | e = 'kiwi' |
| 3 | `count[e] = count.get(e, 0) + 1` | add one | count = {"kiwi":1} |
| 4 | `for e in events:` | read each event | e = 'apple' |
| 5 | `count[e] = count.get(e, 0) + 1` | add one | count = {"kiwi":1,"apple":1} |
| 6 | `for e in events:` | read each event | e = 'kiwi' |
| 7 | `count[e] = count.get(e, 0) + 1` | add one | count = {"kiwi":2,"apple":1} |
| 8 | `for e in events:` | read each event | e = 'fig' |
| 9 | `count[e] = count.get(e, 0) + 1` | add one | count = {"kiwi":2,"apple":1,"fig":1} |
| 10 | `for e in events:` | read each event | e = 'apple' |
| 11 | `count[e] = count.get(e, 0) + 1` | add one | count = {"kiwi":2,"apple":2,"fig":1} |
| 12 | `for e in events:` | read each event | e = 'kiwi' |
| 13 | `count[e] = count.get(e, 0) + 1` | add one | count = {"kiwi":3,"apple":2,"fig":1} |
| 14 | `for e in events:` | read each event | - |
| 15 | `names = sorted(count, key=lambda e: -count[e])` | biggest count first, ties stay | names = ["kiwi","apple","fig"] |
| 16 | `return names[:k]` | first k names | - |

**Answer:** `["kiwi","apple"]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| events | str[] | `kiwi, apple, kiwi, fig, apple, kiwi` |
| k | int | `2` |

**Rule:** At least one event, k is 1 or more.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | events = ["a"], k = 1 | ["a"] | One event | O(1) |
| Average | events = ["kiwi","apple","kiwi","fig","apple",..., k = 2 | ["kiwi","apple"] | Clear winners | O(n + u log u) |
| Worst | events = ["a","b","c","d","e"], k = 3 | ["a","b","c"] | All different, order decides | O(n log n) |

## Hints and notes

- **Use it when:** you need the most common items
- **Clue words:** top k, frequent, leaderboard
- **Do not use it when:** data is a huge live stream with little memory
- **Common mistake:** using HashMap in Java, which loses order
- **Remember:** "Count first, sort after"
