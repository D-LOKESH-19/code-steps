---
id: handson-maths-more-44-prime-factorization
title: "Prime Factorization"
site: handson
level: maths-more
number: 44
topic: "Number theory"
data_structure: "Numbers"
method: "Divide from 2 upward"
time: "O(sqrt n)"
space: "O(log n)"
---

# 44. Prime Factorization

Hands-on · Maths More · Sheet S.No 63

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

### 7. join() and StringBuilder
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

Take an integer n and return its prime factorization in ascending order. Example: 84 → 2^2 × 3 × 7.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Numbers |
| Topic | Number theory |
| Method | Divide from 2 upward |
| Time | O(sqrt n) |
| Space | O(log n) |

## Real-life example

Break a big fruit box into the smallest packs that cannot be split.

## Picture

```text
84 = 2 x 2 x 3 x 7 = 2^2 × 3 × 7
```

## The idea

Divide by 2, 3, 4 ... as long as it divides. Whatever remains above 1 is a prime.

## Code

### Python
```python
def factorize(n):                            # number, 2 or more
    parts = []                               # factor texts
    d = 2                                    # first divisor
    while d * d <= n:                        # up to square root
        power = 0                            # times d divides
        while n % d == 0:                    # d divides n
            n //= d                          # remove it
            power += 1                       # count it
        if power:                            # d was a factor
            parts.append(str(d) if power == 1 else "%d^%d" % (d, power))  # write it
        d += 1                               # next divisor
    if n > 1:                                # a prime is left
        parts.append(str(n))                 # add it
    return " × ".join(parts)                 # final text

print(factorize(2))  # best case
print(factorize(84))  # average case
print(factorize(9973))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String factorize(int n) {                       // number, 2 or more
        List<String> parts = new ArrayList<>();            // factor texts
        for (int d = 2; (long) d * d <= n; d++) {          // up to square root
            int power = 0;                                 // times d divides
            while (n % d == 0) { n /= d; power++; }        // remove and count
            if (power > 0) parts.add(power == 1 ? "" + d : d + "^" + power); // write it
        }                                             // end of this block
        if (n > 1) parts.add("" + n);                      // a prime is left
        return String.join(" × ", parts);                  // final text
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(factorize(2)));  // best case
        System.out.println(show(factorize(84)));  // average case
        System.out.println(show(factorize(9973)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 84

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `parts = []` | factor texts | n = 84, parts = [] |
| 2 | `d = 2` | first divisor | d = 2 |
| 3 | `while d * d <= n:` | up to square root | - |
| 4 | `power = 0` | times d divides | power = 0 |
| 5 | `while n % d == 0:` | d divides n | - |
| 6 | `n //= d` | remove it | n = 42 |
| 7 | `power += 1` | count it | power = 1 |
| 8 | `while n % d == 0:` | d divides n | - |
| 9 | `n //= d` | remove it | n = 21 |
| 10 | `power += 1` | count it | power = 2 |
| 11 | `while n % d == 0:` | d divides n | - |
| 12 | `if power:` | d was a factor | - |
| 13 | `parts.append(str(d) if power == 1 else "%d^%d" % (d, power))` | write it | parts = ["2^2"] |
| 14 | `d += 1` | next divisor | d = 3 |
| 15 | `while d * d <= n:` | up to square root | - |
| 16 | `power = 0` | times d divides | power = 0 |
| 17 | `while n % d == 0:` | d divides n | - |
| 18 | `n //= d` | remove it | n = 7 |
| 19 | `power += 1` | count it | power = 1 |
| 20 | `while n % d == 0:` | d divides n | - |
| 21 | `if power:` | d was a factor | - |
| 22 | `parts.append(str(d) if power == 1 else "%d^%d" % (d, power))` | write it | parts = ["2^2","3"] |
| 23 | `d += 1` | next divisor | d = 4 |
| 24 | `while d * d <= n:` | up to square root | - |
| 25 | `if n > 1:` | a prime is left | - |
| 26 | `parts.append(str(n))` | add it | parts = ["2^2","3","7"] |
| 27 | `return " × ".join(parts)` | final text | - |

**Answer:** `"2^2 × 3 × 7"`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `84` |

**Rule:** n from 2 to 100000.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 2 | "2" | Smallest prime | O(1) |
| Average | n = 84 | "2^2 × 3 × 7" | The sheet's example | O(sqrt n) |
| Worst | n = 9973 | "9973" | A prime, we try up to its root | O(sqrt n) |

## Hints and notes

- **Use it when:** you must break a number into primes
- **Clue words:** prime factorization
- **Do not use it when:** many numbers at once; use a sieve
- **Common mistake:** checking up to n instead of its root
- **Remember:** "Divide while you can"
