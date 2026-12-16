#!/usr/bin/env python3
"""Build the standalone web app (app/index.html) from the canvas mockup.

    python3 tools/build_app.py

Reads mockup/Main.dc.html (the single source of truth: layout, logic, EN/FR text) and writes
app/index.html, which runs with app/runtime.js and app/vendor/preact.min.umd.js. No build tools
or npm needed. Re-run it after every change to the mockup.
"""
import html
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'mockup' / 'Main.dc.html'
OUT = ROOT / 'app' / 'index.html'


def main():
    s = SRC.read_text(encoding='utf-8')
    xdc = re.search(r'<x-dc>(.*)</x-dc>', s, re.S).group(1)
    helmet = re.search(r'<helmet>(.*?)</helmet>', xdc, re.S)
    head_extra = helmet.group(1).strip() if helmet else ''
    template = (xdc[:helmet.start()] + xdc[helmet.end():]).strip() if helmet else xdc.strip()
    m = re.search(r"<script type=\"text/x-dc\" data-dc-script data-props='(.*?)'>(.*?)</script>", s, re.S)
    if not m:
        sys.exit('logic script not found in ' + str(SRC))
    schema, logic = json.loads(html.unescape(m.group(1))), m.group(2)
    if '</script' in logic.lower() or '</template' in template.lower():
        sys.exit('the logic or template contains a closing tag that would break the page')
    props = {k: v['default'] for k, v in schema.items() if not k.startswith('$') and isinstance(v, dict) and 'default' in v}
    size = schema.get('$preview', {'width': 1440, 'height': 900})
    page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>22 Studio</title>
<meta name="description" content="22 Studio: make a finished track step by step, with music theory explained in plain words. English and French.">
<meta name="theme-color" content="#0E1014">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
{head_extra}
<style>
html,body{{height:100%;margin:0;background:#08090C;overflow:hidden}}
#stage{{position:fixed;left:50%;top:50%;transform-origin:center center}}
noscript{{color:#ECEFF4;font:16px Inter,system-ui,sans-serif;display:block;padding:40px}}
</style>
</head>
<body>
<noscript>22 Studio needs JavaScript. / 22 Studio a besoin de JavaScript.</noscript>
<div id="stage"></div>
<template id="dc-template">
{template}
</template>
<script src="vendor/preact.min.umd.js"></script>
<script src="runtime.js"></script>
<script>
/* Generated from mockup/Main.dc.html by tools/build_app.py. Do not edit here: edit the mockup and rebuild. */
{logic}
</script>
<script>
try {{ document.documentElement.lang = LANG; }} catch (e) {{ }}
DC.boot({{ component: Component, props: {json.dumps(props)}, width: {int(size['width'])}, height: {int(size['height'])} }});
</script>
</body>
</html>
'''
    OUT.write_text(page, encoding='utf-8')
    print(f'wrote {OUT.relative_to(ROOT)} ({len(page) // 1024} KB) from {SRC.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
