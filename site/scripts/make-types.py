# Makes public/data/types.json: lesson id -> simple problem types (from each lesson's "data_structure").
import json, glob, os
here = os.path.dirname(os.path.abspath(__file__))
data = os.path.join(here, "..", "public", "data")
RULES = [  # (word to find, label)
    ("linked", "Linked List"), ("nodes in a ring", "Linked List"),
    ("tree", "Tree"), ("graph", "Graph"), ("nodes and edges", "Graph"), ("union", "Graph"),
    ("heap", "Heap"), ("priority", "Heap"),
    ("stack", "Stack"), ("queue", "Queue"), ("deque", "Queue"),
    ("dictionary", "Dictionary"), ("set", "Set"),
    ("text", "String"), ("string", "String"),
    ("grid", "Grid"), ("2d", "Grid"),
    ("1d table", "DP Table"), ("table", "DP Table"),
    ("array", "Array"), ("list", "Array"), ("events", "Array"),
    ("numbers", "Numbers"), ("counting", "Numbers"),
]
out, other = {}, []
for f in sorted(glob.glob(os.path.join(data, "q", "*.json"))):
    d = json.load(open(f, encoding="utf8"))
    ds = d["data_structure"].lower()
    if "2d array" in ds or "2d table" in ds: ds = ds.replace("array", "").replace("table", "")
    t = []
    for w, label in RULES:
        if w in ds and label not in t: t.append(label)
    if not t: t = ["Other"]; other.append(d["data_structure"])
    out[d["id"]] = t
json.dump(out, open(os.path.join(data, "types.json"), "w", encoding="utf8"), ensure_ascii=False, indent=0)
print(len(out), "lessons; unmatched:", other)
