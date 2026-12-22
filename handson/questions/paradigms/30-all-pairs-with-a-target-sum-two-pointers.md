---
id: handson-paradigms-30-all-pairs-with-a-target-sum-two-pointers
title: "All Pairs with a Target Sum (Two Pointers)"
site: handson
level: paradigms
number: 30
topic: "Two pointers"
data_structure: "Sorted array"
method: "One from each end"
time: "O(n)"
space: "O(1) extra"
---

# 30. All Pairs with a Target Sum (Two Pointers)

Hands-on · Paradigms · Sheet S.No 25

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

## The question

Given a sorted array and a target sum, find all pairs of numbers that add up to the target using the two pointer approach.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Sorted array |
| Topic | Two pointers |
| Method | One from each end |
| Time | O(n) |
| Space | O(1) extra |

## Real-life example

Cheapest and costliest fruit: adjust from both sides to spend exactly 10 rupees.

## Picture

```text
[1,2,3,4,6,8,9], target 10
(1,9) (2,8) (4,6)
```

## The idea

Small sum: move left up. Big sum: move right down.

## Code

### Python
```python
def pairs(nums, target):                  # sorted array and sum
    left, right = 0, len(nums) - 1        # both ends
    out = []                              # pairs found
    while left < right:                   # not crossed
        total = nums[left] + nums[right]  # current sum
        if total == target:               # match
            out.append([nums[left], nums[right]])  # save pair
            left += 1                     # move in
            right -= 1                    # move in
        elif total < target:              # too small
            left += 1                     # bigger number
        else:                             # too big
            right -= 1                    # smaller number
    return out                            # all pairs

print(pairs([5], 10))  # best case
print(pairs([1, 2, 3, 4, 6, 8, 9], 10))  # average case
print(pairs([1, 2, 3, 4, 5], 100))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<List<Integer>> pairs(int[] nums, int target) {  // sorted array and sum
        int left = 0, right = nums.length - 1;                  // both ends
        List<List<Integer>> out = new ArrayList<>();            // pairs found
        while (left < right) {                                  // not crossed
            int total = nums[left] + nums[right];               // current sum
            if (total == target) {                              // match
                out.add(List.of(nums[left], nums[right]));      // save pair
                left++; right--;                                // move in
            } else if (total < target) left++;                  // bigger number
            else right--;                                       // smaller number
        }                                             // end of this block
        return out;                                             // all pairs
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(pairs(new int[]{5}, 10)));  // best case
        System.out.println(show(pairs(new int[]{1, 2, 3, 4, 6, 8, 9}, 10)));  // average case
        System.out.println(show(pairs(new int[]{1, 2, 3, 4, 5}, 100)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,2,3,4,6,8,9], target = 10

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `left, right = 0, len(nums) - 1` | both ends | nums = [1,2,3,4,6,8,9], target = 10, left = 0, right = 6 |
| 2 | `out = []` | pairs found | out = [] |
| 3 | `while left < right:` | not crossed | - |
| 4 | `total = nums[left] + nums[right]` | current sum | total = 10 |
| 5 | `if total == target:` | match | - |
| 6 | `out.append([nums[left], nums[right]])` | save pair | out = [[1,9]] |
| 7 | `left += 1` | move in | left = 1 |
| 8 | `right -= 1` | move in | right = 5 |
| 9 | `while left < right:` | not crossed | - |
| 10 | `total = nums[left] + nums[right]` | current sum | - |
| 11 | `if total == target:` | match | - |
| 12 | `out.append([nums[left], nums[right]])` | save pair | out = [[1,9],[2,8]] |
| 13 | `left += 1` | move in | left = 2 |
| 14 | `right -= 1` | move in | right = 4 |
| 15 | `while left < right:` | not crossed | - |
| 16 | `total = nums[left] + nums[right]` | current sum | total = 9 |
| 17 | `if total == target:` | match | - |
| 18 | `elif total < target:` | too small | - |
| 19 | `left += 1` | bigger number | left = 3 |
| 20 | `while left < right:` | not crossed | - |
| 21 | `total = nums[left] + nums[right]` | current sum | total = 10 |
| 22 | `if total == target:` | match | - |
| 23 | `out.append([nums[left], nums[right]])` | save pair | out = [[1,9],[2,8],[4,6]] |
| 24 | `left += 1` | move in | left = 4 |
| 25 | `right -= 1` | move in | right = 3 |
| 26 | `while left < right:` | not crossed | - |
| 27 | `return out` | all pairs | - |

**Answer:** `[[1,9],[2,8],[4,6]]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, 2, 3, 4, 6, 8, 9` |
| target | int | `10` |

**Rule:** Sorted numbers, no repeats.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [5], target = 10 | [] | One item | O(1) |
| Average | nums = [1,2,3,4,6,8,9], target = 10 | [[1,9],[2,8],[4,6]] | Three pairs | O(n) |
| Worst | nums = [1,2,3,4,5], target = 100 | [] | No pair, pointers meet | O(n) |

## Hints and notes

- **Use it when:** sorted data and a pair condition
- **Clue words:** two pointers, pair sum
- **Do not use it when:** unsorted data when you need original indexes
- **Common mistake:** moving both pointers on a mismatch
- **Remember:** "Small goes up, big comes down"
