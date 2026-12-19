export const tiers = [
  [0, 'Rookie', 'مبتدئ'],
  [1000, 'Pitch Scout', 'مكتشف المشاريع'],
  [3000, 'Deal Hunter', 'صياد الصفقات'],
  [7500, 'Angel Investor', 'مستثمر ملائكي'],
  [15000, 'Venture Capitalist', 'مستثمر رأس مال مخاطر'],
  [30000, 'Shark', 'شارك'],
  [60000, 'Master Shark', 'شارك محترف'],
  [100000, 'Shark Legend', 'أسطورة شارك تانك'],
];
export const tierFor = xp => tiers.findLastIndex(([min]) => xp >= min);

export const achievements = [
  ['perfect', 10, 'Perfect Pitch', 'العلامة الكاملة', 'Get all 10 right in one round.', 'أجب إجابة صحيحة عن الأسئلة العشرة في جولة واحدة.'],
  ['fast', 5, 'Lightning Fast', 'بسرعة البرق', 'Get 5 right in under 3 seconds each in one round.', 'أجب 5 إجابات صحيحة في جولة واحدة، كل منها في أقل من 3 ثوانٍ.'],
  ['valuation', 10, 'Human Calculator', 'خبير التقييم', 'Solve 10 valuation questions.', 'اجمع 10 إجابات صحيحة في أسئلة تقييم الشركات.'],
  ['chain', 10, 'On Fire', 'عشرة على التوالي', 'Get 10 right in a row, even across rounds.', 'أجب 10 إجابات صحيحة متتالية، حتى لو امتدت السلسلة إلى الجولة التالية.'],
  ['days', 7, 'Regular Investor', 'أسبوع بلا انقطاع', 'Finish 7 daily challenges on consecutive days.', 'أكمل التحدي اليومي 7 أيام متتالية.'],
  ['investor', 25, 'Shark Expert', 'خبير المستثمرين', 'Get 25 investor questions right.', 'اجمع 25 إجابة صحيحة في أسئلة المستثمرين.'],
  ['wins', 1, 'Top of the Tank', 'صدارة اليوم', 'Finish first with a positive score at Cairo midnight. Ties count.', 'كن في المركز الأول عند منتصف الليل بتوقيت القاهرة، بنقاط أكثر من صفر. التعادل على المركز الأول يكفي.'],
  ['hits', 100, 'Century Club', 'نادي المئة', 'Reach 100 correct answers.', 'اجمع 100 إجابة صحيحة.'],
];
