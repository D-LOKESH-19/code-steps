---
id: hackerrank-easy-03-validate-properly-nested-brackets
title: "Validate Properly Nested Brackets"
site: hackerrank
level: easy
number: 3
topic: "Stack"
data_structure: "Text and Stack"
method: "Push opening, match closing"
time: "O(n)"
space: "O(n)"
---

# 3. Validate Properly Nested Brackets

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

### 7. Stack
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

### 8. Dictionary (HashMap in Java)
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

You get a text of brackets `()[]{}`. Return true if every bracket is closed by the same kind and in the right order.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text and Stack |
| Topic | Stack |
| Method | Push opening, match closing |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Fruit boxes inside boxes: the box you closed the lid on last must be opened first.

## Picture

```text
text: { [ ( ) ] }
stack: {  ->  {[  ->  {[(  ->  {[  ->  {  -> empty = valid
```

## The idea

Every closing bracket must match the **latest** open bracket. A stack gives us the latest one.

## Code

### Python
```python
def is_valid(s):                          # s is the text of brackets
    pairs = {")": "(", "]": "[", "}": "{"}  # closing -> its opening
    stack = []                            # open brackets waiting
    for ch in s:                          # read one bracket at a time
        if ch not in pairs:               # it is an opening bracket
            stack.append(ch)              # keep it on the stack
        elif not stack or stack.pop() != pairs[ch]:  # no partner or wrong partner
            return False                  # not valid
    return not stack                      # valid only if nothing is left open

print(is_valid(')('))  # best case
print(is_valid('{[()]}'))  # average case
print(is_valid('(((((('))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean isValid(String s) {                 // s is the text of brackets
        Deque<Character> stack = new ArrayDeque<>();   // open brackets waiting
        for (char ch : s.toCharArray()) {              // read one bracket at a time
            if (ch == '(' || ch == '[' || ch == '{')   // it is an opening bracket
                stack.push(ch);                        // keep it on the stack
            else {                                     // it is a closing bracket
                char need = ch == ')' ? '(' : ch == ']' ? '[' : '{'; // the partner it needs
                if (stack.isEmpty() || stack.pop() != need) // no partner or wrong partner
                    return false;                      // not valid
            }                                         // end of this block
        }                                             // end of this block
        return stack.isEmpty();                        // valid only if nothing is left open
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(isValid(")(")));  // best case
        System.out.println(show(isValid("{[()]}")));  // average case
        System.out.println(show(isValid("((((((")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): s = '{[()]}'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `pairs = {")": "(", "]": "[", "}": "{"}` | closing -> its opening | s = '{[()]}', pairs = {")":"(","]":"[","}":"{"} |
| 2 | `stack = []` | open brackets waiting | stack = [] |
| 3 | `for ch in s:` | read one bracket at a time | ch = '{' |
| 4 | `if ch not in pairs:` | it is an opening bracket | - |
| 5 | `stack.append(ch)` | keep it on the stack | stack = ["{"] |
| 6 | `for ch in s:` | read one bracket at a time | ch = '[' |
| 7 | `if ch not in pairs:` | it is an opening bracket | - |
| 8 | `stack.append(ch)` | keep it on the stack | stack = ["{","["] |
| 9 | `for ch in s:` | read one bracket at a time | ch = '(' |
| 10 | `if ch not in pairs:` | it is an opening bracket | - |
| 11 | `stack.append(ch)` | keep it on the stack | stack = ["{","[","("] |
| 12 | `for ch in s:` | read one bracket at a time | ch = ')' |
| 13 | `if ch not in pairs:` | it is an opening bracket | - |
| 14 | `elif not stack or stack.pop() != pairs[ch]:` | no partner or wrong partner | stack = ["{","["] |
| 15 | `for ch in s:` | read one bracket at a time | ch = ']' |
| 16 | `if ch not in pairs:` | it is an opening bracket | - |
| 17 | `elif not stack or stack.pop() != pairs[ch]:` | no partner or wrong partner | stack = ["{"] |
| 18 | `for ch in s:` | read one bracket at a time | ch = '}' |
| 19 | `if ch not in pairs:` | it is an opening bracket | - |
| 20 | `elif not stack or stack.pop() != pairs[ch]:` | no partner or wrong partner | stack = [] |
| 21 | `for ch in s:` | read one bracket at a time | - |
| 22 | `return not stack` | valid only if nothing is left open | - |

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| s | str | `{[()]}` |

**Rule:** Only brackets ( ) [ ] { }.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | s = ')(' | false | First letter is a wrong closer, stop at once | O(1) |
| Average | s = '{[()]}' | true | All match | O(n) |
| Worst | s = '((((((' | false | Never closed: read all and keep all on the stack | O(n) |

## Hints and notes

- **Use it when:** things must close in reverse order of opening
- **Clue words:** brackets, nested, balanced, matching
- **Do not use it when:** there is only one bracket type and you only need a count
- **Common mistake:** forgetting to check that the stack is empty at the end
- **Remember:** "Last opened, first closed"
