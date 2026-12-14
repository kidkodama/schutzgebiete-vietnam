#!/usr/bin/env python3
"""Baut den Reiter „Meer“ in eine Kartenseite ein. Aufruf: meer_einbauen.py <ort>. Bricht ab, wenn eine Fundstelle fehlt."""
import sys, os
ort = sys.argv[1]; p = f"{ort}/index.html"; t = open(p, encoding="utf-8").read()
if 'data-a="meer"' in t: sys.exit("schon eingebaut")
js = open(os.path.join(os.path.dirname(__file__), "meer_reiter.js"), encoding="utf-8").read()
def r(a, b):
    global t
    if t.count(a) != 1: sys.exit(f"ABBRUCH {t.count(a)}x: {a[:60]}")
    t = t.replace(a, b)
r('data-a="pflanzen">Pflanzen</button></div>', 'data-a="pflanzen">Pflanzen</button><button class="tab" data-a="meer">Meer</button></div>')
r('    <div id="a-pflanzen" hidden></div>\n', '    <div id="a-pflanzen" hidden></div>\n    <div id="a-meer" hidden></div>\n')
r("if(a==='pflanzen') pflLaden();", "if(a==='pflanzen') pflLaden(); document.getElementById('a-meer').hidden=a!=='meer'; if(a==='meer') meerLaden();")
r("RUHIG.forEach(r=>viertelMarke", js + "\nRUHIG.forEach(r=>viertelMarke")
open(p, "w", encoding="utf-8").write(t); print("ok", p)
