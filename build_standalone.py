"""Build a self-contained offline HTML file using only Python's standard library.

Run from this folder: python3 build_standalone.py
The deployment version remains index.html + css/ + js/ + assets/.
Only approved local assets are embedded; no student photographs or rejected logos.
"""
from pathlib import Path
import base64
import mimetypes

ROOT = Path(__file__).resolve().parent
SCRIPT_NAMES = [
    "ui.js", "data.js", "tree-studio-data.js", "tree-studio-class12.js",
    "tree-career-extras.js", "tree-visuals.js", "app.js", "assessment.js",
    "views.js", "directory.js", "career-tree.js", "gallery.js", "home.js",
    "feedback.js",
]
ASSET_NAMES = [
    "assets/logos/haryana-emblem.png",
    "assets/images/ai-work-engineering.jpg",
    "assets/images/ai-work-healthcare.jpg",
    "assets/images/ai-work-agriculture.jpg",
    "assets/images/ai-work-digital.jpg",
    "assets/images/ai-career-path.jpg",
    "assets/images/ai-career-tree-hero-web.jpg",
    "assets/images/ai-colleges-web.jpg",
    "assets/images/ai-scholarships-web.jpg",
    "assets/fonts/roboto-400.ttf",
    "assets/fonts/roboto-500.ttf",
    "assets/fonts/roboto-700.ttf",
    "assets/fonts/noto-sans-400.ttf",
    "assets/fonts/noto-sans-700.ttf",
    "assets/fonts/noto-sans-devanagari-400.ttf",
    "assets/fonts/noto-sans-devanagari-700.ttf",
]

def data_uri(relative: str) -> str:
    path = ROOT / relative
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode("ascii")

html = (ROOT / "index.html").read_text(encoding="utf-8")
css = "\n".join(
    (ROOT / "css" / name).read_text(encoding="utf-8")
    for name in ("styles.css", "tree-studio.css")
)
scripts = {name: (ROOT / "js" / name).read_text(encoding="utf-8") for name in SCRIPT_NAMES}
assets = {name: data_uri(name) for name in ASSET_NAMES}
# Longest paths first so a path is never partially replaced.
ordered_assets = sorted(assets.items(), key=lambda item: -len(item[0]))
for relative, uri in ordered_assets:
    css = css.replace("../" + relative, uri).replace(relative, uri)
for name, script in scripts.items():
    for relative, uri in ordered_assets:
        script = script.replace(relative, uri)
    scripts[name] = script

html = html.replace(
    '  <link rel="stylesheet" href="css/styles.css">',
    "  <style>\n" + css + "\n  </style>",
)
html = html.replace('  <link rel="stylesheet" href="css/tree-studio.css">\n', '')
for name, script in scripts.items():
    tag = f'  <script src="js/{name}"></script>'
    if tag not in html:
        raise RuntimeError(f"Missing script tag for {name}")
    # Prevent a literal closing script tag in content from ending the inline block.
    script = script.replace("</script", "<\\/script")
    html = html.replace(tag, "  <script>\n" + script + "\n  </script>")
for relative, uri in ordered_assets:
    html = html.replace(relative, uri)
# Keep the direct CSV link functional in the offline file as well as the Blob download.
csv_uri = "data:text/csv;base64," + base64.b64encode((ROOT / "feedback-summary.csv").read_bytes()).decode("ascii")
html = html.replace('href="feedback-summary.csv"', f'href="{csv_uri}"')
html = html.replace(
    "<!doctype html>",
    "<!doctype html>\n<!-- Self-contained offline preview: approved assets, fonts, CSS and JavaScript are embedded. -->",
    1,
)
output = ROOT / "index-standalone.html"
output.write_text(html, encoding="utf-8")
print(f"Built {output.name} ({output.stat().st_size:,} bytes)")
