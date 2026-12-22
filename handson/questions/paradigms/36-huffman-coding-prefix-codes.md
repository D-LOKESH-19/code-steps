---
id: handson-paradigms-36-huffman-coding-prefix-codes
title: "Huffman Coding (Prefix Codes)"
site: handson
level: paradigms
number: 36
topic: "Greedy and Heap"
data_structure: "Priority queue"
method: "Join the two rarest"
time: "O(n log n)"
space: "O(n)"
---

# 36. Huffman Coding (Prefix Codes)

Hands-on · Paradigms · Sheet S.No 27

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

### 8. Heap (PriorityQueue in Java)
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

### 10. Text (String)
- **What:** A line of letters. Each letter has a position starting at 0.
- **Why:** To read, check and build words.

**Python**
```python
s = 'mango'
s[0]                    # 'm'
s[1:3]                  # 'an' (end not included)
```
**Java**
```java
String s = "mango";
s.charAt(0);           // 'm'
s.substring(1, 3);     // "an"
```

## The question

Given characters and their frequencies, build an optimal prefix code using a greedy algorithm.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Priority queue |
| Topic | Greedy and Heap |
| Method | Join the two rarest |
| Time | O(n log n) |
| Space | O(n) |

## Real-life example

Words you say often get short nicknames.

## Picture

```text
a:5  b:2  c:1
join c+b = 3, join 3+a = 8
a=1  b=01  c=00
```

## The idea

Repeatedly join the two smallest groups. The first group gets a 0 in front, the second a 1.

## Code

