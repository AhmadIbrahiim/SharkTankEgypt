export const tiers = [
  [0, 'Rookie', 'مبتدئ'],
  [1000, 'Pitch Scout', 'كشّاف المواهب'],
  [3000, 'Deal Hunter', 'صياد الصفقات'],
  [7500, 'Angel Investor', 'مستثمر ملائكي'],
  [15000, 'Venture Capitalist', 'مستثمر رأس مال مخاطر'],
  [30000, 'Shark', 'شارك'],
  [60000, 'Master Shark', 'خبير الشارك'],
  [100000, 'Shark Legend', 'أسطورة الشارك'],
];
export const tierFor = xp => tiers.findLastIndex(([min]) => xp >= min);

export const achievements = [
  ['perfect', 10, 'Perfect Pitch', 'عرض مثالي', 'Get all 10 right in one round.', 'أجب عن الأسئلة العشرة كلها بشكل صحيح في جولة واحدة.'],
  ['fast', 5, 'Lightning Fast', 'بسرعة البرق', 'Get 5 right in under 3 seconds each in one round.', 'أجب بشكل صحيح عن 5 أسئلة في جولة واحدة في أقل من 3 ثوانٍ لكل سؤال.'],
  ['valuation', 10, 'Human Calculator', 'الحاسبة البشرية', 'Solve 10 valuation questions.', 'أجب عن 10 أسئلة عن تقييم الشركات بشكل صحيح.'],
  ['chain', 10, 'On Fire', 'سلسلة ذهبية', 'Get 10 right in a row, even across rounds.', 'اجمع 10 إجابات صحيحة متتالية ولو على مدار عدة جولات.'],
  ['days', 7, 'Regular Investor', 'مستثمر منتظم', 'Finish 7 daily challenges on consecutive days.', 'أكمل التحدي اليومي 7 أيام متتالية.'],
  ['investor', 25, 'Shark Expert', 'خبير المستثمرين', 'Get 25 investor questions right.', 'أجب عن 25 سؤالًا عن المستثمرين بشكل صحيح.'],
  ['wins', 1, 'Top of the Tank', 'صدارة اليوم', 'Finish first with a positive score at Cairo midnight. Ties count.', 'تصدّر الترتيب برصيد أكبر من صفر عند منتصف الليل في القاهرة، ولو بالتساوي مع لاعب آخر.'],
  ['hits', 100, 'Century Club', 'نادي المئة', 'Reach 100 correct answers.', 'اجمع 100 إجابة صحيحة.'],
];
