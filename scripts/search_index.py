"""Use the guide's prose and one TeX representation per formula in Quarto search."""

from html.parser import HTMLParser
import json


SKIP = {"header", "button", "label", "script", "style"}


class Article(HTMLParser):
    def __init__(self, anchors):
        super().__init__()
        self.words = {anchor: [] for anchor in anchors}
        self.sections = []
        self.headings = {}
        self.title = None
        self.in_math = self.in_tex = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "main":
            self.sections.append("")
        if not self.sections:
            return
        if tag in SKIP:
            self.sections.append(None)
        elif tag == "section":
            # The interactive ladder has its own section but no article heading.
            name = attrs.get("id")
            if "lab" in attrs.get("class", "").split():
                self.sections.append(None)
            else:
                self.sections.append(name if name in self.words else self.sections[-1])
        elif tag == "math":
            self.in_math = True
        elif tag == "annotation" and attrs.get("encoding") == "application/x-tex":
            self.in_tex = True
        elif tag in ("h2", "h3") and self.sections[-1]:
            self.title = []

    def handle_data(self, data):
        if not self.sections or (self.in_math and not self.in_tex):
            return
        key = self.sections[-1]
        if key in self.words:
            self.words[key].append(data)
            if self.title is not None:
                self.title.append(data)

    def handle_endtag(self, tag):
        if not self.sections:
            return
        key = self.sections[-1]
        if tag in SKIP or tag in ("section", "main"):
            self.sections.pop()
        elif tag == "math":
            self.in_math = False
        elif tag == "annotation":
            self.in_tex = False
        elif tag in ("h2", "h3") and self.title is not None:
            self.headings[key] = "".join(self.title).strip()
            self.title = None
        if tag in ("p", "li", "td", "th", "h1", "h2", "h3") and key in self.words:
            self.words[key].append(" ")


def update_search(site):
    index = site / "search.json"
    records = json.loads(index.read_text(encoding="utf-8"))
    chapters = {}
    for record in records:
        page, _, anchor = record["href"].partition("#")
        chapters.setdefault(page, {})[anchor] = record
    for page, entries in chapters.items():
        article = Article(entries)
        article.feed((site / page).read_text(encoding="utf-8"))
        for anchor, record in entries.items():
            text = " ".join("".join(article.words[anchor]).split())
            if text:
                record["text"] = text
            if anchor in article.headings:
                record["section"] = article.headings[anchor]
    index.write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")