### Python
```python
import heapq                                           # smallest first
def huffman(chars, freqs):                             # letters and counts
    codes = {c: "" for c in chars}                     # code of each letter
    heap = [(f, i, c) for i, (c, f) in enumerate(zip(chars, freqs))]  # count, order, letters
    heapq.heapify(heap)                                # make a heap
    order = len(chars)                                 # tie breaker number
    while len(heap) > 1:                               # more than one group
        f1, _, left = heapq.heappop(heap)              # smallest group
        f2, _, right = heapq.heappop(heap)             # next smallest
        for c in left:                                 # letters on the left
            codes[c] = "0" + codes[c]                  # add 0 in front
        for c in right:                                # letters on the right
            codes[c] = "1" + codes[c]                  # add 1 in front
        heapq.heappush(heap, (f1 + f2, order, left + right))  # joined group
        order += 1                                     # next tie number
    return [c + "=" + (codes[c] or "0") for c in chars]  # letter=code

print(huffman(['a'], [3]))  # best case
print(huffman(['a', 'b', 'c'], [5, 2, 1]))  # average case
print(huffman(['a', 'b', 'c', 'd', 'e', 'f'], [45, 13, 12, 16, 9, 5]))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<String> huffman(String[] chars, int[] freqs) {       // letters and counts
        String[] codes = new String[chars.length];                   // code of each letter
        Arrays.fill(codes, "");                                      // start empty
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]); // count, order
        Map<Integer, List<Integer>> group = new HashMap<>();         // order -> letter numbers
        for (int i = 0; i < chars.length; i++) {                     // one group per letter
            heap.add(new int[]{freqs[i], i});                        // add to heap
            group.put(i, List.of(i));                                // its letter
        }                                             // end of this block
        int order = chars.length;                                    // tie breaker number
        while (heap.size() > 1) {                                    // more than one group
            int[] l = heap.poll(), r = heap.poll();                  // two smallest
            for (int i : group.get(l[1])) codes[i] = "0" + codes[i]; // add 0 in front
            for (int i : group.get(r[1])) codes[i] = "1" + codes[i]; // add 1 in front
            List<Integer> joined = new ArrayList<>(group.get(l[1])); // copy left
            joined.addAll(group.get(r[1]));                          // add right
            group.put(order, joined);                                // joined group
            heap.add(new int[]{l[0] + r[0], order++});               // back to heap
        }                                             // end of this block
        List<String> out = new ArrayList<>();                        // letter=code
        for (int i = 0; i < chars.length; i++) out.add(chars[i] + "=" + (codes[i].isEmpty() ? "0" : codes[i])); // write each
        return out;                                                  // all codes
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(huffman(new String[]{"a"}, new int[]{3})));  // best case
        System.out.println(show(huffman(new String[]{"a", "b", "c"}, new int[]{5, 2, 1})));  // average case
        System.out.println(show(huffman(new String[]{"a", "b", "c", "d", "e", "f"}, new int[]{45, 13, 12, 16, 9, 5})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): chars = ["a","b","c"], freqs = [5,2,1]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `codes = {c: "" for c in chars}` | code of each letter | chars = ["a","b","c"], freqs = [5,2,1], c = 'a' |
| 2 | `codes = {c: "" for c in chars}` | code of each letter | c = 'b' |
| 3 | `codes = {c: "" for c in chars}` | code of each letter | c = 'c' |
| 4 | `codes = {c: "" for c in chars}` | code of each letter | codes = {"a":"","b":"","c":""} |
| 5 | `heap = [(f, i, c) for i, (c, f) in enumerate(zip(chars, freqs))]` | count, order, letters | c = 'a', i = 0, f = 5 |
| 6 | `heap = [(f, i, c) for i, (c, f) in enumerate(zip(chars, freqs))]` | count, order, letters | c = 'b', i = 1, f = 2 |
| 7 | `heap = [(f, i, c) for i, (c, f) in enumerate(zip(chars, freqs))]` | count, order, letters | c = 'c', i = 2, f = 1 |
| 8 | `heap = [(f, i, c) for i, (c, f) in enumerate(zip(chars, freqs))]` | count, order, letters | heap = [[5,0,"a"],[2,1,"b"],[1,2,"c"]] |
| 9 | `heapq.heapify(heap)` | make a heap | heap = [[1,2,"c"],[2,1,"b"],[5,0,"a"]] |
| 10 | `order = len(chars)` | tie breaker number | order = 3 |
| 11 | `while len(heap) > 1:` | more than one group | - |
| 12 | `f1, _, left = heapq.heappop(heap)` | smallest group | heap = [[2,1,"b"],[5,0,"a"]], f1 = 1, _ = 2, left = 'c' |
| 13 | `f2, _, right = heapq.heappop(heap)` | next smallest | heap = [[5,0,"a"]], _ = 1, f2 = 2, right = 'b' |
| 14 | `for c in left:` | letters on the left | c = 'c' |
| 15 | `codes[c] = "0" + codes[c]` | add 0 in front | codes = {"a":"","b":"","c":"0"} |
| 16 | `for c in left:` | letters on the left | - |
| 17 | `for c in right:` | letters on the right | c = 'b' |
| 18 | `codes[c] = "1" + codes[c]` | add 1 in front | codes = {"a":"","b":"1","c":"0"} |
| 19 | `for c in right:` | letters on the right | - |
| 20 | `heapq.heappush(heap, (f1 + f2, order, left + right))` | joined group | heap = [[3,3,"cb"],[5,0,"a"]] |
| 21 | `order += 1` | next tie number | order = 4 |
| 22 | `while len(heap) > 1:` | more than one group | - |
| 23 | `f1, _, left = heapq.heappop(heap)` | smallest group | heap = [[5,0,"a"]], f1 = 3, _ = 3, left = 'cb' |
| 24 | `f2, _, right = heapq.heappop(heap)` | next smallest | heap = [], _ = 0, f2 = 5, right = 'a' |
| 25 | `for c in left:` | letters on the left | c = 'c' |
| 26 | `codes[c] = "0" + codes[c]` | add 0 in front | codes = {"a":"","b":"1","c":"00"} |
| 27 | `for c in left:` | letters on the left | c = 'b' |
| 28 | `codes[c] = "0" + codes[c]` | add 0 in front | codes = {"a":"","b":"01","c":"00"} |
| 29 | `for c in left:` | letters on the left | - |
| 30 | `for c in right:` | letters on the right | c = 'a' |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `["a=1","b=01","c=00"]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| chars | str[] | `a, b, c` |
| freqs | int[] | `5, 2, 1` |

**Rule:** Different characters, one positive count for each, up to 8.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | chars = ["a"], freqs = [3] | ["a=0"] | One letter | O(1) |
| Average | chars = ["a","b","c"], freqs = [5,2,1] | ["a=1","b=01","c=00"] | Small tree | O(n log n) |
| Worst | chars = ["a","b","c","d","e","f"], freqs = [45,13,12,16,9,5] | ["a=0","b=101","c=100","d=111","e=1101","f=1100"] | Textbook set | O(n log n) |

## Hints and notes

- **Use it when:** frequent symbols should get short codes
- **Clue words:** optimal prefix code, compression
- **Do not use it when:** all symbols are equally common
- **Common mistake:** making one code the start of another
- **Remember:** "Join the two smallest"
