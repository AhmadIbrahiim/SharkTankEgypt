export const tiers = [
  [0, 'Rookie', 'مبتدئ'],
  [1000, 'Pitch Scout', 'كشّاف المشاريع'],
  [3000, 'Deal Hunter', 'صياد الصفقات'],
  [7500, 'Angel Investor', 'مستثمر ملائكي'],
  [15000, 'Venture Capitalist', 'مستثمر في رأس المال المخاطر'],
  [30000, 'Shark', 'شارك'],
  [60000, 'Master Shark', 'شارك محترف'],
  [100000, 'Shark Legend', 'أسطورة التحدي'],
];
export const tierFor = xp => tiers.findLastIndex(([min]) => xp >= min);

export const achievements = [
  ['perfect', 10, 'Perfect Pitch', 'جولة كاملة', 'Get all 10 right in one round.', 'أجب عن كل الأسئلة إجابة صحيحة في جولة واحدة.'],
  ['fast', 5, 'Lightning Fast', 'بسرعة البرق', 'Get 5 right in under 3 seconds each in one round.', 'أجب عن 5 أسئلة إجابة صحيحة في جولة واحدة، في أقل من 3 ثوانٍ لكل سؤال.'],
  ['valuation', 10, 'Human Calculator', 'خبير التقييم', 'Solve 10 valuation questions.', 'اجمع 10 إجابات صحيحة في أسئلة تقييم الشركات.'],
  ['chain', 10, 'On Fire', 'سلسلة ذهبية', 'Get 10 right in a row, even across rounds.', 'أجب إجابة صحيحة 10 مرات متتالية. يمكنك إكمال السلسلة في الجولة التالية.'],
  ['days', 7, 'Regular Investor', 'أسبوع بلا انقطاع', 'Finish 7 daily challenges on consecutive days.', 'أكمل التحدي اليومي 7 أيام متتالية.'],
  ['investor', 25, 'Shark Expert', 'خبير المستثمرين', 'Get 25 investor questions right.', 'اجمع 25 إجابة صحيحة في أسئلة المستثمرين.'],
  ['wins', 1, 'Top of the Tank', 'صدارة اليوم', 'Finish first with a positive score at Cairo midnight. Ties count.', 'احتل المركز الأول عند منتصف الليل بتوقيت القاهرة برصيد أكبر من صفر. يُحتسب التعادل في المركز الأول.'],
  ['hits', 100, 'Century Club', 'نادي المئة', 'Reach 100 correct answers.', 'اجمع 100 إجابة صحيحة.'],
];
