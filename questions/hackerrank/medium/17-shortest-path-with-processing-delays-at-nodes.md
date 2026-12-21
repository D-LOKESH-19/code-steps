---
id: hackerrank-medium-17-shortest-path-with-processing-delays-at-nodes
title: "Shortest Path with Processing Delays at Nodes"
site: hackerrank
level: medium
number: 17
topic: "Graph"
data_structure: "Weighted graph and Heap"
method: "Dijkstra, adding node delay"
time: "O((n + e) log n)"
space: "O(n + e)"
---

# 17. Shortest Path with Processing Delays at Nodes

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

### 9. Heap (PriorityQueue in Java)
- **What:** A basket where the smallest item always comes out first.
- **Why:** To get the smallest or biggest quickly, in O(log n).

**Python**
```python
import heapq
h = []
heapq.heappush(h, 5)    # add
heapq.heappush(h, 2)    # add
heapq.heappop(h)        # gives 2
```
**Java**
```java
PriorityQueue<Integer> h = new PriorityQueue<>();
h.add(5);     // add
h.add(2);     // add
h.poll();     // gives 2
```

## The question

Roads `[u, v, time]` are one-way. Passing **through** a node (not the start or end) costs its delay. Return the least time from src to dst, or -1.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Weighted graph and Heap |
| Topic | Graph |
| Method | Dijkstra, adding node delay |
| Time | O((n + e) log n) |
| Space | O(n + e) |

## Real-life example

A fruit truck drives between markets. At every market in between, it waits for checking.

## Picture

```text
0 --1--> 1 --1--> 2      delay at node 1 = 5
 \_______4_______/       direct 4 beats 1+5+1
```

## The idea

Dijkstra: always finish the closest node first. When leaving a node that is not the start, add its delay.

## Code

