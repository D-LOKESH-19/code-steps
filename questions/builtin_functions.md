# Revise before you start

Built-in functions in Python and Java, side by side.

⭐⭐⭐ used in 15 or more of the 70 questions · ⭐⭐ used in 4 to 14 · ⭐ good to know

## Do not confuse these first

| Job | Python | Java |
|---|---|---|
| Array length | `len(a)` | `a.length` |
| String length | `len(s)` | `s.length()` |
| Collection size | `len(x)` | `x.size()` |
| Letter at i | `s[i]` | `s.charAt(i)` |
| List item at i | `a[i]` | `list.get(i)` |
| Compare text | `a == b` | `a.equals(b)` |
| Nothing | `None` | `null` |
| True / False | `True` / `False` | `true` / `false` |

## Basics

### ⭐⭐⭐ Divide and remainder

Share fruits equally and find what is left.

**Python**
```python
print(7 // 2, 7 % 2, 7 / 2)
```
**Java**
```java
System.out.println((7 / 2) + " " + (7 % 2) + " " + (7 / 2.0));
```
**Output (both)**
```text
3 1 3.5
```
> **Don't confuse:** In Java `7 / 2` is 3. In Python `7 / 2` is 3.5 and `//` gives 3. With negative numbers the two languages can differ.

### ⭐⭐⭐ for loop and range

Repeat steps.

**Python**
```python
for i in range(0, 6, 2):
    print(i)
for f in ["apple", "kiwi"]:
    print(f)
```
**Java**
```java
for (int i = 0; i < 6; i += 2) System.out.println(i);
for (String f : new String[]{"apple", "kiwi"}) System.out.println(f);
```
**Output (both)**
```text
0
2
4
apple
kiwi
```
> **Don't confuse:** `range(start, stop, step)` never includes the stop number.

### ⭐ Print

Show something on the screen.

**Python**
```python
print("Hi", 5)
print("A", end=" "); print("B")
```
**Java**
```java
System.out.println("Hi " + 5);
System.out.print("A "); System.out.println("B");
```
**Output (both)**
```text
Hi 5
A B
```
> **Don't confuse:** Python `print` moves to a new line by itself. Java needs `println` for that.

### ⭐ Read input

Take what the user types.

**Python**
```python
name = input()
age = int(input())
nums = list(map(int, input().split()))
print(name, age, nums)
```
**Java**
```java
Scanner sc = new Scanner(System.in);
String name = sc.nextLine();
int age = Integer.parseInt(sc.nextLine());
int[] nums = Arrays.stream(sc.nextLine().split(" ")).mapToInt(Integer::parseInt).toArray();
System.out.println(name + " " + age + " " + Arrays.toString(nums));
```
**Typed input**
```text
Ravi
21
4 5 6
```
**Output (both)**
```text
Ravi 21 [4, 5, 6]
```
> **Don't confuse:** `input()` always gives text. Change it to a number before doing maths.

## String

### ⭐⭐⭐ Get a letter: charAt

Take the letter at one position. Positions start at 0.

**Python**
```python
s = "mango"
print(s[0], s[-1])
```
**Java**
```java
String s = "mango";
System.out.println(s.charAt(0) + " " + s.charAt(s.length() - 1));
```
**Output (both)**
```text
m o
```
> **Don't confuse:** Java has no `s[0]` for strings and no negative positions.

### ⭐⭐⭐ Length

Count the letters.

**Python**
```python
s = "mango"
print(len(s))
```
**Java**
```java
String s = "mango";
System.out.println(s.length());
```
**Output (both)**
```text
5
```
> **Don't confuse:** Java string is `length()` with brackets. Java array is `length` without.

### ⭐⭐⭐ Reverse and build: StringBuilder

Join many pieces fast, or turn text around.

**Python**
```python
s = "abc"
print(s[::-1])
print("".join(reversed(s)))
parts = []
parts.append("x"); parts.append("y")
print("".join(parts))
```
**Java**
```java
StringBuilder sb = new StringBuilder("abc");
System.out.println(sb.reverse());
sb.append("d"); sb.insert(0, "z");
System.out.println(sb);
sb.deleteCharAt(0); sb.setCharAt(0, 'Q');
System.out.println(sb.toString() + " " + sb.length());
```
**Python output**
```text
cba
cba
xy
```
**Java output**
```text
cba
zcbad
Qbad 4
```
> **Don't confuse:** A Java `String` cannot be changed. `StringBuilder` can.

