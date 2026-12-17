"""Rebuild the file:// audio cache. Optionally export a self-contained HTML file."""
from pathlib import Path
import argparse
import base64
import json
import re

root = Path(__file__).resolve().parent
args = argparse.ArgumentParser(description=__doc__)
args.add_argument('--export', type=Path, help='Write a standalone HTML file, e.g. D3-demo.html')
options = args.parse_args()

def read(path):
    return (root / path).read_text(encoding='utf-8')

def uri(path, mime):
    asset = (root / path).resolve()
    if root not in asset.parents:
        raise ValueError('Assets must be inside this project')
    return 'data:' + mime + ';base64,' + base64.b64encode(asset.read_bytes()).decode('ascii')

metadata = read('content.js')
config = json.loads(metadata.split('window.D3_DEMO = ', 1)[1].strip().rstrip(';'))
paths = {x['file'] for x in config['asr'] + config['states']}
paths.update(t for group in config['duplex'] for c in group['clips'] for t in c['files'])
if not all(p.startswith('media/') and p.endswith('.wav') for p in paths):
    raise ValueError('Expected WAV files under media/')
tracks = {p:uri(p, 'audio/wav') for p in sorted(paths)}
cache = 'window.D3TrackCache = ' + json.dumps(tracks, separators=(',', ':')) + ';\n'
(root / 'local-audio.js').write_text(cache, encoding='utf-8')
print(f'Updated local-audio.js with {len(tracks)} tracks.')

if options.export:
    out = options.export.resolve()
    if out.suffix.lower() != '.html' or out == root/'index.html':
        raise ValueError('Choose a separate .html export path')
    html = re.sub(r'  <!-- Local audio start -->.*?<!-- Local audio end -->\n', '', read('index.html'), flags=re.S)
    html = re.sub(r'  <link rel="(?:preload|stylesheet)"[^>]+>\n', '', html)
    html = re.sub(r'  <script src="[^"]+" defer></script>\n', '', html)
    css = read('style.css') + '\n' + read('signal.css')
    css = re.sub(r'url\((fonts/[^)]+)\)',lambda m:"url("+uri(m[1],'font/woff2')+")",css)
    licenses = '\n'.join(read(t) for t in ['fonts/OFL.txt','fonts/space-OFL.txt'])
    html = html.replace('</head>', '<style>' + css + '\n/*\n' + licenses + '\n*/\n</style></head>')
    html = html.replace('"mark.svg"', '"' + uri('mark.svg', 'image/svg+xml') + '"')
    html = re.sub('src="([^"]+\\.png)"',lambda m:'src="'+uri(m[1],'image/png')+'"',html)
    script = '\n'.join([metadata, 'window.D3LocalAudio = ' + json.dumps(tracks,separators=(',', ':')) + ';', read('ribbon.js'), read('app.js')])
    if '</script' in script.lower():
        raise ValueError('Check for script closing tags in content.js')
    html = html.replace('</body>','<script>'+script+'</script></body>')
    if re.search(' (?:src|href)="(?!data:|#)',html):
        raise ValueError('A non-embedded link or asset remains')
    out.write_text(html, encoding='utf-8')
    print('Exported',out.name)

