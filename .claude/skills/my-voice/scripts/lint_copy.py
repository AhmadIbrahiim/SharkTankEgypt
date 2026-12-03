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
# Kept narrow on purpose: «رائدة أعمال» is the plain word for businesswoman, «رحلة» is often a real trip,
# Farida is a name, «التجمعات» means gatherings and «تُعدّ» (with shadda) means "prepares".
AR_BANNED = ['—', 'يُعد ', 'تُعد ', 'يعد من', 'تعد من', 'شركة رائدة', 'رائدة في', 'رائد في', 'الرائدة', 'حلول متكاملة',
             'فريد من نوعه', 'فريدة من نوعها', 'وفريدة', 'تصاميم فريدة', 'رحلة نجاح', 'رحلتها', 'رحلته', 'تمكين',
             'علاوة على ذلك', 'بالإضافة إلى ذلك', 'من حصة الشركة', 'الجدير بالذكر', 'مبتكر', 'ناجح', 'التجمع الخامس', 'في التجمع', '!']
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
        # Whole words only, and skip capitalised proper names such as "Seamless Middle East" or "Innovative Media".
        return [w for w in EN_BANNED if re.search(r'(?<![A-Za-z])' + re.escape(w), text, re.I)
                and any(m.group(0)[0].islower() or not m.group(0)[0].isalpha() or m.start() == 0 or text[m.start()-2:m.start()] in ('. ', '| ')
                        for m in re.finditer(r'(?<![A-Za-z])' + re.escape(w), text, re.I))]
    # Arabic: match whole words (optionally with ال/و/ب/ل prefixes) so مرحلة doesn't trip رحلة.
    return [w for w in AR_BANNED if re.search(r'(?<![\u0600-\u06FF])(?:و|ب|ل|ف)?(?:ال)?' + re.escape(w) + r'(?![\u0621-\u064A])', text)
            or (w.endswith(' ') and w in text)]

def openers(texts):
    sents = [s.strip() for t in texts for s in re.split(r'(?<=[.!?؟])\s+', t) if s.strip()]
    first = Counter(' '.join(s.split()[:2]) for s in sents)
    return [k for k, n in first.items() if n >= 3]

SCALE = {'k': 1e3, 'thousand': 1e3, 'm': 1e6, 'million': 1e6, 'bn': 1e9, 'billion': 1e9}
AR_SCALE = {'ألف': 1e3, 'آلاف': 1e3, 'ألفًا': 1e3, 'ألفاً': 1e3, 'مليون': 1e6, 'ملايين': 1e6, 'مليونًا': 1e6,
            'مليوناً': 1e6, 'مليار': 1e9, 'مليارات': 1e9}
L = r'[ء-ي]'          # Arabic letters (not the Arabic comma or tanween)
PRE = r'(?:بال|وال|ال|ب|و|ل)?'   # one-letter prefixes and the article
AR_UNIT = '|'.join(sorted(AR_SCALE, key=len, reverse=True))

# Number words, applied before digits are read. Each maps to a plain digit string.
WORDS = [(r'(?i)\s*percent\b', '%'), (r'\s*في المئة|\s*في المائة|\s*بالمئة', '%'), (r'(?i)\b(eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth) episode', 'episode'),
         ('(?:ل|ب)?الحلقة (?:الحادية|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة|الثامنة|التاسعة) عشرة', 'الحلقة'), ('أحد عشر|إحدى عشرة', '11'),
         (r'(?<![A-Za-z\d])(\d+(?:\.\d+)?)B\b', r'\1 billion'), (r'(?i)\ba thousand\b', '1000'), (r'(?i)\btwo million\b', '2000000'),
         (r'(?i)\bone million\b', '1000000'), ('بالتساوي|مناصفة', '50%'), ('مليون ونصف المليون', '1500000'), (r'(?i)\bhalf a million\b', '500000'), (r'(?i)\bequally\b', '50%'),
         ('ربع مليون', '250000'), ('مليونين ونصف(?: المليون)?', '2500000'), ('مليونًا ونصف المليون', '1500000'),
         ('مليون ونصف', '1500000'), ('مئة بالمئة', '100%'), ('مائة بالمائة', '100%')]
AR_NUM = {'مئتي': 200, 'مئتين': 200, 'مائتي': 200, 'مئة': 100, 'مائة': 100, 'عشرين': 20, 'ثلاثين': 30, 'أربعين': 40,
          'خمسين': 50, 'ستين': 60, 'سبعين': 70, 'ثمانين': 80, 'تسعين': 90, 'الحادية عشرة': 11, 'الحادي عشر': 11,
          'الثانية عشرة': 12, 'الثالثة عشرة': 13, 'الرابعة عشرة': 14, 'خمس عشرة': 15, 'السابعة عشرة': 17,
          'الثامنة عشرة': 18, 'التاسعة عشرة': 19, 'العشرين': 20,
          'ثلاثة': 3, 'ثلاث': 3, 'أربعة': 4, 'خمسة': 5, 'ستة': 6, 'سبعة': 7, 'ثمانية': 8, 'تسعة': 9, 'عشرة': 10}
