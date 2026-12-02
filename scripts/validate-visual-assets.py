#!/usr/bin/env python3
"""Validate the Science of Origin visual redesign and generated local image references."""
from html.parser import HTMLParser
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
EXPECTED = {
    "entropy-assessment-spectrum-measurement.html": "assets/entropy-assessment-cinematic.svg",
    "innovation-beyond-originator.html": "assets/innovation-beyond-originator-cinematic.svg",
    "productive-idleness.html": "assets/productive-idleness-cinematic.svg",
}
ORIGINALS = [
    "assets/entropy-assessment-humour.jpeg",
    "assets/innovation-beyond-originator-cartoon.png",
    "assets/productive-idleness-comic-q62.jpg",
]

class ImageSourceParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sources = []
    def handle_starttag(self, tag, attrs):
        if tag.lower() == "img":
            src = dict(attrs).get("src")
            if src:
                self.sources.append(src)

def local_path(src):
    if src.startswith(("https://", "http://", "data:")):
        return None
    return (ROOT / src.lstrip("/").split("?", 1)[0]).resolve()

for rel in EXPECTED.values():
    path = ROOT / rel
    tree = ET.parse(path)
    svg = tree.getroot()
    if not svg.tag.endswith("svg"):
        raise SystemExit(f"Not an SVG root: {rel}")
    tags = {node.tag.split("}")[-1] for node in svg}
    if "title" not in tags or "desc" not in tags:
        raise SystemExit(f"SVG needs accessible title and description: {rel}")
    if not svg.attrib.get("viewBox"):
        raise SystemExit(f"SVG needs a viewBox: {rel}")

for page, expected in EXPECTED.items():
    source = ROOT / page
    text = source.read_text(encoding="utf-8")
    if expected not in text:
        raise SystemExit(f"{page} does not reference {expected}")
    parser = ImageSourceParser()
    parser.feed(text)
    if expected not in parser.sources:
        raise SystemExit(f"{page} image element is missing expected src")
    if not (DIST / expected).is_file():
        raise SystemExit(f"Generated asset missing: dist/{expected}")
    if not (DIST / page).is_file():
        raise SystemExit(f"Generated page missing: dist/{page}")

for rel in ORIGINALS:
    if not (ROOT / rel).is_file():
        raise SystemExit(f"Original image source was not preserved: {rel}")

# The Research Map is an interactive inline SVG visualization, not a standalone image.
map_text = (ROOT / "research-map.html").read_text(encoding="utf-8")
for required in [
    '<svg id="knowledge-map"',
    '<g id="edges"',
    '<g id="nodes"',
    'const connections=',
    'class="legend-dot extended"',
    '.edge.cross',
    '.node.origin circle',
]:
    if required not in map_text:
        raise SystemExit(f"Research Map visual/interaction element missing: {required}")

# Every local image reference in root-level source pages must resolve in the build.
missing = []
for page in ROOT.glob("*.html"):
    parser = ImageSourceParser()
    parser.feed(page.read_text(encoding="utf-8"))
    for src in parser.sources:
        path = local_path(src)
        if path is None:
            continue
        try:
            rel = path.relative_to(ROOT)
        except ValueError:
            continue
        if not (DIST / rel).is_file():
            missing.append(f"{page.name}: {src}")
if missing:
    raise SystemExit("Missing local image assets:\n" + "\n".join(missing))

print(f"Validated {len(EXPECTED)} redesigned SVG illustrations, preserved {len(ORIGINALS)} original assets, and resolved all root-page local image references.")