### ⭐⭐⭐ Split and join

Break a text into words and glue them back.

**Python**
```python
s = "apple,kiwi,fig"
parts = s.split(",")
print(parts)
print("-".join(parts))
```
**Java**
```java
String s = "apple,kiwi,fig";
String[] parts = s.split(",");
System.out.println(Arrays.toString(parts));
System.out.println(String.join("-", parts));
```
**Python output**
```text
['apple', 'kiwi', 'fig']
apple-kiwi-fig
```
**Java output**
```text
[apple, kiwi, fig]
apple-kiwi-fig
```

### ⭐⭐⭐ Empty or blank

Is there anything in it?

**Python**
```python
print(not "", not "  ".strip(), len("") == 0)
```
**Java**
```java
System.out.println("".isEmpty() + " " + "  ".isBlank() + " " + ("".length() == 0));
```
**Python output**
```text
True True True
```
**Java output**
```text
true true true
```

### ⭐⭐⭐ Compare strings

Are two words the same? Which comes first?

**Python**
```python
a, b = "kiwi", "KIWI"
print(a == b, a.lower() == b.lower(), a < "mango")
```
**Java**
```java
String a = "kiwi", b = "KIWI";
System.out.println(a.equals(b) + " " + a.equalsIgnoreCase(b) + " " + (a.compareTo("mango") < 0));
```
**Python output**
```text
False True True
```
**Java output**
```text
false true true
```
> **Don't confuse:** In Java never use `==` to compare text. Use `equals`.

### ⭐⭐ Cut a part: substring

Take some letters in a row.

**Python**
```python
s = "pineapple"
print(s[0:4])
print(s[4:])
```
**Java**
```java
String s = "pineapple";
System.out.println(s.substring(0, 4));
System.out.println(s.substring(4));
```
**Output (both)**
```text
pine
apple
```
> **Don't confuse:** The end position is not included in both languages.

### ⭐⭐ Text to number and back

Change the type.

**Python**
```python
n = int("42")
t = str(n)
print(n + 1, t + "1", float("2.5"))
```
**Java**
```java
int n = Integer.parseInt("42");
String t = String.valueOf(n);
System.out.println((n + 1) + " " + (t + "1") + " " + Double.parseDouble("2.5"));
```
**Output (both)**
```text
43 421 2.5
```
> **Don't confuse:** Use `Long.parseLong` for very big numbers.

### ⭐⭐ Letter codes

Every letter has a number.

**Python**
```python
print(ord("a"), chr(98))
print(ord("d") - ord("a"))
```
**Java**
```java
System.out.println((int) 'a' + " " + (char) 98);
System.out.println('d' - 'a');
```
**Output (both)**
```text
97 b
3
```
> **Don't confuse:** `c - 'a'` gives 0 to 25. It is used to count letters.

### ⭐ Check inside, start and end

Is this part present?

**Python**
```python
s = "watermelon"
print("melon" in s)
print(s.startswith("water"), s.endswith("on"))
```
**Java**
```java
String s = "watermelon";
System.out.println(s.contains("melon"));
System.out.println(s.startsWith("water") + " " + s.endsWith("on"));
```
**Python output**
```text
True
True True
```
**Java output**
```text
true
true true
```
> **Don't confuse:** Python prints `True`, Java prints `true`.

### ⭐ To a list of letters: toCharArray

Visit letters one by one.

**Python**
```python
s = "fig"
print(list(s))
for ch in s:
    print(ch)
```
**Java**
```java
String s = "fig";
System.out.println(Arrays.toString(s.toCharArray()));
for (char ch : s.toCharArray()) System.out.println(ch);
```
**Python output**
```text
['f', 'i', 'g']
f
i
g
```
**Java output**
```text
[f, i, g]
f
i
g
```

### ⭐ Remove spaces: trim and strip

Clean the ends of a text.

