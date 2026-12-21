---
id: hackerrank-medium-06-task-scheduler-with-cooldown-and-multiple-machines
title: "Task Scheduler with Cooldown and Multiple Machines"
site: hackerrank
level: medium
number: 6
topic: "Greedy"
data_structure: "Counting"
method: "At each time run the biggest waiting types"
time: "O(T * k log k)"
space: "O(k)"
---

# 6. Task Scheduler with Cooldown and Multiple Machines

HackerRank · Medium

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

### 7. Dictionary (HashMap in Java)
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

### 8. Sorting
- **What:** Arranging items in order, like apples from small to big.
- **Why:** Many problems become easy after sorting. It costs O(n log n).

**Python**
```python
sorted([3, 1, 2])       # new list [1, 2, 3]
a = [3, 1]; a.sort()    # changes a itself
```
**Java**
```java
int[] a = {3, 1, 2};
Arrays.sort(a);        // a is now 1, 2, 3
```

## The question

Each task has a type and takes 1 time unit. There are several machines. After a type runs, it must wait `cooldown` units before running again, so one type runs at most once per time unit. Find the **minimum total time**.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Counting |
| Topic | Greedy |
| Method | At each time run the biggest waiting types |
| Time | O(T * k log k) |
| Space | O(k) |

## Real-life example

Several juicers, many fruits. The same fruit needs a rest before it can be squeezed again. Always squeeze the fruit with the most pieces left.

## Picture

```text
tasks A A A B B, cooldown 2, machines 2
time:  1     2     3     4     5     6     7
M1:    A     -     -     A     -     -     A
M2:    B     -     -     B
```

## The idea

At every time unit, choose up to `machines` ready types that have the most work left.

## Code

### Python
```python
def min_time(tasks, cooldown, machines):   # task types, rest time, machine count
    left = {}                              # type -> tasks remaining
    for t in tasks:                        # count each type
        left[t] = left.get(t, 0) + 1       # add one
    ready = {t: 0 for t in left}           # earliest time each type may run
    time = 0                               # clock
    while any(left.values()):              # while work remains
        can = [t for t in left if left[t] and ready[t] <= time]  # rested types
        can = sorted(can, key=lambda t: -left[t])  # most work first
        for t in can[:machines]:           # one per machine
            left[t] -= 1                   # run it
            ready[t] = time + cooldown + 1 # it must rest now
        time += 1                          # next time unit
    return time                            # total time used

print(min_time(['A'], 2, 2))  # best case
print(min_time(['A', 'A', 'A', 'B', 'B'], 2, 2))  # average case
print(min_time(['A', 'A', 'A', 'A'], 3, 3))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int minTime(String[] tasks, int cooldown, int machines) { // task types, rest time, machine count
        Map<String, Integer> left = new LinkedHashMap<>();           // type -> tasks remaining
        for (String t : tasks) left.merge(t, 1, Integer::sum);       // count each type
        Map<String, Integer> ready = new HashMap<>();                // earliest time each type may run
        int time = 0, remaining = tasks.length;                      // clock and tasks left
        while (remaining > 0) {                                      // while work remains
            List<String> can = new ArrayList<>();                    // rested types
            for (String t : left.keySet())                           // check every type
                if (left.get(t) > 0 && ready.getOrDefault(t, 0) <= time) can.add(t); // rested types
            can.sort((a, b) -> left.get(b) - left.get(a));           // most work first
            for (int i = 0; i < can.size() && i < machines; i++) {   // one per machine
                String t = can.get(i);                               // chosen type
                left.put(t, left.get(t) - 1); remaining--;           // run it
                ready.put(t, time + cooldown + 1);                   // it must rest now
            }                                         // end of this block
            time++;                                                  // next time unit
        }                                             // end of this block
        return time;                                                 // total time used
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(minTime(new String[]{"A"}, 2, 2)));  // best case
        System.out.println(show(minTime(new String[]{"A", "A", "A", "B", "B"}, 2, 2)));  // average case
        System.out.println(show(minTime(new String[]{"A", "A", "A", "A"}, 3, 3)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): tasks = ["A","A","A","B","B"], cooldown = 2, machines = 2

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `left = {}` | type -> tasks remaining | tasks = ["A","A","A","B","B"], cooldown = 2, machines = 2, left = {} |
| 2 | `for t in tasks:` | count each type | t = 'A' |
| 3 | `left[t] = left.get(t, 0) + 1` | add one | left = {"A":1} |
| 4 | `for t in tasks:` | count each type | - |
| 5 | `left[t] = left.get(t, 0) + 1` | add one | left = {"A":2} |
| 6 | `for t in tasks:` | count each type | - |
| 7 | `left[t] = left.get(t, 0) + 1` | add one | left = {"A":3} |
| 8 | `for t in tasks:` | count each type | t = 'B' |
| 9 | `left[t] = left.get(t, 0) + 1` | add one | left = {"A":3,"B":1} |
| 10 | `for t in tasks:` | count each type | - |
| 11 | `left[t] = left.get(t, 0) + 1` | add one | left = {"A":3,"B":2} |
| 12 | `for t in tasks:` | count each type | - |
| 13 | `ready = {t: 0 for t in left}` | earliest time each type may run | t = 'A' |
| 14 | `ready = {t: 0 for t in left}` | earliest time each type may run | t = 'B' |
| 15 | `ready = {t: 0 for t in left}` | earliest time each type may run | ready = {"A":0,"B":0} |
| 16 | `time = 0` | clock | time = 0 |
| 17 | `while any(left.values()):` | while work remains | - |
| 18 | `can = [t for t in left if left[t] and ready[t] <= time]` | rested types | t = 'A' |
| 19 | `can = [t for t in left if left[t] and ready[t] <= time]` | rested types | t = 'B' |
| 20 | `can = [t for t in left if left[t] and ready[t] <= time]` | rested types | can = ["A","B"] |
| 21 | `can = sorted(can, key=lambda t: -left[t])` | most work first | - |
| 22 | `for t in can[:machines]:` | one per machine | t = 'A' |
| 23 | `left[t] -= 1` | run it | left = {"A":2,"B":2} |
| 24 | `ready[t] = time + cooldown + 1` | it must rest now | ready = {"A":3,"B":0} |
| 25 | `for t in can[:machines]:` | one per machine | t = 'B' |
| 26 | `left[t] -= 1` | run it | left = {"A":2,"B":1} |
| 27 | `ready[t] = time + cooldown + 1` | it must rest now | ready = {"A":3,"B":3} |
| 28 | `for t in can[:machines]:` | one per machine | - |
| 29 | `time += 1` | next time unit | time = 1 |
| 30 | `while any(left.values()):` | while work remains | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `7`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| tasks | str[] | `A, A, A, B, B` |
| cooldown | int | `2` |
| machines | int | `2` |

**Rule:** At least one task, cooldown 0 to 10, machines 1 to 5.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | tasks = ["A"], cooldown = 2, machines = 2 | 1 | One task | O(1) |
| Average | tasks = ["A","A","A","B","B"], cooldown = 2, machines = 2 | 7 | Cooldown forces waiting | O(T * k log k) |
| Worst | tasks = ["A","A","A","A"], cooldown = 3, machines = 3 | 13 | One type only, machines sit idle | O(T) |

## Hints and notes

- **Use it when:** jobs have rest times or limits
- **Clue words:** scheduler, cooldown, minimum time
- **Do not use it when:** the task order is fixed and cannot change
- **Common mistake:** letting one type run on two machines at once without checking the rule
- **Remember:** "Biggest pile first"
