#!/usr/bin/env python3
"""Holt Meeresarten (GBIF) für eine Karte nach <ort>/daten/meer.json. Aufruf: meer.py <ort> <lat-von,bis> <lon-von,bis>"""
import collections, json, re, sys, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
API = "https://api.gbif.org/v1"
def hole(pfad, **par):
    u = f"{API}{pfad}" + ("?" + urllib.parse.urlencode(par, doseq=True) if par else "")
    for v in range(5):
        try:
            q = urllib.request.Request(u, headers={"User-Agent": "meeres-reiter (github.com/kidkodama/schutzgebiete-vietnam)"})
            return json.load(urllib.request.urlopen(q, timeout=90))
        except urllib.error.HTTPError as e:
            if e.code == 404: return None
            time.sleep(3 * (v + 1))
        except Exception:
            time.sleep(3 * (v + 1))
    raise RuntimeError("nicht erreichbar: " + u)
def wiki_titel(sprache, namen):
    """Wissenschaftlicher Name -> Artikeltitel. Wikipedia leitet auf den üblichen Namen um. 50 Namen je Abfrage."""
    aus = {}
    for i in range(0, len(namen), 50):
        teil = namen[i:i + 50]
        u = f"https://{sprache}.wikipedia.org/w/api.php?" + urllib.parse.urlencode(dict(action="query", titles="|".join(teil), redirects=1, format="json", formatversion=2))
        for v in range(5):
            try:
                q = urllib.request.Request(u, headers={"User-Agent": "meeres-reiter (github.com/kidkodama/schutzgebiete-vietnam)"})
                j = json.load(urllib.request.urlopen(q, timeout=60))["query"]; break
            except Exception as e:
                print(" wiki", sprache, e); time.sleep(10 * (v + 1)); j = {}
        um = {n: n for n in teil}
        for x in j.get("normalized", []):
            for k, w in um.items():
                if w == x["from"]: um[k] = x["to"]
        for x in j.get("redirects", []):
            for k, w in um.items():
                if w == x["from"]: um[k] = x["to"]
        da = {s["title"] for s in j.get("pages", []) if not s.get("missing") and not s.get("invalid")}
        for n, w in um.items():
            ti = re.sub(r"\s*\(.*\)$", "", w).strip()
            # Titel, die mit dem Gattungsnamen beginnen, sind keine Trivialnamen (z. B. Umleitung auf Nachbarart)
            if w in da and ti and ti.lower() != n.lower() and ti.split()[0].lower() != n.split()[0].lower(): aus[n] = ti
        time.sleep(1)
    print(" Wikipedia", sprache, len(aus))
    return aus
ORT, LAT, LON = sys.argv[1], sys.argv[2], sys.argv[3]
RAUM = dict(decimalLatitude=LAT, decimalLongitude=LON, hasCoordinate="true", hasGeospatialIssue="false", occurrenceStatus="PRESENT")
def schluessel(name, rang):
    m = hole("/species/match", name=name, rank=rang, strict="true") or {}
    if m.get("usageKey") and m.get("matchType") == "EXACT" and m.get("rank") == rang: return m["usageKey"]
    sys.exit(f"ABBRUCH: {name} ({rang}) nicht eindeutig: {m.get('matchType')} {m.get('rank')}")
def art(c):
    k = int(c["name"]); s = hole(f"/species/{k}") or {}
    if s.get("rank") != "SPECIES": return None
    vn = (hole(f"/species/{k}/vernacularNames", limit=200) or {}).get("results", [])
    def nm(sprachen):
        z = collections.Counter(v["vernacularName"].strip() for v in vn if v.get("language") in sprachen and v.get("vernacularName"))
        return next((n for n, a in z.most_common(1) if a >= 2 and not n.isupper()), None)
    i = hole(f"/species/{k}/iucnRedListCategory") or {}
    return dict(k=k, sci=s.get("canonicalName") or s.get("species"), p=s.get("phylum"), c=s.get("class"), o=s.get("order"), f=s.get("family"), g=s.get("genus"),
                de=nm(("deu", "de")), en=nm(("eng", "en")), vi=nm(("vie", "vi")), iucn=i.get("category") or "NE", n=c["count"])
def arten_fuer(schl, grenze):
    antw = hole("/occurrence/search", taxonKey=schl, **RAUM, limit=0, facet="speciesKey", facetLimit=grenze)
    zahlen = antw["facets"][0]["counts"] if antw["facets"] else []
    with ThreadPoolExecutor(8) as pool: aus = [a for a in pool.map(art, zahlen) if a and a["sci"]]
    return aus, antw["count"]
