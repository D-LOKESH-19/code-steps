---
id: hackerrank-easy-09-count-connected-components-in-network
title: "Count Connected Components in Network"
site: hackerrank
level: easy
number: 9
topic: "Graph"
data_structure: "Nodes and edges"
method: "Depth first search from every unvisited node"
time: "O(n + e)"
space: "O(n + e)"
---

# 9. Count Connected Components in Network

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

### 9. Stack
- **What:** A pile of plates: the last one kept is the first one taken (LIFO).
- **Why:** When we must deal with the most recent item first.

**Python**
```python
stack = []
stack.append('A')       # push
stack.append('B')       # push
stack.pop()             # pop gives 'B'
stack[-1]               # peek at top: 'A'
```
**Java**
```java
Deque<Integer> s = new ArrayDeque<>();
s.push(1);     // put on top
s.push(2);     // put on top
s.pop();       // takes 2
s.peek();      // looks at 1
```

### 10. Set (HashSet in Java)
- **What:** A bag that never keeps the same thing twice.
- **Why:** To check very fast if we saw something before.

**Python**
```python
s = set()
s.add(5)                # put in
print(5 in s)           # True
```
**Java**
```java
Set<Integer> s = new HashSet<>();
s.add(5);              // put in
s.contains(5);         // true
```

## The question

There are n computers numbered 0 to n-1 and a list of cables. **Count the separate groups** of connected computers.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Nodes and edges |
| Topic | Graph |
| Method | Depth first search from every unvisited node |
| Time | O(n + e) |
| Space | O(n + e) |

## Real-life example

Friends share fruits. Friends of friends are in the same circle. How many circles are there?

## Picture

```text
0 - 1 - 2     3 - 4     5
 group 1     group 2   group 3   -> 3
```

## The idea

Pick a computer not yet visited: that is a new group. Walk to everything connected to it and mark it visited.

## Code

