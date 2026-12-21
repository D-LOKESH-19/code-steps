---
id: hackerrank-medium-15-peak-concurrent-sessions-per-user-group
title: "Peak Concurrent Sessions per User Group"
site: hackerrank
level: medium
number: 15
topic: "Sweep line"
data_structure: "Events"
method: "+1 at start, -1 at end, sort by time"
time: "O(n log n)"
space: "O(n)"
---

# 15. Peak Concurrent Sessions per User Group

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

### 5. Add to / remove from the end of a list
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

### 6. Dictionary (HashMap in Java)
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

### 7. Sorting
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

Each session is `[group, start, end]` (end not included). For each group, find the **most sessions open at the same time**. Sort the answer by group.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Events |
| Topic | Sweep line |
| Method | +1 at start, -1 at end, sort by time |
| Time | O(n log n) |
| Space | O(n) |

## Real-life example

Count how many children are eating fruit at the same moment in each class.

## Picture

```text
group 1:  1-----5
             3-----7
                        peak = 2
```

## The idea

Turn every session into two events. Sort them; at the same time, ends come first. Keep a running count and its maximum.

## Code

### Python
```python
def peak_sessions(sessions):            # list of [group, start, end]
    events = []                         # all start and end moments
    for g, s, e in sessions:            # read each session
        events.append((g, s, 1))        # one session opens
        events.append((g, e, -1))       # one session closes
    open_now, peak = {}, {}             # live count and best per group
    for g, t, change in sorted(events): # by group, time, ends first
        open_now[g] = open_now.get(g, 0) + change     # update live count
        peak[g] = max(peak.get(g, 0), open_now[g])    # remember the highest
    return [[g, peak[g]] for g in sorted(peak)]       # answer sorted by group

print(peak_sessions([[1, 1, 2]]))  # best case
print(peak_sessions([[1, 1, 5], [1, 3, 7], [2, 2, 4]]))  # average case
print(peak_sessions([[1, 1, 10], [1, 2, 10], [1, 3, 10], [1, 4, 10]]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int[][] peakSessions(int[][] sessions) {        // list of {group, start, end}
        List<int[]> events = new ArrayList<>();            // all start and end moments
        for (int[] x : sessions) {                         // read each session
            events.add(new int[]{x[0], x[1], 1});          // one session opens
            events.add(new int[]{x[0], x[2], -1});         // one session closes
        }                                             // end of this block
        events.sort((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] != b[1] ? a[1] - b[1] : a[2] - b[2]); // by group, time, ends first
        Map<Integer, Integer> openNow = new HashMap<>();   // live count per group
        TreeMap<Integer, Integer> peak = new TreeMap<>();  // best per group, sorted
        for (int[] e : events) {                           // walk through time
            openNow.merge(e[0], e[2], Integer::sum);       // update live count
            peak.merge(e[0], openNow.get(e[0]), Math::max); // remember the highest
        }                                             // end of this block
        int[][] out = new int[peak.size()][];              // answer sorted by group
        int i = 0;                                         // position in the answer
        for (int g : peak.keySet()) out[i++] = new int[]{g, peak.get(g)}; // fill each row
        return out;                                        // give the answer
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(peakSessions(new int[][]{{1, 1, 2}})));  // best case
        System.out.println(show(peakSessions(new int[][]{{1, 1, 5}, {1, 3, 7}, {2, 2, 4}})));  // average case
        System.out.println(show(peakSessions(new int[][]{{1, 1, 10}, {1, 2, 10}, {1, 3, 10}, {1, 4, 10}})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): sessions = [[1,1,5],[1,3,7],[2,2,4]]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `events = []` | all start and end moments | sessions = [[1,1,5],[1,3,7],[2,2,4]], events = [] |
| 2 | `for g, s, e in sessions:` | read each session | g = 1, s = 1, e = 5 |
| 3 | `events.append((g, s, 1))` | one session opens | events = [[1,1,1]] |
| 4 | `events.append((g, e, -1))` | one session closes | events = [[1,1,1],[1,5,-1]] |
| 5 | `for g, s, e in sessions:` | read each session | s = 3, e = 7 |
| 6 | `events.append((g, s, 1))` | one session opens | events = [[1,1,1],[1,5,-1],[1,3,1]] |
| 7 | `events.append((g, e, -1))` | one session closes | events = [[1,1,1],[1,5,-1],[1,3,1],[1,7,-1]] |
| 8 | `for g, s, e in sessions:` | read each session | g = 2, s = 2, e = 4 |
| 9 | `events.append((g, s, 1))` | one session opens | events = [[1,1,1],[1,5,-1],[1,3,1],[1,7,-1],[2... |
| 10 | `events.append((g, e, -1))` | one session closes | events = [[1,1,1],[1,5,-1],[1,3,1],[1,7,-1],[2... |
| 11 | `for g, s, e in sessions:` | read each session | - |
| 12 | `open_now, peak = {}, {}` | live count and best per group | open_now = {}, peak = {} |
| 13 | `for g, t, change in sorted(events):` | by group, time, ends first | g = 1, t = 1, change = 1 |
| 14 | `open_now[g] = open_now.get(g, 0) + change` | update live count | open_now = {"1":1} |
| 15 | `peak[g] = max(peak.get(g, 0), open_now[g])` | remember the highest | peak = {"1":1} |
| 16 | `for g, t, change in sorted(events):` | by group, time, ends first | t = 3 |
| 17 | `open_now[g] = open_now.get(g, 0) + change` | update live count | open_now = {"1":2} |
| 18 | `peak[g] = max(peak.get(g, 0), open_now[g])` | remember the highest | peak = {"1":2} |
| 19 | `for g, t, change in sorted(events):` | by group, time, ends first | t = 5, change = -1 |
| 20 | `open_now[g] = open_now.get(g, 0) + change` | update live count | open_now = {"1":1} |
| 21 | `peak[g] = max(peak.get(g, 0), open_now[g])` | remember the highest | - |
| 22 | `for g, t, change in sorted(events):` | by group, time, ends first | t = 7 |
| 23 | `open_now[g] = open_now.get(g, 0) + change` | update live count | open_now = {"1":0} |
| 24 | `peak[g] = max(peak.get(g, 0), open_now[g])` | remember the highest | - |
| 25 | `for g, t, change in sorted(events):` | by group, time, ends first | g = 2, t = 2, change = 1 |
| 26 | `open_now[g] = open_now.get(g, 0) + change` | update live count | open_now = {"1":0,"2":1} |
| 27 | `peak[g] = max(peak.get(g, 0), open_now[g])` | remember the highest | peak = {"1":2,"2":1} |
| 28 | `for g, t, change in sorted(events):` | by group, time, ends first | t = 4, change = -1 |
| 29 | `open_now[g] = open_now.get(g, 0) + change` | update live count | open_now = {"1":0,"2":0} |
| 30 | `peak[g] = max(peak.get(g, 0), open_now[g])` | remember the highest | - |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `[[1,2],[2,1]]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| sessions | int[][] | `[1, 1, 5], [1, 3, 7], [2, 2, 4]` |

**Rule:** Each session is [group, start, end] with start before end.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | sessions = [[1,1,2]] | [[1,1]] | One session | O(1) |
| Average | sessions = [[1,1,5],[1,3,7],[2,2,4]] | [[1,2],[2,1]] | Two groups | O(n log n) |
| Worst | sessions = [[1,1,10],[1,2,10],[1,3,10],[1,4,10]] | [[1,4]] | All overlap | O(n log n) |

## Hints and notes

- **Use it when:** you need the largest number of overlaps
- **Clue words:** concurrent, peak, meeting rooms
- **Do not use it when:** you only need to merge the ranges
- **Common mistake:** counting a start before an end at the same moment
- **Remember:** "Start is +1, end is -1"