### Python
```python
import heapq                                        # ready-made heap
def shortest_time(n, edges, delay, src, dst):       # graph, delays, start, end
    near = [[] for _ in range(n)]                   # roads from each node
    for u, v, w in edges:                           # read each road
        near[u].append((v, w))                      # u goes to v in w
    best = [10**9] * n                              # best time to each node
    best[src] = 0                                   # start costs nothing
    heap = [(0, src)]                               # (time, node) to explore
    while heap:                                     # while nodes remain
        t, u = heapq.heappop(heap)                  # closest node first
        if u == dst:                                # reached the goal
            return t                                # shortest time
        if t > best[u]:                             # old, worse entry
            continue                                # skip it
        wait = 0 if u == src else delay[u]          # delay before leaving
        for v, w in near[u]:                        # try every road
            if t + wait + w < best[v]:              # a faster way to v
                best[v] = t + wait + w              # save it
                heapq.heappush(heap, (best[v], v))  # explore it later
    return -1                                       # goal not reachable

print(shortest_time(2, [[0, 1, 3]], [0, 0], 0, 0))  # best case
print(shortest_time(3, [[0, 1, 1], [1, 2, 1], [0, 2, 4]], [0, 5, 0], 0, 2))  # average case
print(shortest_time(4, [[0, 1, 1], [1, 2, 1], [2, 0, 1]], [1, 1, 1, 1], 0, 3))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int shortestTime(int n, int[][] edges, int[] delay, int src, int dst) { // graph, delays, start, end
        List<List<int[]>> near = new ArrayList<>();             // roads from each node
        for (int i = 0; i < n; i++) near.add(new ArrayList<>()); // empty list for each
        for (int[] e : edges) near.get(e[0]).add(new int[]{e[1], e[2]}); // u goes to v in w
        int[] best = new int[n];                                // best time to each node
        Arrays.fill(best, 1000000000);                          // start as very far
        best[src] = 0;                                          // start costs nothing
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]); // (time, node) to explore
        heap.add(new int[]{0, src});                            // begin at the source
        while (!heap.isEmpty()) {                               // while nodes remain
            int[] cur = heap.poll();                            // closest node first
            int t = cur[0], u = cur[1];                         // its time and number
            if (u == dst) return t;                             // shortest time
            if (t > best[u]) continue;                          // skip old entry
            int wait = u == src ? 0 : delay[u];                 // delay before leaving
            for (int[] r : near.get(u))                         // try every road
                if (t + wait + r[1] < best[r[0]]) {             // a faster way to v
                    best[r[0]] = t + wait + r[1];               // save it
                    heap.add(new int[]{best[r[0]], r[0]});      // explore it later
                }                                     // end of this block
        }                                             // end of this block
        return -1;                                              // goal not reachable
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(shortestTime(2, new int[][]{{0, 1, 3}}, new int[]{0, 0}, 0, 0)));  // best case
        System.out.println(show(shortestTime(3, new int[][]{{0, 1, 1}, {1, 2, 1}, {0, 2, 4}}, new int[]{0, 5, 0}, 0, 2)));  // average case
        System.out.println(show(shortestTime(4, new int[][]{{0, 1, 1}, {1, 2, 1}, {2, 0, 1}}, new int[]{1, 1, 1, 1}, 0, 3)));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): n = 3, edges = [[0,1,1],[1,2,1],[0,2,4]], delay = [0,5,0], src = 0, dst = 2

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `near = [[] for _ in range(n)]` | roads from each node | n = 3, edges = [[0,1,1],[1,2,1],[0,2,4]], delay = [0,5,0], src = 0 |
| 2 | `near = [[] for _ in range(n)]` | roads from each node | _ = 1 |
| 3 | `near = [[] for _ in range(n)]` | roads from each node | _ = 2 |
| 4 | `near = [[] for _ in range(n)]` | roads from each node | near = [[],[],[]] |
| 5 | `for u, v, w in edges:` | read each road | u = 0, v = 1, w = 1 |
| 6 | `near[u].append((v, w))` | u goes to v in w | near = [[[1,1]],[],[]] |
| 7 | `for u, v, w in edges:` | read each road | u = 1, v = 2 |
| 8 | `near[u].append((v, w))` | u goes to v in w | near = [[[1,1]],[[2,1]],[]] |
| 9 | `for u, v, w in edges:` | read each road | u = 0, w = 4 |
| 10 | `near[u].append((v, w))` | u goes to v in w | near = [[[1,1],[2,4]],[[2,1]],[]] |
| 11 | `for u, v, w in edges:` | read each road | - |
| 12 | `best = [10**9] * n` | best time to each node | best = [1000000000,1000000000,1000000000] |
| 13 | `best[src] = 0` | start costs nothing | best = [0,1000000000,1000000000] |
| 14 | `heap = [(0, src)]` | (time, node) to explore | heap = [[0,0]] |
| 15 | `while heap:` | while nodes remain | - |
| 16 | `t, u = heapq.heappop(heap)` | closest node first | heap = [], t = 0 |
| 17 | `if u == dst:` | reached the goal | - |
| 18 | `if t > best[u]:` | old, worse entry | - |
| 19 | `wait = 0 if u == src else delay[u]` | delay before leaving | wait = 0 |
| 20 | `for v, w in near[u]:` | try every road | v = 1, w = 1 |
| 21 | `if t + wait + w < best[v]:` | a faster way to v | - |
| 22 | `best[v] = t + wait + w` | save it | best = [0,1,1000000000] |
| 23 | `heapq.heappush(heap, (best[v], v))` | explore it later | heap = [[1,1]] |
| 24 | `for v, w in near[u]:` | try every road | v = 2, w = 4 |
| 25 | `if t + wait + w < best[v]:` | a faster way to v | - |
| 26 | `best[v] = t + wait + w` | save it | best = [0,1,4] |
| 27 | `heapq.heappush(heap, (best[v], v))` | explore it later | heap = [[1,1],[4,2]] |
| 28 | `for v, w in near[u]:` | try every road | - |
| 29 | `while heap:` | while nodes remain | - |
| 30 | `t, u = heapq.heappop(heap)` | closest node first | u = 1, heap = [[4,2]], t = 1 |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `4`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| n | int | `3` |
| edges | int[][] | `[0, 1, 1], [1, 2, 1], [0, 2, 4]` |
| delay | int[] | `0, 5, 0` |
| src | int | `0` |
| dst | int | `2` |

**Rule:** n from 1 to 12, roads [u, v, time] with time 0 or more, one delay (0 or more) per node.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | n = 2, edges = [[0,1,3]], delay = [0,0], src = 0, dst = 0 | 0 | Start is the goal | O(1) |
| Average | n = 3, edges = [[0,1,1],[1,2,1],[0,2,4]], delay = [0,5,0], src = 0, dst = 2 | 4 | Delay changes the best route | O((n + e) log n) |
| Worst | n = 4, edges = [[0,1,1],[1,2,1],[2,0,1]], delay = [1,1,1,1], src = 0, dst = 3 | -1 | Goal is unreachable, everything is explored | O((n + e) log n) |

## Hints and notes

- **Use it when:** cheapest route with positive costs
- **Clue words:** shortest time, delay, network
- **Do not use it when:** there are negative costs; use Bellman-Ford
- **Common mistake:** adding delay at the start or end when not asked
- **Remember:** "Closest first, always"