**Python**
```python
s = "  fig  "
print("[" + s.strip() + "]")
print("[" + s.lstrip() + "]")
print("[" + s.rstrip() + "]")
```
**Java**
```java
String s = "  fig  ";
System.out.println("[" + s.trim() + "]");
System.out.println("[" + s.stripLeading() + "]");
System.out.println("[" + s.stripTrailing() + "]");
System.out.println("[" + s.strip() + "]");
```
**Python output**
```text
[fig]
[fig  ]
[  fig]
```
**Java output**
```text
[fig]
[fig  ]
[  fig]
[fig]
```
> **Don't confuse:** Spaces in the middle are not removed.

### ⭐ Find a position: indexOf

Where is it? Gives -1 if missing.

**Python**
```python
s = "banana"
print(s.find("an"), s.rfind("an"), s.find("x"))
print(s.index("n"))
```
**Java**
```java
String s = "banana";
System.out.println(s.indexOf("an") + " " + s.lastIndexOf("an") + " " + s.indexOf("x"));
System.out.println(s.indexOf('n'));
```
**Output (both)**
```text
1 3 -1
2
```
> **Don't confuse:** Python `index` gives an error if missing, `find` gives -1.

### ⭐ Change case

Make letters big or small.

**Python**
```python
s = "fresh MANGO"
print(s.upper(), "|", s.lower())
print(s.swapcase(), "|", s.capitalize(), "|", s.title())
```
**Java**
```java
String s = "fresh MANGO";
System.out.println(s.toUpperCase() + " | " + s.toLowerCase());
```
**Python output**
```text
FRESH MANGO | fresh mango
FRESH mango | Fresh mango | Fresh Mango
```
**Java output**
```text
FRESH MANGO | fresh mango
```
> **Don't confuse:** Java has no built-in swapcase, capitalize or title.

### ⭐ Replace

Change one part into another.

**Python**
```python
s = "a-b-c"
print(s.replace("-", "+"))
```
**Java**
```java
String s = "a-b-c";
System.out.println(s.replace("-", "+"));
System.out.println(s.replaceAll("[a-z]", "x"));
```
**Python output**
```text
a+b+c
```
**Java output**
```text
a+b+c
x-x-x
```
> **Don't confuse:** `replaceAll` uses patterns. Python uses `re.sub` for patterns. Strings never change; you get a new one.

### ⭐ Count and repeat

How many times? Or write it many times.

**Python**
```python
s = "banana"
print(s.count("a"))
print("ha" * 3)
```
**Java**
```java
String s = "banana";
long n = s.chars().filter(c -> c == 'a').count();
System.out.println(n);
System.out.println("ha".repeat(3));
```
**Output (both)**
```text
3
hahaha
```

### ⭐ Check the kind of letter

Digit, letter, big or small?

**Python**
```python
print("7".isdigit(), "a".isalpha(), "a7".isalnum())
print("A".isupper(), "a".islower(), " ".isspace())
```
**Java**
```java
System.out.println(Character.isDigit('7') + " " + Character.isLetter('a') + " " + (Character.isLetterOrDigit('a') && Character.isLetterOrDigit('7')));
System.out.println(Character.isUpperCase('A') + " " + Character.isLowerCase('a') + " " + Character.isWhitespace(' '));
```
**Python output**
```text
True True True
True True True
```
**Java output**
```text
true true true
true true true
```
> **Don't confuse:** Python checks a string. Java's `Character` checks one `char`.

## Array and list

### ⭐⭐⭐ Create

Make a row of boxes.

**Python**
```python
a = [10, 20, 30]
b = [0] * 3
c = []
print(a, b, c)
```
**Java**
```java
int[] a = {10, 20, 30};
int[] b = new int[3];
String[] c = new String[0];
System.out.println(Arrays.toString(a) + " " + Arrays.toString(b) + " " + Arrays.toString(c));
```
**Output (both)**
```text
[10, 20, 30] [0, 0, 0] []
```
> **Don't confuse:** A Java array has a fixed size. A Python list can grow.

### ⭐⭐⭐ Get and set

Read or change one box.