### Python
```python
def count_groups(n, edges):               # number of nodes and cables
    near = [[] for _ in range(n)]         # neighbours of each node
    for a, b in edges:                    # read each cable
        near[a].append(b)                 # b is next to a
        near[b].append(a)                 # a is next to b
    seen = set()                          # visited nodes
    groups = 0                            # number of groups
    for start in range(n):                # try every node
        if start not in seen:             # found a new group
            groups += 1                   # count it
            stack = [start]               # nodes to explore
            seen.add(start)               # mark visited
            while stack:                  # until the group is finished
                node = stack.pop()        # take one node
                for nxt in near[node]:    # look at its neighbours
                    if nxt not in seen:   # not visited yet
                        seen.add(nxt)     # mark visited
                        stack.append(nxt) # explore it later
    return groups                         # give the count

print(count_groups(3, []))  # best case
print(count_groups(6, [[0, 1], [1, 2], [3, 4]]))  # average case
print(count_groups(4, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int countGroups(int n, int[][] edges) {          // number of nodes and cables
        List<List<Integer>> near = new ArrayList<>();       // neighbours of each node
        for (int i = 0; i < n; i++) near.add(new ArrayList<>()); // empty list for each node
        for (int[] e : edges) {                             // read each cable
            near.get(e[0]).add(e[1]);                       // b is next to a
            near.get(e[1]).add(e[0]);                       // a is next to b
        }                                             // end of this block
        boolean[] seen = new boolean[n];                    // visited nodes
        int groups = 0;                                     // number of groups
        for (int start = 0; start < n; start++) {           // try every node
            if (!seen[start]) {                             // found a new group
                groups++;                                   // count it
                Deque<Integer> stack = new ArrayDeque<>();  // nodes to explore
                stack.push(start); seen[start] = true;      // mark visited
                while (!stack.isEmpty()) {                  // until the group is finished
                    int node = stack.pop();                 // take one node
                    for (int nxt : near.get(node))          // look at its neighbours
                        if (!seen[nxt]) {                   // not visited yet
                            seen[nxt] = true;               // mark visited
                            stack.push(nxt);                // explore it later
                        }                             // end of this block
                }                                     // end of this block
            }                                         // end of this block
        }                                             // end of this block
        return groups;                                      // give the count
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(countGroups(3, new int[][]{})));  // best case
        System.out.println(show(countGroups(6, new int[][]{{0, 1}, {1, 2}, {3, 4}})));  // average case
        System.out.println(show(countGroups(4, new int[][]{{0, 1}, {0, 2}, {0, 3}, {1, 2}, {1, 3}, {2, 3}})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 6, edges = [[0,1],[1,2],[3,4]]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `near = [[] for _ in range(n)]` | neighbours of each node | n = 6, edges = [[0,1],[1,2],[3,4]], _ = 0 |
| 2 | `near = [[] for _ in range(n)]` | neighbours of each node | _ = 1 |
| 3 | `near = [[] for _ in range(n)]` | neighbours of each node | _ = 2 |
| 4 | `near = [[] for _ in range(n)]` | neighbours of each node | _ = 3 |
| 5 | `near = [[] for _ in range(n)]` | neighbours of each node | _ = 4 |
| 6 | `near = [[] for _ in range(n)]` | neighbours of each node | _ = 5 |
| 7 | `near = [[] for _ in range(n)]` | neighbours of each node | near = [[],[],[],[],[],[]] |
| 8 | `for a, b in edges:` | read each cable | a = 0, b = 1 |
| 9 | `near[a].append(b)` | b is next to a | near = [[1],[],[],[],[],[]] |
| 10 | `near[b].append(a)` | a is next to b | near = [[1],[0],[],[],[],[]] |
| 11 | `for a, b in edges:` | read each cable | a = 1, b = 2 |
| 12 | `near[a].append(b)` | b is next to a | near = [[1],[0,2],[],[],[],[]] |
| 13 | `near[b].append(a)` | a is next to b | near = [[1],[0,2],[1],[],[],[]] |
| 14 | `for a, b in edges:` | read each cable | a = 3, b = 4 |
| 15 | `near[a].append(b)` | b is next to a | near = [[1],[0,2],[1],[4],[],[]] |
| 16 | `near[b].append(a)` | a is next to b | near = [[1],[0,2],[1],[4],[3],[]] |
| 17 | `for a, b in edges:` | read each cable | - |
| 18 | `seen = set()` | visited nodes | seen = [] |
| 19 | `groups = 0` | number of groups | groups = 0 |
| 20 | `for start in range(n):` | try every node | start = 0 |
| 21 | `if start not in seen:` | found a new group | - |
| 22 | `groups += 1` | count it | groups = 1 |
| 23 | `stack = [start]` | nodes to explore | stack = [0] |
| 24 | `seen.add(start)` | mark visited | seen = [0] |
| 25 | `while stack:` | until the group is finished | - |
| 26 | `node = stack.pop()` | take one node | stack = [], node = 0 |
| 27 | `for nxt in near[node]:` | look at its neighbours | nxt = 1 |
| 28 | `if nxt not in seen:` | not visited yet | - |
| 29 | `seen.add(nxt)` | mark visited | seen = [0,1] |
| 30 | `stack.append(nxt)` | explore it later | stack = [1] |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `3`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `6` |
| edges | int[][] | `[0, 1], [1, 2], [3, 4]` |

**Rule:** n from 1 to 20. Each cable is [a, b] with numbers below n.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 3, edges = [] | 3 | No cables: each node is its own group | O(n) |
| Average | n = 6, edges = [[0,1],[1,2],[3,4]] | 3 | Three groups | O(n + e) |
| Worst | n = 4, edges = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]] | 1 | Every pair is joined, the most cables | O(n + e) |

## Hints and notes

- **Use it when:** you must find separate groups
- **Clue words:** network, connected, islands, provinces
- **Do not use it when:** cables are added one at a time with many queries; use Union-Find
- **Common mistake:** adding the cable in only one direction
- **Remember:** "One new start means one new group"
