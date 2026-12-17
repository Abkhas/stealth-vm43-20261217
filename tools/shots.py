#!/usr/bin/env python3
"""Render the four judge screenshots from the live game (headless
Chromium, ?shot= states) and assemble the contact sheet + shrink."""
import glob, os, subprocess, sys
from PIL import Image
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
chrome = sorted(glob.glob(os.path.expanduser(
    "~/.cache/ms-playwright/chromium-*/chrome-linux/chrome")))[-1]
shots = [("cover", "1-shadow-arrives-first.jpg"),
         ("recovery", "2-break-the-line.jpg"),
         ("almanac", "3-orchard-almanac.jpg"),
         ("title", "4-title.jpg")]
os.makedirs(os.path.join(root, "screenshots"), exist_ok=True)
for name, out in shots:
    png = f"/tmp/vm43-{name}.png"
    subprocess.run([chrome, "--headless", "--disable-gpu", "--no-sandbox",
                    "--hide-scrollbars", "--window-size=1280,887",
                    "--virtual-time-budget=4000", f"--screenshot={png}",
                    f"http://127.0.0.1:8943/index.html?shot={name}"],
                   check=True, capture_output=True)
    im = Image.open(png).crop((0, 0, 1280, 800)).convert("RGB")
    im.save(os.path.join(root, "screenshots", out), quality=84)
    print(out, im.size, os.path.getsize(os.path.join(root, "screenshots", out)))
# contact sheet as the judge sees it: cover 768x480, three below
cover = Image.open(os.path.join(root, "screenshots", shots[0][1])).resize((768, 480))
sheet = Image.new("RGB", (768, 640), "white")
sheet.paste(cover, (0, 0))
for i, (_, out) in enumerate(shots[1:]):
    sheet.paste(Image.open(os.path.join(root, "screenshots", out)).resize((256, 160)),
                (i * 256, 480))
dest = sys.argv[1] if len(sys.argv) > 1 else "/tmp/vm43-sheet.jpg"
sheet.save(dest, quality=88)
sheet.resize((384, 320)).save(dest.replace(".jpg", "-shrink.jpg"), quality=88)
print("sheet", dest)
