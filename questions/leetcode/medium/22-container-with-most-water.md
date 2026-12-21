---
id: leetcode-medium-22-container-with-most-water
title: "Container With Most Water"
site: leetcode
level: medium
number: 22
topic: "Two pointers"
data_structure: "Array"
method: "Move the shorter wall"
time: "O(n)"
space: "O(1)"
---

# 22. Container With Most Water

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

### 6. while loop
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

### 7. min() and max()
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

Each number is the height of a wall. Choose two walls that **hold the most water**.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array |
| Topic | Two pointers |
| Method | Move the shorter wall |
| Time | O(n) |
| Space | O(1) |

## Real-life example

Two boards hold juice. The shorter board decides how high the juice can go.

## Picture

```text
heights: 1 8 6 2 5 4 8 3 7
best: walls 8 and 7, width 7 -> 7 x 7 = 49
```

## The idea

Start with the widest pair. Move the shorter wall inwards, because keeping it can never give more water.

## Code

### Python
```python
def max_water(height):                   # wall heights
    left, right = 0, len(height) - 1     # start at both ends
    best = 0                             # most water so far
    while left < right:                  # two different walls
        h = min(height[left], height[right])     # shorter wall
        best = max(best, h * (right - left))     # area = height x width
        if height[left] < height[right]:         # left is shorter
            left += 1                    # move left inward
        else:                            # right is shorter or equal
            right -= 1                   # move right inward
    return best                          # give the area

print(max_water([1, 1]))  # best case
print(max_water([1, 8, 6, 2, 5, 4, 8, 3, 7]))  # average case
print(max_water([1, 2, 3, 4, 5, 6, 7, 8, 9]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int maxArea(int[] height) {                       // wall heights
        int left = 0, right = height.length - 1, best = 0;   // both ends and best area
        while (left < right) {                               // two different walls
            int h = Math.min(height[left], height[right]);   // shorter wall
            best = Math.max(best, h * (right - left));       // area = height x width
            if (height[left] < height[right]) left++;        // move left inward
            else right--;                                    // move right inward
        }                                             // end of this block
        return best;                                         // give the area
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(maxArea(new int[]{1, 1})));  // best case
        System.out.println(show(maxArea(new int[]{1, 8, 6, 2, 5, 4, 8, 3, 7})));  // average case
        System.out.println(show(maxArea(new int[]{1, 2, 3, 4, 5, 6, 7, 8, 9})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): height = [1,8,6,2,5,4,8,3,7]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `left, right = 0, len(height) - 1` | start at both ends | height = [1,8,6,2,5,4,8,3,7], left = 0, right = 8 |
| 2 | `best = 0` | most water so far | best = 0 |
| 3 | `while left < right:` | two different walls | - |
| 4 | `h = min(height[left], height[right])` | shorter wall | h = 1 |
| 5 | `best = max(best, h * (right - left))` | area = height x width | best = 8 |
| 6 | `if height[left] < height[right]:` | left is shorter | - |
| 7 | `left += 1` | move left inward | left = 1 |
| 8 | `while left < right:` | two different walls | - |
| 9 | `h = min(height[left], height[right])` | shorter wall | h = 7 |
| 10 | `best = max(best, h * (right - left))` | area = height x width | best = 49 |
| 11 | `if height[left] < height[right]:` | left is shorter | - |
| 12 | `right -= 1` | move right inward | right = 7 |
| 13 | `while left < right:` | two different walls | - |
| 14 | `h = min(height[left], height[right])` | shorter wall | h = 3 |
| 15 | `best = max(best, h * (right - left))` | area = height x width | - |
| 16 | `if height[left] < height[right]:` | left is shorter | - |
| 17 | `right -= 1` | move right inward | right = 6 |
| 18 | `while left < right:` | two different walls | - |
| 19 | `h = min(height[left], height[right])` | shorter wall | h = 8 |
| 20 | `best = max(best, h * (right - left))` | area = height x width | - |
| 21 | `if height[left] < height[right]:` | left is shorter | - |
| 22 | `right -= 1` | move right inward | right = 5 |
| 23 | `while left < right:` | two different walls | - |
| 24 | `h = min(height[left], height[right])` | shorter wall | h = 4 |
| 25 | `best = max(best, h * (right - left))` | area = height x width | - |
| 26 | `if height[left] < height[right]:` | left is shorter | - |
| 27 | `right -= 1` | move right inward | right = 4 |
| 28 | `while left < right:` | two different walls | - |
| 29 | `h = min(height[left], height[right])` | shorter wall | h = 5 |
| 30 | `best = max(best, h * (right - left))` | area = height x width | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `49`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| height | int[] | `1, 8, 6, 2, 5, 4, 8, 3, 7` |

**Rule:** At least two heights, none negative.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | height = [1,1] | 1 | Only two walls | O(1) |
| Average | height = [1,8,6,2,5,4,8,3,7] | 49 | Mixed heights | O(n) |
| Worst | height = [1,2,3,4,5,6,7,8,9] | 20 | Rising walls, only one pointer moves all the way | O(n) |

## Hints and notes

- **Use it when:** you pick two ends to get the biggest value
- **Clue words:** container, area, two lines
- **Do not use it when:** walls between them block water (that is trapping rain water)
- **Common mistake:** moving the taller wall
- **Remember:** "Move the weaker side"
