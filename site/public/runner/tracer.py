"""Runs a lesson's Python code on the student's own input and records every step.
Works in normal Python and in the browser (Pyodide). Entry point: run_json()."""
import sys, json, re
from collections import deque

MAX_STEPS = 2000
SIZE = {"int[]": 20, "str[]": 16, "int[][]": 16, "list": 20, "tree": 31, "str": 40}

class ListNode:
    def __init__(s, val=0, next=None): s.val, s.next = val, next
class TreeNode:
    def __init__(s, val=0, left=None, right=None): s.val, s.left, s.right = val, left, right

def mklist(a):
    head = None
    for v in reversed(a): head = ListNode(v, head)
    return head
def mktree(a):
    if not a or a[0] is None: return None
    root = TreeNode(a[0]); q = deque([root]); i = 1
    while q and i < len(a):
        n = q.popleft()
        for side in ("left", "right"):
            if i < len(a):
                if a[i] is not None:
                    c = TreeNode(a[i]); setattr(n, side, c); q.append(c)
                i += 1
    return root

def plain(v):
    if isinstance(v, ListNode):
        out = []
        while v and len(out) < 30: out.append(v.val); v = v.next
        return out
    if isinstance(v, TreeNode):
        out, q = [], deque([v])
        while q and len(out) < 60:
            n = q.popleft()
            if n: out.append(n.val); q.append(n.left); q.append(n.right)
            else: out.append(None)
        while out and out[-1] is None: out.pop()
        return out
    if isinstance(v, (list, tuple, deque)): return [plain(x) for x in v]
    if isinstance(v, set): return sorted([plain(x) for x in v], key=repr)
    if isinstance(v, dict): return {str(k): plain(x) for k, x in v.items()}
    if isinstance(v, float) and v in (float("inf"), float("-inf")): return "infinity" if v > 0 else "-infinity"
    return v

# ---------- reading what the student typed ----------
def number(t):
    if not re.fullmatch(r"-?\d+", t): raise ValueError("'%s' is not a whole number" % t)
    x = int(t)
    if abs(x) > 2147483647: raise ValueError("%s is too big" % t)
    return x
def items(t):
    t = t.strip()
    if t.startswith("[") and t.endswith("]"): t = t[1:-1]
    return [p for p in re.split(r"[,\s]+", t.strip()) if p]
def parse(kind, text, limits=None):
    if kind in ("int", "long"): return number(text.strip())
    if kind == "str": v = text
    elif kind in ("int[]", "list"): v = [number(x) for x in items(text)]
    elif kind == "str[]": v = [x.strip().strip('"') for x in text.strip().strip("[]").split(",") if x.strip()]
    elif kind == "tree": v = [None if x == "null" else number(x) for x in items(text)]
    elif kind == "int[][]":
        t = text.strip()
        if not t.startswith("[["): t = "[" + t + "]"
        try: v = json.loads(t)
        except ValueError: raise ValueError("write rows like [1,3], [2,6]")
        if not all(isinstance(r, list) and len(r) <= 12 and all(type(x) is int and abs(x) <= 10**6 for x in r) for r in v):
            raise ValueError("each row must be a list of numbers, like [1,3]")
    else: raise ValueError("unknown input type " + kind)
    limit = (limits or {}).get(kind, SIZE[kind])
    if len(v) > limit: raise ValueError("too long: use at most %d" % limit)
    return v

# ---------- helpers used by the input rules ----------
def increasing(a): return all(x < y for x, y in zip(a, a[1:]))
def rotated(a, distinct=True):
    drops = sum(1 for i in range(len(a)) if a[i] > a[(i + 1) % len(a)])
    return drops <= 1 and (not distinct or len(set(a)) == len(a))
def mountain(a):
    if not a: return False
    p = a.index(max(a))
    return increasing(a[:p + 1]) and increasing(a[p:][::-1])
def inorder(a):
    out = []
    def walk(n):
        if n: walk(n.left); out.append(n.val); walk(n.right)
    walk(mktree(a)); return out
def two_swapped(a):
    v = inorder(a)
    return len(set(v)) == len(v) and sum(x != y for x, y in zip(v, sorted(v))) == 2
