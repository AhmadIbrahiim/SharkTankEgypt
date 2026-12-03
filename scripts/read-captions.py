"""Turns YouTube caption files (automation/captions/<id>.ar*.vtt) into plain text and matches each video to
the startups it covers, by pitch-video id, by name in the title, or by name in the transcript.

Writes automation/sources/captions-text.json: {video id: {title, duration, startups, text}}.
Usage: python3 scripts/read-captions.py
"""
import glob, json, os, re

CAP = 'automation/captions'
titles = {}
for f in ['automation/sources/channel-videos-2026-12.tsv']:
    for line in open(f, encoding='utf-8'):
        vid, dur, title = (line.rstrip('\n').split('\t') + ['', ''])[:3]
        titles[vid] = (title, int(dur) if dur.isdigit() else None)

def vtt_text(path):
    """Auto-captions repeat each line as it scrolls; keep each line once, in order."""
    out, last = [], None
    for line in open(path, encoding='utf-8'):
        line = re.sub(r'<[^>]+>', '', line).strip()
        if not line or '-->' in line or line.startswith(('WEBVTT', 'Kind:', 'Language:')) or line.isdigit():
            continue
        if line != last:
            out.append(line)
        last = line
    text = ' '.join(out)
    return re.sub(r'(\b[^ ]+(?: [^ ]+){4,}?)( \1)+', r'\1', text)  # collapse repeated phrases

startups = json.load(open('src/data/startups.json', encoding='utf-8'))
def names(x):
    ns = {x['name']['en'], x['name']['ar']} | {n for n in re.split(r'[()]', x['name']['en']) if len(n.strip()) > 3}
    return {n.strip().lower() for n in ns if len(n.strip()) >= 4}

files = {}
for path in sorted(glob.glob(f'{CAP}/*.vtt')):
    vid = os.path.basename(path).split('.')[0]
    # Prefer the original-language track over YouTube's machine translation.
    if vid not in files or '.ar-orig.' in path:
        files[vid] = path

out = {}
for vid, path in files.items():
    text = vtt_text(path)
    title, dur = titles.get(vid, ('', None))
    low_title, low_text = title.lower(), text.lower()
    matched = [x['id'] for x in startups if x.get('video') == vid
               or any(n in low_title for n in names(x))
               or sum(low_text.count(n) for n in names(x)) >= 2]
    out[vid] = {'title': title, 'duration': dur, 'startups': matched, 'text': text}

json.dump(out, open('automation/sources/captions-text.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
covered = {i for v in out.values() for i in v['startups']}
unknown = [x['id'] for x in startups if x.get('deal') is None]
print(f'{len(out)} videos, {len(covered)} startups matched; unconfirmed outcomes covered: '
      f'{sum(1 for i in unknown if i in covered)} of {len(unknown)}')
