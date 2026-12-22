---
id: handson-stacks-queues-07-sliding-window-maximum
title: "Sliding Window Maximum"
site: handson
level: stacks-queues
number: 7
topic: "Deque"
data_structure: "Array and Deque"
method: "Keep useful indexes only"
time: "O(n)"
space: "O(k)"
---

# 7. Sliding Window Maximum

Hands-on · Stacks Queues · Sheet S.No 6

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

### 8. Queue (deque)
- **What:** A line at a fruit shop: first to come is first to be served (FIFO).
- **Why:** To handle items in the order they arrive.

**Python**
```python
from collections import deque
q = deque([1])          # make a queue
q.append(2)             # join at the back
q.popleft()             # leave from the front: 1
```
**Java**
```java
Queue<Integer> q = new LinkedList<>();
q.add(1);      // join at the back
q.add(2);      // join at the back
q.poll();      // leave from the front: 1
```

### 9. enumerate()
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

Given an array and a window size k, use a deque to find the maximum element in each sliding window.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array and Deque |
| Topic | Deque |
| Method | Keep useful indexes only |
| Time | O(n) |
| Space | O(k) |

## Real-life example

Looking at 3 mangoes at a time, which is the biggest in view?

## Picture

```text
[1,3,-1,-3,5,3], k = 3
[1 3 -1] -> 3 ... [-1 -3 5] -> 5   => [3,3,5,5]
```

## The idea

A smaller number behind a bigger new one can never win, so remove it. The front of the deque is always the biggest.

## Code

### Python
```python
from collections import deque               # double ended queue
def window_max(nums, k):                    # array and window size
    q = deque()                             # indexes, values decreasing
    res = []                                # maximum of each window
    for i, x in enumerate(nums):            # slide the window
        while q and nums[q[-1]] <= x:       # smaller ones are useless
            q.pop()                         # remove from the back
        q.append(i)                         # add this index
        if q[0] <= i - k:                   # front left the window
            q.popleft()                     # remove it
        if i >= k - 1:                      # window is full
            res.append(nums[q[0]])          # front is the biggest
    return res                              # all maximums

print(window_max([4], 1))  # best case
print(window_max([1, 3, -1, -3, 5, 3], 3))  # average case
print(window_max([9, 8, 7, 6, 5, 4], 3))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<Integer> windowMax(int[] nums, int k) {   // array and window size
        Deque<Integer> q = new ArrayDeque<>();            // indexes, values decreasing
        List<Integer> res = new ArrayList<>();            // maximum of each window
        for (int i = 0; i < nums.length; i++) {           // slide the window
            while (!q.isEmpty() && nums[q.peekLast()] <= nums[i]) q.pollLast(); // remove useless ones
            q.addLast(i);                                 // add this index
            if (q.peekFirst() <= i - k) q.pollFirst();    // front left the window
            if (i >= k - 1) res.add(nums[q.peekFirst()]); // front is the biggest
        }                                             // end of this block
        return res;                                       // all maximums
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(windowMax(new int[]{4}, 1)));  // best case
        System.out.println(show(windowMax(new int[]{1, 3, -1, -3, 5, 3}, 3)));  // average case
        System.out.println(show(windowMax(new int[]{9, 8, 7, 6, 5, 4}, 3)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): nums = [1,3,-1,-3,5,3], k = 3

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `q = deque()` | indexes, values decreasing | nums = [1,3,-1,-3,5,3], k = 3, q = [] |
| 2 | `res = []` | maximum of each window | res = [] |
| 3 | `for i, x in enumerate(nums):` | slide the window | i = 0, x = 1 |
| 4 | `while q and nums[q[-1]] <= x:` | smaller ones are useless | - |
| 5 | `q.append(i)` | add this index | q = [0] |
| 6 | `if q[0] <= i - k:` | front left the window | - |
| 7 | `if i >= k - 1:` | window is full | - |
| 8 | `for i, x in enumerate(nums):` | slide the window | i = 1, x = 3 |
| 9 | `while q and nums[q[-1]] <= x:` | smaller ones are useless | - |
| 10 | `q.pop()` | remove from the back | q = [] |
| 11 | `while q and nums[q[-1]] <= x:` | smaller ones are useless | - |
| 12 | `q.append(i)` | add this index | q = [1] |
| 13 | `if q[0] <= i - k:` | front left the window | - |
| 14 | `if i >= k - 1:` | window is full | - |
| 15 | `for i, x in enumerate(nums):` | slide the window | i = 2, x = -1 |
| 16 | `while q and nums[q[-1]] <= x:` | smaller ones are useless | - |
| 17 | `q.append(i)` | add this index | q = [1,2] |
| 18 | `if q[0] <= i - k:` | front left the window | - |
| 19 | `if i >= k - 1:` | window is full | - |
| 20 | `res.append(nums[q[0]])` | front is the biggest | res = [3] |
| 21 | `for i, x in enumerate(nums):` | slide the window | i = 3, x = -3 |
| 22 | `while q and nums[q[-1]] <= x:` | smaller ones are useless | - |
| 23 | `q.append(i)` | add this index | q = [1,2,3] |
| 24 | `if q[0] <= i - k:` | front left the window | - |
| 25 | `if i >= k - 1:` | window is full | - |
| 26 | `res.append(nums[q[0]])` | front is the biggest | res = [3,3] |
| 27 | `for i, x in enumerate(nums):` | slide the window | i = 4, x = 5 |
| 28 | `while q and nums[q[-1]] <= x:` | smaller ones are useless | - |
| 29 | `q.pop()` | remove from the back | q = [1,2] |
| 30 | `while q and nums[q[-1]] <= x:` | smaller ones are useless | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[3,3,5,5]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| nums | int[] | `1, 3, -1, -3, 5, 3` |
| k | int | `3` |

**Rule:** k from 1 to the length of the array.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | nums = [4], k = 1 | [4] | One item | O(1) |
| Average | nums = [1,3,-1,-3,5,3], k = 3 | [3,3,5,5] | Normal case | O(n) |
| Worst | nums = [9,8,7,6,5,4], k = 3 | [9,8,7,6] | Decreasing, the deque stays full | O(n) |

## Hints and notes

- **Use it when:** you need max or min of every window
- **Clue words:** sliding window maximum, deque
- **Do not use it when:** only one window is asked
- **Common mistake:** storing values instead of indexes
- **Remember:** "Throw out the weak"