def rows(a, size, n=None):
    return all(len(r) == size for r in a) and (n is None or all(0 <= r[0] < n and 0 <= r[1] < n for r in a))
def never_empty(ops, allowed):
    size = 0
    for op in ops:
        if op not in allowed: return False
        if op == "push": size += 1
        elif size == 0: return False
        elif op == "pop": size -= 1
    return True
def reachable(a):
    far = 0
    for i, x in enumerate(a):
        if i > far: return False
        far = max(far, i + x)
    return bool(a)
HELPERS = dict(increasing=increasing, rotated=rotated, mountain=mountain, inorder=inorder, two_swapped=two_swapped,
               rows=rows, never_empty=never_empty, reachable=reachable)

class TooLong(BaseException): pass

def trace(run, values):
    ns = {"ListNode": ListNode, "TreeNode": TreeNode}
    exec(compile(run["source"], "<sol>", "exec"), ns)
    ins, ret = run["sig"].split("->")
    args = []
    for kind, v in zip(ins.split(","), values):
        v = json.loads(json.dumps(v))
        args.append(mklist(v) if kind == "list" else mktree(v) if kind == "tree" else v)
    steps, last = [], {}
    def snap(f):
        o = {}
        for k, v in f.f_locals.items():
            if k.startswith(".") or callable(v) or type(v).__name__ == "module": continue
            o[k] = plain(v)
        return json.loads(json.dumps(o, default=str))
    def tracer(frame, event, arg):
        code = frame.f_code
        if code.co_filename != "<sol>" or code.co_name.startswith(("<", "__")) or not code.co_flags & 1: return None  # skip class bodies and setup
        def local(f, event, arg):
            prev = last.pop(id(f), None)
            if prev is not None: prev["vars"] = snap(f)
            if event == "line":
                if len(steps) >= MAX_STEPS: raise TooLong()
                s = {"function": f.f_code.co_name, "line": f.f_lineno, "vars": {}}
                steps.append(s); last[id(f)] = s
            return local
        return local
    complete, result = True, None
    sys.settrace(tracer)
    try: result = ns[run["fn"]](*args)
    except TooLong: complete = False
    finally: sys.settrace(None)
    lines = run["source"].split("\n")
    seen, out = {}, []
    for n, s in enumerate(steps, 1):
        code, _, why = lines[s["line"] - 1].partition("#")
        py_line = s["line"] + run["line_offset"]
        old = seen.get(s["function"], {})
        changed = [k for k, v in s["vars"].items() if old.get(k, "∅") != v]
        seen[s["function"]] = s["vars"]
        out.append({"step": n, "function": s["function"], "py_line": py_line, "java_line": run["java_lines"].get(str(py_line)),
                    "code": code.strip(), "explain": why.strip(), "vars": s["vars"], "changed": changed})
    value = plain(result)
    if ret in ("list", "tree") and value is None: value = []
    output = json.dumps(value, separators=(",", ":"), ensure_ascii=False) if complete else None
    return {"ok": True, "output": output, "complete": complete, "steps": out}

def run_json(run_text, typed_text):
    """run_text: question["run"] as JSON. typed_text: {"input name": "text typed"} as JSON."""
    run, typed = json.loads(run_text), json.loads(typed_text)
    values, env = [], {}
    for field in run["inputs"]:
        name = field["name"]
        try: v = parse(field["type"], typed.get(name, ""), run.get("limits"))
        except ValueError as e: return json.dumps({"ok": False, "field": name, "error": "%s: %s" % (name, e)})
        values.append(v); env[name] = v
    try: good = not run["check"] or eval(run["check"], {**HELPERS, **env})
    except Exception: good = False
    if not good: return json.dumps({"ok": False, "field": None, "error": "Input rule: " + run["rule"]})
    try: return json.dumps(trace(run, values), allow_nan=False)
    except RecursionError: return json.dumps({"ok": False, "field": None, "error": "Input is too big. Try a smaller one."})
    except Exception as e: return json.dumps({"ok": False, "field": None, "error": "This input cannot be used (%s). %s" % (type(e).__name__, run["rule"])})
