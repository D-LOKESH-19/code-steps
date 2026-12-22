---
id: handson-stacks-queues-06-text-editor-undo-and-redo
title: "Text Editor Undo and Redo"
site: handson
level: stacks-queues
number: 6
topic: "Stack design"
data_structure: "Two stacks"
method: "Undo moves to redo"
time: "O(1) per action"
space: "O(n)"
---

# 6. Text Editor Undo and Redo

Hands-on · Stacks Queues · Sheet S.No 5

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

### 6. Add to / remove from the end of a list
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

### 7. Text (String)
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

### 8. join() and StringBuilder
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

Implement a simple text editor's Undo/Redo using stacks. Actions: `type <word>`, `undo`, `redo`.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Two stacks |
| Topic | Stack design |
| Method | Undo moves to redo |
| Time | O(1) per action |
| Space | O(n) |

## Real-life example

Stacking fruit: undo takes the top one into your hand pile, redo puts it back.

## Picture

```text
type Hi, type All, undo, redo
done: [Hi, All]  -> undo -> [Hi]  redo: [All]  -> redo -> [Hi, All]
```

## The idea

`done` holds typed words, `undone` holds removed ones. Typing something new clears `undone`.

## Code

### Python
```python
def editor(actions):                        # list of actions
    done = []                               # words on screen
    undone = []                             # words we undid
    for a in actions:                       # one action at a time
        if a == "undo":                     # remove last word
            if done:                        # something to undo
                undone.append(done.pop())   # move to redo pile
        elif a == "redo":                   # bring it back
            if undone:                      # something to redo
                done.append(undone.pop())   # move back
        else:                               # typing
            done.append(a.replace("type ", "", 1))  # add the word
            undone.clear()                  # redo is no longer possible
    return " ".join(done)                   # text on screen

print(editor(['undo']))  # best case
print(editor(['type Hi', 'type All', 'undo', 'redo']))  # average case
print(editor(['type a', 'type b', 'type c', 'undo', 'undo', 'undo', 'type d', 'redo']))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static String editor(String[] actions) {                 // list of actions
        Deque<String> done = new ArrayDeque<>(), undone = new ArrayDeque<>(); // two stacks
        for (String a : actions) {                           // one action at a time
            if (a.equals("undo")) {                          // remove last word
                if (!done.isEmpty()) undone.push(done.pop()); // move to redo pile
            } else if (a.equals("redo")) {                   // bring it back
                if (!undone.isEmpty()) done.push(undone.pop()); // move back
            } else {                                         // typing
                done.push(a.replaceFirst("type ", ""));      // add the word
                undone.clear();                              // redo is no longer possible
            }                                         // end of this block
        }                                             // end of this block
        List<String> words = new ArrayList<>(done);          // copy, newest first
        Collections.reverse(words);                          // oldest first
        return String.join(" ", words);                      // text on screen
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(editor(new String[]{"undo"})));  // best case
        System.out.println(show(editor(new String[]{"type Hi", "type All", "undo", "redo"})));  // average case
        System.out.println(show(editor(new String[]{"type a", "type b", "type c", "undo", "undo", "undo", "type d", "redo"})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): actions = ["type Hi","type All","undo","redo"]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `done = []` | words on screen | actions = ["type Hi","type All","undo","redo"], done = [] |
| 2 | `undone = []` | words we undid | undone = [] |
| 3 | `for a in actions:` | one action at a time | a = 'type Hi' |
| 4 | `if a == "undo":` | remove last word | - |
| 5 | `elif a == "redo":` | bring it back | - |
| 6 | `done.append(a.replace("type ", "", 1))` | add the word | done = ["Hi"] |
| 7 | `undone.clear()` | redo is no longer possible | - |
| 8 | `for a in actions:` | one action at a time | a = 'type All' |
| 9 | `if a == "undo":` | remove last word | - |
| 10 | `elif a == "redo":` | bring it back | - |
| 11 | `done.append(a.replace("type ", "", 1))` | add the word | done = ["Hi","All"] |
| 12 | `undone.clear()` | redo is no longer possible | - |
| 13 | `for a in actions:` | one action at a time | a = 'undo' |
| 14 | `if a == "undo":` | remove last word | - |
| 15 | `if done:` | something to undo | - |
| 16 | `undone.append(done.pop())` | move to redo pile | done = ["Hi"], undone = ["All"] |
| 17 | `for a in actions:` | one action at a time | a = 'redo' |
| 18 | `if a == "undo":` | remove last word | - |
| 19 | `elif a == "redo":` | bring it back | - |
| 20 | `if undone:` | something to redo | - |
| 21 | `done.append(undone.pop())` | move back | done = ["Hi","All"], undone = [] |
| 22 | `for a in actions:` | one action at a time | - |
| 23 | `return " ".join(done)` | text on screen | - |

**Answer:** `"Hi All"`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| actions | str[] | `type Hi, type All, undo, redo` |

**Rule:** Write actions separated by commas: type word, undo, redo.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | actions = ["undo"] | "" | Nothing to undo | O(1) |
| Average | actions = ["type Hi","type All","undo","redo"] | "Hi All" | Undo then redo | O(1) each |
| Worst | actions = ["type a","type b","type c","undo","u... | "d" | New typing clears redo | O(n) total |

## Hints and notes

- **Use it when:** you must go back and forward in history
- **Clue words:** undo, redo, back button
- **Do not use it when:** only the last state matters
- **Common mistake:** not clearing redo after new typing
- **Remember:** "Two piles"
