---
id: handson-strings-15-email-validation-with-company-rules
title: "Email Validation with Company Rules"
site: handson
level: strings
number: 15
topic: "Regular expression"
data_structure: "Text"
method: "Match a pattern"
time: "O(n)"
space: "O(1)"
---

# 15. Email Validation with Company Rules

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

## The question

Email validation with enterprise rules using a regular expression. Rules used here: name starts with a letter, may use letters, digits and . _ + - with no double dots; domain ends in .com, .in, .org or .edu.

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | Text |
| Topic | Regular expression |
| Method | Match a pattern |
| Time | O(n) |
| Space | O(1) |

## Real-life example

A school gate checks your ID card shape before letting you in.

## Picture

```text
ravi.k@college.edu   ok
1abc@x.com           starts with digit -> no
a..b@x.com           double dot -> no
```

## The idea

One pattern for the shape, plus a separate check for double dots.

## Code

### Python
```python
import re                                   # pattern tools
def valid_email(email):                     # text to check
    name = r"[A-Za-z][A-Za-z0-9._+-]*"      # starts with a letter
    domain = r"([A-Za-z0-9-]+\.)+(com|in|org|edu)"  # allowed endings
    if ".." in email or ".@" in email:      # dots in bad places
        return False                        # not valid
    ok = re.fullmatch(name + "@" + domain, email)  # match whole text
    return ok is not None                   # true when it matched

print(valid_email('a..b@x.com'))  # best case
print(valid_email('ravi.k@college.edu'))  # average case
print(valid_email('someone@mail.example.xyz'))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static boolean validEmail(String email) {                  // text to check
        String name = "[A-Za-z][A-Za-z0-9._+-]*";              // starts with a letter
        String domain = "([A-Za-z0-9-]+\\.)+(com|in|org|edu)";   // allowed endings
        if (email.contains("..") || email.contains(".@")) return false; // dots in bad places
        return email.matches(name + "@" + domain);             // match whole text
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(validEmail("a..b@x.com")));  // best case
        System.out.println(show(validEmail("ravi.k@college.edu")));  // average case
        System.out.println(show(validEmail("someone@mail.example.xyz")));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): email = 'ravi.k@college.edu'

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `name = r"[A-Za-z][A-Za-z0-9._+-]*"` | starts with a letter | email = 'ravi.k@college.edu', name = '[A-Za-z][A-Za-z0-9._+-]*' |
| 2 | `domain = r"([A-Za-z0-9-]+\.)+(com\|in\|org\|edu)"` | allowed endings | domain = '([A-Za-z0-9-]+\\.)+(com\|in\|org\|edu)' |
| 3 | `if ".." in email or ".@" in email:` | dots in bad places | - |
| 4 | `ok = re.fullmatch(name + "@" + domain, email)` | match whole text | ok = "<re.Match object; span=(0, 18), matc... |
| 5 | `return ok is not None` | true when it matched | - |

**Answer:** `true`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| email | str | `ravi.k@college.edu` |

**Rule:** Any text.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | email = 'a..b@x.com' | false | Fails the dot check first | O(n) |
| Average | email = 'ravi.k@college.edu' | true | A good address | O(n) |
| Worst | email = 'someone@mail.example.xyz' | false | Looks right until the ending | O(n) |

## Hints and notes

- **Use it when:** text must follow a fixed shape
- **Clue words:** validate email, pattern
- **Do not use it when:** you must prove the mailbox exists; send a mail instead
- **Common mistake:** not matching the whole text
- **Remember:** "Shape first, rules next"
