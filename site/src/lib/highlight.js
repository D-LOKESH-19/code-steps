// Tiny syntax colouring for Python and Java (no library). Returns [{text, cls}] for one line.
const PY_KW = "def return if elif else while for in not and or is None True False class import from as pass break continue lambda with try except finally raise yield global nonlocal";
const JAVA_KW = "public private protected static final class void int long double float boolean char byte short String new return if else while for do break continue import instanceof null true false this try catch finally throw throws switch case default interface extends implements";
const KW = {
  python: new Set(PY_KW.split(" ")),
  java: new Set(JAVA_KW.split(" ")),
};
const RE = {
  python: /(#.*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g,
  java: /(\/\/.*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g,
};

export function tokenizeLine(line, lang) {
  const re = new RegExp(RE[lang].source, "g");
  const out = [];
  let last = 0;
  let m;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push({ text: line.slice(last, m.index), cls: "" });
    const [text, comment, str, num, word] = m;
    let cls = "";
    if (comment) cls = "tk-c";
    else if (str) cls = "tk-s";
    else if (num) cls = "tk-n";
    else if (word) {
      if (KW[lang].has(word)) cls = "tk-k";
      else if (line[m.index + word.length] === "(") cls = "tk-f";
    }
    out.push({ text, cls });
    last = m.index + text.length;
  }
  if (last < line.length) out.push({ text: line.slice(last), cls: "" });
  return out;
}
