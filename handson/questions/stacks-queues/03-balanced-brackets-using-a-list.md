---
id: handson-stacks-queues-03-balanced-brackets-using-a-list
title: "Balanced Brackets using a List"
site: handson
level: stacks-queues
number: 3
topic: "Stack"
data_structure: "List as stack"
method: "Push opening, pop on closing"
time: "O(n)"
space: "O(n)"
---

# 3. Balanced Brackets using a List

Hands-on · Stacks Queues · Sheet S.No 3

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

### 6. for loop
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

### 8. Stack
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

### 9. Dictionary (HashMap in Java)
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

## The question

Given a string of brackets like "({[]})", use a list as a stack to determine if the string is balanced.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | List as stack |
| Topic | Stack |
| Method | Push opening, pop on closing |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Lunch boxes inside boxes: close the last opened lid first.

## Picture

```text
( { [ ] } )
stack: (  ({  ({[  ({  (  empty -> balanced
```

## The idea

Each closing bracket must match the last opened one.

## Code

### Python
```python
def balanced(s):                  # text of brackets
    stack = []                    # open brackets
    for ch in s:                  # one by one
        if ch in "([{":           # opening bracket
            stack.append(ch)      # push it
        else:                     # closing bracket
            if not stack:         # nothing to match
                return False      # not balanced
            top = stack.pop()     # last opened
            if top + ch not in ("()", "[]", "{}"):  # wrong pair
                return False      # not balanced
    return len(stack) == 0        # nothing left open

print(balanced(')'))  # best case
print(balanced('({[]})'))  # average case
print(balanced('(((((('))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean balanced(String s) {                  // text of brackets
        List<Character> stack = new ArrayList<>();       // open brackets
        for (char ch : s.toCharArray()) {                // one by one
            if ("([{".indexOf(ch) >= 0) stack.add(ch);   // push it
            else {                                       // closing bracket
                if (stack.isEmpty()) return false;       // nothing to match
                char top = stack.remove(stack.size() - 1); // last opened
                if ("()[]{}".indexOf("" + top + ch) < 0) return false; // wrong pair
            }                                         // end of this block
        }                                             // end of this block
        return stack.isEmpty();                          // nothing left open
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(balanced(")")));  // best case
        System.out.println(show(balanced("({[]})")));  // average case
        System.out.println(show(balanced("((((((")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = '({[]})'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `stack = []` | open brackets | s = '({[]})', stack = [] |
| 2 | `for ch in s:` | one by one | ch = '(' |
| 3 | `if ch in "([{":` | opening bracket | - |
| 4 | `stack.append(ch)` | push it | stack = ["("] |
| 5 | `for ch in s:` | one by one | ch = '{' |
| 6 | `if ch in "([{":` | opening bracket | - |
| 7 | `stack.append(ch)` | push it | stack = ["(","{"] |
| 8 | `for ch in s:` | one by one | ch = '[' |
| 9 | `if ch in "([{":` | opening bracket | - |
| 10 | `stack.append(ch)` | push it | stack = ["(","{","["] |
| 11 | `for ch in s:` | one by one | ch = ']' |
| 12 | `if ch in "([{":` | opening bracket | - |
| 13 | `if not stack:` | nothing to match | - |
| 14 | `top = stack.pop()` | last opened | stack = ["(","{"], top = '[' |
| 15 | `if top + ch not in ("()", "[]", "{}"):` | wrong pair | - |
| 16 | `for ch in s:` | one by one | ch = '}' |
| 17 | `if ch in "([{":` | opening bracket | - |
| 18 | `if not stack:` | nothing to match | - |
| 19 | `top = stack.pop()` | last opened | stack = ["("], top = '{' |
| 20 | `if top + ch not in ("()", "[]", "{}"):` | wrong pair | - |
| 21 | `for ch in s:` | one by one | ch = ')' |
| 22 | `if ch in "([{":` | opening bracket | - |
| 23 | `if not stack:` | nothing to match | - |
| 24 | `top = stack.pop()` | last opened | stack = [], top = '(' |
| 25 | `if top + ch not in ("()", "[]", "{}"):` | wrong pair | - |
| 26 | `for ch in s:` | one by one | - |
| 27 | `return len(stack) == 0` | nothing left open | - |

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `({[]})` |

**Rule:** Only brackets ( ) [ ] { }.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = ')' | false | Fails at once | O(1) |
| Average | s = '({[]})' | true | All match | O(n) |
| Worst | s = '((((((' | false | All stay open | O(n) |

## Hints and notes

- **Use it when:** the last opened must close first
- **Clue words:** balanced, matching brackets
- **Do not use it when:** one bracket type only; a counter is enough
- **Common mistake:** popping an empty stack
- **Remember:** "Last in, first out"
