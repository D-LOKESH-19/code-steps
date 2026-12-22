---
id: handson-strings-20-sort-elements-by-frequency
title: "Sort Elements by Frequency"
site: handson
level: strings
number: 20
topic: "Frequency and Sorting"
data_structure: "Array and Dictionary"
method: "Count, then sort by count"
time: "O(n log n)"
space: "O(n)"
---

# 20. Sort Elements by Frequency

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

Given an array of integers, sort the elements by their frequency in descending order. Ties: smaller number first.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array and Dictionary |
| Topic | Frequency and Sorting |
| Method | Count, then sort by count |
| Time | O(n log n) |
| Space | O(n) |

## Real-life example

Put the fruit you have the most of at the front.

## Picture

```text
[4,5,6,5,4,3,4]  ->  4 4 4 5 5 3 6
```

## The idea

Count each number, then sort with the rule: bigger count first, then smaller value.

## Code

### Python
```python
def by_frequency(nums):                   # numbers
    count = {}                            # number -> times
    for x in nums:                        # read all
        count[x] = count.get(x, 0) + 1    # count it
    def rule(x):                          # sorting rule
        return (-count[x], x)             # big count first, then small value
    return sorted(nums, key=rule)         # sorted by the rule

print(by_frequency([5]))  # best case
print(by_frequency([4, 5, 6, 5, 4, 3, 4]))  # average case
print(by_frequency([9, 8, 7, 6, 5, 4, 3]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> byFrequency(int[] nums) {          // numbers
        Map<Integer, Integer> count = new HashMap<>();      // number -> times
        List<Integer> list = new ArrayList<>();             // copy to sort
        for (int x : nums) {                                // read all
            count.merge(x, 1, Integer::sum);                // count it
            list.add(x);                                    // keep it
        }                                             // end of this block
        list.sort((a, b) -> count.get(a).equals(count.get(b)) ? Integer.compare(a, b) : count.get(b) - count.get(a)); // sorting rule
        return list;                                        // sorted by the rule
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(byFrequency(new int[]{5})));  // best case
        System.out.println(show(byFrequency(new int[]{4, 5, 6, 5, 4, 3, 4})));  // average case
        System.out.println(show(byFrequency(new int[]{9, 8, 7, 6, 5, 4, 3})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [4,5,6,5,4,3,4]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `count = {}` | number -> times | nums = [4,5,6,5,4,3,4], count = {} |
| 2 | `for x in nums:` | read all | x = 4 |
| 3 | `count[x] = count.get(x, 0) + 1` | count it | count = {"4":1} |
| 4 | `for x in nums:` | read all | x = 5 |
| 5 | `count[x] = count.get(x, 0) + 1` | count it | count = {"4":1,"5":1} |
| 6 | `for x in nums:` | read all | x = 6 |
| 7 | `count[x] = count.get(x, 0) + 1` | count it | count = {"4":1,"5":1,"6":1} |
| 8 | `for x in nums:` | read all | x = 5 |
| 9 | `count[x] = count.get(x, 0) + 1` | count it | count = {"4":1,"5":2,"6":1} |
| 10 | `for x in nums:` | read all | x = 4 |
| 11 | `count[x] = count.get(x, 0) + 1` | count it | count = {"4":2,"5":2,"6":1} |
| 12 | `for x in nums:` | read all | x = 3 |
| 13 | `count[x] = count.get(x, 0) + 1` | count it | count = {"4":2,"5":2,"6":1,"3":1} |
| 14 | `for x in nums:` | read all | x = 4 |
| 15 | `count[x] = count.get(x, 0) + 1` | count it | count = {"4":3,"5":2,"6":1,"3":1} |
| 16 | `for x in nums:` | read all | - |
| 17 | `def rule(x):` | sorting rule | - |
| 18 | `return sorted(nums, key=rule)` | sorted by the rule | - |
| 19 | `return (-count[x], x)` | big count first, then small value | x = 4, count = {"4":3,"5":2,"6":1,"3":1} |
| 20 | `return (-count[x], x)` | big count first, then small value | x = 5 |
| 21 | `return (-count[x], x)` | big count first, then small value | x = 6 |
| 22 | `return (-count[x], x)` | big count first, then small value | x = 5 |
| 23 | `return (-count[x], x)` | big count first, then small value | x = 4 |
| 24 | `return (-count[x], x)` | big count first, then small value | x = 3 |
| 25 | `return (-count[x], x)` | big count first, then small value | x = 4 |

**Answer:** `[4,4,4,5,5,3,6]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `4, 5, 6, 5, 4, 3, 4` |

**Rule:** Any whole numbers.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [5] | [5] | One item | O(1) |
| Average | nums = [4,5,6,5,4,3,4] | [4,4,4,5,5,3,6] | Mixed counts | O(n log n) |
| Worst | nums = [9,8,7,6,5,4,3] | [3,4,5,6,7,8,9] | All appear once, sorted by value | O(n log n) |

## Hints and notes

- **Use it when:** order depends on how often items appear
- **Clue words:** sort by frequency
- **Do not use it when:** you only need the single most common
- **Common mistake:** forgetting the tie rule
- **Remember:** "Count, then sort"
