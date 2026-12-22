---
id: handson-strings-18-group-anagrams-with-accents
title: "Group Anagrams with Accents"
site: handson
level: strings
number: 18
topic: "Hashing and Unicode"
data_structure: "List and Dictionary"
method: "Clean, sort letters, group"
time: "O(n * k log k)"
space: "O(n * k)"
---

# 18. Group Anagrams with Accents

Hands-on · Strings · Sheet S.No 18

## Before we start

The tools used in this question.

### 1. Cleaning accented letters (Unicode)
- **What:** The letter é can be stored as e plus a small mark.
- **Why:** Split the letter from its mark, then drop the mark, so café and cafe match.

**Python**
```python
import unicodedata
x = unicodedata.normalize('NFKD', 'é')  # e + mark
len(x)                                   # 2
```
**Java**
```java
String x = java.text.Normalizer.normalize("é", java.text.Normalizer.Form.NFKD); // e + mark
x.length();                              // 2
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

### 9. Sorting
- **What:** Arranging items in order, like apples from small to big.
- **Why:** Many problems become easy after sorting. It costs O(n log n).

**Python**
```python
sorted([3, 1, 2])       # new list [1, 2, 3]
a = [3, 1]; a.sort()    # changes a itself
```
**Java**
```java
int[] a = {3, 1, 2};
Arrays.sort(a);        // a is now 1, 2, 3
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

### 11. join() and StringBuilder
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

Given product names across languages (with accents), group names that are anagrams after normalization (case folding, NFKD handling, accent removal).

## What kind of question?

| Point | Answer |
|---|---|
| Data structure | List and Dictionary |
| Topic | Hashing and Unicode |
| Method | Clean, sort letters, group |
| Time | O(n * k log k) |
| Space | O(n * k) |

## Real-life example

Fruit stickers in different styles: remove the style, then see which use the same letters.

## Picture

```text
Café  face  Tea  ate
key: acef, acef, aet, aet
groups: [Café, face]  [Tea, ate]
```

## The idea

Lower the case, split accents off and drop them, keep letters and digits, then sort. Same key means same group.

## Code

### Python
```python
import unicodedata                                     # accent tools
def group_names(names):                                # product names
    groups = {}                                        # key -> names
    for name in names:                                 # each name
        plain = unicodedata.normalize("NFKD", name.casefold())  # split accents
        letters = [c for c in plain if c.isalnum()]    # drop marks and spaces
        key = "".join(sorted(letters))                 # same letters, same key
        groups.setdefault(key, []).append(name)        # put into its group
    return [" + ".join(g) for g in groups.values()]    # one text per group

print(group_names(['Tea']))  # best case
print(group_names(['Café', 'face', 'Tea', 'ate', 'kiwi']))  # average case
print(group_names(['abc', 'acb', 'bac', 'bca', 'cab', 'cba']))  # worst case
```

### Java
```java
import java.util.*;                                   // ready-made Java tools

public class Main {                                   // all Java code sits in a class
    static List<String> groupNames(String[] names) {                 // product names
        Map<String, List<String>> groups = new LinkedHashMap<>();    // key -> names
        for (String name : names) {                                  // each name
            String plain = java.text.Normalizer.normalize(name.toLowerCase(), java.text.Normalizer.Form.NFKD); // split accents
            char[] letters = plain.replaceAll("[^\\p{L}\\p{N}]", "").toCharArray(); // drop marks and spaces
            Arrays.sort(letters);                                    // same letters, same order
            groups.computeIfAbsent(new String(letters), k -> new ArrayList<>()).add(name); // put into its group
        }                                             // end of this block
        List<String> out = new ArrayList<>();                        // one text per group
        for (List<String> g : groups.values()) out.add(String.join(" + ", g)); // join names
        return out;                                                  // all groups
    }                                                 // end of this block

    static String show(Object o) {                       // turn any answer into text
        if (o instanceof String) return "\"" + o + "\"";      // text in quotes
        if (o instanceof int[]) return Arrays.toString((int[]) o).replace(" ", "");   // array
        if (o instanceof List) { List<String> r = new ArrayList<>(); for (Object x : (List<?>) o) r.add(show(x)); return "[" + String.join(",", r) + "]"; } // list
        if (o instanceof Object[]) return show(Arrays.asList((Object[]) o));           // array of items
        return String.valueOf(o);                        // number or true/false
    }

    public static void main(String[] args) {             // program starts here
        System.out.println(show(groupNames(new String[]{"Tea"})));  // best case
        System.out.println(show(groupNames(new String[]{"Café", "face", "Tea", "ate", "kiwi"})));  // average case
        System.out.println(show(groupNames(new String[]{"abc", "acb", "bac", "bca", "cab", "cba"})));  // worst case
    }                                                    // end of main
}                                                     // end of class
```

