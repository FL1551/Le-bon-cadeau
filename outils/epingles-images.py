"""Crée les images JPEG (1000 x 1500) des épingles Pinterest qui n'en ont pas encore.
Utilisation : python3 outils/epingles-images.py   (ajouter --toutes pour tout refaire)
Nécessite Playwright (pip install playwright && playwright install chromium) et Pillow."""
import glob, os, subprocess, sys, tempfile
from playwright.sync_api import sync_playwright
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tmp = tempfile.mkdtemp()
subprocess.run(["node", os.path.join(R, "outils/epingles-html.js"), tmp] + sys.argv[1:], check=True)
os.makedirs(os.path.join(R, "epingles"), exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1000, "height": 1500})
    for f in sorted(glob.glob(tmp + "/*.html")):
        pg.goto("file://" + f); pg.wait_for_timeout(400)
        png = f[:-5] + ".png"; pg.screenshot(path=png)
        out = os.path.join(R, "epingles", os.path.basename(f)[:-5] + ".jpg")
        Image.open(png).convert("RGB").save(out, quality=88)
        print("Image créée :", os.path.relpath(out, R))
    b.close()
