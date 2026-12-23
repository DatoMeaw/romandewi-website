"""Turns full-size renders into the WebP sizes the site uses: python tools/make_images.py <render_dir>"""
import sys, glob, os
from PIL import Image
out = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'img'); os.makedirs(out, exist_ok=True)
for f in glob.glob(os.path.join(sys.argv[1], '*.png')):
    im = Image.open(f).convert('RGB'); n = os.path.basename(f)[:-4]
    for w in (480, 960, im.width):
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(os.path.join(out, f'{n}-{w}.webp'), quality=82, method=6)