def namen(arten):
    n = [a["sci"] for a in arten]
    for sprache in ("de", "en", "vi"):
        titel = wiki_titel(sprache, n)
        for a in arten:
            if a["sci"] in titel: a[sprache] = titel[a["sci"]]
GRUPPEN = [
 ("quallen", [("Scyphozoa", "CLASS"), ("Cubozoa", "CLASS"), ("Physalia", "GENUS")]),
 ("seeschlangen", [("Hydrophis", "GENUS"), ("Laticauda", "GENUS"), ("Aipysurus", "GENUS"), ("Microcephalophis", "GENUS")]),
 ("korallen", [("Anthozoa", "CLASS")]),
 ("fische", [("Actinopterygii", "CLASS")]),
 ("haie", [("Elasmobranchii", "CLASS")]),
 ("schildkroeten", [("Cheloniidae", "FAMILY"), ("Dermochelyidae", "FAMILY")]),
 ("saeuger", [("Cetacea", "ORDER"), ("Dugongidae", "FAMILY")]),
 ("stachelhaeuter", [("Echinodermata", "PHYLUM")]),
 ("weichtiere", [("Cephalopoda", "CLASS"), ("Conidae", "FAMILY"), ("Nudibranchia", "ORDER")]),
]
def schluessel_lose(name, rang):
    m = hole("/species/match", name=name, rank=rang, strict="true") or {}
    if m.get("usageKey") and m.get("matchType") == "EXACT": return m["usageKey"]
    # zweiter Versuch im GBIF-Backbone über die Suche, nur bei genau gleichem Namen und Rang
    s = hole("/species/search", q=name, rank=rang, datasetKey="d7dddbf4-2cf0-4f39-9b2a-bb099caae36c", limit=20) or {}
    for x in s.get("results", []):
        if x.get("canonicalName") == name and x.get("rank") == rang and x.get("taxonomicStatus") == "ACCEPTED":
            print(" über Suche gefunden:", name, rang, x["key"]); return x["key"]
    # bekannte Backbone-Schlüssel, nur verwenden, wenn GBIF den Namen bestätigt
    fest = {"Actinopterygii": 204}.get(name)
    if fest and (hole(f"/species/{fest}") or {}).get("canonicalName") == name:
        print(" fester Schlüssel bestätigt:", name, fest); return fest
    print(" nicht gefunden:", name, rang, m.get("matchType")); return None
def fischklassen():
    """Fischklassen so, wie GBIF sie im Ausschnitt tatsächlich führt (Chordata = 44)."""
    antw = hole("/occurrence/search", taxonKey=44, **RAUM, limit=0, facet="classKey", facetLimit=50) or {}
    keys = []
    for c in (antw.get("facets") or [{}])[0].get("counts", []):
        nm = (hole(f"/species/{c['name']}") or {}).get("canonicalName")
        print(" Chordata-Klasse im Ausschnitt:", nm, c["name"], c["count"])
        if nm in ("Actinopterygii", "Teleostei", "Sarcopterygii", "Cladistia", "Chondrostei", "Holostei", "Myxini", "Petromyzonti"): keys.append(int(c["name"]))
    if keys: return keys
    # GBIF ordnet Knochenfische teils keiner Klasse zu: dann über die Ordnungen gehen
    nicht = {"Aves", "Mammalia", "Squamata", "Amphibia", "Testudines", "Crocodylia", "Reptilia", "Elasmobranchii", "Holocephali", "Ascidiacea", "Thaliacea", "Appendicularia", "Leptocardii"}
    antw = hole("/occurrence/search", taxonKey=44, **RAUM, limit=0, facet="orderKey", facetLimit=200) or {}
    for c in (antw.get("facets") or [{}])[0].get("counts", []):
        s = hole(f"/species/{c['name']}") or {}
        if s.get("class") not in nicht and s.get("canonicalName") not in nicht:
            print(" Fischordnung im Ausschnitt:", s.get("canonicalName"), s.get("class"), c["count"]); keys.append(int(c["name"]))
    return keys
FISCH = fischklassen()
alle, gesamt = [], {}
for gid, taxa in GRUPPEN:
    schl = FISCH if gid == "fische" else [k for k in (schluessel_lose(n, r) for n, r in taxa) if k]
    if not schl: continue
    a, n = arten_fuer(schl, 1500)
    print("Gruppe", gid, "Arten", len(a), "Nachweise", n)
    for x in a: x["gruppe"] = gid
    gesamt[gid] = n; alle += a
namen(alle); alle.sort(key=lambda a: -a["n"])
with open(f"{ORT}/daten/meer.json", "w", encoding="utf-8") as f:
    json.dump(dict(stand=time.strftime("%Y-%m-%d"), nachweise=gesamt, arten=alle), f, ensure_ascii=False, separators=(",", ":"))
