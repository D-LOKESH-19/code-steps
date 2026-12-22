---
id: handson-strings-16-extract-phone-numbers-from-text
title: "Extract Phone Numbers from Text"
site: handson
level: strings
number: 16
topic: "Regular expression"
data_structure: "Text"
method: "Find all matches"
time: "O(n)"
space: "O(n)"
---

# 16. Extract Phone Numbers from Text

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

## The question

Natural text: extract phone numbers in multiple formats. Formats used here: 10 digits, 5-5 with space or dash, 3-3-4 with space or dash, with an optional +91.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text |
| Topic | Regular expression |
| Method | Find all matches |
| Time | O(n) |
| Space | O(n) |

## Real-life example

Picking only the mangoes out of a mixed basket.

## Picture

```text
"Call 98765-43210 or +91 9123456780"
found: 98765-43210 , +91 9123456780
```

## The idea

Write one pattern with choices, then collect every match.

## Code

### Python
```python
import re                                       # pattern tools
def phones(text):                               # any sentence
    code = r"(?:\+91[ -]?)?"                    # optional country code
    body = r"(?:\d{5}[ -]?\d{5}|\d{3}[ -]\d{3}[ -]\d{4})"  # two layouts
    pattern = r"(?<!\d)" + code + body + r"(?!\d)"  # not part of a longer number
    found = re.findall(pattern, text)           # all matches
    return found                                # the phone numbers

print(phones('no number here'))  # best case
print(phones('Call 98765-43210 or +91 9123456780'))  # average case
print(phones('9876543210, 987 654 3210, 123456789012'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<String> phones(String text) {                     // any sentence
        String code = "(?:\\+91[ -]?)?";                            // optional country code
        String body = "(?:\\d{5}[ -]?\\d{5}|\\d{3}[ -]\\d{3}[ -]\\d{4})"; // two layouts
        java.util.regex.Matcher m = java.util.regex.Pattern.compile("(?<!\\d)" + code + body + "(?!\\d)").matcher(text); // search tool
        List<String> found = new ArrayList<>();                   // matches
        while (m.find()) found.add(m.group());                    // collect each one
        return found;                                             // the phone numbers
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(phones("no number here")));  // best case
        System.out.println(show(phones("Call 98765-43210 or +91 9123456780")));  // average case
        System.out.println(show(phones("9876543210, 987 654 3210, 123456789012")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): text = 'Call 98765-43210 or +91 9123456780'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `code = r"(?:\+91[ -]?)?"` | optional country code | text = 'Call 98765-43210 or +91 9123456780', code = '(?:\\+91[ -]?)?' |
| 2 | `body = r"(?:\d{5}[ -]?\d{5}\|\d{3}[ -]\d{3}[ -]\d{4})"` | two layouts | body = '(?:\\d{5}[ -]?\\d{5}\|\\d{3}[ -]\\d{3... |
| 3 | `pattern = r"(?<!\d)" + code + body + r"(?!\d)"` | not part of a longer number | pattern = '(?<!\\d)(?:\\+91[ -]?)?(?:\\d{5}[ -]... |
| 4 | `found = re.findall(pattern, text)` | all matches | found = ["98765-43210","+91 9123456780"] |
| 5 | `return found` | the phone numbers | - |

**Answer:** `["98765-43210","+91 9123456780"]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| text | str | `Call 98765-43210 or +91 9123456780` |

**Rule:** Any sentence up to 100 characters.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | text = 'no number here' | [] | Nothing found | O(n) |
| Average | text = 'Call 98765-43210 or +91 9123456780' | ["98765-43210","+91 9123456780"] | Two formats | O(n) |
| Worst | text = '9876543210, 987 654 3210, 123456789012' | ["9876543210","987 654 3210"] | Three kinds, the long one is skipped | O(n) |

## Hints and notes

- **Use it when:** you must pull patterns out of free text
- **Clue words:** extract, find all, multiple formats
- **Do not use it when:** the data is already in columns
- **Common mistake:** matching part of a longer number
- **Remember:** "Say what may come before and after"