**Python**
```python
a = [10, 20, 30]
a[1] = 25
print(a[0], a[1], a[-1])
```
**Java**
```java
int[] a = {10, 20, 30};
a[1] = 25;
System.out.println(a[0] + " " + a[1] + " " + a[a.length - 1]);
```
**Output (both)**
```text
10 25 30
```
> **Don't confuse:** Java has no `a[-1]`.

### ⭐⭐⭐ Length

Count the items.

**Python**
```python
a = [4, 5, 6]
print(len(a))
```
**Java**
```java
int[] a = {4, 5, 6};
System.out.println(a.length);
```
**Output (both)**
```text
3
```
> **Don't confuse:** Array `length`, String `length()`, Collection `size()`.

### ⭐⭐⭐ Add and remove (Python list)

Grow or shrink a list.

**Python**
```python
a = [1, 2]
a.append(3); a.insert(0, 0); a.extend([4, 5])
print(a)
print(a.pop(), a.pop(0))
a.remove(3); del a[0]
print(a)
a.clear(); print(a)
```
**Java**
```java
List<Integer> a = new ArrayList<>(List.of(1, 2));
a.add(3); a.add(0, 0); a.addAll(List.of(4, 5));
System.out.println(a);
int last = a.remove(a.size() - 1), first = a.remove(0);
System.out.println(last + " " + first);
a.remove(Integer.valueOf(3)); a.remove(0);
System.out.println(a);
a.clear(); System.out.println(a);
```
**Output (both)**
```text
[0, 1, 2, 3, 4, 5]
5 0
[2, 4]
[]
```
> **Don't confuse:** Java arrays cannot grow, so use `ArrayList`.

### ⭐⭐⭐ Total, smallest, biggest

Quick maths on a list.

**Python**
```python
a = [4, 9, 1]
print(sum(a), min(a), max(a))
```
**Java**
```java
int[] a = {4, 9, 1};
System.out.println(Arrays.stream(a).sum() + " " + Arrays.stream(a).min().getAsInt() + " " + Arrays.stream(a).max().getAsInt());
```
**Output (both)**
```text
14 1 9
```

### ⭐⭐ Fill

Put the same value in every box.

**Python**
```python
a = [-1] * 4
print(a)
```
**Java**
```java
int[] a = new int[4];
Arrays.fill(a, -1);
System.out.println(Arrays.toString(a));
```
**Output (both)**
```text
[-1, -1, -1, -1]
```

### ⭐⭐ Loop helpers

Visit, pair and change items.

**Python**
```python
a = [1, 2, 3]
for i, x in enumerate(a):
    print(i, x)
print(list(zip(a, "abc"))[0])
print(list(map(lambda x: x * 2, a)))
print(list(filter(lambda x: x > 1, a)))
```
**Java**
```java
int[] a = {1, 2, 3};
for (int i = 0; i < a.length; i++) System.out.println(i + " " + a[i]);
System.out.println("(" + a[0] + ", '" + "abc".charAt(0) + "')");
System.out.println(Arrays.toString(Arrays.stream(a).map(x -> x * 2).toArray()));
System.out.println(Arrays.toString(Arrays.stream(a).filter(x -> x > 1).toArray()));
```
**Output (both)**
```text
0 1
1 2
2 3
(1, 'a')
[2, 4, 6]
[2, 3]
```

### ⭐⭐ Sort

Arrange small to big, or big to small.

**Python**
```python
a = [3, 1, 2]
print(sorted(a))
a.sort(reverse=True)
print(a)
print(sorted(["fig", "apple"], key=len))
```
**Java**
```java
int[] a = {3, 1, 2};
Arrays.sort(a);
System.out.println(Arrays.toString(a));
Integer[] b = {3, 1, 2};
Arrays.sort(b, Collections.reverseOrder());
System.out.println(Arrays.toString(b));
String[] w = {"apple", "fig"};
Arrays.sort(w, (x, y) -> x.length() - y.length());
System.out.println(Arrays.toString(w));
```
**Python output**
```text
[1, 2, 3]
[3, 2, 1]
['fig', 'apple']
```
**Java output**
```text
[1, 2, 3]
[3, 2, 1]
[fig, apple]
```
> **Don't confuse:** Reverse order in Java needs `Integer[]`, not `int[]`.

### ⭐ Search

Is it there, and where?

