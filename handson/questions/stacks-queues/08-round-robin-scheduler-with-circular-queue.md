---
id: handson-stacks-queues-08-round-robin-scheduler-with-circular-queue
title: "Round Robin Scheduler with Circular Queue"
site: handson
level: stacks-queues
number: 8
topic: "Circular queue"
data_structure: "Array with front pointer"
method: "Give each process a turn"
time: "O(total time / q)"
space: "O(n)"
---

# 8. Round Robin Scheduler with Circular Queue

Hands-on · Stacks Queues · Sheet S.No 7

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

### 6. range()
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

### 7. while loop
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

### 8. Add to / remove from the end of a list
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

### 9. min() and max()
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

Simulate a round-robin CPU scheduler using a circular queue. Return [process, finish time] in the order they finish.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Array with front pointer |
| Topic | Circular queue |
| Method | Give each process a turn |
| Time | O(total time / q) |
| Space | O(n) |

## Real-life example

Children share one juicer. Each gets a short turn, then goes to the back of the line.

## Picture

```text
burst [5,3,1], quantum 2
P0 P1 P2 P0 P1 P0
     P2 ends at 5, P1 at 8, P0 at 9
```

## The idea

A fixed size array is the queue. `front` and `(front + size) % n` wrap around.

## Code

### Python
```python
def round_robin(burst, quantum):            # time needed and turn length
    n = len(burst)                          # number of processes
    queue = list(range(n))                  # circular queue of ids
    left = burst[:]                         # time still needed
    front, size, time = 0, n, 0             # start, count, clock
    finished = []                           # [process, finish time]
    while size > 0:                         # processes remain
        p = queue[front]                    # take from the front
        front = (front + 1) % n             # move front, wrap around
        size -= 1                           # one left the queue
        run = min(quantum, left[p])         # length of this turn
        time += run                         # clock moves
        left[p] -= run                      # less work left
        if left[p] > 0:                     # not finished
            queue[(front + size) % n] = p   # join at the back
            size += 1                       # one more waiting
        else:                               # finished
            finished.append([p, time])      # record finish time
    return finished                         # finishing order

print(round_robin([2], 4))  # best case
print(round_robin([5, 3, 1], 2))  # average case
print(round_robin([6, 6, 6], 1))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<int[]> roundRobin(int[] burst, int quantum) {   // time needed and turn length
        int n = burst.length;                                   // number of processes
        int[] queue = new int[n], left = burst.clone();         // queue and time still needed
        for (int i = 0; i < n; i++) queue[i] = i;               // circular queue of ids
        int front = 0, size = n, time = 0;                      // start, count, clock
        List<int[]> finished = new ArrayList<>();               // {process, finish time}
        while (size > 0) {                                      // processes remain
            int p = queue[front];                               // take from the front
            front = (front + 1) % n;                            // move front, wrap around
            size--;                                             // one left the queue
            int run = Math.min(quantum, left[p]);               // length of this turn
            time += run;                                        // clock moves
            left[p] -= run;                                     // less work left
            if (left[p] > 0) {                                  // not finished
                queue[(front + size) % n] = p;                  // join at the back
                size++;                                         // one more waiting
            } else finished.add(new int[]{p, time});            // record finish time
        }                                             // end of this block
        return finished;                                        // finishing order
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(roundRobin(new int[]{2}, 4)));  // best case
        System.out.println(show(roundRobin(new int[]{5, 3, 1}, 2)));  // average case
        System.out.println(show(roundRobin(new int[]{6, 6, 6}, 1)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): burst = [5,3,1], quantum = 2

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `n = len(burst)` | number of processes | burst = [5,3,1], quantum = 2, n = 3 |
| 2 | `queue = list(range(n))` | circular queue of ids | queue = [0,1,2] |
| 3 | `left = burst[:]` | time still needed | left = [5,3,1] |
| 4 | `front, size, time = 0, n, 0` | start, count, clock | front = 0, size = 3, time = 0 |
| 5 | `finished = []` | [process, finish time] | finished = [] |
| 6 | `while size > 0:` | processes remain | - |
| 7 | `p = queue[front]` | take from the front | p = 0 |
| 8 | `front = (front + 1) % n` | move front, wrap around | front = 1 |
| 9 | `size -= 1` | one left the queue | size = 2 |
| 10 | `run = min(quantum, left[p])` | length of this turn | run = 2 |
| 11 | `time += run` | clock moves | time = 2 |
| 12 | `left[p] -= run` | less work left | left = [3,3,1] |
| 13 | `if left[p] > 0:` | not finished | - |
| 14 | `queue[(front + size) % n] = p` | join at the back | - |
| 15 | `size += 1` | one more waiting | size = 3 |
| 16 | `while size > 0:` | processes remain | - |
| 17 | `p = queue[front]` | take from the front | p = 1 |
| 18 | `front = (front + 1) % n` | move front, wrap around | front = 2 |
| 19 | `size -= 1` | one left the queue | size = 2 |
| 20 | `run = min(quantum, left[p])` | length of this turn | - |
| 21 | `time += run` | clock moves | time = 4 |
| 22 | `left[p] -= run` | less work left | left = [3,1,1] |
| 23 | `if left[p] > 0:` | not finished | - |
| 24 | `queue[(front + size) % n] = p` | join at the back | - |
| 25 | `size += 1` | one more waiting | size = 3 |
| 26 | `while size > 0:` | processes remain | - |
| 27 | `p = queue[front]` | take from the front | p = 2 |
| 28 | `front = (front + 1) % n` | move front, wrap around | front = 0 |
| 29 | `size -= 1` | one left the queue | size = 2 |
| 30 | `run = min(quantum, left[p])` | length of this turn | run = 1 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[[2,5],[1,8],[0,9]]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| burst | int[] | `5, 3, 1` |
| quantum | int | `2` |

**Rule:** 1 to 6 processes with time 1 to 20, quantum 1 to 10.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | burst = [2], quantum = 4 | [[0,2]] | One process, one turn | O(1) |
| Average | burst = [5,3,1], quantum = 2 | [[2,5],[1,8],[0,9]] | Turns are shared | O(total / q) |
| Worst | burst = [6,6,6], quantum = 1 | [[0,16],[1,17],[2,18]] | Tiny turns mean many rounds | O(total) |

## Hints and notes

- **Use it when:** everyone must get a fair turn
- **Clue words:** round robin, time slice, circular queue
- **Do not use it when:** jobs run by priority
- **Common mistake:** forgetting the % n wrap
- **Remember:** "Turn, then back of the line"
