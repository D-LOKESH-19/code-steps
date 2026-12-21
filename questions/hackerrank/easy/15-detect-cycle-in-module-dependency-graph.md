---
id: hackerrank-easy-15-detect-cycle-in-module-dependency-graph
title: "Detect Cycle in Module Dependency Graph"
site: hackerrank
level: easy
number: 15
topic: "Graph"
data_structure: "Directed graph"
method: "DFS with three colours"
time: "O(n + e)"
space: "O(n + e)"
---

# 15. Detect Cycle in Module Dependency Graph

HackerRank · Easy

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

There are n modules. A pair [a, b] means module a **depends on** b. Return true if the dependencies go in a circle.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Directed graph |
| Topic | Graph |
| Method | DFS with three colours |
| Time | O(n + e) |
| Space | O(n + e) |

## Real-life example

To make mango juice you need pulp, to get pulp you need a peeled mango. If peeling needs juice, you can never start.

## Picture

```text
0 -> 1 -> 2
^         |
+---------+      cycle
```

## The idea

Colour each node: 0 not visited, 1 being visited now, 2 finished. Reaching a node with colour 1 means we came back to our own path.

## Code

### Python
```python
def has_cycle(n, deps):                  # modules and dependencies
    near = [[] for _ in range(n)]        # what each module needs
    for a, b in deps:                    # read each pair
        near[a].append(b)                # a needs b
    color = [0] * n                      # 0 new, 1 on path, 2 done
    def visit(u):                        # explore one module
        color[u] = 1                     # it is on the current path
        for v in near[u]:                # everything it needs
            if color[v] == 1:            # back to the current path
                return True              # cycle found
            if color[v] == 0 and visit(v):  # explore new module
                return True              # cycle found deeper
        color[u] = 2                     # finished safely
        return False                     # no cycle from here
    return any(color[i] == 0 and visit(i) for i in range(n))  # try every module

print(has_cycle(2, [[0, 1], [1, 0]]))  # best case
print(has_cycle(3, [[0, 1], [1, 2], [2, 0]]))  # average case
print(has_cycle(4, [[0, 1], [1, 2], [2, 3]]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean hasCycle(int n, int[][] deps) {          // modules and dependencies
        List<List<Integer>> near = new ArrayList<>();       // what each module needs
        for (int i = 0; i < n; i++) near.add(new ArrayList<>()); // empty list for each
        for (int[] d : deps) near.get(d[0]).add(d[1]);      // a needs b
        int[] color = new int[n];                           // 0 new, 1 on path, 2 done
        for (int i = 0; i < n; i++)                         // try every module
            if (color[i] == 0 && visit(i, near, color)) return true; // cycle found
        return false;                                       // no cycle anywhere
    }                                                 // end of this block
    static boolean visit(int u, List<List<Integer>> near, int[] color) { // explore one module
        color[u] = 1;                                       // it is on the current path
        for (int v : near.get(u)) {                         // everything it needs
            if (color[v] == 1) return true;                 // back to the current path
            if (color[v] == 0 && visit(v, near, color)) return true; // explore new module
        }                                             // end of this block
        color[u] = 2;                                       // finished safely
        return false;                                       // no cycle from here
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(hasCycle(2, new int[][]{{0, 1}, {1, 0}})));  // best case
        System.out.println(show(hasCycle(3, new int[][]{{0, 1}, {1, 2}, {2, 0}})));  // average case
        System.out.println(show(hasCycle(4, new int[][]{{0, 1}, {1, 2}, {2, 3}})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 3, deps = [[0,1],[1,2],[2,0]]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `near = [[] for _ in range(n)]` | what each module needs | n = 3, deps = [[0,1],[1,2],[2,0]], _ = 0 |
| 2 | `near = [[] for _ in range(n)]` | what each module needs | _ = 1 |
| 3 | `near = [[] for _ in range(n)]` | what each module needs | _ = 2 |
| 4 | `near = [[] for _ in range(n)]` | what each module needs | near = [[],[],[]] |
| 5 | `for a, b in deps:` | read each pair | a = 0, b = 1 |
| 6 | `near[a].append(b)` | a needs b | near = [[1],[],[]] |
| 7 | `for a, b in deps:` | read each pair | a = 1, b = 2 |
| 8 | `near[a].append(b)` | a needs b | near = [[1],[2],[]] |
| 9 | `for a, b in deps:` | read each pair | a = 2, b = 0 |
| 10 | `near[a].append(b)` | a needs b | near = [[1],[2],[0]] |
| 11 | `for a, b in deps:` | read each pair | - |
| 12 | `color = [0] * n` | 0 new, 1 on path, 2 done | color = [0,0,0] |
| 13 | `def visit(u):` | explore one module | - |
| 14 | `return any(color[i] == 0 and visit(i) for i in range(n))` | try every module | color = [1,1,1] |
| 15 | `color[u] = 1` | it is on the current path | u = 0, color = [1,0,0], near = [[1],[2],[0]] |
| 16 | `for v in near[u]:` | everything it needs | v = 1 |
| 17 | `if color[v] == 1:` | back to the current path | - |
| 18 | `if color[v] == 0 and visit(v):` | explore new module | color = [1,1,1] |
| 19 | `color[u] = 1` | it is on the current path | u = 1, color = [1,1,0] |
| 20 | `for v in near[u]:` | everything it needs | v = 2 |
| 21 | `if color[v] == 1:` | back to the current path | - |
| 22 | `if color[v] == 0 and visit(v):` | explore new module | color = [1,1,1] |
| 23 | `color[u] = 1` | it is on the current path | u = 2 |
| 24 | `for v in near[u]:` | everything it needs | v = 0 |
| 25 | `if color[v] == 1:` | back to the current path | - |
| 26 | `return True` | cycle found | - |
| 27 | `return True` | cycle found deeper | u = 1, v = 2 |
| 28 | `return True` | cycle found deeper | u = 0, v = 1 |

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `3` |
| deps | int[][] | `[0, 1], [1, 2], [2, 0]` |

**Rule:** n from 1 to 15. Each pair is [a, b] with numbers below n.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 2, deps = [[0,1],[1,0]] | true | Cycle found at the very start | O(1) |
| Average | n = 3, deps = [[0,1],[1,2],[2,0]] | true | Cycle of three | O(n + e) |
| Worst | n = 4, deps = [[0,1],[1,2],[2,3]] | false | No cycle: everything must be explored | O(n + e) |

## Hints and notes

- **Use it when:** things depend on other things
- **Clue words:** dependency, prerequisite, circular, deadlock
- **Do not use it when:** the graph has no direction; use Union-Find
- **Common mistake:** using only visited/not visited, which gives false cycles
- **Remember:** "Grey node seen again means cycle"