**Python**
```python
a = [10, 20, 30, 20]
print(20 in a, a.index(30), a.count(20))
from bisect import bisect_left
print(bisect_left([10, 20, 30], 25))
```
**Java**
```java
int[] a = {10, 20, 30};
System.out.println(Arrays.stream(a).anyMatch(x -> x == 20));
System.out.println(Arrays.binarySearch(a, 30));
```
**Python output**
```text
True 2 2
2
```
**Java output**
```text
true
2
```
> **Don't confuse:** `binarySearch` and `bisect` work only on a sorted list. If missing, Java gives a negative number.

### ⭐ 2D array (grid)

Rows and columns.

**Python**
```python
g = [[0] * 3 for _ in range(2)]
g[1][2] = 5
print(len(g), len(g[0]), g)
```
**Java**
```java
int[][] g = new int[2][3];
g[1][2] = 5;
System.out.println(g.length + " " + g[0].length + " " + Arrays.deepToString(g));
```
**Output (both)**
```text
2 3 [[0, 0, 0], [0, 0, 5]]
```
> **Don't confuse:** In Python never write `[[0] * 3] * 2`. Both rows become the same row.

### ⭐ Copy and cut

Make a new list from an old one.

**Python**
```python
a = [1, 2, 3, 4]
print(a.copy())
print(a[1:3])
```
**Java**
```java
int[] a = {1, 2, 3, 4};
System.out.println(Arrays.toString(a.clone()));
System.out.println(Arrays.toString(Arrays.copyOfRange(a, 1, 3)));
System.out.println(Arrays.toString(Arrays.copyOf(a, 6)));
```
**Python output**
```text
[1, 2, 3, 4]
[2, 3]
```
**Java output**
```text
[1, 2, 3, 4]
[2, 3]
[1, 2, 3, 4, 0, 0]
```
> **Don't confuse:** `b = a` does not copy. Both names point to the same list.

### ⭐ Reverse

Turn the order around.

**Python**
```python
a = [1, 2, 3]
print(a[::-1])
print(list(reversed(a)))
a.reverse()
print(a)
```
**Java**
```java
List<Integer> a = new ArrayList<>(List.of(1, 2, 3));
Collections.reverse(a);
System.out.println(a);
int[] b = {1, 2, 3};
for (int i = 0, j = b.length - 1; i < j; i++, j--) { int t = b[i]; b[i] = b[j]; b[j] = t; }
System.out.println(Arrays.toString(b));
```
**Python output**
```text
[3, 2, 1]
[3, 2, 1]
[3, 2, 1]
```
**Java output**
```text
[3, 2, 1]
[3, 2, 1]
```
> **Don't confuse:** Java arrays have no reverse function. Swap from both ends.

### ⭐ Compare and print

Check two lists and show them.

**Python**
```python
a, b = [1, 2], [1, 2]
print(a == b)
print(a)
print([[1, 2], [3]])
```
**Java**
```java
int[] a = {1, 2}, b = {1, 2};
System.out.println(Arrays.equals(a, b));
System.out.println(Arrays.toString(a));
System.out.println(Arrays.deepToString(new int[][]{{1, 2}, {3}}));
```
**Python output**
```text
True
[1, 2]
[[1, 2], [3]]
```
**Java output**
```text
true
[1, 2]
[[1, 2], [3]]
```
> **Don't confuse:** Printing a Java array directly shows a strange code. Use `Arrays.toString`.

## ArrayList

### ⭐⭐⭐ Add

Put items in.

**Python**
```python
a = []
a.append("fig"); a.insert(0, "kiwi"); a += ["plum"]
print(a)
```
**Java**
```java
List<String> a = new ArrayList<>();
a.add("fig"); a.add(0, "kiwi"); a.addAll(List.of("plum"));
System.out.println(a);
```
**Python output**
```text
['kiwi', 'fig', 'plum']
```
**Java output**
```text
[kiwi, fig, plum]
```

### ⭐⭐⭐ Get, set and size

Read and change by position.

