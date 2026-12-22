---
id: handson-strings-21-count-log-event-types
title: "Count Log Event Types"
site: handson
level: strings
number: 21
topic: "Frequency counting"
data_structure: "List and Dictionary"
method: "Count and keep the biggest"
time: "O(n)"
space: "O(k)"
---

# 21. Count Log Event Types

Hands-on · Strings · Sheet S.No 20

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

### 5. Dictionary (HashMap in Java)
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

### 6. min() and max()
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

### 7. join() and StringBuilder
- **What:** Glues many small texts into one.
- **Why:** Faster than adding to a string again and again.

**Python**
```python
''.join(['a', 'b'])     # 'ab'
```
**Java**
```java
StringBuilder sb = new StringBuilder();
sb.append("a");              // add text
sb.append("b");              // add text
sb.toString();               // "ab"
```

## The question

Given a log with event types (INFO, WARN, ERROR), count the frequency of each type and identify the most common one.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | List and Dictionary |
| Topic | Frequency counting |
| Method | Count and keep the biggest |
| Time | O(n) |
| Space | O(k) |

## Real-life example

Tally marks for each fruit sold today.

## Picture

```text
INFO ERROR INFO WARN INFO
INFO=3 ERROR=1 WARN=1 -> most common INFO
```

## The idea

One pass builds the counts. Then pick the type with the biggest count.

## Code

### Python
```python
def most_common(events):                  # log lines
    count = {}                            # type -> times
    for e in events:                      # read each event
        count[e] = count.get(e, 0) + 1    # count it
    top = max(count, key=count.get)       # first type with most
    parts = ["%s=%d" % (k, v) for k, v in count.items()]  # report pieces
    return ", ".join(parts) + " | most common: " + top    # final report

print(most_common(['INFO']))  # best case
print(most_common(['INFO', 'ERROR', 'INFO', 'WARN', 'INFO']))  # average case
print(most_common(['ERROR', 'WARN', 'INFO', 'DEBUG', 'FATAL', 'TRACE']))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String mostCommon(String[] events) {                   // log lines
        Map<String, Integer> count = new LinkedHashMap<>();       // type -> times
        for (String e : events) count.merge(e, 1, Integer::sum);  // count it
        String top = null;                                        // best type
        List<String> parts = new ArrayList<>();                   // report pieces
        for (String k : count.keySet()) {                         // every type
            if (top == null || count.get(k) > count.get(top)) top = k; // first with most
            parts.add(k + "=" + count.get(k));                    // add to report
        }                                             // end of this block
        return String.join(", ", parts) + " | most common: " + top; // final report
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(mostCommon(new String[]{"INFO"})));  // best case
        System.out.println(show(mostCommon(new String[]{"INFO", "ERROR", "INFO", "WARN", "INFO"})));  // average case
        System.out.println(show(mostCommon(new String[]{"ERROR", "WARN", "INFO", "DEBUG", "FATAL", "TRACE"})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): events = ["INFO","ERROR","INFO","WARN","INFO"]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `count = {}` | type -> times | events = ["INFO","ERROR","INFO","WARN","INFO"], count = {} |
| 2 | `for e in events:` | read each event | e = 'INFO' |
| 3 | `count[e] = count.get(e, 0) + 1` | count it | count = {"INFO":1} |
| 4 | `for e in events:` | read each event | e = 'ERROR' |
| 5 | `count[e] = count.get(e, 0) + 1` | count it | count = {"INFO":1,"ERROR":1} |
| 6 | `for e in events:` | read each event | e = 'INFO' |
| 7 | `count[e] = count.get(e, 0) + 1` | count it | count = {"INFO":2,"ERROR":1} |
| 8 | `for e in events:` | read each event | e = 'WARN' |
| 9 | `count[e] = count.get(e, 0) + 1` | count it | count = {"INFO":2,"ERROR":1,"WARN":1} |
| 10 | `for e in events:` | read each event | e = 'INFO' |
| 11 | `count[e] = count.get(e, 0) + 1` | count it | count = {"INFO":3,"ERROR":1,"WARN":1} |
| 12 | `for e in events:` | read each event | - |
| 13 | `top = max(count, key=count.get)` | first type with most | top = 'INFO' |
| 14 | `parts = ["%s=%d" % (k, v) for k, v in count.items()]` | report pieces | k = 'INFO', v = 3 |
| 15 | `parts = ["%s=%d" % (k, v) for k, v in count.items()]` | report pieces | k = 'ERROR', v = 1 |
| 16 | `parts = ["%s=%d" % (k, v) for k, v in count.items()]` | report pieces | k = 'WARN' |
| 17 | `parts = ["%s=%d" % (k, v) for k, v in count.items()]` | report pieces | parts = ["INFO=3","ERROR=1","WARN=1"] |
| 18 | `return ", ".join(parts) + " \| most common: " + top` | final report | - |

**Answer:** `"INFO=3, ERROR=1, WARN=1 | most common: INFO"`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| events | str[] | `INFO, ERROR, INFO, WARN, INFO` |

**Rule:** At least one event.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | events = ["INFO"] | "INFO=1 \| most common: INFO" | One event | O(1) |
| Average | events = ["INFO","ERROR","INFO","WARN","INFO"] | "INFO=3, ERROR=1, WARN=1 \| most common: INFO" | Three types | O(n) |
| Worst | events = ["ERROR","WARN","INFO","DEBUG","FATAL... | "ERROR=1, WARN=1, INFO=1, DEBUG=1, FATAL=1, TRACE=1 \| most common: ERROR" | All different | O(n) |

## Hints and notes

- **Use it when:** you need totals per category
- **Clue words:** frequency, most common, log
- **Do not use it when:** you need the order of events
- **Common mistake:** resetting the count inside the loop
- **Remember:** "One pass, one map"
