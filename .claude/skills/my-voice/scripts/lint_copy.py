#!/usr/bin/env python3
"""Flag voice problems in directory copy.

Usage: lint_copy.py <id> [<id> ...]   (startup or person ids; run from the repo root)
       lint_copy.py --file path.txt    (plain text, one language or both)
Exit code 1 when anything is flagged.
"""
import json, re, sys
from collections import Counter

EN_BANNED = ['—', 'innovative', 'cutting-edge', 'seamless', 'leverag', 'revolutioni', 'game-chang', 'furthermore',
             'moreover', 'additionally', 'in addition,', 'it is worth noting', 'boasts', 'passionate', 'dedicated to',
             'state-of-the-art', 'a wide range', 'unique', 'journey', 'empower', 'landscape', 'world-class', 'robust',
             'aims to', 'strives', 'successful', 'leading', '!']
AR_BANNED = ['—', 'يُعد', 'تُعد', 'يعد من', 'تعد من', 'رائدة', 'رائد في', 'حلول متكاملة', 'فريد', 'رحلة', 'تمكين',
             'علاوة على ذلك', 'بالإضافة إلى ذلك', 'من حصة الشركة', 'الجدير بالذكر', 'مبتكر', 'ناجح', 'التجمع', '!']
MIN_WORDS = 200  # site median for startup pages is ~145; recent episodes run 215-340

def strings(rec):
    """Yield (field, lang, text) for every prose field in a record."""
    for f in ('description', 'pitch', 'bio', 'title'):
        for l in ('en', 'ar'):
            if rec.get(f, {}) and rec[f].get(l):
                yield f, l, rec[f][l]
    about = rec.get('about') or {}
    for l in ('en', 'ar'):
        for i, h in enumerate((about.get('highlights') or {}).get(l, [])):
            yield f'highlights[{i}]', l, h
        for i, s in enumerate((rec.get('services') or {}).get(l, [])):
            yield f'services[{i}]', l, f"{s['name']}: {s['desc']}"

def banned(text, lang):
    if lang == 'en':
        t = text.lower()
        return [w for w in EN_BANNED if w in t]
    # Arabic: match whole words (optionally with ال/و/ب/ل prefixes) so مرحلة doesn't trip رحلة.
    return [w for w in AR_BANNED if re.search(r'(?<![\u0600-\u06FF])(?:و|ب|ل|ف)?(?:ال)?' + re.escape(w), text)]

def openers(texts):
    sents = [s.strip() for t in texts for s in re.split(r'(?<=[.!?؟])\s+', t) if s.strip()]
    first = Counter(' '.join(s.split()[:2]) for s in sents)
    return [k for k, n in first.items() if n >= 3]

SCALE = {'k': 1e3, 'thousand': 1e3, 'm': 1e6, 'million': 1e6, 'bn': 1e9, 'billion': 1e9,
         'ألف': 1e3, 'آلاف': 1e3, 'ألفًا': 1e3, 'مليون': 1e6, 'ملايين': 1e6, 'مليونًا': 1e6, 'مليار': 1e9, 'مليارات': 1e9}
AR = r'[ء-ي]'  # Arabic letters only, not the Arabic comma or tanween
NUM = re.compile(r'(?i)(\d[\d,]*(?:\.\d+)?)\s*(thousand|million|billion|bn|m|k|ألفًا|آلاف|ألف|مليونًا|ملايين|مليون|مليارات|مليار)?(?![A-Za-zء-ي\d])')
WORDS = {'ثلاثة': 3, 'ثلاث': 3, 'أربعة': 4, 'أربع': 4, 'خمسة': 5, 'خمس': 5, 'ستة': 6, 'ست': 6, 'سبعة': 7, 'سبع': 7, 'ثمانية': 8, 'ثماني': 8, 'تسعة': 9, 'تسع': 9, 'عشرة': 10, 'عشر': 10}
BARE = (('ألفي', 2e3), ('ألف', 1e3), ('مليوني', 2e6), ('مليونا', 2e6), ('مليارا', 2e9), ('مليار', 1e9), ('مليون', 1e6))

