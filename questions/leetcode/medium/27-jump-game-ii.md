---
id: leetcode-medium-27-jump-game-ii
title: "Jump Game II"
site: leetcode
level: medium
number: 27
topic: "Greedy"
data_structure: "Array"
method: "Jump in ranges"
time: "O(n)"
space: "O(1)"
---

# 27. Jump Game II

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

### 7. range()
- **What:** Gives numbers in order: start, stop (not included), step.
- **Why:** To count inside a for loop.

**Python**
```python
list(range(2, 8, 2))    # [2, 4, 6]
list(range(3, 0, -1))   # [3, 2, 1]
```
**Java**
```java
for (int i = 2; i < 8; i += 2) { }   // 2, 4, 6
for (int i = 3; i > 0; i--) { }      // 3, 2, 1
```

### 8. min() and max()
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

## The question

Each number says how far you can jump from that position. Find the **fewest jumps** to reach the last position. It is always reachable.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Greedy |
| Method | Jump in ranges |
| Time | O(n) |
| Space | O(1) |

## Real-life example

A frog on fruit plates. Each plate says how far it can leap.

## Picture

```text
[2, 3, 1, 1, 4]
 0 -> 1 -> 4     2 jumps
```

## The idea

Keep the end of the current jump range and the farthest place seen. When you reach the end, you must jump.

## Code

### Python
```python
def jump(nums):                          # jump power at each place
    jumps = 0                            # jumps used
    end = 0                              # end of current jump range
    far = 0                              # farthest place seen
    for i in range(len(nums) - 1):       # last place needs no jump
        far = max(far, i + nums[i])      # best reach from here
        if i == end:                     # current range is finished
            jumps += 1                   # take one jump
            end = far                    # new range
    return jumps                         # fewest jumps

print(jump([0]))  # best case
print(jump([2, 3, 1, 1, 4]))  # average case
print(jump([1, 1, 1, 1, 1, 1]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int jump(int[] nums) {                   // jump power at each place
        int jumps = 0, end = 0, far = 0;            // jumps, range end, farthest
        for (int i = 0; i < nums.length - 1; i++) { // last place needs no jump
            far = Math.max(far, i + nums[i]);       // best reach from here
            if (i == end) {                         // current range is finished
                jumps++;                            // take one jump
                end = far;                          // new range
            }                                         // end of this block
        }                                             // end of this block
        return jumps;                               // fewest jumps
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(jump(new int[]{0})));  // best case
        System.out.println(show(jump(new int[]{2, 3, 1, 1, 4})));  // average case
        System.out.println(show(jump(new int[]{1, 1, 1, 1, 1, 1})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [2,3,1,1,4]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `jumps = 0` | jumps used | nums = [2,3,1,1,4], jumps = 0 |
| 2 | `end = 0` | end of current jump range | end = 0 |
| 3 | `far = 0` | farthest place seen | far = 0 |
| 4 | `for i in range(len(nums) - 1):` | last place needs no jump | i = 0 |
| 5 | `far = max(far, i + nums[i])` | best reach from here | far = 2 |
| 6 | `if i == end:` | current range is finished | - |
| 7 | `jumps += 1` | take one jump | jumps = 1 |
| 8 | `end = far` | new range | end = 2 |
| 9 | `for i in range(len(nums) - 1):` | last place needs no jump | i = 1 |
| 10 | `far = max(far, i + nums[i])` | best reach from here | far = 4 |
| 11 | `if i == end:` | current range is finished | - |
| 12 | `for i in range(len(nums) - 1):` | last place needs no jump | i = 2 |
| 13 | `far = max(far, i + nums[i])` | best reach from here | - |
| 14 | `if i == end:` | current range is finished | - |
| 15 | `jumps += 1` | take one jump | jumps = 2 |
| 16 | `end = far` | new range | end = 4 |
| 17 | `for i in range(len(nums) - 1):` | last place needs no jump | i = 3 |
| 18 | `far = max(far, i + nums[i])` | best reach from here | - |
| 19 | `if i == end:` | current range is finished | - |
| 20 | `for i in range(len(nums) - 1):` | last place needs no jump | - |
| 21 | `return jumps` | fewest jumps | - |

**Answer:** `2`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `2, 3, 1, 1, 4` |

**Rule:** Numbers 0 or more, and the last place must be reachable.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [0] | 0 | Already at the end | O(1) |
| Average | nums = [2,3,1,1,4] | 2 | Two jumps | O(n) |
| Worst | nums = [1,1,1,1,1,1] | 5 | Only one step at a time, most jumps | O(n) |

## Hints and notes

- **Use it when:** you want the fewest moves with a reach limit
- **Clue words:** minimum jumps, reach the end
- **Do not use it when:** jumps have different costs; use DP
- **Common mistake:** looping up to the last index, which adds an extra jump
- **Remember:** "Jump only when the range ends"