EN_NUM = {'eleventh': 11, 'twelfth': 12, 'thirteenth': 13, 'fourteenth': 14, 'seventeenth': 17, 'eighteenth': 18,
          'nineteenth': 19, 'twentieth': 20, 'eleven': 11, 'twelve': 12, 'fourteen': 14, 'fifteen': 15, 'eighteen': 18,
          'twenty': 20, 'thirty': 30, 'forty': 40, 'fifty': 50, 'hundred': 100}
BARE = [('مليوني', 2e6), ('مليونا', 2e6), ('مليارا', 2e9), ('مليار', 1e9), ('مليون', 1e6), ('ألفي', 2e3), ('ألف', 1e3)]

def fmt(v):
    return f'{v:.0f}' if v >= 1000 else f'{v:g}'

def numbers(text):
    """The amounts a passage states, as plain values, so «خمسين رائحة» == "50 scents" and 9,000 == «9 آلاف»."""
    out = set()
    # 1. Arabic compounds such as «مليون و580 ألف».
    for m in re.finditer(r'مليون و(\d+) ألف', text):
        out.add(fmt(1e6 + int(m.group(1)) * 1e3))
    text = re.sub(r'مليون و\d+ ألف', ' ', text)
    # 2. Number words become digits.
    for pat, n in WORDS:
        text = re.sub(pat, f' {n} ', text)
    for w in sorted(AR_NUM, key=len, reverse=True):
        text = re.sub(f'(?<!{L}){PRE}{w}(?!{L})', f' {AR_NUM[w]} ', text)
    for w, n in EN_NUM.items():
        text = re.sub(rf'(?i)\b{w}\b', f' {n} ', text)
    # 3. Drop numbers that aren't amounts: episode and season numbers, areas, weights, 24/7, short year ranges.
    text = re.sub(r'(?i)(season|episode)\s+\d+|(?:ل|ب)?(الحلقة|الموسم|لحلقة)\s+\d+|\d+/7', ' ', text)
    text = re.sub(r'(?i)[\d,.]+\s*(?:ألف\s+)?(m²|-?square[- ]metres?|sq m|kg|g\b|grams?|كيلوجرامًا|كجم|جرامًا|جرام|مترًا مربعًا|متر مربع)', ' ', text)
    text = re.sub(r'(?:ألف\s+)?(?:مترًا مربعًا|متر مربع)', ' ', text)
    text = re.sub(r'\b(20\d\d)[–-](\d\d)\b', r'\1 20\2', text)
    # 4. Digits with an optional scale word: "EGP 2M", "1.5 million", «500 ألف», «6 ملايين».
    def take(m):
        unit = m.group(2) or ''
        v = float(m.group(1).replace(',', '')) * (SCALE.get(unit.lower(), 1) if unit.isascii() else AR_SCALE.get(unit, 1))
        if v > 10 or unit:  # small counts are often spelled out in Arabic
            out.add(fmt(v))
        return ' '
    text = re.sub(rf'(?i)(\d[\d,]*(?:\.\d+)?)\s*(thousand|million|billion|bn|m|k|{AR_UNIT})?(?![A-Za-zء-ي\d])', take, text)
    # 5. Scale words standing alone: «مليوني جنيه», «بمليون», «ألف أم».
    for w, v in BARE:
        pat = f'(?<!{L}){PRE}{w}(?!{L})'
        if re.search(pat, text):
            out.add(fmt(v))
        text = re.sub(pat, ' ', text)
    return out

def lint_record(rec):
    out = []
    by, prose = {}, {}
    for f, l, t in strings(rec):
        for w in banned(t, l):
            out.append(f'{f}.{l}: avoid "{w}"')
        by.setdefault(l, []).append(t)
        if f in ('description', 'pitch', 'bio'):
            prose.setdefault(l, []).append(t)
    for l, ts in prose.items():  # lists of highlights and services may start alike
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
    # Superlatives and praise in a description need a named speaker; plain figures (years, prices) don't.
    CLAIM = r'\b(first|best|largest|biggest|only|fastest|leading|top|number one|real traction|impressive|charmed|huge|massive|remarkable|incredible|thriving)\b'
    SAID = r'\b(said|says|told|reports?|reported|describes?|described|according|claims?|calls?|called|pitched|profiled|bills?|markets?|presents?|bill(?:ed|ing|s)?|named|ranked|wants|aims|hopes|describing|self-described|positions?|brands? itself)\b'
    desc = (rec.get('description') or {}).get('en', '')
    for sent in re.split(r'(?<=[.!?])\s+', desc):
        claim = re.search(CLAIM, sent, re.I)
        if claim and not re.search(SAID, sent, re.I) and not re.search(r'\b(first (job|product|store|branch|season|episode|time|year|collection|investments?|three)|first-time|relying only|delivery-only|best[- ]known|online-first|first- and|first \d|only after|rely only|and only|only a handful|largest (of|ask)|world.s (largest|best)|biggest hotels|only (one|two|three)|top up)\b', sent, re.I):
            out.append(f'description.en: "{sent[:70]}…" has "{claim.group(0)}" without saying who claims it')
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
