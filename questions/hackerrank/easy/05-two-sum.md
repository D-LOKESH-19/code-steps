---
id: hackerrank-easy-05-two-sum
title: "Two Sum"
site: hackerrank
level: easy
number: 5
topic: "Hashing"
data_structure: "Array and Dictionary"
method: "Look for the partner already seen"
time: "O(n)"
space: "O(n)"
---

# 5. Two Sum

HackerRank · Easy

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

### 7. enumerate()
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

Find the positions of **two numbers that add up to the target**. Return the two indexes. If none, return an empty list.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array and Dictionary |
| Topic | Hashing |
| Method | Look for the partner already seen |
| Time | O(n) |
| Space | O(n) |

## Real-life example

You have 50 rupees. Which two fruits cost exactly 50 together? For each fruit, you know the price its partner must have.

## Picture

```text
nums = [2, 7, 11, 15], target = 9
see 2  -> need 7, not seen, remember 2
see 7  -> need 2, seen at index 0 -> [0, 1]
```

## The idea

For each number the partner is `target - number`. A dictionary tells us at once if we saw it.

## Code

### Python
```python
def two_sum(nums, target):        # prices and the total we want
    seen = {}                     # number -> its position
    for i, x in enumerate(nums):  # look at each number
        need = target - x         # the partner we need
        if need in seen:          # did we meet the partner before?
            return [seen[need], i]  # yes: give both positions
        seen[x] = i               # no: remember this number
    return []                     # no pair found

print(two_sum([4, 5, 8, 9], 9))  # best case
print(two_sum([2, 11, 7, 15], 9))  # average case
print(two_sum([1, 2, 3, 4], 100))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int[] twoSum(int[] nums, int target) {       // prices and the total we want
        Map<Integer, Integer> seen = new HashMap<>();   // number -> its position
        for (int i = 0; i < nums.length; i++) {         // look at each number
            int need = target - nums[i];                // the partner we need
            if (seen.containsKey(need))                 // did we meet the partner before?
                return new int[]{seen.get(need), i};    // yes: give both positions
            seen.put(nums[i], i);                       // no: remember this number
        }                                             // end of this block
        return new int[]{};                             // no pair found
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(twoSum(new int[]{4, 5, 8, 9}, 9)));  // best case
        System.out.println(show(twoSum(new int[]{2, 11, 7, 15}, 9)));  // average case
        System.out.println(show(twoSum(new int[]{1, 2, 3, 4}, 100)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [2,11,7,15], target = 9

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `seen = {}` | number -> its position | nums = [2,11,7,15], target = 9, seen = {} |
| 2 | `for i, x in enumerate(nums):` | look at each number | i = 0, x = 2 |
| 3 | `need = target - x` | the partner we need | need = 7 |
| 4 | `if need in seen:` | did we meet the partner before? | - |
| 5 | `seen[x] = i` | no: remember this number | seen = {"2":0} |
| 6 | `for i, x in enumerate(nums):` | look at each number | i = 1, x = 11 |
| 7 | `need = target - x` | the partner we need | need = -2 |
| 8 | `if need in seen:` | did we meet the partner before? | - |
| 9 | `seen[x] = i` | no: remember this number | seen = {"2":0,"11":1} |
| 10 | `for i, x in enumerate(nums):` | look at each number | i = 2, x = 7 |
| 11 | `need = target - x` | the partner we need | need = 2 |
| 12 | `if need in seen:` | did we meet the partner before? | - |
| 13 | `return [seen[need], i]` | yes: give both positions | - |

**Answer:** `[0,2]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `2, 11, 7, 15` |
| target | int | `9` |

**Rule:** Any values of the shown type.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [4,5,8,9], target = 9 | [0,1] | Pair is in the first two numbers | O(1) |
| Average | nums = [2,11,7,15], target = 9 | [0,2] | Pair found in the middle | O(n) |
| Worst | nums = [1,2,3,4], target = 100 | [] | No pair, we read everything | O(n) |

## Hints and notes

- **Use it when:** you need a pair with a given sum in an unsorted list
- **Clue words:** two numbers, add up to target, pair
- **Do not use it when:** the list is sorted; two pointers then use O(1) memory
- **Common mistake:** using the same element twice
- **Remember:** "Search for the partner, not the pair"
