---
name: my-voice
description: Rewrite Shark Tank Egypt Directory copy in the maintainer's own voice, in both English and Arabic. Use it whenever you write or edit anything a visitor reads, such as a startup description, pitch summary, highlights, services, founder or shark bio and title, episode notice, FAQ, heading or meta description. Use it when the user says "humanize", "make it sound human", "my voice", "rewrite naturally" or "Humanizer pass", and run it on new profiles before committing even when nobody asks. It does not cover code comments, commit messages or the automation/ research notes.
---

# My voice

This directory is read by people deciding whether a pitch was any good, and by Google, which has flagged pages here as thin. Copy earns its place by telling the reader something specific and checkable. It should read like a careful Egyptian business journalist wrote it, in English and in Arabic, and not like a press release or a translation.

## What you are allowed to change

Change wording only. Every fact stays exactly as sourced: names, amounts, percentages, dates, places, who said what, and how sure we are. If a sentence carries a figure, the figure survives the rewrite unchanged. If the source is a founder speaking on air, the rewrite still says so ("he said", "قالت"), because the directory must never present a pitch claim as established fact.

Don't touch `id`, numbers in `ask`/`deal`, URLs or any field that isn't prose. Don't add a fact, a quote, an opinion or a feeling that isn't in the directory's sources. A fact may move between records, such as a startup's background into its founder's bio. When it does, add the source that backs it to the receiving record's `sources`. If the copy is thin because facts are missing, say so to the user rather than padding it.

The commonest slip is a pitch claim written as plain fact in a description, as in "almost all of its clients are schools". Descriptions say what the company does. Anything the founder asserted on air, such as sales, client counts, speed or being first, needs "said on the show" or "قال في البرنامج", or belongs in the pitch.

## The voice

- **Specific over general.** "Sells 12-litre bottles of oxygen for EGP 495" beats "offers innovative wellness solutions". Swap every abstract noun you can for the concrete thing.
- **Plain words.** Write "for schools", not "helps schools run distance learning through". Write "makes", "sells", "runs".
- **Attribute, don't endorse.** "The company describes itself as the first…", "Twyg reports that…". A claim of being first, best or largest is always attributed.
- **No praise the source didn't give.** Drop "successful", "leading", "unique" and "innovative" unless they're quoted and attributed.
- **Vary the rhythm.** Mix short and long sentences, and don't open three sentences in a row the same way. Pitches open with the house convention "In Season N, Episode N, …" / «في الحلقة … من الموسم …», so keep that. Vary the closing line instead.
- **Saying the outcome is unknown.** Say it, and vary it across the pitches in an episode. Approved forms are "No public source confirms the outcome yet.", "The outcome of the pitch has not been confirmed.", "The coverage reviewed for this page does not say how the pitch ended." In Arabic: «لم يؤكد أي مصدر منشور نتيجة العرض بعد», «ولم تتأكد نتيجة العرض بعد». Avoid "deal" wording in these lines ("left with a deal", "closed a deal", «خرج بصفقة»), because `npm run audit-data` reads it as a claimed deal and warns. Never write "no deal" unless a source says so.
- **No filler connectives.** Avoid "Furthermore", "Moreover", "Additionally", "In addition", "It is worth noting", "aims to", "dedicated to", "a wide range of", em dashes (—) and exclamation marks.
- **Keep the uncertainty.** "has not been confirmed", "the report gives both 10% and 25%" and "about 2,900 followers on 25 November 2026" stay as precise as they were.

## Arabic is written, not translated

Write the Arabic as if no English version existed. Use clear Modern Standard Arabic in the register of Egyptian business news (اليوم السابع، المال), and keep a founder's Egyptian phrase in «» when it is quoted.

- Agreement follows the noun the brand stands for. A company (شركة) or brand (علامة) is feminine: «الشركة… تدير مطاعمها», «شغوف تعلّم». An app (تطبيق) or platform described as «موقع» is masculine: «فووو تطبيق… مؤسسه», «ويلما… صُمّم». Pick one per sentence and stick with it.
- Match gender for the person throughout: «الشريكة المؤسسة والرئيسة التنفيذية».
- Say «مقابل 10% من الشركة», not «من حصة الشركة».
- Use the formal place name: «القاهرة الجديدة», not «التجمع». Write «بحلول 2030» for a target date.
- Spell people and companies as they appear in `src/data/names.json` and `people.json`. Check there before writing a name. If the records disagree with each other (for example «عبد الله» and «عبدالله»), keep the record's spelling and mention the mismatch to the user rather than fixing it in copy. A name that is in neither file, like a CTO named only in a highlight, gets flagged as unchecked.
- Job titles: المؤسس / المؤسسة, شريك مؤسس or الشريك المؤسس (الشريكة المؤسسة), الرئيس التنفيذي / الرئيسة التنفيذية, الرئيس التنفيذي للتكنولوجيا (CTO), الرئيس التنفيذي للعمليات (COO), المدير المالي (CFO), العضو المنتدب (managing director).
- Keep Western digits and `%` (the site displays 0–9 in both languages), the thousands comma (1,500), and «جنيه» after the amount.
- Avoid stock phrases that read as translated or promotional: «يُعد/تُعد», «رائدة», «حلول متكاملة», «فريدة من نوعها», «رحلة», «تمكين», «علاوة على ذلك», «بالإضافة إلى ذلك». Don't string sentences together with «حيث».
- An Arabic idiom is better than a literal rendering: «التجربة والخطأ», «بعنا الهوا في إزازة».

## Workflow

1. Find the text. For profiles, read the record in `src/data/startups.json` or `src/data/people.json` and its sources. A source note in `automation/` often holds the detail behind a sentence.
2. Rewrite English and Arabic separately, each from the facts rather than from the other language.
3. Run the checker on the ids you touched:
   `python3 .claude/skills/my-voice/scripts/lint_copy.py <id> [<id> ...]`
   It flags banned phrases, em dashes, repeated sentence openers, figures that appear in one language but not the other (in every prose field), descriptions that state founder figures without attribution, identical pitch endings within an episode, and pages with too little text. Fix what it flags, or say why a flag is fine (a quoted name, for example). A clean run doesn't mean the copy is good, so still read it.
4. Read both versions once more, aloud in your head, for anything stiff.
5. Run `npm run check-data` after editing JSON.
6. Show the user a short before/after for anything substantive, and list any fact you couldn't keep or anything that looked wrong in the source.

`references/examples.md` has before/after pairs taken from the maintainer's own corrections, plus profiles that already sound right. Read it the first time you use this skill in a session.
