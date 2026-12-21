---
id: leetcode-medium-34-restore-ip-addresses
title: "Restore IP Addresses"
site: leetcode
level: medium
number: 34
topic: "Backtracking"
data_structure: "Text"
method: "Cut into 4 valid parts"
time: "O(1) (at most 81 tries)"
space: "O(1)"
---

# 34. Restore IP Addresses

LeetCode · Medium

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

### 8. join() and StringBuilder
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

### 9. Recursion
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

Put 3 dots into a digit text so it becomes a valid IP address: 4 parts, each 0 to 255, no leading zeros.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text |
| Topic | Backtracking |
| Method | Cut into 4 valid parts |
| Time | O(1) (at most 81 tries) |
| Space | O(1) |

## Real-life example

Cut a long strip of fruit stickers into 4 pieces, and each piece must follow the rules.

## Picture

```text
25525511135  ->  255.255.11.135
                 255.255.111.35
```

## The idea

Try a part of length 1, 2 or 3. If it is valid, go on to the next part. Stop when 4 parts use all digits.

## Code

### Python
```python
def restore_ip(s):                        # digit text
    result = []                           # valid addresses
    parts = []                            # parts chosen so far
    def go(start):                        # cut from this position
        if len(parts) == 4:               # four parts made
            if start == len(s):           # all digits used
                result.append(".".join(parts))  # save the address
            return                        # go back
        for size in (1, 2, 3):            # try part lengths
            piece = s[start:start + size] # cut a piece
            if start + size > len(s) or int(piece) > 255 or (size > 1 and piece[0] == "0"):  # not valid
                break                     # longer pieces fail too
            parts.append(piece)           # choose it
            go(start + size)              # cut the rest
            parts.pop()                   # remove it (undo)
    go(0)                                 # start at the beginning
    return result                         # give the addresses

print(restore_ip('1'))  # best case
print(restore_ip('25525511135'))  # average case
print(restore_ip('1111111'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<String> restoreIpAddresses(String s) {          // digit text
        List<String> result = new ArrayList<>();                // valid addresses
        go(s, 0, new ArrayList<>(), result);                    // start at the beginning
        return result;                                          // give the addresses
    }                                                 // end of this block
    static void go(String s, int start, List<String> parts, List<String> result) { // cut from this position
        if (parts.size() == 4) {                                // four parts made
            if (start == s.length()) result.add(String.join(".", parts)); // save the address
            return;                                             // go back
        }                                             // end of this block
        for (int size = 1; size <= 3; size++) {                 // try part lengths
            if (start + size > s.length()) break;               // past the end
            String piece = s.substring(start, start + size);    // cut a piece
            if (Integer.parseInt(piece) > 255 || (size > 1 && piece.charAt(0) == '0')) break; // not valid
            parts.add(piece);                                   // choose it
            go(s, start + size, parts, result);                 // cut the rest
            parts.remove(parts.size() - 1);                     // remove it (undo)
        }                                             // end of this block
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(restoreIpAddresses("1")));  // best case
        System.out.println(show(restoreIpAddresses("25525511135")));  // average case
        System.out.println(show(restoreIpAddresses("1111111")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = '25525511135'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `result = []` | valid addresses | s = '25525511135', result = [] |
| 2 | `parts = []` | parts chosen so far | parts = [] |
| 3 | `def go(start):` | cut from this position | - |
| 4 | `go(0)` | start at the beginning | result = ["255.255.11.135","255.255.111.35"] |
| 5 | `if len(parts) == 4:` | four parts made | start = 0, parts = [], result = [], s = '25525511135' |
| 6 | `for size in (1, 2, 3):` | try part lengths | size = 1 |
| 7 | `piece = s[start:start + size]` | cut a piece | piece = '2' |
| 8 | `if start + size > len(s) or int(piece) > 255 or (size > 1 and piece[0] == "0"):` | not valid | - |
| 9 | `parts.append(piece)` | choose it | parts = ["2"] |
| 10 | `go(start + size)` | cut the rest | - |
| 11 | `if len(parts) == 4:` | four parts made | start = 1 |
| 12 | `for size in (1, 2, 3):` | try part lengths | size = 1 |
| 13 | `piece = s[start:start + size]` | cut a piece | piece = '5' |
| 14 | `if start + size > len(s) or int(piece) > 255 or (size > 1 and piece[0] == "0"):` | not valid | - |
| 15 | `parts.append(piece)` | choose it | parts = ["2","5"] |
| 16 | `go(start + size)` | cut the rest | - |
| 17 | `if len(parts) == 4:` | four parts made | start = 2 |
| 18 | `for size in (1, 2, 3):` | try part lengths | size = 1 |
| 19 | `piece = s[start:start + size]` | cut a piece | piece = '5' |
| 20 | `if start + size > len(s) or int(piece) > 255 or (size > 1 and piece[0] == "0"):` | not valid | - |
| 21 | `parts.append(piece)` | choose it | parts = ["2","5","5"] |
| 22 | `go(start + size)` | cut the rest | - |
| 23 | `if len(parts) == 4:` | four parts made | start = 3 |
| 24 | `for size in (1, 2, 3):` | try part lengths | size = 1 |
| 25 | `piece = s[start:start + size]` | cut a piece | piece = '2' |
| 26 | `if start + size > len(s) or int(piece) > 255 or (size > 1 and piece[0] == "0"):` | not valid | - |
| 27 | `parts.append(piece)` | choose it | parts = ["2","5","5","2"] |
| 28 | `go(start + size)` | cut the rest | - |
| 29 | `if len(parts) == 4:` | four parts made | start = 4 |
| 30 | `if start == len(s):` | all digits used | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `["255.255.11.135","255.255.111.35"]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `25525511135` |

**Rule:** 1 to 12 digits.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = '1' | [] | Too short, no answer | O(1) |
| Average | s = '25525511135' | ["255.255.11.135","255.255.111.35"] | Two answers | O(1) |
| Worst | s = '1111111' | ["1.1.11.111","1.1.111.11","1.11.1.111","1.11.11.11","1.11.111.1","1.111.1.11","1.111.11.1","11.1.1.111","11.1.11.11","11.1.111.1","11.11.1.11","11.11.11.1","11.111.1.1","111.1.1.11","111.1.11.1","111.11.1.1"] | Many ways to cut | O(1) |

## Hints and notes

- **Use it when:** you cut text into valid pieces
- **Clue words:** restore, all possible
- **Do not use it when:** you only need to check one given address
- **Common mistake:** allowing parts like 01
- **Remember:** "Four parts, each 0 to 255"