**Python**
```python
a = ["fig", "kiwi"]
a[1] = "plum"
print(a[1], len(a))
```
**Java**
```java
List<String> a = new ArrayList<>(List.of("fig", "kiwi"));
a.set(1, "plum");
System.out.println(a.get(1) + " " + a.size());
```
**Output (both)**
```text
plum 2
```
> **Don't confuse:** Arrays use `a[i]`. ArrayList uses `get(i)` and `set(i, value)`.

### ⭐⭐⭐ Remove, search, cut, to array

Other daily jobs.

**Python**
```python
a = [10, 20, 30, 40]
a.pop(0); a.remove(30)
print(a, 20 in a, a.index(40), len(a) == 0)
print(a[0:1], tuple(a))
a.clear(); print(a)
```
**Java**
```java
List<Integer> a = new ArrayList<>(List.of(10, 20, 30, 40));
a.remove(0); a.remove(Integer.valueOf(30));
System.out.println(a + " " + a.contains(20) + " " + a.indexOf(40) + " " + a.isEmpty());
System.out.println(a.subList(0, 1) + " " + Arrays.toString(a.toArray()));
a.clear(); System.out.println(a);
```
**Python output**
```text
[20, 40] True 1 False
[20] (20, 40)
[]
```
**Java output**
```text
[20, 40] true 1 false
[20] [20, 40]
[]
```
> **Don't confuse:** In a number list, Java `remove(0)` removes position 0. `remove(Integer.valueOf(0))` removes the value 0.

## HashMap (dict in Python)

### ⭐⭐⭐ Put and get

Save and read a price list.

**Python**
```python
m = {}
m["mango"] = 80
m.setdefault("mango", 10); m.setdefault("fig", 40)
print(m["mango"], m.get("kiwi"), m.get("kiwi", 0), len(m))
```
**Java**
```java
Map<String, Integer> m = new HashMap<>();
m.put("mango", 80);
m.putIfAbsent("mango", 10); m.putIfAbsent("fig", 40);
System.out.println(m.get("mango") + " " + m.get("kiwi") + " " + m.getOrDefault("kiwi", 0) + " " + m.size());
```
**Python output**
```text
80 None 0 2
```
**Java output**
```text
80 null 0 2
```
> **Don't confuse:** A missing key gives `None` in Python and `null` in Java with `get`.

### ⭐⭐ Check and remove

Is the key there?

**Python**
```python
m = {"fig": 40}
print("fig" in m, 40 in m.values())
del m["fig"]
print(m.pop("kiwi", None), m)
```
**Java**
```java
Map<String, Integer> m = new HashMap<>(Map.of("fig", 40));
System.out.println(m.containsKey("fig") + " " + m.containsValue(40));
m.remove("fig");
System.out.println(m.remove("kiwi") + " " + m);
```
**Python output**
```text
True True
None {}
```
**Java output**
```text
true true
null {}
```

### ⭐⭐ Count things

The most used HashMap trick.

**Python**
```python
from collections import Counter
m = {}
for c in "banana":
    m[c] = m.get(c, 0) + 1
print(m)
print(Counter("banana").most_common(1))
```
**Java**
```java
Map<Character, Integer> m = new TreeMap<>();
for (char c : "banana".toCharArray()) m.merge(c, 1, Integer::sum);
System.out.println(m);
```
**Python output**
```text
{'b': 1, 'a': 3, 'n': 2}
[('a', 3)]
```
**Java output**
```text
{a=3, b=1, n=2}
```

### ⭐ Loop through, and TreeMap

Visit keys and values.

**Python**
```python
m = {"kiwi": 2, "fig": 1}
for k, v in m.items():
    print(k, v)
print(list(m.keys()), list(m.values()))
print(sorted(m))
```
**Java**
```java
Map<String, Integer> m = new LinkedHashMap<>();
m.put("kiwi", 2); m.put("fig", 1);
for (Map.Entry<String, Integer> e : m.entrySet()) System.out.println(e.getKey() + " " + e.getValue());
System.out.println(m.keySet() + " " + m.values());
System.out.println(new TreeMap<>(m).keySet());
```
**Python output**
```text
kiwi 2
fig 1
['kiwi', 'fig'] [2, 1]
['fig', 'kiwi']
```
**Java output**
```text
kiwi 2
fig 1
[kiwi, fig] [2, 1]
[fig, kiwi]
```
> **Don't confuse:** `HashMap` has no fixed order. `LinkedHashMap` keeps insert order. `TreeMap` keeps keys sorted.