def numbers(text):
    """Amounts as values, so 9,000 == 9 آلاف and EGP 1 million == مليون جنيه."""
    text = re.sub(r'(Season|Episode)\s+\d+', '', text)  # Arabic spells these out (الحلقة التاسعة)
    text = re.sub(r'\b(20\d\d)[–-](\d\d)\b', r'\1 20\2', text)  # 2027–28 == 2027–2028
    text = re.sub(r'مليونًا ونصف المليون|مليون ونصف', '1.5 مليون', text)
    for w, n in WORDS.items():  # ثلاثة آلاف == 3,000
        text = re.sub(f'(?<!{AR}){w}(?= (?:آلاف|ملايين|مليارات))', str(n), text)
    out = set()
    def take(m):
        v = float(m.group(1).replace(',', '')) * SCALE.get((m.group(2) or '').lower() if (m.group(2) or '').isascii() else m.group(2), 1)
        if v > 10 or m.group(2):  # small counts are often spelled out in Arabic
            out.add(f'{v:.0f}' if v >= 1000 else f'{v:g}')
        return ' '
    for m in re.finditer(r'مليون و(\d+) ألف', text):
        out.add(f'{1e6 + int(m.group(1)) * 1e3:.0f}')
    text = re.sub(r'مليون و\d+ ألف', ' ', text)
    text = NUM.sub(take, text)  # digit amounts first, so «6 ملايين» isn't also read as a bare «مليون»
    for word, v in BARE:
        for m in re.finditer(f'(?<!{AR}){word}(?!{AR})', text):
            out.add(f'{v:.0f}')
        text = re.sub(f'(?<!{AR}){word}(?!{AR})', ' ', text)
    return out

def lint_record(rec):
    out = []
    by = {}
    for f, l, t in strings(rec):
        for w in banned(t, l):
            out.append(f'{f}.{l}: avoid "{w}"')
        by.setdefault(l, []).append(t)
    for l, ts in by.items():
        for o in openers(ts):
            out.append(f'{l}: three or more sentences start with "{o}"')
    pairs = [(f, rec[f]['en'], rec[f]['ar']) for f in ('description', 'pitch', 'bio') if rec.get(f) and rec[f].get('en') and rec[f].get('ar')]
    hl = (rec.get('about') or {}).get('highlights') or {}
    pairs += [(f'highlights[{i}]', e, a) for i, (e, a) in enumerate(zip(hl.get('en', []), hl.get('ar', [])))]
    sv = rec.get('services') or {}
    pairs += [(f'services[{i}]', e['desc'], a['desc']) for i, (e, a) in enumerate(zip(sv.get('en', []), sv.get('ar', [])))]
    for f, en, ar in pairs:
        if True:
            a, b = numbers(en), numbers(ar)
            if a ^ b:
                out.append(f'{f}: check figures match across languages (en only {sorted(a - b)}, ar only {sorted(b - a)}); a figure may be spelled out, or missing')
    desc = (rec.get('description') or {}).get('en', '')
    for sent in re.split(r'(?<=[.!?])\s+', desc):
        claim = re.search(r'\d|\b(first|best|largest|biggest|only|almost all|most|fastest|leading)\b', sent, re.I)
        if claim and not re.search(r'\b(said|says|told|reports?|reported|describes?|according|claims?|calls itself|pitched)\b', sent, re.I) and not re.search(r'\b(ages?d?|aged|\d+ to \d+)\b', sent):
            out.append(f'description.en: "{sent[:70]}…" states a claim ({claim.group(0)}) without saying who made it')
    if 'season' in rec:
        words = len(' '.join(by.get('en', [])).split())
        if words < MIN_WORDS:
            out.append(f'thin: {words} English words of own text (aim for {MIN_WORDS}+ from sourced facts, never padding)')
    return out

def main(argv):
    if argv[:1] == ['--file']:
        text = open(argv[1]).read()
        flags = [f'avoid "{w}"' for l in ('en', 'ar') for w in banned(text, l)]
        print('\n'.join(flags) or 'clean'); return 1 if flags else 0
    recs = {r['id']: r for r in json.load(open('src/data/startups.json'))}
    for p in json.load(open('src/data/people.json')):
        recs.setdefault(p['id'], p)
    bad = 0
    # Identical pitch endings within the same episode read as a template.
    ends = {}
    for i in argv:
        r = recs.get(i) or {}
        if r.get('pitch') and 'season' in r:
            last = re.split(r'(?<=[.!?])\s+', r['pitch']['en'].strip())[-1]
            ends.setdefault((r['season'], r.get('episode'), last), []).append(i)
    for (s, e, last), ids in ends.items():
        if len(ids) > 1:
            print(f'S{s}E{e}: {", ".join(ids)} all end their pitch with "{last}"'); bad = 1
    for i in argv:
        if i not in recs:
            print(f'{i}: not found'); bad = 1; continue
        flags = lint_record(recs[i])
        print(f'{i}: ' + ('clean' if not flags else '\n  ' + '\n  '.join(flags)))
        bad |= bool(flags)
    return bad

if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]) if sys.argv[1:] else print(__doc__) or 2)
