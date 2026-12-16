// Learn: ten short articles on the terms the sharks use on air. Definitions quote or closely follow the named source;
// every example comes from the directory's own records, computed at build time.
import { valuation, shark, type Lang } from './config';
import { byId, deals, jointDeals, cutRows, medianCut, keptValuation, equity } from './analysis';

type Bi = { en: string; ar: string };
export type Source = { label: Bi; url: string };
export type Section = { h: Bi; p: Bi[] };
export type Article = {
  slug: string; topic: Topic; title: Bi; sub: Bi; lede: Bi; sections: Section[];
  example: Bi; short: Bi[]; sources: Source[]; related: string[];
};
export type Topic = 'ownership' | 'price' | 'deal-types' | 'after' | 'numbers';
export const topics: Record<Topic, Bi> = {
  ownership: { en: 'Ownership', ar: 'الملكية' },
  price: { en: 'Price', ar: 'السعر' },
  'deal-types': { en: 'Deal types', ar: 'أنواع الصفقات' },
  after: { en: 'After the on-air agreement', ar: 'بعد الاتفاق على الهواء' },
  numbers: { en: 'Business numbers', ar: 'أرقام النشاط' },
};

// Prose money: "EGP 36 million" / "36 مليون جنيه". Arabic digits are converted on display.
const r1 = (n: number) => Math.round(n * 10) / 10;
const mEn = (n: number) => (n >= 1e6 ? `EGP ${r1(n / 1e6)} million` : `EGP ${Math.round(n / 1e3)},000`);
const mAr = (n: number) => (n >= 1e6 ? `${r1(n / 1e6)} مليون جنيه` : `${Math.round(n / 1e3)} ألف جنيه`);

const carta = {
  equity: { label: { en: 'Carta: Equity in business', ar: 'Carta: الملكية في الشركات (بالإنجليزية)' }, url: 'https://carta.com/learn/equity/' },
  money: { label: { en: 'Carta: Pre-money vs. post-money valuations', ar: 'Carta: التقييم قبل الاستثمار وبعده (بالإنجليزية)' }, url: 'https://carta.com/learn/startups/equity-management/private-company-valuations/pre-money-vs-post-money-valuations/' },
  terms: { label: { en: 'Carta: Term sheets', ar: 'Carta: ورقة الشروط (بالإنجليزية)' }, url: 'https://carta.com/learn/startups/fundraising/term-sheets/' },
};
const seedlegals = { label: { en: 'SeedLegals: Dilution, how it works', ar: 'SeedLegals: كيف يحدث تخفيف الملكية (بالإنجليزية)' }, url: 'https://help.seedlegals.com/en/4345960-dilution-how-it-works' };
const inc = { label: { en: 'Inc. Encyclopedia: Royalty financing', ar: 'موسوعة Inc.: التمويل مقابل العائد (بالإنجليزية)' }, url: 'https://www.inc.com/encyclopedia/royalty-financing.html' };
const lii = { label: { en: 'Cornell Law School LII: Due diligence', ar: 'معهد المعلومات القانونية بجامعة كورنيل: العناية الواجبة (بالإنجليزية)' }, url: 'https://www.law.cornell.edu/wex/due_diligence' };
const at = { label: { en: 'AccountingTools: Gross margin', ar: 'AccountingTools: هامش الربح الإجمالي (بالإنجليزية)' }, url: 'https://accountingtools.com/articles/gross-margin' };
// Internal sources are site paths (without the language prefix); pages add it.
const method = { label: { en: 'This directory: how the deal numbers are calculated', ar: 'الدليل: كيف نحسب أرقام الصفقات' }, url: 'deals/#method' };
const cuts = { label: { en: 'This directory: how much do the sharks cut valuations?', ar: 'الدليل: كم يخفّض المستثمرون تقييم الشركات؟' }, url: 'analysis/valuation-cuts/' };

const oly = byId('olympic-sports'), mak = byId('makkook-ai'), sim = byId('simplex'), nut = byId('nutrifits'), whip = byId('whip-up'), pro = byId('protile');
const o2 = byId('o2-volta'), gof = byId('go-fresh'), sce = byId('scentora'), sah = byId('sahahly');
const v = (x: typeof oly, side: 'ask' | 'deal') => valuation(x[side]!.amountEGP, x[side]!.equityPct)!;
const names = (x: typeof oly, lang: Lang) => (x.deal!.sharks ?? []).map((s) => shark(s, lang)).join(lang === 'ar' ? ' و' : ' and ');
const nutCut = Math.round((1 - v(nut, 'deal') / v(nut, 'ask')) * 100);

