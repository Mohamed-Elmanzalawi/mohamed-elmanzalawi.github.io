#!/usr/bin/env python3
"""Render the link preview card (the image LinkedIn, X, Slack… show for the site).

Fills scripts/social/og-image.html with the eyebrow and tagline from
content/home-intro.json and the photo public/profile.png, then takes a
1200x630 screenshot with headless Chrome.

    python3 scripts/social/render-og-image.py [output.jpg]

The deploy workflow runs it on every push, writing dist/og-image.jpg, so the
card always matches the homepage. Run it locally to preview the card; the
default output, og-image-preview.jpg, is git-ignored.
"""

import html
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TEMPLATE = ROOT / "scripts" / "social" / "og-image.html"
INTRO = ROOT / "content" / "home-intro.json"
PHOTO = ROOT / "public" / "profile.png"

CHROME_CANDIDATES = [
    os.environ.get("CHROME", ""),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "google-chrome",
    "google-chrome-stable",
    "chromium",
    "chromium-browser",
]


def find_chrome() -> str:
    for c in CHROME_CANDIDATES:
        if c and (Path(c).exists() or shutil.which(c)):
            return c
    sys.exit("Couldn't find Google Chrome — set the CHROME environment variable to its path.")


def main() -> None:
    out = Path(sys.argv[1] if len(sys.argv) > 1 else "og-image-preview.jpg").resolve()
    intro = json.loads(INTRO.read_text(encoding="utf-8"))

    page = (
        TEMPLATE.read_text(encoding="utf-8")
        .replace("{{EYEBROW}}", html.escape(intro.get("eyebrow", "")))
        .replace("{{TAGLINE}}", html.escape(intro.get("tagline", "")))
        .replace("{{PHOTO}}", PHOTO.as_uri())
    )

    with tempfile.TemporaryDirectory() as tmp:
        filled = Path(tmp) / "og-image.html"
        filled.write_text(page, encoding="utf-8")
        out.parent.mkdir(parents=True, exist_ok=True)
        cmd = [
            find_chrome(),
            "--headless=new",
            "--hide-scrollbars",
            "--disable-gpu",
            "--window-size=1200,630",
            "--virtual-time-budget=5000",  # time for Google Fonts to load
            f"--user-data-dir={Path(tmp) / 'profile'}",
            f"--screenshot={out}",  # .jpg extension → Chrome saves a JPEG
            filled.as_uri(),
        ]
        if sys.platform.startswith("linux"):
            # GitHub's Ubuntu runners block Chrome's sandbox; we only render our own file
            cmd[1:1] = ["--no-sandbox", "--disable-dev-shm-usage"]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120)

    if not out.exists() or out.stat().st_size == 0:
        sys.exit("Chrome didn't produce the image.")
    print(f"Wrote {out} ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