## HashSet (set in Python)

### ⭐ Add, check, remove

A bag with no repeats.

**Python**
```python
s = set()
s.add(5); s.add(5); s.add(7)
print(5 in s, len(s))
s.remove(5); s.discard(99)
print(s)
print(sorted(set([3, 1, 3, 1])))
```
**Java**
```java
Set<Integer> s = new HashSet<>();
s.add(5); s.add(5); s.add(7);
System.out.println(s.contains(5) + " " + s.size());
s.remove(5); s.remove(99);
System.out.println(s);
System.out.println(new TreeSet<>(List.of(3, 1, 3, 1)));
```
**Python output**
```text
True 2
{7}
[1, 3]
```
**Java output**
```text
true 2
[7]
[1, 3]
```
> **Don't confuse:** In Python `{}` is an empty dict. Use `set()` for an empty set.

### ⭐ Combine sets, and TreeSet

Common items, all items, smallest item.

**Python**
```python
a, b = {1, 2, 3}, {2, 3, 4}
print(sorted(a | b), sorted(a & b), sorted(a - b))
print(min(a), max(a))
```
**Java**
```java
TreeSet<Integer> a = new TreeSet<>(List.of(1, 2, 3)), b = new TreeSet<>(List.of(2, 3, 4));
TreeSet<Integer> u = new TreeSet<>(a); u.addAll(b);
TreeSet<Integer> i = new TreeSet<>(a); i.retainAll(b);
TreeSet<Integer> d = new TreeSet<>(a); d.removeAll(b);
System.out.println(u + " " + i + " " + d);
System.out.println(a.first() + " " + a.last());
```
**Output (both)**
```text
[1, 2, 3, 4] [2, 3] [1]
1 3
```

## Stack, Queue and Deque

### ⭐⭐⭐ Queue

First in, first out, like a shop line.

**Python**
```python
from collections import deque
q = deque()
q.append(1); q.append(2)
print(q[0], q.popleft(), len(q))
```
**Java**
```java
Queue<Integer> q = new LinkedList<>();
q.offer(1); q.offer(2);
System.out.println(q.peek() + " " + q.poll() + " " + q.size());
```
**Output (both)**
```text
1 1 1
```

### ⭐⭐ Stack

Last in, first out, like a pile of plates.

**Python**
```python
st = []
st.append(1); st.append(2)
print(st[-1], st.pop(), st, not st)
```
**Java**
```java
Deque<Integer> st = new ArrayDeque<>();
st.push(1); st.push(2);
System.out.println(st.peek() + " " + st.pop() + " " + st + " " + st.isEmpty());
```
**Python output**
```text
2 2 [1] False
```
**Java output**
```text
2 2 [1] false
```

### ⭐ Deque: both ends

Add or remove at the front or back.

**Python**
```python
from collections import deque
d = deque([2])
d.appendleft(1); d.append(3)
print(d.popleft(), d.pop(), list(d))
```
**Java**
```java
Deque<Integer> d = new ArrayDeque<>(List.of(2));
d.addFirst(1); d.addLast(3);
System.out.println(d.pollFirst() + " " + d.pollLast() + " " + d);
```
**Output (both)**
```text
1 3 [2]
```

## PriorityQueue (heapq in Python)

### ⭐ Smallest first

The smallest comes out first.

**Python**
```python
import heapq
h = []
heapq.heappush(h, 5); heapq.heappush(h, 2); heapq.heappush(h, 8)
print(h[0], heapq.heappop(h), len(h))
```
**Java**
```java
PriorityQueue<Integer> h = new PriorityQueue<>();
h.add(5); h.offer(2); h.add(8);
System.out.println(h.peek() + " " + h.poll() + " " + h.size());
```
**Output (both)**
```text
2 2 2
```

### ⭐ Biggest first

The biggest comes out first.

