#!/usr/bin/env python3
"""Delete the photos of places that are no longer in pins.js.

Run from the repo root after removing a place (and after `git pull`, so data/user.json is current):
    python3 tools/prune_photos.py          # shows what would be removed
    python3 tools/prune_photos.py --apply  # removes it
Covers bundled photos (photos/<slug>.jpg, listed in photos.js) and family uploads
(photos/u/<slug>/..., listed in data/user.json).
"""
import json, os, re, shutil, sys

apply = "--apply" in sys.argv
slug = lambda n: re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", n.lower()))

pins = json.loads(re.search(r"window\.PINS = (.*);\s*$", open("pins.js").read(), re.S).group(1))
live = {slug(p["name"]) for p in pins}

# bundled photos
ph_src = open("photos.js").read()
ph = json.loads(re.search(r"window\.PHOTOS=(.*);\s*$", ph_src, re.S).group(1))
gone = [s for s in ph if s not in live]
for s in gone:
    print("bundled photo:", s)
    if apply:
        if os.path.exists(ph[s]["f"]): os.remove(ph[s]["f"])
        del ph[s]
if apply and gone:
    open("photos.js", "w").write("window.PHOTOS=" + json.dumps(ph, ensure_ascii=False, indent=1) + ";\n")

# family uploads
if os.path.exists("data/user.json"):
    user = json.load(open("data/user.json"))
    gone_u = [s for s in user.get("photos", {}) if s not in live]
    for s in gone_u:
        print("family photos:", s, len(user["photos"][s]))
        if apply:
            shutil.rmtree("photos/u/" + s, ignore_errors=True)
            del user["photos"][s]
    if apply and gone_u:
        json.dump(user, open("data/user.json", "w"), indent=1)
else:
    gone_u = []

print("nothing to remove" if not gone and not gone_u else ("removed" if apply else "dry run, add --apply to remove"))
