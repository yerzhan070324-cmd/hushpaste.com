"""Build the offline text editor from the same sources as the website."""
import json
import re
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
manifest = {
    "manifest_version": 3, "version": "0.1.1", "name": "Hushpaste",
    "description": "Mask private text and restore replies locally in a side panel.",
    "permissions": ["sidePanel"],
    "action": {"default_title": "Hushpaste"},
    "background": {"service_worker": "background.js"},
    "side_panel": {"default_path": "index.html"},
    "icons": {"32": "favicon-32.png"},
    "content_security_policy": {"extension_pages": "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src data:; connect-src 'none';"}
}

def panel(html, placeholder):
    header = html[html.index('<header'):html.index('<main')]
    header = re.sub(r'<nav class="nav web-only".*?</nav>|<details class="pop mobile-menu.*?</details>|<a class="github".*?</a>', '', header, flags=re.S)
    header = re.sub(r'href="(/(?:ru/|kk/|tr/)?)"',r'href="\1index.html"',header)
    editor = html[html.index('<section id="demo"'):html.index('<div class="gochat"')]
    editor = re.sub(r'(<textarea [^>]*id="src" [^>]*placeholder=")[^"]*',lambda m:m[1]+placeholder,editor)
    editor = editor.replace('PDF · DOCX · TXT · PNG · JPEG · WebP','DOCX · TXT')
    dialogs = html[html.index('<dialog'):html.index('<footer')]
    return html[:html.index('<meta http-equiv')] + """
<title>Hushpaste</title>
<link rel="stylesheet" href="/fonts.css">
<link rel="stylesheet" href="/home.css">
</head><body id="top">""" + header + '<main class="wrap">' + editor + '</section></main>' + dialogs + '<script src="/app.js"></script></body></html>'

with ZipFile(root/'Hushpaste-panel.zip', 'w') as out:
    def add(name, content):
        out.writestr(ZipInfo(name), content, compress_type=ZIP_DEFLATED)
    add('manifest.json', json.dumps(manifest, indent=2))
    add('background.js', 'chrome.sidePanel.setPanelBehavior({openPanelOnActionClick: true});')
    for file in ['home.css','fonts.css','art/icons.svg','favicon-32.png']:
        add(file,(root/file).read_bytes())
    for lang, hint in [('', 'Paste text…'),('ru/', 'Вставьте текст…'),('kk/', 'Мәтінді енгіз…'),('tr/', 'Metin yapıştır…')]:
        name = lang+'index.html'
        add(name,panel((root/name).read_text(),hint))
    js = (root/'app.js').read_text().split('  // ---- plan picker')[0]
    js = js[:js.index('      const text = rich ?')] + """      if (rich) throw Error('format');
      const text = await fileText(await file.arrayBuffer());
""" + js[js.index('      if (version !== fileVersion) return;',js.index('      const text = rich ?')):]
    js = re.sub(r"    if \(rich\) \{[^}]*\}",'',js)
    js = js.replace("setSource(SAMPLE, true);\n\n", "setSource('', false);\n\n")
    js = re.sub(r"'(?:Cannot read this file|Не удалось прочитать файл|Dosya okunamadı|Файл оқылмады)[^']*'", "'TXT / DOCX · PDF + OCR → gethushpaste.com'",js)
    assert 'fetch(' not in js and 'import(' not in js
    add('app.js',js+'})();')
