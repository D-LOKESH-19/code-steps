---
id: handson-searching-sorting-25-cut-ropes-using-ternary-search-on-the-answer
title: "Cut Ropes using Ternary Search on the Answer"
site: handson
level: searching-sorting
number: 25
topic: "Search on the answer"
data_structure: "Array"
method: "Split the range into three"
time: "O(n log L)"
space: "O(1)"
---

# 25. Cut Ropes using Ternary Search on the Answer

Hands-on · Searching Sorting · Sheet S.No 23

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

### 3. if / else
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

### 5. while loop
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

### 6. min() and max()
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

### 7. sum()
- **What:** Adds all numbers in a list.
- **Why:** To get a total quickly.

**Python**
```python
sum([1, 2, 3])          # 6
```
**Java**
```java
int total = 0;
for (int x : new int[]{1, 2, 3}) total += x;  // 6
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

Given n ropes and a target number of pieces k, find the maximum piece length (a whole number) that gives at least k pieces, using ternary search on the answer space.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Search on the answer |
| Method | Split the range into three |
| Time | O(n log L) |
| Space | O(1) |

## Real-life example

Cut sugarcane into equal pieces for k children. How long can each piece be?

## Picture

```text
ropes [8,7,5], k = 4  ->  length 4  (2+1+1 pieces)
```

## The idea

Longer pieces give fewer pieces. Test two points that split the range into three, and keep the part that holds the answer. Binary search also works and is simpler; three parts are used because the question asks for it.

## Code

### Python
```python
def max_length(ropes, k):                        # rope lengths and pieces needed
    def enough(x):                               # can length x give k pieces?
        return sum(r // x for r in ropes) >= k   # count the pieces
    lo, hi = 1, max(ropes)                       # possible lengths
    best = 0                                     # longest that works
    while lo <= hi:                              # range remains
        third = (hi - lo) // 3                   # one third
        m1, m2 = lo + third, hi - third          # two test points
        if enough(m2):                           # even the bigger works
            best = m2                            # remember it
            lo = m2 + 1                          # try longer
        elif enough(m1):                         # only the smaller works
            best = m1                            # remember it
            lo, hi = m1 + 1, m2 - 1              # search the middle
        else:                                    # both too long
            hi = m1 - 1                          # try shorter
    return best                                  # answer

print(max_length([5], 1))  # best case
print(max_length([8, 7, 5], 4))  # average case
print(max_length([1, 1], 5))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int maxLength(int[] ropes, int k) {          // rope lengths and pieces needed
        int lo = 1, hi = 0, best = 0;                   // range and best length
        for (int r : ropes) hi = Math.max(hi, r);       // longest rope
        while (lo <= hi) {                              // range remains
            int third = (hi - lo) / 3;                  // one third
            int m1 = lo + third, m2 = hi - third;       // two test points
            if (enough(ropes, k, m2)) { best = m2; lo = m2 + 1; }        // try longer
            else if (enough(ropes, k, m1)) { best = m1; lo = m1 + 1; hi = m2 - 1; } // search the middle
            else hi = m1 - 1;                           // try shorter
        }                                             // end of this block
        return best;                                    // answer
    }                                                 // end of this block
    static boolean enough(int[] ropes, int k, int x) {  // can length x give k pieces?
        long pieces = 0;                                // count
        for (int r : ropes) pieces += r / x;            // pieces from each rope
        return pieces >= k;                             // enough or not
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(maxLength(new int[]{5}, 1)));  // best case
        System.out.println(show(maxLength(new int[]{8, 7, 5}, 4)));  // average case
        System.out.println(show(maxLength(new int[]{1, 1}, 5)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): ropes = [8,7,5], k = 4

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `def enough(x):` | can length x give k pieces? | ropes = [8,7,5], k = 4 |
| 2 | `lo, hi = 1, max(ropes)` | possible lengths | lo = 1, hi = 8 |
| 3 | `best = 0` | longest that works | best = 0 |
| 4 | `while lo <= hi:` | range remains | - |
| 5 | `third = (hi - lo) // 3` | one third | third = 2 |
| 6 | `m1, m2 = lo + third, hi - third` | two test points | m1 = 3, m2 = 6 |
| 7 | `if enough(m2):` | even the bigger works | - |
| 8 | `return sum(r // x for r in ropes) >= k` | count the pieces | x = 6, k = 4, ropes = [8,7,5] |
| 9 | `elif enough(m1):` | only the smaller works | - |
| 10 | `return sum(r // x for r in ropes) >= k` | count the pieces | x = 3 |
| 11 | `best = m1` | remember it | best = 3 |
| 12 | `lo, hi = m1 + 1, m2 - 1` | search the middle | lo = 4, hi = 5 |
| 13 | `while lo <= hi:` | range remains | - |
| 14 | `third = (hi - lo) // 3` | one third | third = 0 |
| 15 | `m1, m2 = lo + third, hi - third` | two test points | m1 = 4, m2 = 5 |
| 16 | `if enough(m2):` | even the bigger works | - |
| 17 | `return sum(r // x for r in ropes) >= k` | count the pieces | x = 5 |
| 18 | `elif enough(m1):` | only the smaller works | - |
| 19 | `return sum(r // x for r in ropes) >= k` | count the pieces | x = 4 |
| 20 | `best = m1` | remember it | best = 4 |
| 21 | `lo, hi = m1 + 1, m2 - 1` | search the middle | lo = 5, hi = 4 |
| 22 | `while lo <= hi:` | range remains | - |
| 23 | `return best` | answer | - |

**Answer:** `4`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| ropes | int[] | `8, 7, 5` |
| k | int | `4` |

**Rule:** Rope lengths 1 or more, k 1 or more.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | ropes = [5], k = 1 | 5 | One rope, one piece | O(log L) |
| Average | ropes = [8,7,5], k = 4 | 4 | Normal case | O(n log L) |
| Worst | ropes = [1,1], k = 5 | 0 | Impossible, answer 0 | O(n) |

## Hints and notes

- **Use it when:** the answer is a number and you can test it
- **Clue words:** maximum length, at least k pieces
- **Do not use it when:** the test is not one way (yes then no)
- **Common mistake:** dividing by zero by starting at 0
- **Remember:** "Guess, test, narrow"
