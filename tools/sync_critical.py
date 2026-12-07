#!/usr/bin/env python3
"""Copy css/critical.css into the <style> block of every page.

Each page carries the critical CSS inline, so the first screen is styled even
when css/site.css is slow or fails on a weak connection (QR visitors on phones).
Edit css/critical.css, then run from the project folder:

    python3 tools/sync_critical.py
"""
import pathlib
import re

root = pathlib.Path(__file__).resolve().parent.parent
css = (root / "css" / "critical.css").read_text(encoding="utf-8").strip()
pattern = re.compile(r"(<!-- critical:start[^>]*-->\s*<style>).*?(</style>\s*<!-- critical:end -->)", re.S)

for page in sorted(root.glob("**/*.html")):
    text = page.read_text(encoding="utf-8")
    new, count = pattern.subn(lambda m: m.group(1) + css + m.group(2), text)
    if count:
        page.write_text(new, encoding="utf-8")
        print("updated", page.relative_to(root))
