"""Build the focused, self-contained front-page/tree/card preview."""
from pathlib import Path
import base64, mimetypes
ROOT=Path(__file__).resolve().parent
SCRIPTS=['ui.js','data.js','tree-studio-data.js','tree-studio-class12.js','tree-career-extras.js','tree-visuals.js','app.js','career-tree.js','home.js','preview-shell.js']
ASSETS=['assets/logos/haryana-emblem.png','assets/images/ai-career-tree-hero-web.jpg','assets/images/ai-colleges-web.jpg','assets/images/ai-scholarships-web.jpg','assets/fonts/roboto-400.ttf','assets/fonts/roboto-500.ttf','assets/fonts/roboto-700.ttf','assets/fonts/noto-sans-devanagari-400.ttf','assets/fonts/noto-sans-devanagari-700.ttf']
def uri(rel):
    mime=mimetypes.guess_type(rel)[0] or 'application/octet-stream'
    return 'data:'+mime+';base64,'+base64.b64encode((ROOT/rel).read_bytes()).decode('ascii')
assets={x:uri(x) for x in ASSETS}
ordered=sorted(assets.items(),key=lambda x:-len(x[0]))
css='\n'.join((ROOT/'css'/x).read_text(encoding='utf-8') for x in ['styles.css','tree-studio.css'])
scripts={x:(ROOT/'js'/x).read_text(encoding='utf-8') for x in SCRIPTS}
for rel,data in ordered:
    css=css.replace('../'+rel,data).replace(rel,data)
for name,code in scripts.items():
    for rel,data in ordered:code=code.replace(rel,data)
    scripts[name]=code
html='''<!doctype html><html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#771d1d"><title>करियर ट्री और कार्ड • फ्रंट पेज पूर्वावलोकन</title><link rel="icon" href="assets/logos/haryana-emblem.png"><link rel="stylesheet" href="css/styles.css"><link rel="stylesheet" href="css/tree-studio.css"></head><body><a class="skip" href="#main">मुख्य सामग्री पर जाएँ</a><header id="hdr" class="site-header"></header><main id="main" tabindex="-1"></main><footer id="ftr" class="site-footer"></footer><noscript>इंटरैक्टिव पूर्वावलोकन के लिए JavaScript सक्षम करें।</noscript>'''
html=html.replace('<link rel="stylesheet" href="css/styles.css">','<style>'+css+'</style>').replace('<link rel="stylesheet" href="css/tree-studio.css">','')
for name,code in scripts.items():
    code=code.replace('</script','<\\/script')
    html+='<script>'+code+'</script>'
html+='</body></html>'
for rel,data in ordered:html=html.replace(rel,data)
out=ROOT/'tree-and-card-front-preview.html';out.write_text(html,encoding='utf-8')
print(f'Built {out.name} ({out.stat().st_size:,} bytes)')
