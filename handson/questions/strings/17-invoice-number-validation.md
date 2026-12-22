---
id: handson-strings-17-invoice-number-validation
title: "Invoice Number Validation"
site: handson
level: strings
number: 17
topic: "Regular expression and Maths"
data_structure: "Text"
method: "Pattern, then range check"
time: "O(n)"
space: "O(1)"
---

# 17. Invoice Number Validation

Hands-on · Strings · Sheet S.No 17

## Before we start

The tools used in this question.

### 1. Regular expression (pattern)
- **What:** A short rule that describes what a text should look like, like a shape sorter for letters.
- **Why:** To check or find text such as emails and phone numbers. `\d` is a digit, `+` means one or more, `{6}` means exactly six.

**Python**
```python
import re
re.fullmatch(r'\d{6}', '123456')   # whole text matches
re.findall(r'\d+', 'a1b22')       # ['1', '22']
```
**Java**
```java
"123456".matches("\\d{6}");           // whole text matches
java.util.regex.Matcher m = java.util.regex.Pattern.compile("\\d+").matcher("a1b22");
while (m.find()) System.out.println(m.group()); // 1 then 22
```

### 2. Function (method in Java)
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

### 3. Parameter, argument and return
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

### 4. Array (list in Python)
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

### 7. Recursion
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

Invoices follow INV-<year><month>-<serial>, e.g. INV-202511-000123: year 4 digits, month 01 to 12, serial exactly 6 digits. The sheet mentions a checksum stub, so `checksum_ok` is a placeholder that accepts everything.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text |
| Topic | Regular expression and Maths |
| Method | Pattern, then range check |
| Time | O(n) |
| Space | O(1) |

## Real-life example

A fruit box label must have the date and a six digit box number.

## Picture

```text
INV - 2025 11 - 000123
      year month serial
```

## The idea

The pattern checks the shape and the month. The checksum function is left for your company's rule.

## Code

### Python
```python
import re                                        # pattern tools
def checksum_ok(serial):                         # stub for the company rule
    return True                                  # replace with the real formula
def valid_invoice(code):                         # text to check
    m = re.fullmatch(r"INV-(\d{4})(0[1-9]|1[0-2])-(\d{6})", code)  # shape and month
    if m is None:                                # wrong shape
        return False                             # not valid
    return checksum_ok(m.group(3))               # check the serial

print(valid_invoice('INV'))  # best case
print(valid_invoice('INV-202511-000123'))  # average case
print(valid_invoice('INV-202513-000123'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean checksumOk(String serial) {          // stub for the company rule
        return true;                                    // replace with the real formula
    }                                                 // end of this block
    static boolean validInvoice(String code) {          // text to check
        java.util.regex.Matcher m = java.util.regex.Pattern.compile("INV-(\\d{4})(0[1-9]|1[0-2])-(\\d{6})").matcher(code); // shape and month
        if (!m.matches()) return false;                 // wrong shape
        return checksumOk(m.group(3));                  // check the serial
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(validInvoice("INV")));  // best case
        System.out.println(show(validInvoice("INV-202511-000123")));  // average case
        System.out.println(show(validInvoice("INV-202513-000123")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): code = 'INV-202511-000123'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `m = re.fullmatch(r"INV-(\d{4})(0[1-9]\|1[0-2])-(\d{6})", code)` | shape and month | code = 'INV-202511-000123', m = "<re.Match object; span=(0, 17), matc... |
| 2 | `if m is None:` | wrong shape | - |
| 3 | `return checksum_ok(m.group(3))` | check the serial | - |
| 4 | `return True` | replace with the real formula | serial = '000123' |

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| code | str | `INV-202511-000123` |

**Rule:** Any text.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | code = 'INV' | false | Too short | O(1) |
| Average | code = 'INV-202511-000123' | true | A correct invoice | O(n) |
| Worst | code = 'INV-202513-000123' | false | Month 13 is refused | O(n) |

## Hints and notes

- **Use it when:** an ID has a fixed layout
- **Clue words:** validate format, checksum
- **Do not use it when:** the number only needs to be unique
- **Common mistake:** allowing month 00 or 13
- **Remember:** "Shape, range, checksum"