**Python**
```python
import heapq
h = []
for x in [5, 2, 8]:
    heapq.heappush(h, -x)
print(-heapq.heappop(h))
```
**Java**
```java
PriorityQueue<Integer> h = new PriorityQueue<>(Collections.reverseOrder());
h.addAll(List.of(5, 2, 8));
System.out.println(h.poll());
```
**Output (both)**
```text
8
```
> **Don't confuse:** Python's `heapq` is smallest first, so store negative numbers.

## Math and others

### ⭐⭐⭐ max, min, abs

Compare and measure.

**Python**
```python
print(max(4, 9), min(4, 9), abs(-7))
```
**Java**
```java
System.out.println(Math.max(4, 9) + " " + Math.min(4, 9) + " " + Math.abs(-7));
```
**Output (both)**
```text
9 4 7
```

### ⭐⭐⭐ Swap and many values

Change two values together.

**Python**
```python
a, b = 1, 2
a, b = b, a
print(a, b)
```
**Java**
```java
int a = 1, b = 2;
int t = a; a = b; b = t;
System.out.println(a + " " + b);
```
**Output (both)**
```text
2 1
```
> **Don't confuse:** Java needs a third variable to swap.

### ⭐⭐ Bit operators

Work on the 0 and 1 form of numbers.

**Python**
```python
print(5 & 3, 5 | 3, 5 ^ 3, 1 << 3, 16 >> 2)
```
**Java**
```java
System.out.println((5 & 3) + " " + (5 | 3) + " " + (5 ^ 3) + " " + (1 << 3) + " " + (16 >> 2));
```
**Output (both)**
```text
1 7 6 8 4
```

### ⭐ Biggest and smallest number

Starting values for min and max.

**Python**
```python
print(float("inf") > 10**18, float("-inf") < -10**18)
print(2**31 - 1, -2**31)
```
**Java**
```java
System.out.println((Long.MAX_VALUE > 1000000000000000000L) + " " + (Long.MIN_VALUE < -1000000000000000000L));
System.out.println(Integer.MAX_VALUE + " " + Integer.MIN_VALUE);
```
**Python output**
```text
True True
2147483647 -2147483648
```
**Java output**
```text
true true
2147483647 -2147483648
```
> **Don't confuse:** A Java `int` overflows past 2147483647. Use `long`. Python numbers do not overflow.

### ⭐ Power, root, rounding

More maths.

**Python**
```python
import math
print(2 ** 5, math.pow(2, 5), math.sqrt(16))
print(math.ceil(2.1), math.floor(2.9), round(2.6))
```
**Java**
```java
System.out.println((int) Math.pow(2, 5) + " " + Math.pow(2, 5) + " " + Math.sqrt(16));
System.out.println((int) Math.ceil(2.1) + " " + (int) Math.floor(2.9) + " " + Math.round(2.6));
```
**Output (both)**
```text
32 32.0 4.0
3 2 3
```
> **Don't confuse:** In Java `^` is not power. It is XOR.

## Linked list and Tree (made by us, not built in)

### ⭐⭐ Make and walk a tree

Each node has a left and a right child.

**Python**
```python
class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right
def walk(n):
    if n:
        walk(n.left); print(n.val); walk(n.right)
walk(Node(2, Node(1), Node(3)))
```
**Java**
```java
class Node { int val; Node left, right; Node(int v, Node l, Node r) { val = v; left = l; right = r; }
    static void walk(Node n) { if (n != null) { walk(n.left); System.out.println(n.val); walk(n.right); } } }
Node.walk(new Node(2, new Node(1, null, null), new Node(3, null, null)));
```
**Output (both)**
```text
1
2
3
```

### ⭐⭐ Make and walk a linked list

Nodes joined like train coaches.

**Python**
```python
class Node:
    def __init__(self, val, next=None):
        self.val, self.next = val, next
h = Node(1, Node(2, Node(3)))
while h:
    print(h.val)
    h = h.next
```
**Java**
```java
class Node { int val; Node next; Node(int v, Node n) { val = v; next = n; } }
Node h = new Node(1, new Node(2, new Node(3, null)));
while (h != null) { System.out.println(h.val); h = h.next; }
```
**Output (both)**
```text
1
2
3
```
> **Don't confuse:** Python uses `None`, Java uses `null`.

## Java setup

The Java lines above go inside `main`, with these at the top of the file:

```java
import java.util.*;
```
