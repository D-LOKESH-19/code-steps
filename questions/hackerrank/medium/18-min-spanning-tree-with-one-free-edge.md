---
id: hackerrank-medium-18-min-spanning-tree-with-one-free-edge
title: "Min Spanning Tree with One Free Edge"
site: hackerrank
level: medium
number: 18
topic: "Graph"
data_structure: "Edges and Union-Find"
method: "Kruskal, then drop the costliest edge"
time: "O(e log e)"
space: "O(n)"
---

# 18. Min Spanning Tree with One Free Edge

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

### 10. Recursion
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

Connect all n towns with roads `[u, v, cost]`. **One chosen road is free.** Return the least total cost, or -1 if the towns cannot be connected.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Edges and Union-Find |
| Topic | Graph |
| Method | Kruskal, then drop the costliest edge |
| Time | O(e log e) |
| Space | O(n) |

## Real-life example

Join all fruit farms with water pipes. The government pays for one pipe, so let it pay the costliest one.

## Picture

```text
tree edges: 1, 2, 7
free the 7  -> pay 1 + 2 = 3
```

## The idea

Build the normal cheapest tree (take cheap roads that do not make a loop), then make its most expensive road free.

## Code

### Python
```python
def mst_free(n, edges):                  # towns and roads
    parent = list(range(n))              # each town is its own group
    def find(x):                         # leader of x's group
        while parent[x] != x:            # walk up to the leader
            parent[x] = parent[parent[x]]  # shorten the path
            x = parent[x]                # move up
        return x                         # the leader
    total, biggest, used = 0, 0, 0       # cost, costliest road, roads taken
    for u, v, w in sorted(edges, key=lambda e: e[2]):  # cheapest roads first
        a, b = find(u), find(v)          # groups of both ends
        if a != b:                       # no loop is made
            parent[a] = b                # join the groups
            total += w                   # pay for the road
            biggest = max(biggest, w)    # remember the costliest
            used += 1                    # one more road
    return total - biggest if used == n - 1 else -1    # free the costliest

print(mst_free(2, [[0, 1, 9]]))  # best case
print(mst_free(4, [[0, 1, 1], [1, 2, 2], [2, 3, 7], [0, 3, 8]]))  # average case
print(mst_free(4, [[0, 1, 5], [2, 3, 6]]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int mstFree(int n, int[][] edges) {          // towns and roads
        int[] parent = new int[n];                      // group leader links
        for (int i = 0; i < n; i++) parent[i] = i;      // each town is its own group
        Arrays.sort(edges, (x, y) -> x[2] - y[2]);      // cheapest roads first
        int total = 0, biggest = 0, used = 0;           // cost, costliest road, roads taken
        for (int[] e : edges) {                         // take each road
            int a = find(parent, e[0]), b = find(parent, e[1]); // groups of both ends
            if (a != b) {                               // no loop is made
                parent[a] = b;                          // join the groups
                total += e[2];                          // pay for the road
                biggest = Math.max(biggest, e[2]);      // remember the costliest
                used++;                                 // one more road
            }                                         // end of this block
        }                                             // end of this block
        return used == n - 1 ? total - biggest : -1;    // free the costliest
    }                                                 // end of this block
    static int find(int[] parent, int x) {              // leader of x's group
        while (parent[x] != x) {                        // walk up to the leader
            parent[x] = parent[parent[x]];              // shorten the path
            x = parent[x];                              // move up
        }                                             // end of this block
        return x;                                       // the leader
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(mstFree(2, new int[][]{{0, 1, 9}})));  // best case
        System.out.println(show(mstFree(4, new int[][]{{0, 1, 1}, {1, 2, 2}, {2, 3, 7}, {0, 3, 8}})));  // average case
        System.out.println(show(mstFree(4, new int[][]{{0, 1, 5}, {2, 3, 6}})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 4, edges = [[0,1,1],[1,2,2],[2,3,7],[0,3,8]]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `parent = list(range(n))` | each town is its own group | n = 4, edges = [[0,1,1],[1,2,2],[2,3,7],[0,3,8]], parent = [0,1,2,3] |
| 2 | `def find(x):` | leader of x's group | - |
| 3 | `total, biggest, used = 0, 0, 0` | cost, costliest road, roads taken | total = 0, biggest = 0, used = 0 |
| 4 | `for u, v, w in sorted(edges, key=lambda e: e[2]):` | cheapest roads first | u = 0, v = 1, w = 1 |
| 5 | `a, b = find(u), find(v)` | groups of both ends | a = 0, b = 1 |
| 6 | `while parent[x] != x:` | walk up to the leader | x = 0, parent = [0,1,2,3] |
| 7 | `return x` | the leader | - |
| 8 | `while parent[x] != x:` | walk up to the leader | x = 1 |
| 9 | `return x` | the leader | - |
| 10 | `if a != b:` | no loop is made | - |
| 11 | `parent[a] = b` | join the groups | parent = [1,1,2,3] |
| 12 | `total += w` | pay for the road | total = 1 |
| 13 | `biggest = max(biggest, w)` | remember the costliest | biggest = 1 |
| 14 | `used += 1` | one more road | used = 1 |
| 15 | `for u, v, w in sorted(edges, key=lambda e: e[2]):` | cheapest roads first | u = 1, v = 2, w = 2 |
| 16 | `a, b = find(u), find(v)` | groups of both ends | a = 1, b = 2 |
| 17 | `while parent[x] != x:` | walk up to the leader | parent = [1,1,2,3] |
| 18 | `return x` | the leader | - |
| 19 | `while parent[x] != x:` | walk up to the leader | x = 2 |
| 20 | `return x` | the leader | - |
| 21 | `if a != b:` | no loop is made | - |
| 22 | `parent[a] = b` | join the groups | parent = [1,2,2,3] |
| 23 | `total += w` | pay for the road | total = 3 |
| 24 | `biggest = max(biggest, w)` | remember the costliest | biggest = 2 |
| 25 | `used += 1` | one more road | used = 2 |
| 26 | `for u, v, w in sorted(edges, key=lambda e: e[2]):` | cheapest roads first | u = 2, v = 3, w = 7 |
| 27 | `a, b = find(u), find(v)` | groups of both ends | a = 2, b = 3 |
| 28 | `while parent[x] != x:` | walk up to the leader | parent = [1,2,2,3] |
| 29 | `return x` | the leader | - |
| 30 | `while parent[x] != x:` | walk up to the leader | x = 3 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `3`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `4` |
| edges | int[][] | `[0, 1, 1], [1, 2, 2], [2, 3, 7], [0, 3, 8]` |

**Rule:** n from 1 to 12, roads [u, v, cost] with cost 0 or more.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 2, edges = [[0,1,9]] | 0 | One road, and it is free | O(1) |
| Average | n = 4, edges = [[0,1,1],[1,2,2],[2,3,7],[0,3,8]] | 3 | Free the 7 | O(e log e) |
| Worst | n = 4, edges = [[0,1,5],[2,3,6]] | -1 | Cannot connect, all roads are checked | O(e log e) |

## Hints and notes

- **Use it when:** connect everything at least cost
- **Clue words:** minimum spanning tree, connect all cities
- **Do not use it when:** you need the shortest path between two places only
- **Common mistake:** freeing the costliest road before building the tree
- **Remember:** "Cheap first, no loops, free the biggest"