## Step by step

Input (average case): names = ["Caf\u00e9","face","Tea","ate","kiwi"]

| Step | Code line | What we are doing | What changed |
|---|---|---|---|
| 1 | `groups = {}` | key -> names | names = ["Caf\u00e9","face","Tea","ate","kiwi"], groups = {} |
| 2 | `for name in names:` | each name | name = 'Café' |
| 3 | `plain = unicodedata.normalize("NFKD", name.casefold())` | split accents | plain = 'café' |
| 4 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = 'c' |
| 5 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = 'a' |
| 6 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = 'f' |
| 7 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = 'e' |
| 8 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = '́' |
| 9 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | letters = ["c","a","f","e"] |
| 10 | `key = "".join(sorted(letters))` | same letters, same key | key = 'acef' |
| 11 | `groups.setdefault(key, []).append(name)` | put into its group | groups = {"acef":["Caf\u00e9"]} |
| 12 | `for name in names:` | each name | name = 'face' |
| 13 | `plain = unicodedata.normalize("NFKD", name.casefold())` | split accents | plain = 'face' |
| 14 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = 'f' |
| 15 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = 'a' |
| 16 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = 'c' |
| 17 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = 'e' |
| 18 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | letters = ["f","a","c","e"] |
| 19 | `key = "".join(sorted(letters))` | same letters, same key | - |
| 20 | `groups.setdefault(key, []).append(name)` | put into its group | groups = {"acef":["Caf\u00e9","face"]} |
| 21 | `for name in names:` | each name | name = 'Tea' |
| 22 | `plain = unicodedata.normalize("NFKD", name.casefold())` | split accents | plain = 'tea' |
| 23 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = 't' |
| 24 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = 'e' |
| 25 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | c = 'a' |
| 26 | `letters = [c for c in plain if c.isalnum()]` | drop marks and spaces | letters = ["t","e","a"] |
| 27 | `key = "".join(sorted(letters))` | same letters, same key | key = 'aet' |
| 28 | `groups.setdefault(key, []).append(name)` | put into its group | groups = {"acef":["Caf\u00e9","face"],"aet":["... |
| 29 | `for name in names:` | each name | name = 'ate' |
| 30 | `plain = unicodedata.normalize("NFKD", name.casefold())` | split accents | plain = 'ate' |

Only the first 30 steps are shown here. The website data has more.

**Answer:** `["Café + face","Tea + ate","kiwi"]`

## Try your own input

On the website, type your values and watch each step.

| Box | Type | Example to type |
|---|---|---|
| names | str[] | `Café, face, Tea, ate, kiwi` |

**Rule:** Names separated by commas.

## Best, average and worst case

| Case | Input | Output | Why | Time |
|---|---|---|---|---|
| Best | names = ["Tea"] | ["Tea"] | One name | O(k log k) |
| Average | names = ["Caf\u00e9","face","Tea","ate","kiwi"] | ["Café + face","Tea + ate","kiwi"] | Two groups and one alone | O(n * k log k) |
| Worst | names = ["abc","acb","bac","bca","cab","cba"] | ["abc + acb + bac + bca + cab + cba"] | All in one group | O(n * k log k) |

## Hints and notes

- **Use it when:** words may look different but use the same letters
- **Clue words:** anagram, normalize, accents
- **Do not use it when:** accents must count as different letters
- **Common mistake:** comparing before lowering and cleaning
- **Remember:** "Clean, sort, group"
