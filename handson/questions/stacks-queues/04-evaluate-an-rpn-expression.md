---
id: handson-stacks-queues-04-evaluate-an-rpn-expression
title: "Evaluate an RPN Expression"
site: handson
level: stacks-queues
number: 4
topic: "Stack"
data_structure: "List as stack"
method: "Pop two, push the result"
time: "O(n)"
space: "O(n)"
---

# 4. Evaluate an RPN Expression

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

## The question

Given tokens of an RPN expression (e.g. ["2","1","+","3","*"]), use a list as a stack to compute the result.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | List as stack |
| Topic | Stack |
| Method | Pop two, push the result |
| Time | O(n) |
| Space | O(n) |

## Real-life example

A juicer counter: keep fruits on a pile. When a machine sign comes, take the top two, mix them and put the result back.

## Picture

```text
2 1 + 3 *
push 2, push 1,  +  -> 3
push 3,          *  -> 9
```

## The idea

Numbers are pushed. An operator takes the top two and pushes the answer.

## Code

### Python
```python
def rpn(tokens):                         # numbers and operators
    stack = []                           # values waiting
    for t in tokens:                     # read each token
        if t in ("+", "-", "*", "/"):    # it is an operator
            b = stack.pop()              # second number
            a = stack.pop()              # first number
            if t == "+":                 # add
                stack.append(a + b)      # push sum
            elif t == "-":               # subtract
                stack.append(a - b)      # push difference
            elif t == "*":               # multiply
                stack.append(a * b)      # push product
            else:                        # divide
                stack.append(int(a / b)) # cut toward zero
        else:                            # it is a number
            stack.append(int(t))         # push it
    return stack[-1]                     # final answer

print(rpn(['7']))  # best case
print(rpn(['2', '1', '+', '3', '*']))  # average case
print(rpn(['1', '2', '3', '4', '5', '+', '+', '+', '+']))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static int rpn(String[] tokens) {                  // numbers and operators
        Deque<Integer> stack = new ArrayDeque<>();     // values waiting
        for (String t : tokens) {                      // read each token
            if (t.length() == 1 && "+-*/".contains(t)) { // it is an operator
                int b = stack.pop(), a = stack.pop();  // second and first number
                if (t.equals("+")) stack.push(a + b);  // push sum
                else if (t.equals("-")) stack.push(a - b); // push difference
                else if (t.equals("*")) stack.push(a * b); // push product
                else stack.push(a / b);                // cut toward zero
            } else stack.push(Integer.parseInt(t));    // push it
        }                                             // end of this block
        return stack.peek();                           // final answer
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(rpn(new String[]{"7"})));  // best case
        System.out.println(show(rpn(new String[]{"2", "1", "+", "3", "*"})));  // average case
        System.out.println(show(rpn(new String[]{"1", "2", "3", "4", "5", "+", "+", "+", "+"})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): tokens = ["2","1","+","3","*"]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `stack = []` | values waiting | tokens = ["2","1","+","3","*"], stack = [] |
| 2 | `for t in tokens:` | read each token | t = '2' |
| 3 | `if t in ("+", "-", "*", "/"):` | it is an operator | - |
| 4 | `stack.append(int(t))` | push it | stack = [2] |
| 5 | `for t in tokens:` | read each token | t = '1' |
| 6 | `if t in ("+", "-", "*", "/"):` | it is an operator | - |
| 7 | `stack.append(int(t))` | push it | stack = [2,1] |
| 8 | `for t in tokens:` | read each token | t = '+' |
| 9 | `if t in ("+", "-", "*", "/"):` | it is an operator | - |
| 10 | `b = stack.pop()` | second number | stack = [2], b = 1 |
| 11 | `a = stack.pop()` | first number | stack = [], a = 2 |
| 12 | `if t == "+":` | add | - |
| 13 | `stack.append(a + b)` | push sum | stack = [3] |
| 14 | `for t in tokens:` | read each token | t = '3' |
| 15 | `if t in ("+", "-", "*", "/"):` | it is an operator | - |
| 16 | `stack.append(int(t))` | push it | stack = [3,3] |
| 17 | `for t in tokens:` | read each token | t = '*' |
| 18 | `if t in ("+", "-", "*", "/"):` | it is an operator | - |
| 19 | `b = stack.pop()` | second number | stack = [3], b = 3 |
| 20 | `a = stack.pop()` | first number | stack = [], a = 3 |
| 21 | `if t == "+":` | add | - |
| 22 | `elif t == "-":` | subtract | - |
| 23 | `elif t == "*":` | multiply | - |
| 24 | `stack.append(a * b)` | push product | stack = [9] |
| 25 | `for t in tokens:` | read each token | - |
| 26 | `return stack[-1]` | final answer | - |

**Answer:** `9`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| tokens | str[] | `2, 1, +, 3, *` |

**Rule:** A correct RPN expression with whole numbers and + - * /.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | tokens = ["7"] | 7 | One number | O(1) |
| Average | tokens = ["2","1","+","3","*"] | 9 | Two operators | O(n) |
| Worst | tokens = ["1","2","3","4","5","+","+","+","+"] | 15 | All numbers wait on the stack first | O(n) |

## Hints and notes

- **Use it when:** operators come after their numbers
- **Clue words:** RPN, postfix, tokens
- **Do not use it when:** the expression has brackets in the normal (infix) form
- **Common mistake:** taking a and b in the wrong order
- **Remember:** "The first pop is the second number"