export const articles: Article[] = [
  {
    slug: 'equity', topic: 'ownership',
    title: { en: 'Equity', ar: 'الحصة (الملكية)' },
    sub: { en: 'What the sharks are buying', ar: 'ما الذي يشتريه المستثمرون' },
    lede: {
      en: 'Equity is a share of ownership. Carta defines it as "the portion of a company that is owned by shareholders". On Shark Tank Egypt, founders ask for an investment in exchange for a percentage of the company.',
      ar: 'حصة الملكية هي نسبة من الشركة. وتعرّفها منصة Carta بأنها «الجزء من الشركة الذي يملكه المساهمون». وفي شارك تانك مصر، يطلب المؤسسون استثمارًا مقابل نسبة من شركتهم.',
    },
    sections: [
      { h: { en: 'How a pitch prices equity', ar: 'كيف يُسعّر العرض الحصة' }, p: [
        { en: 'Every pitch opens with two numbers: the amount and the share. Together they say how much the founders think the whole company is worth, which is the valuation.', ar: 'يبدأ كل عرض برقمين: المبلغ والنسبة. ومعًا يحددان ما يراه المؤسسون قيمةً للشركة كلها، وهذا هو التقييم.' },
        { en: `The sharks often answer with the same amount for a bigger share. In the ${equity.n} recorded deals where both percentages are known, founders offered a median ${equity.offered}% and agreed to a median ${equity.agreed}%.`, ar: `وكثيرًا ما يرد المستثمرون بالمبلغ نفسه مقابل نسبة أكبر. ففي ${equity.n} صفقة مسجلة نعرف فيها النسبتين، عرض المؤسسون نسبة وسيطة ${equity.offered}% واتفقوا في النهاية على ${equity.agreed}%.` },
      ] },
      { h: { en: 'What the on-air agreement tells us', ar: 'ما الذي نعرفه من الاتفاق على الهواء؟' }, p: [
        { en: 'A recorded deal is an agreement announced on the show. The directory does not confirm whether the investment was completed afterwards, so a shark agreeing to 30% on air is not proof that they hold 30% today.', ar: 'الصفقة المسجلة هنا اتفاق أُعلن في البرنامج. ولا يؤكد الدليل ما إذا اكتمل الاستثمار بعد التصوير، فموافقة المستثمر على 30% على الهواء لا تثبت أنه يملك 30% اليوم.' },
      ] },
    ],
    example: {
      en: `In Season 5, Episode 1, Olympic Sports asked for ${mEn(oly.ask!.amountEGP!)} for ${oly.ask!.equityPct}%. ${names(oly, 'en')} agreed to the same ${mEn(oly.deal!.amountEGP!)}, but for ${oly.deal!.equityPct}% of the company.`,
      ar: `في الحلقة الأولى من الموسم الخامس، طلبت أوليمبيك سبورتس ${mAr(oly.ask!.amountEGP!)} مقابل ${oly.ask!.equityPct}%. ووافق ${names(oly, 'ar')} على المبلغ نفسه، لكن مقابل ${oly.deal!.equityPct}% من الشركة.`,
    },
    short: [
      { en: 'Equity is a share of ownership in a company.', ar: 'الحصة نسبة من ملكية الشركة.' },
      { en: 'Founders sell equity for cash; the two numbers set the valuation.', ar: 'يبيع المؤسسون حصة مقابل مال، والرقمان معًا يحددان التقييم.' },
      { en: `Median offered ${equity.offered}%, median agreed ${equity.agreed}% (${equity.n} deals).`, ar: `النسبة الوسيطة المعروضة ${equity.offered}% والمتفق عليها ${equity.agreed}% (${equity.n} صفقة).` },
    ],
    sources: [carta.equity, method], related: ['valuation', 'dilution'],
  },
  {
    slug: 'valuation', topic: 'price',
    title: { en: 'Valuation', ar: 'التقييم' },
    sub: { en: 'What the company is worth on air', ar: 'كم تساوي الشركة على الهواء' },
    lede: {
      en: 'When a founder asks for an amount in exchange for a share of the company, those two numbers put a price on the whole business. That price is the valuation.',
      ar: 'حين يطلب المؤسس مبلغًا مقابل نسبة من شركته، يضع هذان الرقمان سعرًا للشركة كلها. هذا السعر هو التقييم.',
    },
    sections: [
      { h: { en: 'The formula this directory uses', ar: 'المعادلة التي يستخدمها الدليل' }, p: [
        { en: 'Valuation = amount ÷ (equity ÷ 100). The directory shows a valuation only when both the amount and the percentage are known, and never estimates a missing one.', ar: 'التقييم = المبلغ ÷ (النسبة ÷ 100). ولا يعرض الدليل تقييمًا إلا إذا كان المبلغ والنسبة معروفين، ولا يقدّر أيًّا منهما إذا غاب.' },
        { en: 'The result includes the shark\'s new money, so it is a post-money valuation in Carta\'s terms: the pre-money valuation plus the new investment.', ar: 'والناتج يشمل أموال المستثمر الجديدة، فهو بلغة Carta تقييم «بعد الاستثمار»: التقييم قبل الاستثمار مضافًا إليه المبلغ الجديد.' },
      ] },
      { h: { en: 'How the valuation changes during a pitch', ar: 'كيف يتغير التقييم أثناء العرض؟' }, p: [
        { en: `A smaller share for the same money means a higher valuation, and the reverse. In the ${cutRows.length} deals where both the ask and the agreed terms are public, the agreed valuation was a median ${medianCut}% below the founders' own.`, ar: `كلما صغرت النسبة مقابل المبلغ نفسه ارتفع التقييم، والعكس صحيح. وفي ${cutRows.length} صفقة نعرف فيها الطلب والشروط المتفق عليها، جاء التقييم المتفق عليه أقل من تقييم المؤسسين بنسبة وسيطة ${medianCut}%.` },
      ] },
    ],
    example: {
      en: `In Season 5, Episode 7, Makkook AI agreed ${mEn(mak.deal!.amountEGP!)} for ${mak.deal!.equityPct}% with ${names(mak, 'en')}. That values the company at ${mEn(v(mak, 'deal'))}. The founders had asked for the same amount for ${mak.ask!.equityPct}%, a valuation of ${mEn(v(mak, 'ask'))}.`,
      ar: `في الحلقة السابعة من الموسم الخامس، اتفقت مكوك للذكاء الاصطناعي مع ${names(mak, 'ar')} على ${mAr(mak.deal!.amountEGP!)} مقابل ${mak.deal!.equityPct}%، أي تقييمًا للشركة قدره ${mAr(v(mak, 'deal'))}. وكان المؤسسون قد طلبوا المبلغ نفسه مقابل ${mak.ask!.equityPct}%، أي تقييمًا قدره ${mAr(v(mak, 'ask'))}.`,
    },
    short: [
      { en: 'Valuation = amount ÷ (equity ÷ 100).', ar: 'التقييم = المبلغ ÷ (النسبة ÷ 100).' },
      { en: 'Same money for a smaller share means a higher valuation.', ar: 'المبلغ نفسه مقابل نسبة أصغر يعني تقييمًا أعلى.' },
      { en: `Agreed valuations were a median ${medianCut}% below the ask.`, ar: `جاءت التقييمات المتفق عليها أقل من الطلب بنسبة وسيطة ${medianCut}%.` },
    ],
    sources: [carta.money, method, cuts], related: ['pre-money-post-money', 'valuation-cut'],
  },
  {
    slug: 'pre-money-post-money', topic: 'price',
    title: { en: 'Pre-money and post-money', ar: 'التقييم قبل الاستثمار وبعده' },
    sub: { en: 'What changes when the investor puts money in', ar: 'أثر مبلغ الاستثمار على تقييم الشركة' },
    lede: {
      en: 'Carta defines the pre-money valuation as a company\'s "estimated value before it receives any new capital", and the post-money valuation as "the sum of your company\'s pre-money valuation plus any new investment".',
      ar: 'تعرّف منصة Carta التقييم قبل الاستثمار بأنه القيمة التقديرية للشركة «قبل أن تتلقى أي رأس مال جديد»، والتقييم بعد الاستثمار بأنه «التقييم قبل الاستثمار مضافًا إليه أي استثمار جديد».',
    },
    sections: [
      { h: { en: 'How to calculate both from a deal', ar: 'كيف تحسب التقييمين من شروط الصفقة؟' }, p: [
        { en: 'Post-money = amount ÷ (equity ÷ 100). Pre-money = post-money − amount. The shark\'s percentage is a share of the post-money company, because it already includes their money.', ar: 'التقييم بعد الاستثمار = المبلغ ÷ (النسبة ÷ 100). والتقييم قبل الاستثمار = التقييم بعد الاستثمار − المبلغ. ونسبة المستثمر محسوبة من الشركة بعد الاستثمار، لأنها تضم أمواله بالفعل.' },
        { en: 'The valuations this directory shows on startup pages are post-money figures worked out this way.', ar: 'والتقييمات التي يعرضها الدليل في صفحات الشركات أرقام بعد الاستثمار محسوبة بهذه الطريقة.' },
      ] },
    ],
    example: {
      en: `Olympic Sports agreed on air to ${mEn(oly.deal!.amountEGP!)} for ${oly.deal!.equityPct}%. That puts its valuation at ${mEn(v(oly, 'deal'))} post-money and ${mEn(v(oly, 'deal') - oly.deal!.amountEGP!)} pre-money. Simplex agreed on air to ${mEn(sim.deal!.amountEGP!)} for ${sim.deal!.equityPct}% with three sharks in Season 2. That works out to ${mEn(v(sim, 'deal'))} post-money, ${mEn(v(sim, 'deal') - sim.deal!.amountEGP!)} pre-money.`,
      ar: `وافقت أوليمبيك سبورتس على الهواء على ${mAr(oly.deal!.amountEGP!)} مقابل ${oly.deal!.equityPct}%، أي تقييم قدره ${mAr(v(oly, 'deal'))} بعد الاستثمار و${mAr(v(oly, 'deal') - oly.deal!.amountEGP!)} قبله. ووافقت سيمبلكس في الموسم الثاني على الهواء على ${mAr(sim.deal!.amountEGP!)} مع ثلاثة مستثمرين مقابل ${sim.deal!.equityPct}%. ويعادل ذلك تقييمًا قدره ${mAr(v(sim, 'deal'))} بعد الاستثمار و${mAr(v(sim, 'deal') - sim.deal!.amountEGP!)} قبله.`,
    },
    short: [
      { en: 'Post-money = pre-money + new investment.', ar: 'التقييم بعد الاستثمار = التقييم قبله + الاستثمار الجديد.' },
      { en: 'Pre-money = post-money − amount.', ar: 'التقييم قبل الاستثمار = التقييم بعده − المبلغ.' },
      { en: 'Directory valuations are post-money.', ar: 'تقييمات الدليل كلها بعد الاستثمار.' },
    ],
    sources: [carta.money, method], related: ['valuation', 'dilution'],
  },
  {
    slug: 'dilution', topic: 'ownership',
    title: { en: 'Dilution', ar: 'تخفيف الملكية' },
    sub: { en: 'Why the founders\' slice gets smaller', ar: 'لماذا تصغر حصة المؤسسين' },
    lede: {
      en: 'When a company gives a new investor equity, SeedLegals explains, "the existing shareholders end up owning a reduced proportion of the company". That fall in percentage is dilution.',
      ar: 'تشرح SeedLegals أن إصدار أسهم لمستثمر جديد يقلل نسبة المساهمين الحاليين من ملكية الشركة. هذا الانخفاض هو تخفيف الملكية.',
    },
    sections: [
      { h: { en: 'A worked example', ar: 'مثال محسوب' }, p: [
        { en: 'SeedLegals uses two founders who each own 50,000 of 100,000 shares. An investor buys 20% through 25,000 new shares. Each founder still has 50,000 shares, but of 125,000, so each now owns 40%.', ar: 'تضرب SeedLegals مثلًا بمؤسسَين يملك كل منهما 50,000 سهم من أصل 100,000. يشتري مستثمر 20% عبر 25,000 سهم جديد. يبقى لكل مؤسس 50,000 سهم، لكن من أصل 125,000، فتصبح حصة كل منهما 40%.' },
        { en: 'Dilution is not a loss of money by itself: the founders own a smaller share of a company that now has more cash.', ar: 'والتخفيف ليس خسارة مالية في حد ذاته: يملك المؤسسون نسبة أصغر من شركة صار لديها مال أكثر.' },
      ] },
    ],
    example: {
      en: `In the ${equity.n} recorded deals where both percentages are known, the median offer was ${equity.offered}% and the median agreed share was ${equity.agreed}%.`,
      ar: `في ${equity.n} صفقة مسجلة نعرف فيها النسبتين، كانت النسبة الوسيطة المعروضة ${equity.offered}% والمتفق عليها ${equity.agreed}%.`,
    },
    short: [
      { en: 'New shares for an investor shrink everyone else\'s percentage.', ar: 'الأسهم الجديدة للمستثمر تقلل نسبة الآخرين.' },
      { en: '50% of 100,000 shares becomes 40% of 125,000.', ar: '50% من 100,000 سهم تصبح 40% من 125,000.' },
      { en: `On air: offered ${equity.offered}%, agreed ${equity.agreed}% (medians).`, ar: `على الهواء: المعروض ${equity.offered}% والمتفق عليه ${equity.agreed}% (قيم وسيطة).` },
    ],
    sources: [seedlegals, method], related: ['equity', 'pre-money-post-money'],
  },
  {
    slug: 'valuation-cut', topic: 'price',
    title: { en: 'Valuation cut', ar: 'تخفيض التقييم' },
    sub: { en: 'Why the sharks counter the founders\' price', ar: 'لماذا يرد المستثمرون على سعر المؤسسين' },
    lede: {
      en: 'A counteroffer that keeps the amount but asks for more equity lowers the valuation. This directory calls the drop from the founders\' valuation to the agreed one a valuation cut.',
      ar: 'العرض المضاد الذي يُبقي المبلغ ويطلب نسبة أكبر يخفض التقييم. ويسمي هذا الدليل الفرق بين تقييم المؤسسين والتقييم المتفق عليه تخفيض التقييم.',
    },
    sections: [
      { h: { en: 'How it is measured', ar: 'كيف نقيسه' }, p: [
        { en: 'Cut = 1 − (agreed valuation ÷ asking valuation). A cut of 50% puts the agreed valuation at half the founders\' asking valuation. A negative cut means the agreed valuation was higher than the founders\' ask.', ar: 'التخفيض = 1 − (التقييم المتفق عليه ÷ تقييم الطلب). وتخفيض 50% يعني أن التقييم المتفق عليه يساوي نصف تقييم المؤسسين. وإذا كان التخفيض سالبًا، فالتقييم المتفق عليه أعلى من تقييم المؤسسين.' },
        { en: `Across ${cutRows.length} deals with known terms the median cut is ${medianCut}%, and ${keptValuation} deals kept the founders' valuation or beat it.`, ar: `وفي ${cutRows.length} صفقة معلنة الشروط بلغ التخفيض الوسيط ${medianCut}%، وحافظت ${keptValuation} صفقة على تقييم المؤسسين أو تجاوزته.` },
      ] },
    ],
    example: {
      en: `Nutrifits asked for ${mEn(nut.ask!.amountEGP!)} for ${nut.ask!.equityPct}% in Season 4, a valuation of ${mEn(v(nut, 'ask'))}. ${names(nut, 'en')} agreed on air to ${mEn(nut.deal!.amountEGP!)} for ${nut.deal!.equityPct}%. The amount was higher and the valuation came to ${mEn(v(nut, 'deal'))}, ${nutCut}% below the ask.`,
      ar: `طلبت نيوتري فيتس في الموسم الرابع ${mAr(nut.ask!.amountEGP!)} مقابل ${nut.ask!.equityPct}%، أي تقييمًا قدره ${mAr(v(nut, 'ask'))}. ووافق ${names(nut, 'ar')} على الهواء على مبلغ أعلى قدره ${mAr(nut.deal!.amountEGP!)} مقابل ${nut.deal!.equityPct}%. وبذلك انخفض التقييم إلى ${mAr(v(nut, 'deal'))}، أي أقل من الطلب بنسبة ${nutCut}%.`,
    },
    short: [
      { en: 'Cut = 1 − agreed valuation ÷ asking valuation.', ar: 'التخفيض = 1 − التقييم المتفق عليه ÷ تقييم الطلب.' },
      { en: `Median cut: ${medianCut}% over ${cutRows.length} deals.`, ar: `التخفيض الوسيط: ${medianCut}% في ${cutRows.length} صفقة.` },
      { en: `${keptValuation} deals kept or beat the founders' price.`, ar: `${keptValuation} صفقة حافظت على سعر المؤسسين أو تجاوزته.` },
    ],
    sources: [cuts, method], related: ['valuation', 'equity'],
  },
  {
    slug: 'joint-deal', topic: 'deal-types',
    title: { en: 'Joint deal', ar: 'الصفقة المشتركة' },
    sub: { en: 'When two or more sharks join the same deal', ar: 'عندما يشارك أكثر من مستثمر في الصفقة نفسها' },
    lede: {
      en: 'A joint deal is one where two or more sharks split the investment and the equity between them. Founders sometimes ask for it to get several sharks\' contacts, and sharks sometimes team up to share the risk of a large amount.',
      ar: 'الصفقة المشتركة صفقة يتقاسم فيها مستثمران أو أكثر المبلغ والحصة. يطلبها المؤسسون أحيانًا ليستفيدوا من علاقات أكثر من مستثمر، ويتحالف المستثمرون أحيانًا لتقاسم مخاطرة مبلغ كبير.',
    },
    sections: [
      { h: { en: 'How common they are', ar: 'كم مرة تحدث' }, p: [
        { en: `${jointDeals.length} of the ${deals.length} recorded deals had two or more sharks.`, ar: `${jointDeals.length} من أصل ${deals.length} صفقة مسجلة شارك فيها مستثمران أو أكثر.` },
        { en: 'On each shark\'s page, a joint deal counts at its full value, so adding up the sharks\' totals gives more than the total announced on the show.', ar: 'وفي صفحة كل مستثمر تُحتسب الصفقة المشتركة بقيمتها الكاملة، لذلك يتجاوز مجموع أرقام المستثمرين إجمالي الاستثمارات المعلنة في البرنامج.' },
      ] },
    ],
    example: {
      en: `Simplex agreed on air to ${mEn(sim.deal!.amountEGP!)} for ${sim.deal!.equityPct}% with ${names(sim, 'en')} in Season 2. In Season 5, Makkook AI agreed on air to ${mEn(mak.deal!.amountEGP!)} with ${names(mak, 'en')}.`,
      ar: `وافقت سيمبلكس في الموسم الثاني على الهواء على ${mAr(sim.deal!.amountEGP!)} مقابل ${sim.deal!.equityPct}% مع ${names(sim, 'ar')}. وفي الموسم الخامس اتفقت مكوك للذكاء الاصطناعي مع ${names(mak, 'ar')} على ${mAr(mak.deal!.amountEGP!)} على الهواء.`,
    },
    short: [
      { en: 'Two or more sharks split the money and the equity.', ar: 'مستثمران أو أكثر يتقاسمان المال والحصة.' },
      { en: `${jointDeals.length} of ${deals.length} recorded deals were joint.`, ar: `${jointDeals.length} من ${deals.length} صفقة مسجلة كانت مشتركة.` },
      { en: 'Shark totals count joint deals in full.', ar: 'أرقام كل مستثمر تحتسب الصفقات المشتركة كاملة.' },
    ],
    sources: [method], related: ['equity', 'valuation'],
  },
  {
    slug: 'royalty-deal', topic: 'deal-types',
    title: { en: 'Royalty deal', ar: 'صفقة العائد (الرويالتي)' },
    sub: { en: 'When investors get a share of future sales', ar: 'عندما يحصل المستثمر على نسبة من المبيعات' },
    lede: {
      en: 'In royalty financing, Inc. explains, "the investor receives a percentage of the company\'s future revenues over a certain period of time", usually capped at a set amount, in exchange for money up front.',
      ar: 'في التمويل مقابل العائد، كما تشرح مجلة Inc.، يحصل المستثمر على نسبة من إيرادات الشركة المستقبلية لفترة محددة وحتى سقف متفق عليه عادةً، مقابل مبلغ يدفعه مقدمًا.',
    },
    sections: [
      { h: { en: 'Inc.\'s example', ar: 'مثال Inc.' }, p: [
        { en: 'A small business takes a $100,000 advance against future sales. The investors receive 3% of total sales for 10 years, up to a maximum of $300,000.', ar: 'تحصل شركة صغيرة على 100,000 دولار مقدمًا على حساب مبيعاتها المستقبلية، ويحصل المستثمرون على 3% من إجمالي المبيعات لمدة 10 سنوات، بحد أقصى 300,000 دولار.' },
        { en: 'On the show, the few royalties in the directory\'s records were offered alongside equity, as a way for a shark to get money back sooner.', ar: 'وفي البرنامج جاءت حالات العائد القليلة المسجلة في الدليل إلى جانب الحصة، وسيلةً يسترد بها المستثمر أمواله أسرع.' },
      ] },
    ],
    example: {
      en: `Whip Up agreed on air in Season 3 to ${mEn(whip.deal!.amountEGP!)} for ${whip.deal!.equityPct}%, with a time-limited royalty, its page records. In Season 5, Mohamed Farouk offered ProTile an investment for 40% plus a 2% royalty. The outcome of that pitch has not been confirmed.`,
      ar: `وافقت ويب أب في الموسم الثالث على الهواء على ${mAr(whip.deal!.amountEGP!)} مقابل ${whip.deal!.equityPct}% مع عائد (رويالتي) لمدة محدودة، بحسب صفحتها في الدليل. وفي الموسم الخامس عرض محمد فاروق على بروتايل استثمارًا مقابل 40% مع عائد 2%، ولم تتأكد نتيجة العرض بعد.`,
    },
    short: [
      { en: 'The investor is paid a share of future sales.', ar: 'يحصل المستثمر على نسبة من المبيعات المستقبلية.' },
      { en: 'It runs for a set time, up to a cap.', ar: 'لفترة محددة وحتى سقف متفق عليه.' },
      { en: 'On the show it is usually added to equity.', ar: 'وفي البرنامج يُضاف عادةً إلى الحصة.' },
    ],
    sources: [inc, { label: { en: 'Whip Up on this directory', ar: 'ويب أب في الدليل' }, url: `${whip.id}/` }, { label: { en: 'ProTile on this directory', ar: 'بروتايل في الدليل' }, url: `${pro.id}/` }],
    related: ['equity', 'term-sheet'],
  },
  {
    slug: 'term-sheet', topic: 'after',
    title: { en: 'Term sheet', ar: 'ورقة الشروط' },
    sub: { en: 'The terms that come before the final contract', ar: 'الشروط التي تسبق العقد النهائي' },
    lede: {
      en: 'Carta describes a term sheet as "a preliminary, nonbinding document that outlines the key financial terms and conditions of a potential investment". It comes before the final agreements.',
      ar: 'تصف منصة Carta ورقة الشروط بأنها وثيقة أولية غير ملزمة تحدد الشروط المالية الأساسية لاستثمار محتمل، وتسبق الاتفاقيات النهائية.',
    },
    sections: [
      { h: { en: 'Which clauses can be binding?', ar: 'ما البنود التي قد تكون ملزمة؟' }, p: [
        { en: 'Carta calls a term sheet "mostly nonbinding". Clauses on confidentiality, exclusivity and good-faith negotiation can bind the parties once signed. The valuation and investor rights take effect when the parties sign the definitive agreements.', ar: 'تقول Carta إن ورقة الشروط غير ملزمة في معظمها. وقد تُلزم بنود السرية والحصرية والتفاوض بحسن نية الطرفين بعد التوقيع. ويسري التقييم وحقوق المستثمر عند توقيع الاتفاقيات النهائية.' },
        { en: 'After filming, the terms can change or the deal can fall through. The directory records the agreement announced on air.', ar: 'قد تتغير الشروط أو تتعثر الصفقة بعد التصوير. ويسجل الدليل الاتفاق الذي أُعلن على الهواء.' },
      ] },
    ],
    example: {
      en: `Of ${deals.length} deals recorded on air, the directory treats each as an agreement announced on the show. Where a later public source says what happened, the startup's page adds it under "After the show".`,
      ar: `يتعامل الدليل مع كل صفقة من الـ${deals.length} صفقة المسجلة على أنها اتفاق أُعلن في البرنامج. وإذا ذكر مصدر منشور لاحقًا ما حدث بعدها، تضيفه صفحة الشركة تحت «بعد البرنامج».`,
    },
    short: [
      { en: 'A term sheet sets out the main terms before the contract.', ar: 'ورقة الشروط تحدد الشروط الأساسية قبل العقد.' },
      { en: 'It is mostly nonbinding.', ar: 'وهي غير ملزمة في معظمها.' },
      { en: 'An on-air deal is an agreement, not a completed investment.', ar: 'الصفقة على الهواء اتفاق، لا استثمار مكتمل.' },
    ],
    sources: [carta.terms, method], related: ['due-diligence', 'equity'],
  },
  {
    slug: 'due-diligence', topic: 'after',
    title: { en: 'Due diligence', ar: 'العناية الواجبة (الفحص النافي للجهالة)' },
    sub: { en: 'What investors check before closing a deal', ar: 'ما الذي يراجعه المستثمر قبل إتمام الصفقة؟' },
    lede: {
      en: 'Cornell Law School\'s Legal Information Institute defines due diligence as "the level of reasonable care or attention expected to avoid liability", which "commonly involves reviewing financial records and other relevant documentation".',
      ar: 'يعرّف معهد المعلومات القانونية بكلية الحقوق في جامعة كورنيل العناية الواجبة بأنها مستوى الحرص المعقول المتوقع لتجنب المسؤولية، وتشمل عادةً مراجعة السجلات المالية وغيرها من المستندات ذات الصلة.',
    },
    sections: [
      { h: { en: 'Why it matters for a pitch', ar: 'لماذا تهم في العرض' }, p: [
        { en: 'The numbers founders give on air, such as sales, margins and customer counts, are their own statements. If investors check those figures against the records, they do so off camera.', ar: 'الأرقام التي يذكرها المؤسسون على الهواء، كالمبيعات والهوامش وأعداد العملاء، تصريحاتهم هم. وإذا راجع المستثمرون تلك الأرقام وقارنوها بالسجلات، فذلك يجري بعيدًا عن الكاميرا.' },
        { en: 'This directory writes founders\' figures as "they said" for the same reason, and lists the public sources behind every startup.', ar: 'وللسبب نفسه يكتب الدليل أرقام المؤسسين بصيغة «قالوا»، ويذكر المصادر المنشورة وراء كل شركة.' },
      ] },
    ],
    example: {
      en: 'Each startup page ends with its sources: news coverage, the show\'s official clips and the company\'s own channels. A figure the founders gave on air is attributed to them, not presented as fact.',
      ar: 'تنتهي صفحة كل شركة بمصادرها: التغطيات الصحفية ومقاطع البرنامج الرسمية وقنوات الشركة نفسها. وأي رقم ذكره المؤسسون على الهواء يُنسب إليهم ولا يُقدَّم على أنه حقيقة.',
    },
    short: [
      { en: 'Due diligence is the reasonable care expected before a decision.', ar: 'العناية الواجبة هي الحرص المعقول المتوقع قبل اتخاذ القرار.' },
      { en: 'It usually means reviewing financial records and documents.', ar: 'وتعني عادةً مراجعة السجلات المالية والمستندات.' },
      { en: 'Figures said on air are the founders\' own statements.', ar: 'الأرقام المذكورة على الهواء تصريحات المؤسسين أنفسهم.' },
    ],
    sources: [lii, method], related: ['term-sheet', 'gross-margin'],
  },
  {
    slug: 'gross-margin', topic: 'numbers',
    title: { en: 'Gross margin', ar: 'هامش الربح الإجمالي' },
    sub: { en: 'What remains from sales after the cost of goods', ar: 'ما يتبقى من المبيعات بعد خصم تكلفة البضاعة' },
    lede: {
      en: 'AccountingTools defines gross margin as "a company\'s net sales minus its cost of goods sold". As a percentage: (net sales − cost of goods sold) ÷ net sales.',
      ar: 'يعرّف موقع AccountingTools هامش الربح الإجمالي بأنه صافي مبيعات الشركة مطروحًا منه تكلفة البضاعة المبيعة. وكنسبة مئوية: (صافي المبيعات − تكلفة البضاعة المبيعة) ÷ صافي المبيعات.',
    },
    sections: [
      { h: { en: 'Gross margin on an EGP 100 sale', ar: 'هامش الربح الإجمالي لمنتج سعره 100 جنيه' }, p: [
        { en: 'A product that sells for EGP 100 and costs EGP 60 to make has a gross margin of EGP 40, or 40%. Rent, salaries and marketing come out later, which is why a net margin is normally lower.', ar: 'منتج يُباع بـ100 جنيه وتكلفة صنعه 60 جنيهًا يحقق هامش ربح إجمالي قدره 40 جنيهًا، أي 40%. أما الإيجار والرواتب والتسويق فتُخصم لاحقًا، ولذلك يأتي صافي الهامش أقل في العادة.' },
      ] },
    ],
    example: {
      en: `Founders often quote it on air. O2 Volta reported a 55% gross margin in Season 5, Go Fresh said 69%, Scentora 61%, and the founders of Sahahly gave about 83%. These are their own figures.`,
      ar: 'كثيرًا ما يذكره المؤسسون على الهواء. ففي الموسم الخامس أعلنت أو تو فولتا هامشًا إجماليًا قدره 55%، وذكرت جو فريش 69%، وسنتورا 61%، وقدّره مؤسسا صححلي بنحو 83%. وهذه أرقامهم هم.',
    },
    short: [
      { en: 'Gross margin = (sales − cost of goods sold) ÷ sales.', ar: 'هامش الربح الإجمالي = (المبيعات − تكلفة البضاعة المبيعة) ÷ المبيعات.' },
      { en: 'It comes before rent, salaries and marketing.', ar: 'يُحسب قبل الإيجار والرواتب والتسويق.' },
      { en: 'On air it is the founders\' own claim.', ar: 'وعلى الهواء هو تصريح المؤسسين.' },
    ],
    sources: [at, ...[o2, gof, sce, sah].map((x) => ({ label: { en: `${x.name.en} on this directory`, ar: `${x.name.ar} في الدليل` }, url: `${x.id}/` }))],
    related: ['valuation', 'due-diligence'],
  },
];

export const article = (slug: string) => articles.find((a) => a.slug === slug)!;
export const readMinutes = (a: Article, lang: Lang) => {
  const words = [a.lede, ...a.sections.flatMap((s) => s.p), a.example].map((b) => b[lang]).join(' ').split(/\s+/).length;
  return Math.max(2, Math.round(words / 180));
};
