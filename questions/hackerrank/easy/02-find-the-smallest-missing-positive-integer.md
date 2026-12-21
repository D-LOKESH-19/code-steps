---
id: hackerrank-easy-02-find-the-smallest-missing-positive-integer
title: "Find the Smallest Missing Positive Integer"
site: hackerrank
level: easy
number: 2
topic: "Searching"
data_structure: "Array and Set"
method: "Put numbers in a set, then count up from 1"
time: "O(n)"
space: "O(n)"
---

# 2. Find the Smallest Missing Positive Integer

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

### 3. while loop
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

### 4. Set (HashSet in Java)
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

## The question

You get a list of whole numbers (can be negative). Find the **smallest positive number (1, 2, 3 ...) that is not in the list**.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array and Set |
| Topic | Searching |
| Method | Put numbers in a set, then count up from 1 |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Fruit boxes are numbered 1, 2, 3, 4. Which is the first number for which you have no box?

## Picture

```text
list: [3, 4, -1, 1]
is 1 there? yes
is 2 there? no   -> answer 2
```

## The idea

A set can answer *is this number there?* very fast. Start from 1 and keep asking until the answer is no.

## Code

### Python
```python
def first_missing(nums):        # nums is the list of numbers
    seen = set(nums)            # put all numbers in a set
    i = 1                       # smallest positive number
    while i in seen:            # while this number is present
        i += 1                  # try the next number
    return i                    # first number that is missing

print(first_missing([5, 6, 7]))  # best case
print(first_missing([3, 4, -1, 1]))  # average case
print(first_missing([1, 2, 3, 4, 5]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int firstMissing(int[] nums) {          // nums is the list of numbers
        Set<Integer> seen = new HashSet<>();       // set for fast checking
        for (int x : nums) seen.add(x);            // put all numbers in a set
        int i = 1;                                 // smallest positive number
        while (seen.contains(i))                   // while this number is present
            i++;                                   // try the next number
        return i;                                  // first number that is missing
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(firstMissing(new int[]{5, 6, 7})));  // best case
        System.out.println(show(firstMissing(new int[]{3, 4, -1, 1})));  // average case
        System.out.println(show(firstMissing(new int[]{1, 2, 3, 4, 5})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [3,4,-1,1]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `seen = set(nums)` | put all numbers in a set | nums = [3,4,-1,1], seen = [-1,1,3,4] |
| 2 | `i = 1` | smallest positive number | i = 1 |
| 3 | `while i in seen:` | while this number is present | - |
| 4 | `i += 1` | try the next number | i = 2 |
| 5 | `while i in seen:` | while this number is present | - |
| 6 | `return i` | first number that is missing | - |

**Answer:** `2`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `3, 4, -1, 1` |

**Rule:** Any values of the shown type.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [5,6,7] | 1 | 1 is missing, so we stop at once (building the set still reads all) | O(n) |
| Average | nums = [3,4,-1,1] | 2 | We check 1 and 2 | O(n) |
| Worst | nums = [1,2,3,4,5] | 6 | All 1 to n are present, so we count past the end | O(n) |

## Hints and notes

- **Use it when:** you must know quickly whether a value exists
- **Clue words:** missing, smallest positive, not present
- **Do not use it when:** memory must be O(1); then place each number x at position x-1 instead
- **Common mistake:** starting from 0 instead of 1
- **Remember:** "The answer is always between 1 and n+1"
