---
name: my-voice
description: Rewrite Shark Tank Egypt Directory copy in the maintainer's own voice, in both English and Arabic. Use it whenever you write or edit anything a visitor reads, such as a startup description, pitch summary, highlights, services, founder or shark bio and title, episode notice, FAQ, heading or meta description. Use it when the user says "humanize", "make it sound human", "my voice", "rewrite naturally" or "Humanizer pass", and run it on new profiles before committing even when nobody asks. It does not cover code comments, commit messages or the automation/ research notes.
---

# My voice

This directory is read by people deciding whether a pitch was any good, and by Google, which has flagged pages here as thin. Copy earns its place by telling the reader something specific and checkable. It should read like a careful Egyptian business journalist wrote it, in English and in Arabic, and not like a press release or a translation.

## What you are allowed to change

Change wording only. Every fact stays exactly as sourced: names, amounts, percentages, dates, places, who said what, and how sure we are. If a sentence carries a figure, the figure survives the rewrite unchanged. If the source is a founder speaking on air, the rewrite still says so ("he said", "قالت"), because the directory must never present a pitch claim as established fact.

Don't touch `id`, numbers in `ask`/`deal`, `sources`, URLs or any field that isn't prose. Don't add a fact, a quote, an opinion or a feeling that isn't in the record or its sources. If the copy is thin because facts are missing, say so to the user rather than padding it.

## The voice

- **Specific over general.** "Sells 12-litre bottles of oxygen for EGP 495" beats "offers innovative wellness solutions". Swap every abstract noun you can for the concrete thing.
- **Plain words.** Write "for schools", not "helps schools run distance learning through". Write "makes", "sells", "runs".
- **Attribute, don't endorse.** "The company describes itself as the first…", "Twyg reports that…". A claim of being first, best or largest is always attributed.
- **No praise the source didn't give.** Drop "successful", "leading", "unique" and "innovative" unless they're quoted and attributed.
- **Vary the rhythm.** Mix short and long sentences. Don't open three sentences the same way, and don't end every pitch with the same formula.
- **No filler connectives.** Avoid "Furthermore", "Moreover", "Additionally", "In addition", "It is worth noting", "aims to", "dedicated to", "a wide range of", em dashes (—) and exclamation marks.
- **Keep the uncertainty.** "has not been confirmed", "the report gives both 10% and 25%" and "about 2,900 followers on 25 November 2026" stay as precise as they were.

## Arabic is written, not translated

Write the Arabic as if no English version existed. Use clear Modern Standard Arabic in the register of Egyptian business news (اليوم السابع، المال), and keep a founder's Egyptian phrase in «» when it is quoted.

- A company (شركة) is feminine: «الشركة… تدير مطاعمها», «تصف نفسها بأنها». A brand used as a subject usually takes the feminine too («فووو تطبيق…» is fine, and so is «شغوف تعلّم»).
- Match gender for the person throughout: «الشريكة المؤسسة والرئيسة التنفيذية».
- Say «مقابل 10% من الشركة», not «من حصة الشركة».
- Use the formal place name: «القاهرة الجديدة», not «التجمع». Write «بحلول 2030» for a target date.
- Spell people and companies as they appear in `src/data/names.json` and `people.json`. Check there before writing a name.
- Keep Western digits and `%` (the site converts digits for display), the thousands comma (1,500), and «جنيه» after the amount.
- Avoid stock phrases that read as translated or promotional: «يُعد/تُعد», «رائدة», «حلول متكاملة», «فريدة من نوعها», «رحلة», «تمكين», «علاوة على ذلك», «بالإضافة إلى ذلك». Don't string sentences together with «حيث».
- An Arabic idiom is better than a literal rendering: «التجربة والخطأ», «بعنا الهوا في إزازة».

## Workflow

1. Find the text. For profiles, read the record in `src/data/startups.json` or `src/data/people.json` and its sources. A source note in `automation/` often holds the detail behind a sentence.
2. Rewrite English and Arabic separately, each from the facts rather than from the other language.
3. Run the checker on the ids you touched:
   `python3 .claude/skills/my-voice/scripts/lint_copy.py <id> [<id> ...]`
   It flags banned phrases, em dashes, repeated sentence openers, numbers that appear in one language but not the other, and pages with too little text. Fix what it flags, or say why a flag is fine (a quoted name, for example).
4. Read both versions once more, aloud in your head, for anything stiff.
5. Run `npm run check-data` after editing JSON.
6. Show the user a short before/after for anything substantive, and list any fact you couldn't keep or anything that looked wrong in the source.

`references/examples.md` has before/after pairs taken from the maintainer's own corrections, plus profiles that already sound right. Read it the first time you use this skill in a session.
