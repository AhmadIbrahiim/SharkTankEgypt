import type { Lang } from './config';

type Question = {
  level: 'easy' | 'medium' | 'hard';
  source: string;
  topic: 'show' | 'pitch' | 'deal' | 'identify' | 'founder' | 'investor' | 'valuation' | 'negotiation' | 'ask' | 'difference';
  correct: 0 | 1 | 2 | 3;
} & Record<Lang, {
  prompt: string;
  options: [string, string, string, string];
  detail: string;
}>;

export const questions: Question[] = [
  {
    level: 'easy', source: '/season/1/', topic: 'show', correct: 1,
    en: {
      prompt: 'What year did Shark Tank Egypt first air?',
      options: ['2021', '2023', '2024', '2025'],
      detail: 'The first season aired in 2023 on CBC and WATCH IT.',
    },
    ar: {
      prompt: 'في أي عام عُرض الموسم الأول من شارك تانك مصر؟',
      options: ['2021', '2023', '2024', '2025'],
      detail: 'عُرض الموسم الأول عام 2023 على CBC وWATCH IT.',
    },
  },
  {
    level: 'easy', source: '/evica/', topic: 'pitch', correct: 2,
    en: {
      prompt: 'What did Efika’s robot clean?',
      options: ['Swimming pools', 'Factory floors', 'Solar panels', 'High-rise windows'],
      detail: 'Mohamed Mahmoud pitched a robot that cleans solar panels in Season 1.',
    },
    ar: {
      prompt: 'ما الذي ينظفه روبوت إفيكا؟',
      options: ['حمامات السباحة', 'أرضيات المصانع', 'الألواح الشمسية', 'نوافذ المباني الشاهقة'],
      detail: 'عرض محمد محمود روبوتًا لتنظيف الألواح الشمسية في الموسم الأول.',
    },
  },
  {
    level: 'easy', source: '/interact/', topic: 'pitch', correct: 0,
    en: {
      prompt: 'What did Interact’s device turn an ordinary display into?',
      options: ['An interactive screen', 'A video camera', 'A 3D projector', 'A Wi-Fi router'],
      detail: 'Interact pitched its device as an alternative to buying a smart board.',
    },
    ar: {
      prompt: 'إلى ماذا يحوّل جهاز إنتراكت شاشة العرض العادية؟',
      options: ['شاشة تفاعلية', 'كاميرا فيديو', 'جهاز عرض ثلاثي الأبعاد', 'موجّه واي فاي'],
      detail: 'قدّم مؤسسو إنتراكت الجهاز كبديل لشراء سبورة ذكية.',
    },
  },
  {
    level: 'medium', source: '/al-ahram-cookware/', topic: 'ask', correct: 3,
    en: {
      prompt: 'How much did the founders behind Cookito ask for?',
      options: ['EGP 20 million', 'EGP 40 million', 'EGP 60 million', 'EGP 80 million'],
      detail: 'Mohamed and Mostafa El-Ashmawy asked for EGP 80 million for 30% of Al Ahram Cookware.',
    },
    ar: {
      prompt: 'كم طلب صاحبا طقم «كوكيتو» من المستثمرين؟',
      options: ['20 مليون جنيه', '40 مليون جنيه', '60 مليون جنيه', '80 مليون جنيه'],
      detail: 'طلب محمد ومصطفى العشماوي 80 مليون جنيه مقابل 30% من شركة الأهرام لأواني الطهي.',
    },
  },
  {
    level: 'medium', source: '/tern-icecream/', topic: 'show', correct: 1,
    en: {
      prompt: 'Which guest shark was on the panel for Tern Ice Cream’s pitch?',
      options: ['Mark Cuban', 'Robert Herjavec', 'Kevin O’Leary', 'Daymond John'],
      detail: 'Robert Herjavec joined the Egyptian panel for the July 2025 specials. Tern pitched in the second episode.',
    },
    ar: {
      prompt: 'من كان ضيف لجنة المستثمرين أثناء عرض تيرن آيس كريم؟',
      options: ['مارك كوبان', 'روبرت هيرجافيك', 'كيفن أوليري', 'دايموند جون'],
      detail: 'انضم روبرت هيرجافيك إلى اللجنة في الحلقات الخاصة في يوليو 2025. وظهرت تيرن في الحلقة الثانية.',
    },
  },
  {
    level: 'hard', source: '/game-guru/', topic: 'pitch', correct: 0,
    en: {
      prompt: 'Which game did Game Guru’s founder mention in her pitch?',
      options: ['Backgammon', 'Billiards', 'Foosball', 'Table tennis'],
      detail: 'The founder showed a line of classic tabletop games, including backgammon, chess and dominoes.',
    },
    ar: {
      prompt: 'أي لعبة ذكرتها مؤسسة جيم جورو في عرضها؟',
      options: ['الطاولة', 'البلياردو', 'كرة قدم الطاولة', 'تنس الطاولة'],
      detail: 'ذكرت المؤسسة الطاولة والشطرنج والدومينو ضمن الألعاب التي تصنعها جيم جورو.',
    },
  },
  {
    level: 'hard', source: '/haxel/', topic: 'deal', correct: 2,
    en: {
      prompt: 'Which pair agreed to invest in running-shoe brand Haxel on air?',
      options: ['Dina Ghabbour and Hilda Louca', 'Ayman Abbas and Abdallah Sallam', 'Aya and Mounaz Abdel Raouf', 'Mohamed Farouk and Ahmed Tarek Khalil'],
      detail: 'Haxel reached an on-air agreement with Aya and Mounaz Abdel Raouf, the co-founders of OKHTEIN.',
    },
    ar: {
      prompt: 'من اتفق مع مؤسسي هاكسل لأحذية الجري على الاستثمار في البرنامج؟',
      options: ['دينا غبور وهيلدا لوقا', 'أيمن عباس وعبد الله سلام', 'آية وموناز عبد الرؤوف', 'محمد فاروق وأحمد طارق خليل'],
      detail: 'اتفق مؤسسا هاكسل على الهواء مع آية وموناز عبد الرؤوف، مؤسستَي أختين.',
    },
  },
  {
    level: 'easy', source: '/fit-crumble/', topic: 'pitch', correct: 3,
    en: {
      prompt: 'What did Fit Crumble bring to the Tank?',
      options: ['Nut butter', 'Protein shakes', 'Granola bars', 'Protein cookies'],
      detail: 'The idea began with a protein cookie co-founder Sawsan Abdel Samie baked for Farah Zeidan.',
    },
    ar: {
      prompt: 'ما المنتج الذي قدّمته فيت كرامبل في البرنامج؟',
      options: ['زبدة المكسرات', 'مشروبات البروتين', 'ألواح الجرانولا', 'كوكيز البروتين'],
      detail: 'بدأت الفكرة عندما خبزت سوسن عبد السميع كوكيز بروتين لشريكتها فرح زيدان.',
    },
  },
  {
    level: 'hard', source: '/sahahly/', topic: 'investor', correct: 1,
    en: {
      prompt: 'Whose offer did Sahahly’s founders accept on the show?',
      options: ['Dina Ghabbour', 'Ayman Abbas', 'Ahmed Tarek Khalil', 'Abdallah Sallam'],
      detail: 'Three sharks made offers. Sahahly accepted Ayman Abbas’s offer, which included cash and services.',
    },
    ar: {
      prompt: 'عرض أي مستثمر قبله مؤسسا صححلي؟',
      options: ['دينا غبور', 'أيمن عباس', 'أحمد طارق خليل', 'عبد الله سلام'],
      detail: 'تلقى المؤسسان ثلاثة عروض، وقبلا عرض أيمن عباس الذي جمع بين مبلغ نقدي وخدمات.',
    },
  },
  {
    level: 'medium', source: '/o2-volta/', topic: 'deal', correct: 2,
    en: {
      prompt: 'What stake did Mohamed Farouk ask for in his EGP 1 million offer to O2 Volta?',
      options: ['10%', '20%', '30%', '40%'],
      detail: 'Farouk offered EGP 1 million for 30%. The founders had asked for EGP 500,000 for 10%.',
    },
    ar: {
      prompt: 'ما الحصة التي طلبها محمد فاروق مقابل مليون جنيه في عرضه لأو تو فولتا؟',
      options: ['10%', '20%', '30%', '40%'],
      detail: 'عرض محمد فاروق مليون جنيه مقابل 30%، وكان المؤسسون قد طلبوا 500,000 جنيه مقابل 10%.',
    },
  },

  {
    level: 'easy', source: '/yumby/', topic: 'pitch', correct: 2,
    en: {
      prompt: 'What does the Yumby app help people find?',
      options: ['Hotels', 'Gyms', 'Restaurants', 'Bookshops'],
      detail: 'Yumby users save their favourite restaurants and share recommendations with friends.',
    },
    ar: {
      prompt: 'ما الذي يساعدك تطبيق يامبي على اكتشافه؟',
      options: ['الفنادق', 'الصالات الرياضية', 'المطاعم', 'المكتبات'],
      detail: 'يتيح يامبي للمستخدمين حفظ مطاعمهم المفضلة وتبادل الترشيحات مع الأصدقاء.',
    },
  },
  {
    level: 'medium', source: '/habu-arts/', topic: 'pitch', correct: 0,
    en: {
      prompt: 'Where is the Habu Arts workshop?',
      options: ['Luxor', 'Fayoum', 'Aswan', 'Alexandria'],
      detail: 'The team makes home accessories by hand from white alabaster in Luxor.',
    },
    ar: {
      prompt: 'أين تقع ورشة هابو آرتس؟',
      options: ['الأقصر', 'الفيوم', 'أسوان', 'الإسكندرية'],
      detail: 'يصنع فريق الورشة في الأقصر قطع ديكور منزلية من المرمر الأبيض يدويًا.',
    },
  },
  {
    level: 'hard', source: '/life-snacks/', topic: 'pitch', correct: 1,
    en: {
      prompt: 'What stake did Life Snacks offer for EGP 30 million?',
      options: ['10%', '15%', '20%', '25%'],
      detail: 'Life Snacks asked for EGP 30 million for 15% in the first special episode.',
    },
    ar: {
      prompt: 'ما الحصة التي عرضتها لايف سناكس مقابل 30 مليون جنيه؟',
      options: ['10%', '15%', '20%', '25%'],
      detail: 'طلبت لايف سناكس 30 مليون جنيه مقابل 15% في الحلقة المميزة الأولى.',
    },
  },
  {
    level: 'easy', source: '/masroufi/', topic: 'pitch', correct: 3,
    en: {
      prompt: "Which of these does Masroofi offer?",
      options: ["Language practice", "Electric scooters", "Specialty coffee", "Prepaid cards"],
      detail: "Children use the card and a companion app to learn how to manage their allowance.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع مصروفي؟",
      options: ["ممارسة اللغات", "سكوترات كهربائية", "قهوة مختصة", "بطاقات مدفوعة مسبقًا"],
      detail: "يتعلم الأطفال إدارة مصروفهم ببطاقة وتطبيق على الهاتف.",
    },
  },
  {
    level: 'easy', source: '/tutoro/', topic: 'identify', correct: 2,
    en: {
      prompt: "Students get help from classmates who have already passed the same course. Can you name the business?",
      options: ["Amanleek", "Chug Up", "Tutoruu", "Polygon EV"],
      detail: "Tutoruu matches university students with tutors who know the course from experience.",
    },
    ar: {
      prompt: "يشرح المقرر الجامعي طلاب سبق لهم اجتيازه. ما اسم المشروع؟",
      options: ["أمانليك", "تشاج أب", "توتورو", "بوليجون إي في"],
      detail: "تربط توتورو الطالب الجامعي بزميل درس المقرر نفسه ونجح فيه.",
    },
  },
  {
    level: 'easy', source: '/bikado/', topic: 'pitch', correct: 2,
    en: {
      prompt: "Which of these does Bikado offer?",
      options: ["AI website creation", "Milkshakes", "Language practice", "Ordering medicine"],
      detail: "The app gives children a chance to use the language they’re learning in practical exercises.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع بيكادو؟",
      options: ["إنشاء مواقع بالذكاء الاصطناعي", "ميلك شيك", "ممارسة اللغات", "طلب الأدوية"],
      detail: "يتدرب الأطفال على استخدام اللغة التي يتعلمونها في تمارين عملية.",
    },
  },
  {
    level: 'easy', source: '/career-180/', topic: 'identify', correct: 3,
    en: {
      prompt: "Young job seekers can get career advice and look for work on the same platform. Which startup fits this description?",
      options: ["Nuit Fragrances", "Goldabikia", "Pharmabill", "Career 180"],
      detail: "Career 180 combines job listings with career coaching for young people.",
    },
    ar: {
      prompt: "تجمع المنصة بين الاستشارات المهنية والبحث عن عمل للشباب. أي مشروع ينطبق عليه هذا الوصف؟",
      options: ["نوي فراجرانسز", "جولدابيكيا", "فارمابيل", "كارير 180"],
      detail: "تجمع كارير 180 بين فرص العمل وجلسات التوجيه المهني للشباب.",
    },
  },
  {
    level: 'easy', source: '/skoolix/', topic: 'pitch', correct: 2,
    en: {
      prompt: "What is Skoolix known for?",
      options: ["Digital business cards", "Motorcycle brake pads", "School management software", "Perfumes"],
      detail: "Teachers record attendance, set homework and share grades with families in one app.",
    },
    ar: {
      prompt: "بماذا يشتهر مشروع سكوليكس؟",
      options: ["بطاقات أعمال رقمية", "تيل فرامل الدراجات النارية", "برنامج لإدارة المدارس", "عطور"],
      detail: "يسجّل المعلمون الحضور والواجبات والدرجات ويتابعها أولياء الأمور في تطبيق واحد.",
    },
  },
  {
    level: 'easy', source: '/schoolz/', topic: 'identify', correct: 1,
    en: {
      prompt: "The Cairo platform arranges rides for pupils on their way to school. Can you name the business?",
      options: ["Naydin", "Schoolz", "El Motaheda", "Nuit Fragrances"],
      detail: "Schoolz organises the school run. Drivers take pupils to school through the platform.",
    },
    ar: {
      prompt: "تنظّم المنصة رحلات لنقل التلاميذ إلى مدارسهم من مقرها في القاهرة. ما اسم المشروع؟",
      options: ["نايدين", "سكولز", "المتحدة", "نوي فراجرانسز"],
      detail: "تتولى سكولز تنظيم رحلات التلاميذ بين البيت والمدرسة.",
    },
  },
  {
    level: 'easy', source: '/simple/', topic: 'pitch', correct: 1,
    en: {
      prompt: "Which of these does Sympl offer?",
      options: ["Milkshakes", "Instalment payments", "University tutoring", "Conversational AI"],
      detail: "Shoppers can split a purchase into smaller payments at participating stores.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع سيمبل؟",
      options: ["ميلك شيك", "الدفع على أقساط", "دروس جامعية", "محادثات بالذكاء الاصطناعي"],
      detail: "يستطيع المشتري سداد قيمة مشترياته على دفعات في المتاجر المشاركة.",
    },
  },
  {
    level: 'easy', source: '/engine/', topic: 'identify', correct: 2,
    en: {
      prompt: "The team reads genetic information from DNA samples. Can you name the business?",
      options: ["POV", "Horra", "Engine", "Sparemart"],
      detail: "Engine analyses DNA to read genetic information.",
    },
    ar: {
      prompt: "يحلل الفريق عينات الحمض النووي لقراءة البيانات الوراثية. ما اسم المشروع؟",
      options: ["بي أو في", "حرة", "إنجين", "سبير مارت"],
      detail: "تقرأ إنجين البيانات الوراثية من خلال تحليل الحمض النووي.",
    },
  },
  {
    level: 'easy', source: '/dark-solution/', topic: 'pitch', correct: 1,
    en: {
      prompt: "What did Dark Solution pitch?",
      options: ["Perfumes", "Specialty coffee", "AI website creation", "Houseplants"],
      detail: "The brand runs its own roastery for coffee beans.",
    },
    ar: {
      prompt: "ماذا قدّم فريق دارك سليوشن في البرنامج؟",
      options: ["عطور", "قهوة مختصة", "إنشاء مواقع بالذكاء الاصطناعي", "نباتات منزلية"],
      detail: "للعلامة محمصة خاصة لتحميص حبوب البن.",
    },
  },
  {
    level: 'easy', source: '/zero-sugar/', topic: 'identify', correct: 1,
    en: {
      prompt: "The range includes ice cream and versions of traditional desserts made without sugar. Which startup fits this description?",
      options: ["DXwand", "Zero Sugar", "Career 180", "Scooby"],
      detail: "Zero Sugar makes sugar-free versions of familiar treats, including ice cream.",
    },
    ar: {
      prompt: "تشمل المنتجات الآيس كريم وحلويات تقليدية تُصنع دون سكر. أي مشروع ينطبق عليه هذا الوصف؟",
      options: ["دي إكس واند", "زيرو شوجر", "كارير 180", "سكوبي"],
      detail: "تصنع زيرو شوجر آيس كريم وحلويات تقليدية خالية من السكر.",
    },
  },
  {
    level: 'easy', source: '/pharmabill/', topic: 'pitch', correct: 1,
    en: {
      prompt: "Which of these does Pharmabill offer?",
      options: ["Career guidance", "Ordering medicine", "Rubbish chutes", "AI website creation"],
      detail: "Pharmacies use the platform to reach medicine warehouses.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع فارمابيل؟",
      options: ["الإرشاد المهني", "طلب الأدوية", "مزالق القمامة", "إنشاء مواقع بالذكاء الاصطناعي"],
      detail: "تربط المنصة الصيدليات بمخازن الأدوية.",
    },
  },
  {
    level: 'easy', source: '/el-motaheda/', topic: 'identify', correct: 2,
    en: {
      prompt: "The factory makes brake pads for motorcycles in Egypt. Which startup fits this description?",
      options: ["Scooby", "Mystery Bag", "El Motaheda", "Amanleek"],
      detail: "El Motaheda manufactures the pads that press against a motorcycle’s brake disc.",
    },
    ar: {
      prompt: "ينتج المصنع تيل فرامل الدراجات النارية محليًا في مصر. أي مشروع ينطبق عليه هذا الوصف؟",
      options: ["سكوبي", "ميستري باج", "المتحدة", "أمانليك"],
      detail: "تنتج المتحدة في مصر تيل الفرامل المستخدم في الدراجات النارية.",
    },
  },
  {
    level: 'easy', source: '/metadoc/', topic: 'pitch', correct: 3,
    en: {
      prompt: "Which of these does METADOC offer?",
      options: ["Meat from a cattle ranch", "Fried chicken", "Coffee oil", "Remote medical consultations"],
      detail: "Patients can speak to a doctor through a primary care app.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع ميتادوك؟",
      options: ["لحوم من مزرعة ماشية", "دجاج مقلي", "زيت القهوة", "استشارات طبية عن بُعد"],
      detail: "يتيح تطبيق الرعاية الأولية للمريض استشارة طبيب عبر الهاتف.",
    },
  },
  {
    level: 'easy', source: '/halite-egypt/', topic: 'identify', correct: 1,
    en: {
      prompt: "The team works with rock salt in Siwa Oasis. Can you name the business?",
      options: ["Tap", "Halite Egypt", "ProTile", "Amanleek"],
      detail: "Halite Egypt takes its name from halite, the mineral form of rock salt found in Siwa.",
    },
    ar: {
      prompt: "يعمل الفريق في إنتاج الملح الصخري بواحة سيوة. ما اسم المشروع؟",
      options: ["تاب", "هاليت إيجيبت", "بروتايل", "أمانليك"],
      detail: "يرجع اسم هاليت إيجيبت إلى الهاليت، وهو الملح الصخري الموجود في سيوة.",
    },
  },
  {
    level: 'easy', source: '/tab/', topic: 'pitch', correct: 0,
    en: {
      prompt: "What is Tap known for?",
      options: ["Digital business cards", "Prepaid cards", "Milkshakes", "Coding and robotics courses"],
      detail: "People can share contact details using a card, sticker or key ring.",
    },
    ar: {
      prompt: "بماذا يشتهر مشروع تاب؟",
      options: ["بطاقات أعمال رقمية", "بطاقات مدفوعة مسبقًا", "ميلك شيك", "دروس البرمجة والروبوتات"],
      detail: "يمكن تبادل بيانات الاتصال ببطاقة أو ملصق أو ميدالية مفاتيح.",
    },
  },
  {
    level: 'easy', source: '/the-baby-garage/', topic: 'identify', correct: 0,
    en: {
      prompt: "Parents can sell or donate baby gear their children have outgrown. Can you name the business?",
      options: ["The Baby Garage", "El Motaheda", "ProTile", "Amanleek"],
      detail: "The Baby Garage gives families a place to trade new and used baby supplies.",
    },
    ar: {
      prompt: "يبيع الآباء والأمهات مستلزمات أطفالهم المستعملة أو يتبرعون بها عبر المنصة. ما اسم المشروع؟",
      options: ["ذا بيبي جراچ", "المتحدة", "بروتايل", "أمانليك"],
      detail: "يعرض الآباء والأمهات على ذا بيبي جراچ مستلزمات الأطفال الجديدة والمستعملة.",
    },
  },
  {
    level: 'easy', source: '/dentolize/', topic: 'pitch', correct: 3,
    en: {
      prompt: "What is Dentolize known for?",
      options: ["Perfumes", "A smart apiary", "Digital textile printing", "Dental clinic software"],
      detail: "Dentists manage their practices through the app and patients can book appointments.",
    },
    ar: {
      prompt: "بماذا يشتهر مشروع دنتولايز؟",
      options: ["عطور", "منحل ذكي", "الطباعة الرقمية على الأقمشة", "برنامج لعيادات الأسنان"],
      detail: "يدير أطباء الأسنان عياداتهم عبر التطبيق ويحجز المرضى مواعيد الكشف.",
    },
  },
  {
    level: 'easy', source: '/sparemart/', topic: 'identify', correct: 0,
    en: {
      prompt: "The Cairo marketplace delivers replacement parts to car owners. Which startup fits this description?",
      options: ["Sparemart", "Kaynuna", "Lamarckii", "METADOC"],
      detail: "Sparemart is an online parts market for motorists in Egypt.",
    },
    ar: {
      prompt: "توصّل المنصة قطع الغيار إلى أصحاب السيارات من مقرها في القاهرة. أي مشروع ينطبق عليه هذا الوصف؟",
      options: ["سبير مارت", "كينونة", "لاماركي", "ميتادوك"],
      detail: "سبير مارت سوق إلكترونية لقطع غيار السيارات توصل الطلبات إلى العميل.",
    },
  },
  {
    level: 'easy', source: '/lakanto/', topic: 'pitch', correct: 2,
    en: {
      prompt: "What did LAKANTO pitch?",
      options: ["A smart apiary", "Facade tiles", "Monk fruit sweets", "Handbags and wallets"],
      detail: "The brand uses monk fruit extract to sweeten its sugar-free treats.",
    },
    ar: {
      prompt: "ماذا قدّم فريق لاكانتو في البرنامج؟",
      options: ["منحل ذكي", "بلاط للواجهات", "حلويات بفاكهة الراهب", "حقائب يد ومحافظ"],
      detail: "تستخدم العلامة خلاصة فاكهة الراهب لتحلية منتجاتها الخالية من السكر.",
    },
  },
  {
    level: 'easy', source: '/cleo-foods/', topic: 'identify', correct: 0,
    en: {
      prompt: "The company sells flavoured rice cakes as an alternative to bread. Which startup fits this description?",
      options: ["Cleo Foods", "Tap", "Lamarckii", "Sparemart"],
      detail: "Cleo Foods sells rice cakes in several flavours as a substitute for bread.",
    },
    ar: {
      prompt: "تبيع الشركة كعك الأرز بنكهات مختلفة بديلًا للخبز. أي مشروع ينطبق عليه هذا الوصف؟",
      options: ["كليو فودز", "تاب", "لاماركي", "سبير مارت"],
      detail: "تقدّم كليو فودز كعك الأرز بنكهات مختلفة لمن يبحث عن بديل للخبز.",
    },
  },
  {
    level: 'easy', source: '/snugglez/', topic: 'pitch', correct: 2,
    en: {
      prompt: "What did Snugglez pitch?",
      options: ["Digital business cards", "Instalment payments", "Wearable sleeping bags", "Date palm crafts"],
      detail: "Babies and toddlers wear the sleeping bags to bed.",
    },
    ar: {
      prompt: "ماذا قدّم فريق سناجلز في البرنامج؟",
      options: ["بطاقات أعمال رقمية", "الدفع على أقساط", "أكياس نوم يرتديها الطفل", "مشغولات من مخلفات النخيل"],
      detail: "صُممت أكياس النوم بحيث يرتديها الرضع والأطفال الصغار.",
    },
  },
  {
    level: 'easy', source: '/amanleek/', topic: 'identify', correct: 3,
    en: {
      prompt: "Customers compare medical and car insurance quotes from different insurers. Can you name the business?",
      options: ["Gammbaz", "Wady Le3b", "METADOC", "Amanleek"],
      detail: "Amanleek is an online insurance broker for individuals and businesses.",
    },
    ar: {
      prompt: "يقارن العملاء عروض التأمين الطبي وتأمين السيارات من عدة شركات. ما اسم المشروع؟",
      options: ["جامباز", "وادي لعب", "ميتادوك", "أمانليك"],
      detail: "أمانليك وسيط تأمين إلكتروني يخدم الأفراد والشركات.",
    },
  },
  {
    level: 'easy', source: '/waymoure/', topic: 'pitch', correct: 0,
    en: {
      prompt: "What is Waymoure known for?",
      options: ["Suitcases", "Dried meat snacks", "Custom-built cars", "Toothpaste"],
      detail: "The brand designs luggage to resist breakage during travel.",
    },
    ar: {
      prompt: "بماذا يشتهر مشروع وايمور؟",
      options: ["حقائب سفر", "وجبات من اللحم المجفف", "سيارات حسب الطلب", "معجون أسنان"],
      detail: "تصمم العلامة حقائب تتحمل الصدمات أثناء السفر.",
    },
  },
  {
    level: 'easy', source: '/kaynuna/', topic: 'identify', correct: 1,
    en: {
      prompt: "Shoppers choose indoor plants to suit the light and space in their homes. Which team made this pitch?",
      options: ["Dentolize", "Kaynuna", "Sparemart", "Nuit Fragrances"],
      detail: "Kaynuna helps first-time plant owners work out what will grow well indoors.",
    },
    ar: {
      prompt: "يختار العملاء النباتات وفق الإضاءة والمساحة المتاحة في المنزل. أي فريق قدّم هذا المشروع؟",
      options: ["دنتولايز", "كينونة", "سبير مارت", "نوي فراجرانسز"],
      detail: "تساعد كينونة من يزرع لأول مرة على اختيار نبات يناسب ظروف بيته.",
    },
  },
  {
    level: 'easy', source: '/helpoo/', topic: 'pitch', correct: 2,
    en: {
      prompt: "What is Helpoo known for?",
      options: ["Motorcycle brake pads", "Handmade soap", "Roadside assistance", "Car spare parts"],
      detail: "Drivers can request help through the app when their car breaks down.",
    },
    ar: {
      prompt: "بماذا يشتهر مشروع هيلبو؟",
      options: ["تيل فرامل الدراجات النارية", "صابون يدوي", "المساعدة على الطريق", "قطع غيار السيارات"],
      detail: "يطلب السائق المساعدة عبر التطبيق إذا تعطلت سيارته على الطريق.",
    },
  },
  {
    level: 'easy', source: '/mystery-bag/', topic: 'identify', correct: 0,
    en: {
      prompt: "Restaurants put surplus food in bags for customers to collect. Can you name the business?",
      options: ["Mystery Bag", "Career 180", "Tutoruu", "Lamarckii"],
      detail: "Mystery Bag connects customers with restaurants that have food left over to sell.",
    },
    ar: {
      prompt: "تجمع المطاعم فائض الطعام في أكياس يستلمها العملاء. ما اسم المشروع؟",
      options: ["ميستري باج", "كارير 180", "توتورو", "لاماركي"],
      detail: "تربط ميستري باج العملاء بمطاعم لديها فائض طعام معروض للبيع.",
    },
  },
  {
    level: 'easy', source: '/carvizita/', topic: 'pitch', correct: 1,
    en: {
      prompt: "Which of these does CarVizita offer?",
      options: ["University tutoring", "Mobile car maintenance", "Electric vehicle charging", "Meat from a cattle ranch"],
      detail: "Car owners book a technician to come to them instead of driving to a workshop.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع كار فيزيتا؟",
      options: ["دروس جامعية", "صيانة سيارات متنقلة", "شحن السيارات الكهربائية", "لحوم من مزرعة ماشية"],
      detail: "يحجز صاحب السيارة زيارة من الفني عبر التطبيق فتتم الصيانة في مكان السيارة.",
    },
  },
  {
    level: 'easy', source: '/good-steel-chute/', topic: 'identify', correct: 1,
    en: {
      prompt: "Residents can drop bags down a chute from their floor in an apartment building. Which team made this pitch?",
      options: ["DXwand", "Good Steel Chute Systems", "Bikado", "Chug Up"],
      detail: "Good Steel Chute Systems makes the chutes that carry rubbish down apartment buildings.",
    },
    ar: {
      prompt: "يضع السكان أكياس القمامة في فتحة المزلَق في طابقهم لتنزل إلى أسفل المبنى. أي فريق قدّم هذا المشروع؟",
      options: ["دي إكس واند", "جود ستيل", "بيكادو", "تشاج أب"],
      detail: "تصنع جود ستيل مزالق تنقل القمامة من طوابق العمارات إلى أسفل المبنى.",
    },
  },
  {
    level: 'easy', source: '/goldabikia/', topic: 'pitch', correct: 3,
    en: {
      prompt: "Which of these does Goldabikia offer?",
      options: ["University tutoring", "Insurance comparisons", "Dental clinic software", "Reused lithium batteries"],
      detail: "Used lithium cells go into units that store electricity.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع جولدابيكيا؟",
      options: ["دروس جامعية", "مقارنة عروض التأمين", "برنامج لعيادات الأسنان", "بطاريات ليثيوم معاد استخدامها"],
      detail: "يجمع الفريق خلايا الليثيوم المستعملة ويصنع منها وحدات لتخزين الكهرباء.",
    },
  },
  {
    level: 'easy', source: '/churreto/', topic: 'identify', correct: 1,
    en: {
      prompt: "The dessert is made from strips of dough fried until crisp, Spanish style. Which startup fits this description?",
      options: ["Good Steel Chute Systems", "Churrito", "Horra", "Tutoruu"],
      detail: "Churrito specialises in churros, the Spanish fried dough dessert.",
    },
    ar: {
      prompt: "تُقلى أصابع العجين على الطريقة الإسبانية حتى تصبح مقرمشة. أي مشروع ينطبق عليه هذا الوصف؟",
      options: ["جود ستيل", "تشوريتو", "حرة", "توتورو"],
      detail: "تتخصص تشوريتو في حلوى التشوروز الإسبانية المصنوعة من العجين المقلي.",
    },
  },
  {
    level: 'easy', source: '/nile-naturals/', topic: 'pitch', correct: 0,
    en: {
      prompt: "What did Nile Naturals pitch?",
      options: ["Handmade soap", "Dried meat snacks", "Electric vehicle charging", "University tutoring"],
      detail: "The family business makes natural soap by hand.",
    },
    ar: {
      prompt: "ماذا قدّم فريق نايل ناتشورالز في البرنامج؟",
      options: ["صابون يدوي", "وجبات من اللحم المجفف", "شحن السيارات الكهربائية", "دروس جامعية"],
      detail: "تشترك العائلة في صنع الصابون الطبيعي يدويًا.",
    },
  },
  {
    level: 'easy', source: '/chug-up/', topic: 'identify', correct: 2,
    en: {
      prompt: "The bottles use scented pods to change how plain water tastes. Which team made this pitch?",
      options: ["Scooby", "Horra", "Chug Up", "Lil Kitchen"],
      detail: "Chug Up pairs a water bottle with a scented pod so the aroma changes the experience of drinking.",
    },
    ar: {
      prompt: "تحتوي الزجاجة على كبسولات عطرية تغيّر إحساس الشارب بمذاق الماء. أي فريق قدّم هذا المشروع؟",
      options: ["سكوبي", "حرة", "تشاج أب", "ليل كيتشن"],
      detail: "تجمع تشاج أب بين زجاجة ماء وكبسولة عطرية تصل رائحتها إلى الشارب مع كل رشفة.",
    },
  },
  {
    level: 'easy', source: '/plume/', topic: 'pitch', correct: 2,
    en: {
      prompt: "Which of these does Plume offer?",
      options: ["Houseplants", "Phone camera accessories", "Bedding", "Electric scooters"],
      detail: "A family workshop grew into a supplier of bed linen to hotels.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع بلوم؟",
      options: ["نباتات منزلية", "إكسسوارات للتصوير بالهاتف", "مفروشات أسرّة", "سكوترات كهربائية"],
      detail: "بدأ المشروع بورشة عائلية ثم توسع في توريد مفروشات الأسرّة للفنادق.",
    },
  },
  {
    level: 'easy', source: '/lamarckii/', topic: 'identify', correct: 2,
    en: {
      prompt: "The team uses technology to tackle the loss of bees from hives. Which team made this pitch?",
      options: ["Lil Kitchen", "Nile Naturals", "Lamarckii", "Good Steel Chute Systems"],
      detail: "Lamarckii pitched a smart apiary to help beekeepers monitor their hives.",
    },
    ar: {
      prompt: "يستخدم الفريق التكنولوجيا في المنحل لمواجهة اختفاء النحل من الخلايا. أي فريق قدّم هذا المشروع؟",
      options: ["ليل كيتشن", "نايل ناتشورالز", "لاماركي", "جود ستيل"],
      detail: "عرض فريق لاماركي منحلًا ذكيًا يساعد النحّالين على متابعة الخلايا.",
    },
  },
  {
    level: 'easy', source: '/jouzoor/', topic: 'pitch', correct: 2,
    en: {
      prompt: "What did Jouzoor pitch?",
      options: ["Facade tiles", "Reused lithium batteries", "Date palm crafts", "Fried chicken"],
      detail: "Artisans turn discarded parts of date palms into bags and home decorations.",
    },
    ar: {
      prompt: "ماذا قدّم فريق جذور في البرنامج؟",
      options: ["بلاط للواجهات", "بطاريات ليثيوم معاد استخدامها", "مشغولات من مخلفات النخيل", "دجاج مقلي"],
      detail: "يصنع الحرفيون حقائب وقطع ديكور من مخلفات نخيل البلح.",
    },
  },
  {
    level: 'easy', source: '/iron-mist/', topic: 'identify', correct: 0,
    en: {
      prompt: "The spray is designed to smooth creases in clothes without an iron. Can you name the business?",
      options: ["Iron Mist", "Ami's Bakery", "Scooby", "Halite Egypt"],
      detail: "Iron Mist is a spray for clothes. Its makers pitch it as an alternative to ironing.",
    },
    ar: {
      prompt: "صُمم البخاخ لفرد ثنيات الملابس دون مكواة. ما اسم المشروع؟",
      options: ["أيرون ميست", "إيميز بيكري", "سكوبي", "هاليت إيجيبت"],
      detail: "قدّم فريق أيرون ميست البخاخ بديلًا لكيّ الملابس.",
    },
  },
  {
    level: 'easy', source: '/amis-bakery/', topic: 'pitch', correct: 2,
    en: {
      prompt: "Which of these does Ami's Bakery offer?",
      options: ["Perfumes", "Digital textile printing", "Cookie cakes", "Football match bookings"],
      detail: "Two sisters developed oversized cookies that several people can share.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع إيميز بيكري؟",
      options: ["عطور", "الطباعة الرقمية على الأقمشة", "كعكات كوكيز", "حجز أماكن في مباريات كرة القدم"],
      detail: "ابتكرت أختان كعكات كوكيز بحجم يكفي عدة أشخاص.",
    },
  },
  {
    level: 'easy', source: '/naydin/', topic: 'identify', correct: 2,
    en: {
      prompt: "The brand sells toothpaste with fruit flavours. Can you name the business?",
      options: ["Shaghouf", "Career 180", "Naydin", "Churrito"],
      detail: "Naydin’s toothpaste comes in fruit flavours. The company says it leaves out artificial colours.",
    },
    ar: {
      prompt: "تبيع العلامة معجون أسنان بنكهات الفاكهة. ما اسم المشروع؟",
      options: ["شغوف", "كارير 180", "نايدين", "تشوريتو"],
      detail: "تقدم نايدين معجون أسنان بنكهات الفاكهة وتقول إنه خالٍ من الألوان الصناعية.",
    },
  },
  {
    level: 'easy', source: '/polygon-ev/', topic: 'pitch', correct: 1,
    en: {
      prompt: "What is Polygon EV known for?",
      options: ["Language practice", "Electric vehicle charging", "Remote medical consultations", "Career guidance"],
      detail: "The company provides charging services for electric cars in New Cairo.",
    },
    ar: {
      prompt: "بماذا يشتهر مشروع بوليجون إي في؟",
      options: ["ممارسة اللغات", "شحن السيارات الكهربائية", "استشارات طبية عن بُعد", "الإرشاد المهني"],
      detail: "تعمل الشركة في مجال شحن السيارات الكهربائية بالقاهرة الجديدة.",
    },
  },
  {
    level: 'easy', source: '/protile/', topic: 'identify', correct: 1,
    en: {
      prompt: "Scraps of marble and granite go into exterior tiles with an insulating layer. Which team made this pitch?",
      options: ["Pharmabill", "ProTile", "Lamarckii", "Dentolize"],
      detail: "ProTile combines recycled stone with insulation against heat and moisture.",
    },
    ar: {
      prompt: "يدخل رخام وجرانيت من مخلفات التصنيع في بلاط الواجهات المزود بطبقة عازلة. أي فريق قدّم هذا المشروع؟",
      options: ["فارمابيل", "بروتايل", "لاماركي", "دنتولايز"],
      detail: "تجمع بروتايل بين مخلفات الأحجار وطبقة عازلة للحرارة والرطوبة.",
    },
  },
  {
    level: 'easy', source: '/e-stebdal/', topic: 'pitch', correct: 1,
    en: {
      prompt: "Which of these does E-stebdal offer?",
      options: ["Churros", "Returns and exchanges", "Rubbish chutes", "Meal tracking"],
      detail: "Customers submit return requests online for Shopify merchants to review.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع إي استبدال؟",
      options: ["تشوروز", "المرتجعات والاستبدال", "مزالق القمامة", "تسجيل الوجبات"],
      detail: "يرسل العملاء طلبات الإرجاع إلكترونيًا ليراجعها أصحاب متاجر شوبيفاي.",
    },
  },
  {
    level: 'easy', source: '/wady-le3b/', topic: 'identify', correct: 2,
    en: {
      prompt: "An amateur player can book one spot in a match without putting a team together. Which startup fits this description?",
      options: ["Halite Egypt", "El Motaheda", "Wady Le3b", "Naydin"],
      detail: "Wady Le3b sells places in organised amateur football matches in Cairo.",
    },
    ar: {
      prompt: "يحجز اللاعب مكانًا في مباراة للهواة دون أن يجمع فريقًا كاملًا. أي مشروع ينطبق عليه هذا الوصف؟",
      options: ["هاليت إيجيبت", "المتحدة", "وادي لعب", "نايدين"],
      detail: "يبيع وادي لعب أماكن فردية في مباريات كرة قدم للهواة في القاهرة.",
    },
  },
  {
    level: 'easy', source: '/dtx/', topic: 'pitch', correct: 3,
    en: {
      prompt: "Which of these does DTX offer?",
      options: ["A smart apiary", "Conversational AI", "Ordering medicine", "Digital textile printing"],
      detail: "Customers send in designs to print on natural or synthetic fabrics.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع دي تي إكس؟",
      options: ["منحل ذكي", "محادثات بالذكاء الاصطناعي", "طلب الأدوية", "الطباعة الرقمية على الأقمشة"],
      detail: "يرسل العملاء تصميماتهم لطباعتها على أقمشة طبيعية أو صناعية.",
    },
  },
  {
    level: 'easy', source: '/vooo/', topic: 'identify', correct: 1,
    en: {
      prompt: "Shop owners can call a courier for a single order without hiring delivery staff. Which team made this pitch?",
      options: ["Amanleek", "Vooo", "Lil Kitchen", "Masroofi"],
      detail: "Vooo lets shops arrange delivery one order at a time.",
    },
    ar: {
      prompt: "يطلب صاحب المتجر مندوبًا لتوصيل طلب واحد دون توظيف فريق للتوصيل. أي فريق قدّم هذا المشروع؟",
      options: ["أمانليك", "فووو", "ليل كيتشن", "مصروفي"],
      detail: "يتيح تطبيق فووو للمتجر طلب مندوب لكل عملية توصيل على حدة.",
    },
  },
  {
    level: 'easy', source: '/shaghouf/', topic: 'pitch', correct: 1,
    en: {
      prompt: "What is Shaghouf known for?",
      options: ["Facade tiles", "Coding and robotics courses", "Cookie cakes", "Meal tracking"],
      detail: "Schools buy curricula and teaching tools for children aged 3 to 18.",
    },
    ar: {
      prompt: "بماذا يشتهر مشروع شغوف؟",
      options: ["بلاط للواجهات", "دروس البرمجة والروبوتات", "كعكات كوكيز", "تسجيل الوجبات"],
      detail: "تشتري المدارس مناهج وأدوات لتعليم البرمجة والروبوتات للأطفال من سن 3 إلى 18 عامًا.",
    },
  },
  {
    level: 'easy', source: '/willma/', topic: 'identify', correct: 3,
    en: {
      prompt: "A photo of a plate is enough for the app to log a meal, including Egyptian dishes. Which startup fits this description?",
      options: ["Mystery Bag", "Jouzoor", "Kaynuna", "WILLMA"],
      detail: "WILLMA uses AI to track meals from photos of Egyptian dishes.",
    },
    ar: {
      prompt: "يسجّل التطبيق الوجبة من صورة الطبق، ويشمل ذلك الأكلات المصرية. أي مشروع ينطبق عليه هذا الوصف؟",
      options: ["ميستري باج", "جذور", "كينونة", "ويلما"],
      detail: "يستخدم تطبيق ويلما الذكاء الاصطناعي لتسجيل الوجبات من صور الأطباق المصرية.",
    },
  },
  {
    level: 'easy', source: '/plumpy/', topic: 'pitch', correct: 0,
    en: {
      prompt: "What did Plumpy pitch?",
      options: ["Curly hair products", "Language practice", "Handbags and wallets", "Football match bookings"],
      detail: "The range includes shampoo, conditioner and styling creams for curls.",
    },
    ar: {
      prompt: "ماذا قدّم فريق بلمبي في البرنامج؟",
      options: ["منتجات للشعر المجعد", "ممارسة اللغات", "حقائب يد ومحافظ", "حجز أماكن في مباريات كرة القدم"],
      detail: "تضم المجموعة شامبو وبلسمًا وكريمات لتصفيف الشعر المجعد.",
    },
  },
  {
    level: 'easy', source: '/elixir/', topic: 'identify', correct: 1,
    en: {
      prompt: "The team extracts oil from spent Arabica grounds for cosmetics manufacturers. Which team made this pitch?",
      options: ["Iron Mist", "Elixir", "Chug Up", "Dentolize"],
      detail: "Elixir uses carbon dioxide to recover oil from used coffee grounds.",
    },
    ar: {
      prompt: "يستخلص الفريق الزيت من تفل بن أرابيكا لاستخدامه في صناعة مستحضرات التجميل. أي فريق قدّم هذا المشروع؟",
      options: ["أيرون ميست", "إليكسير", "تشاج أب", "دنتولايز"],
      detail: "تستخلص إليكسير الزيت من تفل القهوة باستخدام ثاني أكسيد الكربون.",
    },
  },
  {
    level: 'easy', source: '/vondera/', topic: 'pitch', correct: 3,
    en: {
      prompt: "Which of these does Vondera offer?",
      options: ["Surplus food rescue", "Perfumes", "Churros", "Online store software"],
      detail: "Merchants build a storefront, connect payment services and manage orders online.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع فونديرا؟",
      options: ["بيع فائض الطعام", "عطور", "تشوروز", "برامج لإنشاء متاجر إلكترونية"],
      detail: "ينشئ التاجر متجره ويربطه بخدمات الدفع ويدير الطلبات عبر الإنترنت.",
    },
  },
  {
    level: 'easy', source: '/mothernaked/', topic: 'pitch', correct: 1,
    en: {
      prompt: "Which of these does Mothernaked offer?",
      options: ["Digital business cards", "Skin and lip care", "Prepaid cards", "Handbags and wallets"],
      detail: "Nada Khroub founded the beauty brand to sell products for the skin and lips.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع مذرنيكد؟",
      options: ["بطاقات أعمال رقمية", "العناية بالبشرة والشفاه", "بطاقات مدفوعة مسبقًا", "حقائب يد ومحافظ"],
      detail: "أسست ندى خروب علامة تجميل تقدم منتجات للبشرة والشفاه.",
    },
  },
  {
    level: 'easy', source: '/scoopy-scooters/', topic: 'pitch', correct: 0,
    en: {
      prompt: "What is Scooby known for?",
      options: ["Electric scooters", "Reused lithium batteries", "Ordering medicine", "Custom-built cars"],
      detail: "Riders pick up a scooter nearby for a short trip around the city.",
    },
    ar: {
      prompt: "بماذا يشتهر مشروع سكوبي؟",
      options: ["سكوترات كهربائية", "بطاريات ليثيوم معاد استخدامها", "طلب الأدوية", "سيارات حسب الطلب"],
      detail: "يستقل المستخدم سكوترًا كهربائيًا من أقرب نقطة لقطع مسافة قصيرة داخل المدينة.",
    },
  },
  {
    level: 'easy', source: '/plus-gear/', topic: 'identify', correct: 3,
    en: {
      prompt: "The vest is designed for people who train at home as well as athletes. Which team made this pitch?",
      options: ["Sympl", "Tutoruu", "Engine", "Plus Gear"],
      detail: "Plus Gear designed a training vest that people can wear during home workouts.",
    },
    ar: {
      prompt: "صُممت السترة للرياضيين ولمن يمارسون التمارين في البيت. أي فريق قدّم هذا المشروع؟",
      options: ["سيمبل", "توتورو", "إنجين", "بلس جير"],
      detail: "صمّم فريق بلس جير سترة يمكن ارتداؤها أثناء التمرين في المنزل.",
    },
  },
  {
    level: 'easy', source: '/jojos-ranch/', topic: 'pitch', correct: 2,
    en: {
      prompt: "What did Jojo's Ranch pitch?",
      options: ["Prepaid cards", "Wrinkle release spray", "Meat from a cattle ranch", "Career guidance"],
      detail: "The ranch raises its own cattle and sells different cuts of meat.",
    },
    ar: {
      prompt: "ماذا قدّم فريق جوجوز رانش في البرنامج؟",
      options: ["بطاقات مدفوعة مسبقًا", "بخاخ لفرد الملابس", "لحوم من مزرعة ماشية", "الإرشاد المهني"],
      detail: "تربي المزرعة الماشية وتبيع لحومها بقطعيات مختلفة.",
    },
  },
  {
    level: 'easy', source: '/creative-art/', topic: 'identify', correct: 1,
    en: {
      prompt: "Hany Bahaa’s furniture brand is known for tables that resist water. Can you name the business?",
      options: ["Sparemart", "Creative Art", "YAYA", "Lamarckii"],
      detail: "Creative Art is Hany Bahaa’s furniture brand. Its range includes water-resistant tables.",
    },
    ar: {
      prompt: "تشتهر علامة الأثاث التي أسسها هاني بهاء بطاولاتها المقاومة للماء. ما اسم المشروع؟",
      options: ["سبير مارت", "كرييتف آرت", "يايا", "لاماركي"],
      detail: "أسس هاني بهاء كرييتف آرت للأثاث، ومن منتجاتها طاولات مقاومة للماء.",
    },
  },
  {
    level: 'easy', source: '/i-ape/', topic: 'pitch', correct: 1,
    en: {
      prompt: "Which of these does IAPE offer?",
      options: ["Conversational AI", "Custom-built cars", "Scented candles", "Remote medical consultations"],
      detail: "The buyer specifies how the car should be built before production starts.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع آي أيب؟",
      options: ["محادثات بالذكاء الاصطناعي", "سيارات حسب الطلب", "شموع معطرة", "استشارات طبية عن بُعد"],
      detail: "يحدد المشتري مواصفات سيارته قبل أن يبدأ الفريق في تصنيعها.",
    },
  },
  {
    level: 'easy', source: '/not-foods/', topic: 'identify', correct: 2,
    en: {
      prompt: "The menu includes meatless burgers and a plant-based version of mozzarella. Can you name the business?",
      options: ["IAPE", "Career 180", "Not Foods", "WILLMA"],
      detail: "Not Foods makes plant-based alternatives to meat and dairy products.",
    },
    ar: {
      prompt: "تشمل المنتجات برجر دون لحم وبديلًا نباتيًا لجبن الموتزاريلا. ما اسم المشروع؟",
      options: ["آي أيب", "كارير 180", "نوت فودز", "ويلما"],
      detail: "تصنع نوت فودز بدائل نباتية للحوم ومنتجات الألبان.",
    },
  },
  {
    level: 'easy', source: '/mobikya/', topic: 'pitch', correct: 0,
    en: {
      prompt: "Which of these does Mobikya offer?",
      options: ["Furniture from waste", "Meat from a cattle ranch", "Toothpaste", "Ordering medicine"],
      detail: "The Cairo studio turns scrap tyres into furniture and decorative pieces.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع موبيكيا؟",
      options: ["أثاث من المخلفات", "لحوم من مزرعة ماشية", "معجون أسنان", "طلب الأدوية"],
      detail: "يحوّل الاستوديو في القاهرة الإطارات القديمة إلى أثاث وقطع ديكور.",
    },
  },
  {
    level: 'easy', source: '/lelu/', topic: 'identify', correct: 1,
    en: {
      prompt: "The label started with T-shirts inspired by the 1980s and 1990s. Which startup fits this description?",
      options: ["Elixir", "Lelu", "METADOC", "Dark Solution"],
      detail: "Lelu grew from a T-shirt shop into a streetwear label.",
    },
    ar: {
      prompt: "بدأت العلامة بتيشيرتات مستوحاة من أزياء الثمانينيات والتسعينيات. أي مشروع ينطبق عليه هذا الوصف؟",
      options: ["إليكسير", "ليلو", "ميتادوك", "دارك سليوشن"],
      detail: "بدأت ليلو بمتجر للتيشيرتات ثم توسعت في إنتاج الملابس اليومية.",
    },
  },
  {
    level: 'easy', source: '/shelter/', topic: 'pitch', correct: 0,
    en: {
      prompt: "What is Shelter known for?",
      options: ["Space-saving furniture", "Salt", "Car spare parts", "AI website creation"],
      detail: "The designs help families fit furniture into small rooms.",
    },
    ar: {
      prompt: "بماذا يشتهر مشروع شيلتر؟",
      options: ["أثاث موفر للمساحة", "الملح", "قطع غيار السيارات", "إنشاء مواقع بالذكاء الاصطناعي"],
      detail: "تساعد التصميمات الأسر على تأثيث الغرف الصغيرة واستغلال مساحتها.",
    },
  },
  {
    level: 'easy', source: '/pov/', topic: 'identify', correct: 0,
    en: {
      prompt: "The gear is for people who shoot videos and photos on their smartphones. Can you name the business?",
      options: ["POV", "Dentolize", "Mystery Bag", "Dark Solution"],
      detail: "POV makes accessories for people who use a phone as their main camera.",
    },
    ar: {
      prompt: "يستخدم صناع المحتوى هذه الإكسسوارات لتصوير الفيديو والصور بالهاتف. ما اسم المشروع؟",
      options: ["بي أو في", "دنتولايز", "ميستري باج", "دارك سليوشن"],
      detail: "تصنع بي أو في إكسسوارات لمن يعتمدون على كاميرا الهاتف في التصوير.",
    },
  },
  {
    level: 'easy', source: '/the-lean-jerky/', topic: 'pitch', correct: 2,
    en: {
      prompt: "What did The Lean Jerky pitch?",
      options: ["Water bottles", "Facade tiles", "Dried meat snacks", "Perfumes"],
      detail: "The Cairo brand makes small batches of jerky.",
    },
    ar: {
      prompt: "ماذا قدّم فريق ذا لين جيركي في البرنامج؟",
      options: ["زجاجات مياه", "بلاط للواجهات", "وجبات من اللحم المجفف", "عطور"],
      detail: "تنتج العلامة في القاهرة كميات صغيرة من شرائح اللحم المجفف في كل دفعة.",
    },
  },
  {
    level: 'easy', source: '/gammbaz/', topic: 'identify', correct: 3,
    en: {
      prompt: "The candles use fragrant oils to perfume a room. Which startup fits this description?",
      options: ["El Motaheda", "Amanleek", "Nile Naturals", "Gammbaz"],
      detail: "Gammbaz makes home fragrances, including candles scented with oils.",
    },
    ar: {
      prompt: "تدخل الزيوت العطرية في صناعة الشموع لتعطير الغرف. أي مشروع ينطبق عليه هذا الوصف؟",
      options: ["المتحدة", "أمانليك", "نايل ناتشورالز", "جامباز"],
      detail: "تصنع جامباز معطرات للمنازل، منها شموع تحتوي على زيوت عطرية.",
    },
  },
  {
    level: 'easy', source: '/abs-shipping/', topic: 'pitch', correct: 3,
    en: {
      prompt: "What did ABS pitch?",
      options: ["Meat from a cattle ranch", "Cookie cakes", "Surplus food rescue", "Parcel delivery"],
      detail: "The courier company started in 2001 and handles the last leg of deliveries.",
    },
    ar: {
      prompt: "ماذا قدّم فريق إيه بي إس في البرنامج؟",
      options: ["لحوم من مزرعة ماشية", "كعكات كوكيز", "بيع فائض الطعام", "توصيل الطرود"],
      detail: "بدأت شركة الشحن عام 2001 وتتولى توصيل الطرود إلى عناوين المستلمين.",
    },
  },
  {
    level: 'easy', source: '/naseej/', topic: 'identify', correct: 0,
    en: {
      prompt: "The family business designs and distributes fabrics for the home. Which team made this pitch?",
      options: ["Naseej", "Amanleek", "Career 180", "Mystery Bag"],
      detail: "Naseej is a family business in home textiles. It handles both design and distribution.",
    },
    ar: {
      prompt: "تتولى الشركة العائلية تصميم أقمشة للمنازل وتوزيعها. أي فريق قدّم هذا المشروع؟",
      options: ["نسيج", "أمانليك", "كارير 180", "ميستري باج"],
      detail: "نسيج شركة عائلية تعمل في تصميم المنسوجات المنزلية وتوزيعها.",
    },
  },
  {
    level: 'easy', source: '/horra/', topic: 'pitch', correct: 3,
    en: {
      prompt: "What is Horra known for?",
      options: ["Dried meat snacks", "A smart apiary", "Dental clinic software", "Handbags and wallets"],
      detail: "The brand makes women’s bags and wallets by hand.",
    },
    ar: {
      prompt: "بماذا يشتهر مشروع حرة؟",
      options: ["وجبات من اللحم المجفف", "منحل ذكي", "برنامج لعيادات الأسنان", "حقائب يد ومحافظ"],
      detail: "تُصنع الحقائب النسائية والمحافظ يدويًا.",
    },
  },
  {
    level: 'easy', source: '/yaya/', topic: 'identify', correct: 2,
    en: {
      prompt: "Yahia Zaky started the milkshake brand in London before bringing it to Egypt. Which startup fits this description?",
      options: ["Sparemart", "POV", "YAYA", "Polygon EV"],
      detail: "Yahia Zaky was 18 when he started YAYA in London.",
    },
    ar: {
      prompt: "بدأ يحيى زكي مشروع الميلك شيك في لندن ثم نقله إلى مصر. أي مشروع ينطبق عليه هذا الوصف؟",
      options: ["سبير مارت", "بي أو في", "يايا", "بوليجون إي في"],
      detail: "كان يحيى زكي في سن 18 عامًا عندما بدأ يايا في لندن.",
    },
  },
  {
    level: 'easy', source: '/nuit-fragrances/', topic: 'pitch', correct: 3,
    en: {
      prompt: "Which of these does Nuit Fragrances offer?",
      options: ["Houseplants", "Insurance comparisons", "Dental clinic software", "Perfumes"],
      detail: "The scents draw inspiration from well-known international perfumes.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع نوي فراجرانسز؟",
      options: ["نباتات منزلية", "مقارنة عروض التأمين", "برنامج لعيادات الأسنان", "عطور"],
      detail: "تستوحي العلامة روائحها من عطور عالمية معروفة.",
    },
  },
  {
    level: 'easy', source: '/dxwand/', topic: 'identify', correct: 0,
    en: {
      prompt: "The software handles Arabic conversations by voice and text. Which team made this pitch?",
      options: ["DXwand", "Wady Le3b", "Gammbaz", "Career 180"],
      detail: "DXwand builds software for automated conversations in Arabic, including call centre work.",
    },
    ar: {
      prompt: "يتعامل البرنامج مع المحادثات الصوتية والنصية باللغة العربية. أي فريق قدّم هذا المشروع؟",
      options: ["دي إكس واند", "وادي لعب", "جامباز", "كارير 180"],
      detail: "تطوّر دي إكس واند برامج للمحادثات الآلية بالعربية، منها ما يُستخدم في مراكز الاتصال.",
    },
  },
  {
    level: 'easy', source: '/hawy/', topic: 'pitch', correct: 2,
    en: {
      prompt: "What did Hawy pitch?",
      options: ["Ordering medicine", "Perfumes", "Casual T-shirts", "Specialty coffee"],
      detail: "T-shirts are a staple of this youth clothing line.",
    },
    ar: {
      prompt: "ماذا قدّم فريق هاوي في البرنامج؟",
      options: ["طلب الأدوية", "عطور", "تيشيرتات شبابية", "قهوة مختصة"],
      detail: "تشكل التيشيرتات جزءًا أساسيًا من مجموعة الملابس الشبابية.",
    },
  },
  {
    level: 'easy', source: '/bubble-store/', topic: 'identify', correct: 1,
    en: {
      prompt: "Customers refill detergent containers at machines inside the shops. Which team made this pitch?",
      options: ["Amanleek", "Bubble Store", "Gammbaz", "Tap"],
      detail: "Bubble Store puts dispensers inside its branches so customers can reuse their containers.",
    },
    ar: {
      prompt: "يملأ العملاء عبوات المنظفات من ماكينات داخل الفروع. أي فريق قدّم هذا المشروع؟",
      options: ["أمانليك", "بابل ستور", "جامباز", "تاب"],
      detail: "تضع بابل ستور ماكينات تعبئة في فروعها ليستخدم العميل العبوة أكثر من مرة.",
    },
  },
  {
    level: 'easy', source: '/baby-star/', topic: 'pitch', correct: 2,
    en: {
      prompt: "What is Baby Star known for?",
      options: ["Dental clinic software", "University tutoring", "Baby care cleaning products", "A smart apiary"],
      detail: "The range includes cleaners for feeding bottles and baby clothes.",
    },
    ar: {
      prompt: "بماذا يشتهر مشروع بيبي ستار؟",
      options: ["برنامج لعيادات الأسنان", "دروس جامعية", "منظفات لمستلزمات الرضع", "منحل ذكي"],
      detail: "تضم المجموعة منظفات لزجاجات الرضاعة وملابس الرضع.",
    },
  },
  {
    level: 'easy', source: '/lil-kitchen/', topic: 'identify', correct: 2,
    en: {
      prompt: "Young founders from Fayoum started the fried chicken restaurant as a delivery kitchen. Can you name the business?",
      options: ["Gammbaz", "ProTile", "Lil Kitchen", "POV"],
      detail: "Lil Kitchen began as a delivery kitchen in the fried chicken business.",
    },
    ar: {
      prompt: "بدأ شباب من الفيوم مشروع الدجاج المقلي بمطبخ يجهز طلبات التوصيل. ما اسم المشروع؟",
      options: ["جامباز", "بروتايل", "ليل كيتشن", "بي أو في"],
      detail: "بدأ ليل كيتشن بمطبخ يجهّز وجبات الدجاج المقلي للتوصيل.",
    },
  },
  {
    level: 'easy', source: '/the-nines/', topic: 'pitch', correct: 0,
    en: {
      prompt: "What did The Nines pitch?",
      options: ["Suitcase covers", "Phone camera accessories", "Reused lithium batteries", "Meat from a cattle ranch"],
      detail: "The covers fit over luggage so travellers can personalise their bags.",
    },
    ar: {
      prompt: "ماذا قدّم فريق ذا ناينز في البرنامج؟",
      options: ["أغطية حقائب السفر", "إكسسوارات للتصوير بالهاتف", "بطاريات ليثيوم معاد استخدامها", "لحوم من مزرعة ماشية"],
      detail: "يضع المسافر الغطاء فوق حقيبته ليمنحها شكلًا يميّزها.",
    },
  },
  {
    level: 'easy', source: '/gorilla-fits/', topic: 'pitch', correct: 3,
    en: {
      prompt: "Which of these does Gorilla Fits offer?",
      options: ["Coding and robotics courses", "Churros", "Motorcycle brake pads", "Sportswear"],
      detail: "Mohamed Hamad founded the local label to make clothes for sports.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع جوريلا فيتس؟",
      options: ["دروس البرمجة والروبوتات", "تشوروز", "تيل فرامل الدراجات النارية", "ملابس رياضية"],
      detail: "أسس محمد حمد علامة محلية لإنتاج الملابس الرياضية.",
    },
  },
  {
    level: 'easy', source: '/stunning/', topic: 'pitch', correct: 1,
    en: {
      prompt: "Which of these does Stunning offer?",
      options: ["Wrinkle release spray", "AI website creation", "Facade tiles", "Language practice"],
      detail: "Users can describe a site aloud or in writing and the platform builds it.",
    },
    ar: {
      prompt: "أي من هذه الخيارات يقدّمه مشروع ستانينج؟",
      options: ["بخاخ لفرد الملابس", "إنشاء مواقع بالذكاء الاصطناعي", "بلاط للواجهات", "ممارسة اللغات"],
      detail: "يصف المستخدم الموقع المطلوب بصوته أو كتابةً فتُنشئه المنصة.",
    },
  },
  {
    level: 'medium', source: '/choroida/', topic: 'pitch', correct: 3,
    en: {
      prompt: "Which part of the eye does Choroida photograph?",
      options: ["Cornea", "Lens", "Iris", "Retina"],
      detail: "The device takes pictures of the retina at the back of the eye for examination.",
    },
    ar: {
      prompt: "أي جزء من العين يصوّره جهاز كورويدا؟",
      options: ["القرنية", "العدسة", "القزحية", "الشبكية"],
      detail: "يلتقط الجهاز صورًا للشبكية في مؤخرة العين لفحصها.",
    },
  },
  {
    level: 'medium', source: '/peacock-designs/', topic: 'pitch', correct: 2,
    en: {
      prompt: "What does Peacock Designs salvage to make furniture?",
      options: ["Old tyres", "Cotton scraps", "Palm fronds", "Glass bottles"],
      detail: "The designers turn discarded palm leaves and stalks into furniture and household goods.",
    },
    ar: {
      prompt: "ما المادة التي تعيد بيكوك ديزاينز استخدامها لصنع الأثاث؟",
      options: ["إطارات قديمة", "قصاصات قطن", "جريد النخيل", "زجاجات زجاجية"],
      detail: "يحوّل المصممون جريد النخيل وسعفه إلى أثاث وأدوات منزلية.",
    },
  },
  {
    level: 'medium', source: '/can-bank/', topic: 'pitch', correct: 3,
    en: {
      prompt: "What can you feed into a Can Bank machine?",
      options: ["Old phones", "Worn clothes", "Used cooking oil", "Empty plastic bottles"],
      detail: "The machines collect empty plastic bottles and aluminium cans for recycling.",
    },
    ar: {
      prompt: "ماذا يمكنك أن تضع في ماكينة كان بنك؟",
      options: ["هواتف قديمة", "ملابس بالية", "زيت طعام مستعمل", "زجاجات بلاستيكية فارغة"],
      detail: "تستقبل الماكينات الزجاجات البلاستيكية الفارغة وعلب الألومنيوم لإعادة تدويرها.",
    },
  },
  {
    level: 'medium', source: '/dr-joy/', topic: 'pitch', correct: 3,
    en: {
      prompt: "Who developed the recipe for Dr. Joy’s sweets?",
      options: ["Restaurant chefs", "Personal trainers", "Pharmacists", "Dentists"],
      detail: "Dentists formulated the sweets using real fruit.",
    },
    ar: {
      prompt: "من وضع تركيبة حلويات دكتور جوي؟",
      options: ["طهاة مطاعم", "مدربون رياضيون", "صيادلة", "أطباء أسنان"],
      detail: "وضع أطباء أسنان تركيبة الحلويات باستخدام الفاكهة الطبيعية.",
    },
  },
  {
    level: 'medium', source: '/soccer-hub/', topic: 'pitch', correct: 3,
    en: {
      prompt: "Who created the football game at Soccer Hub?",
      options: ["Karim Taha", "Hossam Sami", "Ahmed Hafez", "Mohamed Said"],
      detail: "Founder Mohamed Said designed a game that simulates a football match.",
    },
    ar: {
      prompt: "من ابتكر لعبة كرة القدم في سوكر هب؟",
      options: ["كريم طه", "حسام سامي", "أحمد حافظ", "محمد سعيد"],
      detail: "صمّم مؤسس المشروع محمد سعيد لعبة تحاكي مباراة كرة قدم.",
    },
  },
  {
    level: 'medium', source: '/creative-wrap/', topic: 'pitch', correct: 2,
    en: {
      prompt: "How does Creative Wrap change the look of kitchen cupboards?",
      options: ["Sanding the wood", "Installing new cabinets", "Covering existing surfaces", "Replacing the doors"],
      detail: "The team applies a covering to surfaces already in place, including doors and cupboards.",
    },
    ar: {
      prompt: "كيف تغيّر كريتيف راب شكل خزائن المطبخ؟",
      options: ["صنفرة الخشب", "تركيب خزائن جديدة", "تغليف الأسطح الحالية", "تغيير الأبواب"],
      detail: "يكسو الفريق الأسطح الموجودة بطبقة جديدة، بما فيها أسطح الأبواب والخزائن.",
    },
  },
  {
    level: 'medium', source: '/flouxo/', topic: 'pitch', correct: 0,
    en: {
      prompt: "What do Flouxo compressors unload from trucks?",
      options: ["Bulk cement", "Drinking water", "Grain", "Crude oil"],
      detail: "The factory makes compressors for trucks carrying loose cement.",
    },
    ar: {
      prompt: "ما الحمولة التي تفرّغها ضواغط فلوكسو من الشاحنات؟",
      options: ["الأسمنت السائب", "مياه الشرب", "الحبوب", "النفط الخام"],
      detail: "يصنع الفريق ضواغط لشاحنات تنقل الأسمنت سائبًا دون أكياس.",
    },
  },
  {
    level: 'medium', source: '/egike/', topic: 'pitch', correct: 2,
    en: {
      prompt: "What type of vehicle does EGIKE manufacture locally?",
      options: ["Diesel trucks", "Electric vans", "Electric bicycles", "Hybrid buses"],
      detail: "The team designs and builds smart electric bikes in Egypt.",
    },
    ar: {
      prompt: "ما المركبة التي تصنعها إيجايك محليًا؟",
      options: ["شاحنات ديزل", "سيارات نقل كهربائية", "دراجات هوائية كهربائية", "حافلات هجينة"],
      detail: "يصمّم الفريق دراجات هوائية كهربائية ذكية ويصنعها في مصر.",
    },
  },
  {
    level: 'medium', source: '/damj/', topic: 'pitch', correct: 3,
    en: {
      prompt: "How does Damj present website text to deaf readers?",
      options: ["Voice notes", "Audio descriptions", "Braille print", "Sign language letters"],
      detail: "The tool converts words on a web page into letters in sign language.",
    },
    ar: {
      prompt: "كيف يعرض دامج نصوص المواقع للقراء الصم؟",
      options: ["رسائل صوتية", "وصف صوتي", "طباعة بطريقة برايل", "حروف بلغة الإشارة"],
      detail: "تحوّل الأداة الكلمات على صفحة الويب إلى حروف بلغة الإشارة.",
    },
  },
  {
    level: 'medium', source: '/upfuse/', topic: 'pitch', correct: 0,
    en: {
      prompt: "Which waste material does UP FUSE reuse alongside plastic bags?",
      options: ["Car tyres", "Rice straw", "Coffee grounds", "Broken marble"],
      detail: "The studio works with tyres as well as plastic bags and bottles.",
    },
    ar: {
      prompt: "أي مخلفات تستخدمها أب فيوز إلى جانب الأكياس البلاستيكية؟",
      options: ["إطارات السيارات", "قش الأرز", "تفل القهوة", "كسر الرخام"],
      detail: "يعيد الاستوديو استخدام إطارات السيارات والزجاجات والأكياس البلاستيكية.",
    },
  },
  {
    level: 'medium', source: '/frupops/', topic: 'pitch', correct: 3,
    en: {
      prompt: "Which city is home to the frozen fruit brand Frupops?",
      options: ["Mansoura", "Ismailia", "Tanta", "Alexandria"],
      detail: "The Alexandria brand started in 2023 and uses Egyptian fruit.",
    },
    ar: {
      prompt: "في أي مدينة يقع مقر فروبوبس للفاكهة المجمدة؟",
      options: ["المنصورة", "الإسماعيلية", "طنطا", "الإسكندرية"],
      detail: "انطلقت العلامة في الإسكندرية عام 2023 وتستخدم فواكه مصرية.",
    },
  },
  {
    level: 'medium', source: '/autopulse/', topic: 'pitch', correct: 0,
    en: {
      prompt: "What did the AutoPulse founders compare their car device to?",
      options: ["A smartwatch", "A camera", "A radio", "A compass"],
      detail: "They called it a smartwatch for cars because it tracks the car’s condition and flags possible faults.",
    },
    ar: {
      prompt: "بماذا شبّه مؤسسا أوتو بالس جهازهما للسيارة؟",
      options: ["ساعة ذكية", "كاميرا", "مذياع", "بوصلة"],
      detail: "وصفاه بأنه ساعة ذكية للسيارة لأنه يتابع حالتها وينبّه السائق إلى الأعطال المحتملة.",
    },
  },
  {
    level: 'hard', source: '/grif/', topic: 'valuation', correct: 0,
    en: {
      prompt: "Grif asked for EGP 900,000 for 10%. What post-money valuation does that imply?",
      options: ["EGP 9,000,000", "EGP 4,000,000", "EGP 7,000,000", "EGP 8,000,000"],
      detail: "Divide EGP 900,000 by 0.1 to get EGP 9,000,000 for 100% of the company.",
    },
    ar: {
      prompt: "طلب فريق جريف مبلغ 900,000 جنيه مقابل 10%. كم يبلغ تقييم الشركة بعد الاستثمار وفق هذا الطلب؟",
      options: ["9,000,000 جنيه", "4,000,000 جنيه", "7,000,000 جنيه", "8,000,000 جنيه"],
      detail: "بقسمة 900,000 جنيه على 0.1 نحصل على قيمة الشركة كاملة، وهي 9,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/tilestic/', topic: 'valuation', correct: 3,
    en: {
      prompt: "Tilestic asked for EGP 600,000 for 10%. What was the implied pre-money valuation?",
      options: ["EGP 6,000,000", "EGP 9,000,000", "EGP 8,000,000", "EGP 5,400,000"],
      detail: "The ask implies EGP 6,000,000 after investment. Subtract EGP 600,000 to get EGP 5,400,000 before investment.",
    },
    ar: {
      prompt: "طلب فريق تايلستك مبلغ 600,000 جنيه مقابل 10%. كم يبلغ تقييم الشركة قبل ضخ هذا المبلغ؟",
      options: ["6,000,000 جنيه", "9,000,000 جنيه", "8,000,000 جنيه", "5,400,000 جنيه"],
      detail: "يعني الطلب أن قيمة الشركة بعد الاستثمار 6,000,000 جنيه. نطرح مبلغ الاستثمار، فيتبقى 5,400,000 جنيه قبل الاستثمار.",
    },
  },
  {
    level: 'hard', source: '/cosmos-bionics/', topic: 'valuation', correct: 0,
    en: {
      prompt: "Cosmos Bionics sought EGP 3,000,000 at a post-money valuation of EGP 30,000,000. What stake was on offer?",
      options: ["10%", "30%", "2%", "5%"],
      detail: "The ask of EGP 3,000,000 represents 10% of EGP 30,000,000.",
    },
    ar: {
      prompt: "طلب فريق كوزموس بايونيكس مبلغ 3,000,000 جنيه على أساس تقييم 30,000,000 جنيه بعد الاستثمار. ما الحصة المعروضة؟",
      options: ["10%", "30%", "2%", "5%"],
      detail: "يمثل المبلغ المطلوب، وهو 3,000,000 جنيه، نسبة 10% من إجمالي التقييم البالغ 30,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/rawmart/', topic: 'valuation', correct: 0,
    en: {
      prompt: "Rawmart asked for EGP 15,000,000 for 10%. What post-money valuation does that imply?",
      options: ["EGP 150,000,000", "EGP 80,000,000", "EGP 75,000,000", "EGP 90,000,000"],
      detail: "Divide EGP 15,000,000 by 0.1 to get EGP 150,000,000 for 100% of the company.",
    },
    ar: {
      prompt: "طلب فريق رومارت مبلغ 15,000,000 جنيه مقابل 10%. كم يبلغ تقييم الشركة بعد الاستثمار وفق هذا الطلب؟",
      options: ["150,000,000 جنيه", "80,000,000 جنيه", "75,000,000 جنيه", "90,000,000 جنيه"],
      detail: "بقسمة 15,000,000 جنيه على 0.1 نحصل على قيمة الشركة كاملة، وهي 150,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/weddngo/', topic: 'valuation', correct: 1,
    en: {
      prompt: "Weddngo asked for EGP 12,000,000 for 20%. What was the implied pre-money valuation?",
      options: ["EGP 60,000,000", "EGP 48,000,000", "EGP 20,000,000", "EGP 35,000,000"],
      detail: "The ask implies EGP 60,000,000 after investment. Subtract EGP 12,000,000 to get EGP 48,000,000 before investment.",
    },
    ar: {
      prompt: "طلب فريق ويدنجو مبلغ 12,000,000 جنيه مقابل 20%. كم يبلغ تقييم الشركة قبل ضخ هذا المبلغ؟",
      options: ["60,000,000 جنيه", "48,000,000 جنيه", "20,000,000 جنيه", "35,000,000 جنيه"],
      detail: "يعني الطلب أن قيمة الشركة بعد الاستثمار 60,000,000 جنيه. نطرح مبلغ الاستثمار، فيتبقى 48,000,000 جنيه قبل الاستثمار.",
    },
  },
  {
    level: 'hard', source: '/hoods/', topic: 'valuation', correct: 2,
    en: {
      prompt: "Hoods sought EGP 5,000,000 at a post-money valuation of EGP 100,000,000. What stake was on offer?",
      options: ["10%", "15%", "5%", "20%"],
      detail: "The ask of EGP 5,000,000 represents 5% of EGP 100,000,000.",
    },
    ar: {
      prompt: "طلب فريق هودز مبلغ 5,000,000 جنيه على أساس تقييم 100,000,000 جنيه بعد الاستثمار. ما الحصة المعروضة؟",
      options: ["10%", "15%", "5%", "20%"],
      detail: "يمثل المبلغ المطلوب، وهو 5,000,000 جنيه، نسبة 5% من إجمالي التقييم البالغ 100,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/bayt-el-saad/', topic: 'valuation', correct: 0,
    en: {
      prompt: "Bayt El Saad asked for EGP 6,000,000 for 25%. What post-money valuation does that imply?",
      options: ["EGP 24,000,000", "EGP 40,000,000", "EGP 12,000,000", "EGP 35,000,000"],
      detail: "Divide EGP 6,000,000 by 0.25 to get EGP 24,000,000 for 100% of the company.",
    },
    ar: {
      prompt: "طلب فريق بيت السعد مبلغ 6,000,000 جنيه مقابل 25%. كم يبلغ تقييم الشركة بعد الاستثمار وفق هذا الطلب؟",
      options: ["24,000,000 جنيه", "40,000,000 جنيه", "12,000,000 جنيه", "35,000,000 جنيه"],
      detail: "بقسمة 6,000,000 جنيه على 0.25 نحصل على قيمة الشركة كاملة، وهي 24,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/yalla-hagz/', topic: 'valuation', correct: 3,
    en: {
      prompt: "Yalla Hagz asked for EGP 1,000,000 for 10%. What was the implied pre-money valuation?",
      options: ["EGP 6,000,000", "EGP 12,000,000", "EGP 5,000,000", "EGP 9,000,000"],
      detail: "The ask implies EGP 10,000,000 after investment. Subtract EGP 1,000,000 to get EGP 9,000,000 before investment.",
    },
    ar: {
      prompt: "طلب فريق يلا حاجز مبلغ 1,000,000 جنيه مقابل 10%. كم يبلغ تقييم الشركة قبل ضخ هذا المبلغ؟",
      options: ["6,000,000 جنيه", "12,000,000 جنيه", "5,000,000 جنيه", "9,000,000 جنيه"],
      detail: "يعني الطلب أن قيمة الشركة بعد الاستثمار 10,000,000 جنيه. نطرح مبلغ الاستثمار، فيتبقى 9,000,000 جنيه قبل الاستثمار.",
    },
  },
  {
    level: 'hard', source: '/pencilight/', topic: 'valuation', correct: 2,
    en: {
      prompt: "Pencilight sought EGP 2,000,000 at a post-money valuation of EGP 20,000,000. What stake was on offer?",
      options: ["5%", "30%", "10%", "15%"],
      detail: "The ask of EGP 2,000,000 represents 10% of EGP 20,000,000.",
    },
    ar: {
      prompt: "طلب فريق بنسلايت مبلغ 2,000,000 جنيه على أساس تقييم 20,000,000 جنيه بعد الاستثمار. ما الحصة المعروضة؟",
      options: ["5%", "30%", "10%", "15%"],
      detail: "يمثل المبلغ المطلوب، وهو 2,000,000 جنيه، نسبة 10% من إجمالي التقييم البالغ 20,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/olympic-sports/', topic: 'valuation', correct: 3,
    en: {
      prompt: "Olympic Sports asked for EGP 36,000,000 for 20%. What post-money valuation does that imply?",
      options: ["EGP 80,000,000", "EGP 350,000,000", "EGP 225,000,000", "EGP 180,000,000"],
      detail: "Divide EGP 36,000,000 by 0.2 to get EGP 180,000,000 for 100% of the company.",
    },
    ar: {
      prompt: "طلب فريق أوليمبيك سبورتس مبلغ 36,000,000 جنيه مقابل 20%. كم يبلغ تقييم الشركة بعد الاستثمار وفق هذا الطلب؟",
      options: ["80,000,000 جنيه", "350,000,000 جنيه", "225,000,000 جنيه", "180,000,000 جنيه"],
      detail: "بقسمة 36,000,000 جنيه على 0.2 نحصل على قيمة الشركة كاملة، وهي 180,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/aqar-exit/', topic: 'valuation', correct: 0,
    en: {
      prompt: "Aqar Exit asked for EGP 10,000,000 for 5%. What was the implied pre-money valuation?",
      options: ["EGP 190,000,000", "EGP 90,000,000", "EGP 350,000,000", "EGP 200,000,000"],
      detail: "The ask implies EGP 200,000,000 after investment. Subtract EGP 10,000,000 to get EGP 190,000,000 before investment.",
    },
    ar: {
      prompt: "طلب فريق عقار إكزت مبلغ 10,000,000 جنيه مقابل 5%. كم يبلغ تقييم الشركة قبل ضخ هذا المبلغ؟",
      options: ["190,000,000 جنيه", "90,000,000 جنيه", "350,000,000 جنيه", "200,000,000 جنيه"],
      detail: "يعني الطلب أن قيمة الشركة بعد الاستثمار 200,000,000 جنيه. نطرح مبلغ الاستثمار، فيتبقى 190,000,000 جنيه قبل الاستثمار.",
    },
  },
  {
    level: 'hard', source: '/welltra/', topic: 'valuation', correct: 3,
    en: {
      prompt: "Welltra sought EGP 25,000,000 at a post-money valuation of EGP 500,000,000. What stake was on offer?",
      options: ["15%", "10%", "30%", "5%"],
      detail: "The ask of EGP 25,000,000 represents 5% of EGP 500,000,000.",
    },
    ar: {
      prompt: "طلب فريق ويلترا مبلغ 25,000,000 جنيه على أساس تقييم 500,000,000 جنيه بعد الاستثمار. ما الحصة المعروضة؟",
      options: ["15%", "10%", "30%", "5%"],
      detail: "يمثل المبلغ المطلوب، وهو 25,000,000 جنيه، نسبة 5% من إجمالي التقييم البالغ 500,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/agrcology/', topic: 'negotiation', correct: 1,
    en: {
      prompt: "Agrcology offered 25% at first. By how many percentage points did the stake rise in the deal?",
      options: ["15", "25", "5", "20"],
      detail: "The agreed stake was 50%, up 25 percentage points from 25%.",
    },
    ar: {
      prompt: "عرض فريق أجركولوجي حصة 25% في البداية. بكم نقطة مئوية زادت الحصة في اتفاق البرنامج؟",
      options: ["15", "25", "5", "20"],
      detail: "ارتفعت الحصة من 25% إلى 50%، بفارق 25 نقطة مئوية.",
    },
  },
  {
    level: 'hard', source: '/fairclo/', topic: 'negotiation', correct: 2,
    en: {
      prompt: "The stake in Virclo rose by 25 percentage points to 30%. What was the opening offer?",
      options: ["25%", "15%", "5%", "20%"],
      detail: "The agreed stake was 30%, up 25 percentage points from 5%.",
    },
    ar: {
      prompt: "ارتفعت حصة المستثمرين في فيركلو بمقدار 25 نقطة مئوية لتصل إلى 30%. كم كانت في البداية؟",
      options: ["25%", "15%", "5%", "20%"],
      detail: "ارتفعت الحصة من 5% إلى 30%، بفارق 25 نقطة مئوية.",
    },
  },
  {
    level: 'hard', source: '/mandoobak-smart/', topic: 'negotiation', correct: 1,
    en: {
      prompt: "Mandoobak Smart offered 15% at first. By how many percentage points did the stake rise in the deal?",
      options: ["12", "20", "30", "25"],
      detail: "The agreed stake was 35%, up 20 percentage points from 15%.",
    },
    ar: {
      prompt: "عرض فريق مندوبك سمارت حصة 15% في البداية. بكم نقطة مئوية زادت الحصة في اتفاق البرنامج؟",
      options: ["12", "20", "30", "25"],
      detail: "ارتفعت الحصة من 15% إلى 35%، بفارق 20 نقطة مئوية.",
    },
  },
  {
    level: 'hard', source: '/kids-kit/', topic: 'negotiation', correct: 3,
    en: {
      prompt: "The stake in Kids Kit rose by 25 percentage points to 40%. What was the opening offer?",
      options: ["5%", "25%", "30%", "15%"],
      detail: "The agreed stake was 40%, up 25 percentage points from 15%.",
    },
    ar: {
      prompt: "ارتفعت حصة المستثمرين في كيدز كيت بمقدار 25 نقطة مئوية لتصل إلى 40%. كم كانت في البداية؟",
      options: ["5%", "25%", "30%", "15%"],
      detail: "ارتفعت الحصة من 15% إلى 40%، بفارق 25 نقطة مئوية.",
    },
  },
  {
    level: 'hard', source: '/labtronic/', topic: 'negotiation', correct: 3,
    en: {
      prompt: "LabTronic offered 10% at first. By how many percentage points did the stake rise in the deal?",
      options: ["10", "35", "5", "25"],
      detail: "The agreed stake was 35%, up 25 percentage points from 10%.",
    },
    ar: {
      prompt: "عرض فريق لابترونيك حصة 10% في البداية. بكم نقطة مئوية زادت الحصة في اتفاق البرنامج؟",
      options: ["10", "35", "5", "25"],
      detail: "ارتفعت الحصة من 10% إلى 35%، بفارق 25 نقطة مئوية.",
    },
  },
  {
    level: 'hard', source: '/fatties/', topic: 'negotiation', correct: 0,
    en: {
      prompt: "The stake in Fatties rose by 10 percentage points to 20%. What was the opening offer?",
      options: ["10%", "5%", "15%", "25%"],
      detail: "The agreed stake was 20%, up 10 percentage points from 10%.",
    },
    ar: {
      prompt: "ارتفعت حصة المستثمرين في فاتيس بمقدار 10 نقاط مئوية لتصل إلى 20%. كم كانت في البداية؟",
      options: ["10%", "5%", "15%", "25%"],
      detail: "ارتفعت الحصة من 10% إلى 20%، بفارق 10 نقاط مئوية.",
    },
  },
  {
    level: 'hard', source: '/duaya/', topic: 'negotiation', correct: 1,
    en: {
      prompt: "Duaya offered 15% at first. By how many percentage points did the stake rise in the deal?",
      options: ["35", "12", "30", "20"],
      detail: "The agreed stake was 27%, up 12 percentage points from 15%.",
    },
    ar: {
      prompt: "عرض فريق دواية حصة 15% في البداية. بكم نقطة مئوية زادت الحصة في اتفاق البرنامج؟",
      options: ["35", "12", "30", "20"],
      detail: "ارتفعت الحصة من 15% إلى 27%، بفارق 12 نقطة مئوية.",
    },
  },
  {
    level: 'hard', source: '/revio/', topic: 'negotiation', correct: 1,
    en: {
      prompt: "The stake in Revio rose by 10 percentage points to 25%. What was the opening offer?",
      options: ["20%", "15%", "25%", "30%"],
      detail: "The agreed stake was 25%, up 10 percentage points from 15%.",
    },
    ar: {
      prompt: "ارتفعت حصة المستثمرين في ريفيو بمقدار 10 نقاط مئوية لتصل إلى 25%. كم كانت في البداية؟",
      options: ["20%", "15%", "25%", "30%"],
      detail: "ارتفعت الحصة من 15% إلى 25%، بفارق 10 نقاط مئوية.",
    },
  },
  {
    level: 'hard', source: '/countrys/', topic: 'investor', correct: 0,
    en: {
      prompt: "Which two sharks made the on-air deal with Country's?",
      options: ["Ahmed El Sewedy and Ayman Abbas", "Ahmed Tarek Khalil and Ayman Abbas", "Ahmed El Sewedy and Hilda Louca", "Ayman Abbas and Mohamed Farouk"],
      detail: "Ahmed El Sewedy and Ayman Abbas agreed on air to invest EGP 700,000 for 50% of Country's.",
    },
    ar: {
      prompt: "من المستثمران اللذان اتفقا مع فريق كانتريز على الهواء؟",
      options: ["أحمد السويدي وأيمن عباس", "أحمد طارق خليل وأيمن عباس", "أحمد السويدي وهيلدا لوقا", "أيمن عباس ومحمد فاروق"],
      detail: "اتفق فريق كانتريز مع أحمد السويدي وأيمن عباس في البرنامج على 700,000 جنيه مقابل 50% من الشركة.",
    },
  },
  {
    level: 'hard', source: '/dajin/', topic: 'investor', correct: 1,
    en: {
      prompt: "Who joined Ayman Abbas in the deal with Dajin?",
      options: ["Abdallah Sallam", "Mohamed Farouk", "Ahmed El Sewedy", "Hilda Louca"],
      detail: "Ayman Abbas and Mohamed Farouk agreed on air to invest EGP 5,000,000 for 50% of Dajin.",
    },
    ar: {
      prompt: "من شارك أيمن عباس في اتفاق داجن على الهواء؟",
      options: ["عبد الله سلام", "محمد فاروق", "أحمد السويدي", "هيلدا لوقا"],
      detail: "اتفق فريق داجن مع أيمن عباس ومحمد فاروق في البرنامج على 5,000,000 جنيه مقابل 50% من الشركة.",
    },
  },
  {
    level: 'hard', source: '/tam-leather/', topic: 'investor', correct: 0,
    en: {
      prompt: "Which two sharks made the on-air deal with Tam Leather?",
      options: ["Ahmed El Sewedy and Hilda Louca", "Ayman Abbas and Mohamed Ismail Mansour", "Hala El-Kasem and Mohamed Farouk", "Ayman Abbas and Mohamed Farouk"],
      detail: "Ahmed El Sewedy and Hilda Louca agreed on air to invest EGP 500,000 for 50% of Tam Leather.",
    },
    ar: {
      prompt: "من المستثمران اللذان اتفقا مع فريق تام ليذر على الهواء؟",
      options: ["أحمد السويدي وهيلدا لوقا", "أيمن عباس ومحمد إسماعيل منصور", "هالة خالد القاسم ومحمد فاروق", "أيمن عباس ومحمد فاروق"],
      detail: "اتفق فريق تام ليذر مع أحمد السويدي وهيلدا لوقا في البرنامج على 500,000 جنيه مقابل 50% من الشركة.",
    },
  },
  {
    level: 'hard', source: '/super-abla/', topic: 'investor', correct: 2,
    en: {
      prompt: "Who joined Ayman Abbas in the deal with Super Abla?",
      options: ["Mohamed Ismail Mansour", "Abdallah Sallam", "Ahmed Tarek Khalil", "Ahmed El Sewedy"],
      detail: "Ahmed Tarek Khalil and Ayman Abbas agreed on air to invest EGP 1,500,000 for 30% of Super Abla.",
    },
    ar: {
      prompt: "من شارك أيمن عباس في اتفاق سوبر أبلة على الهواء؟",
      options: ["محمد إسماعيل منصور", "عبد الله سلام", "أحمد طارق خليل", "أحمد السويدي"],
      detail: "اتفق فريق سوبر أبلة مع أحمد طارق خليل وأيمن عباس في البرنامج على 1,500,000 جنيه مقابل 30% من الشركة.",
    },
  },
  {
    level: 'hard', source: '/rnkl/', topic: 'investor', correct: 3,
    en: {
      prompt: "Which two sharks made the on-air deal with Rnkl?",
      options: ["Hala El-Kasem and Mohamed Farouk", "Ahmed El Sewedy and Hilda Louca", "Ayman Abbas and Mohamed Ismail Mansour", "Ahmed El Sewedy and Ayman Abbas"],
      detail: "Ahmed El Sewedy and Ayman Abbas agreed on air to invest EGP 1,200,000 for 40% of Rnkl.",
    },
    ar: {
      prompt: "من المستثمران اللذان اتفقا مع فريق رنكل على الهواء؟",
      options: ["هالة خالد القاسم ومحمد فاروق", "أحمد السويدي وهيلدا لوقا", "أيمن عباس ومحمد إسماعيل منصور", "أحمد السويدي وأيمن عباس"],
      detail: "اتفق فريق رنكل مع أحمد السويدي وأيمن عباس في البرنامج على 1,200,000 جنيه مقابل 40% من الشركة.",
    },
  },
  {
    level: 'hard', source: '/euphoria-denims/', topic: 'investor', correct: 3,
    en: {
      prompt: "Who joined Ayman Abbas in the deal with Euphoria Denims?",
      options: ["Abdallah Sallam", "Ahmed Tarek Khalil", "Ahmed El Sewedy", "Mohamed Ismail Mansour"],
      detail: "Ayman Abbas and Mohamed Ismail Mansour agreed on air to invest EGP 3,000,000 for 40% of Euphoria Denims.",
    },
    ar: {
      prompt: "من شارك أيمن عباس في اتفاق يوفوريا دنيمز على الهواء؟",
      options: ["عبد الله سلام", "أحمد طارق خليل", "أحمد السويدي", "محمد إسماعيل منصور"],
      detail: "اتفق فريق يوفوريا دنيمز مع أيمن عباس ومحمد إسماعيل منصور في البرنامج على 3,000,000 جنيه مقابل 40% من الشركة.",
    },
  },
  {
    level: 'hard', source: '/aftah-topic/', topic: 'investor', correct: 1,
    en: {
      prompt: "Which two sharks made the on-air deal with Aftah Topic?",
      options: ["Hala El-Kasem and Mohamed Farouk", "Abdallah Sallam and Mohamed Farouk", "Ahmed Tarek Khalil and Ayman Abbas", "Ayman Abbas and Mohamed Ismail Mansour"],
      detail: "Abdallah Sallam and Mohamed Farouk agreed on air to invest EGP 2,000,000 for 25% of Aftah Topic. The stake drops to 20% if the team meets its targets. The terms also include a 2% usage fee.",
    },
    ar: {
      prompt: "من المستثمران اللذان اتفقا مع فريق افتح توبك على الهواء؟",
      options: ["هالة خالد القاسم ومحمد فاروق", "عبد الله سلام ومحمد فاروق", "أحمد طارق خليل وأيمن عباس", "أيمن عباس ومحمد إسماعيل منصور"],
      detail: "اتفق فريق افتح توبك مع عبد الله سلام ومحمد فاروق في البرنامج على 2,000,000 جنيه مقابل 25% من الشركة. وتنخفض الحصة إلى 20% إذا حقق الفريق الأهداف المتفق عليها. ويشمل الاتفاق أيضًا رسوم استخدام بنسبة 2%.",
    },
  },
  {
    level: 'hard', source: '/godly-pride/', topic: 'investor', correct: 3,
    en: {
      prompt: "Who joined Mohamed Farouk in the deal with Godly Pride?",
      options: ["Hilda Louca", "Ahmed Tarek Khalil", "Ahmed El Sewedy", "Hala El-Kasem"],
      detail: "Hala El-Kasem and Mohamed Farouk agreed on air to invest EGP 3,000,000 for 25% of Godly Pride.",
    },
    ar: {
      prompt: "من شارك محمد فاروق في اتفاق جودلي برايد على الهواء؟",
      options: ["هيلدا لوقا", "أحمد طارق خليل", "أحمد السويدي", "هالة خالد القاسم"],
      detail: "اتفق فريق جودلي برايد مع هالة خالد القاسم ومحمد فاروق في البرنامج على 3,000,000 جنيه مقابل 25% من الشركة.",
    },
  },
  {
    level: 'hard', source: '/relaxant/', topic: 'difference', correct: 1,
    en: {
      prompt: "Relaxscent asked for EGP 500,000. How much higher was the on-air deal amount?",
      options: ["EGP 150,000", "EGP 100,000", "EGP 50,000", "EGP 200,000"],
      detail: "The agreed amount was EGP 600,000. Subtract the opening ask of EGP 500,000 to get EGP 100,000.",
    },
    ar: {
      prompt: "طلب فريق ريلاكسنت مبلغ 500,000 جنيه. بكم زاد مبلغ الاتفاق على الهواء عن الطلب؟",
      options: ["150,000 جنيه", "100,000 جنيه", "50,000 جنيه", "200,000 جنيه"],
      detail: "بلغ الاتفاق 600,000 جنيه، أي بزيادة 100,000 جنيه عن الطلب الأول البالغ 500,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/bar-and-jar/', topic: 'difference', correct: 3,
    en: {
      prompt: "Bar & Jar asked for EGP 1,700,000. How much higher was the on-air deal amount?",
      options: ["EGP 4,000,000", "EGP 2,000,000", "EGP 1,500,000", "EGP 1,800,000"],
      detail: "The agreed amount was EGP 3,500,000. Subtract the opening ask of EGP 1,700,000 to get EGP 1,800,000.",
    },
    ar: {
      prompt: "طلب فريق بار أند جار مبلغ 1,700,000 جنيه. بكم زاد مبلغ الاتفاق على الهواء عن الطلب؟",
      options: ["4,000,000 جنيه", "2,000,000 جنيه", "1,500,000 جنيه", "1,800,000 جنيه"],
      detail: "بلغ الاتفاق 3,500,000 جنيه، أي بزيادة 1,800,000 جنيه عن الطلب الأول البالغ 1,700,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/era-care/', topic: 'difference', correct: 2,
    en: {
      prompt: "Era Care asked for EGP 9,000,000. How much higher was the on-air deal amount?",
      options: ["EGP 700,000", "EGP 500,000", "EGP 1,000,000", "EGP 600,000"],
      detail: "The agreed amount was EGP 10,000,000. Subtract the opening ask of EGP 9,000,000 to get EGP 1,000,000.",
    },
    ar: {
      prompt: "طلب فريق إيرا كير مبلغ 9,000,000 جنيه. بكم زاد مبلغ الاتفاق على الهواء عن الطلب؟",
      options: ["700,000 جنيه", "500,000 جنيه", "1,000,000 جنيه", "600,000 جنيه"],
      detail: "بلغ الاتفاق 10,000,000 جنيه، أي بزيادة 1,000,000 جنيه عن الطلب الأول البالغ 9,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/curlit/', topic: 'difference', correct: 2,
    en: {
      prompt: "Curlit asked for EGP 2,000,000. How much higher was the on-air deal amount?",
      options: ["EGP 1,500,000", "EGP 5,000,000", "EGP 3,000,000", "EGP 2,000,000"],
      detail: "The agreed amount was EGP 5,000,000. Subtract the opening ask of EGP 2,000,000 to get EGP 3,000,000.",
    },
    ar: {
      prompt: "طلب فريق كيرليت مبلغ 2,000,000 جنيه. بكم زاد مبلغ الاتفاق على الهواء عن الطلب؟",
      options: ["1,500,000 جنيه", "5,000,000 جنيه", "3,000,000 جنيه", "2,000,000 جنيه"],
      detail: "بلغ الاتفاق 5,000,000 جنيه، أي بزيادة 3,000,000 جنيه عن الطلب الأول البالغ 2,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/loop/', topic: 'difference', correct: 0,
    en: {
      prompt: "Loop asked for EGP 6,000,000. How much higher was the on-air deal amount?",
      options: ["EGP 4,000,000", "EGP 2,000,000", "EGP 3,500,000", "EGP 8,000,000"],
      detail: "The agreed amount was EGP 10,000,000. Subtract the opening ask of EGP 6,000,000 to get EGP 4,000,000.",
    },
    ar: {
      prompt: "طلب فريق لوب مبلغ 6,000,000 جنيه. بكم زاد مبلغ الاتفاق على الهواء عن الطلب؟",
      options: ["4,000,000 جنيه", "2,000,000 جنيه", "3,500,000 جنيه", "8,000,000 جنيه"],
      detail: "بلغ الاتفاق 10,000,000 جنيه، أي بزيادة 4,000,000 جنيه عن الطلب الأول البالغ 6,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/connecto/', topic: 'difference', correct: 2,
    en: {
      prompt: "Connecto asked for EGP 5,000,000. How much higher was the on-air deal amount?",
      options: ["EGP 800,000", "EGP 700,000", "EGP 1,000,000", "EGP 900,000"],
      detail: "The agreed amount was EGP 6,000,000. Subtract the opening ask of EGP 5,000,000 to get EGP 1,000,000.",
    },
    ar: {
      prompt: "طلب فريق كونكتو مبلغ 5,000,000 جنيه. بكم زاد مبلغ الاتفاق على الهواء عن الطلب؟",
      options: ["800,000 جنيه", "700,000 جنيه", "1,000,000 جنيه", "900,000 جنيه"],
      detail: "بلغ الاتفاق 6,000,000 جنيه، أي بزيادة 1,000,000 جنيه عن الطلب الأول البالغ 5,000,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/scentora/', topic: 'difference', correct: 0,
    en: {
      prompt: "Scentora asked for EGP 400,000. How much higher was the on-air deal amount?",
      options: ["EGP 100,000", "EGP 200,000", "EGP 150,000", "EGP 50,000"],
      detail: "The agreed amount was EGP 500,000. Subtract the opening ask of EGP 400,000 to get EGP 100,000.",
    },
    ar: {
      prompt: "طلب فريق سنتورا مبلغ 400,000 جنيه. بكم زاد مبلغ الاتفاق على الهواء عن الطلب؟",
      options: ["100,000 جنيه", "200,000 جنيه", "150,000 جنيه", "50,000 جنيه"],
      detail: "بلغ الاتفاق 500,000 جنيه، أي بزيادة 100,000 جنيه عن الطلب الأول البالغ 400,000 جنيه.",
    },
  },
  {
    level: 'hard', source: '/pickles/', topic: 'difference', correct: 2,
    en: {
      prompt: "Pickles asked for EGP 1,000,000. How much higher was the on-air deal amount?",
      options: ["EGP 900,000", "EGP 300,000", "EGP 600,000", "EGP 1,000,000"],
      detail: "The agreed amount was EGP 1,600,000. Subtract the opening ask of EGP 1,000,000 to get EGP 600,000.",
    },
    ar: {
      prompt: "طلب فريق بيكلز مبلغ 1,000,000 جنيه. بكم زاد مبلغ الاتفاق على الهواء عن الطلب؟",
      options: ["900,000 جنيه", "300,000 جنيه", "600,000 جنيه", "1,000,000 جنيه"],
      detail: "بلغ الاتفاق 1,600,000 جنيه، أي بزيادة 600,000 جنيه عن الطلب الأول البالغ 1,000,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/mawared/', topic: 'investor', correct: 2,
    en: {
      prompt: "Who agreed to invest in MaWard on the show?",
      options: ["Abdallah Sallam", "Ahmed El Sewedy", "Ayman Abbas", "Mohamed Ismail Mansour"],
      detail: "Ayman Abbas agreed on air to invest EGP 2,500,000 for 51% of MaWard.",
    },
    ar: {
      prompt: "من اتفق مع فريق ماورد على الاستثمار في البرنامج؟",
      options: ["عبد الله سلام", "أحمد السويدي", "أيمن عباس", "محمد إسماعيل منصور"],
      detail: "اتفق فريق ماورد مع أيمن عباس في البرنامج على 2,500,000 جنيه مقابل 51% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/serket/', topic: 'investor', correct: 0,
    en: {
      prompt: "Whose offer did Serket accept on air?",
      options: ["Abdallah Sallam", "Ahmed El Sewedy", "Ahmed Tarek Khalil", "Dina Ghabbour"],
      detail: "Abdallah Sallam agreed on air to invest EGP 1,000,000 for 30% of Serket.",
    },
    ar: {
      prompt: "عرض أي مستثمر قبله فريق سيركت في البرنامج؟",
      options: ["عبد الله سلام", "أحمد السويدي", "أحمد طارق خليل", "دينا غبور"],
      detail: "اتفق فريق سيركت مع عبد الله سلام في البرنامج على 1,000,000 جنيه مقابل 30% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/calmy/', topic: 'investor', correct: 1,
    en: {
      prompt: "Whose offer did Calmy accept on air?",
      options: ["Abdallah Sallam", "Mohamed Ismail Mansour", "Dina Ghabbour", "Ahmed El Sewedy"],
      detail: "Mohamed Ismail Mansour agreed on air to invest EGP 2,000,000 for 25% of Calmy.",
    },
    ar: {
      prompt: "عرض أي مستثمر قبله فريق كالمي في البرنامج؟",
      options: ["عبد الله سلام", "محمد إسماعيل منصور", "دينا غبور", "أحمد السويدي"],
      detail: "اتفق فريق كالمي مع محمد إسماعيل منصور في البرنامج على 2,000,000 جنيه مقابل 25% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/tomatiki/', topic: 'investor', correct: 3,
    en: {
      prompt: "Whose offer did Tomatiki accept on air?",
      options: ["Mohamed Farouk", "Mohamed Ismail Mansour", "Ayman Abbas", "Ahmed El Sewedy"],
      detail: "Ahmed El Sewedy agreed on air to invest EGP 2,000,000 for 50% of Tomatiki.",
    },
    ar: {
      prompt: "عرض أي مستثمر قبله فريق توماتيكي في البرنامج؟",
      options: ["محمد فاروق", "محمد إسماعيل منصور", "أيمن عباس", "أحمد السويدي"],
      detail: "اتفق فريق توماتيكي مع أحمد السويدي في البرنامج على 2,000,000 جنيه مقابل 50% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/shaghalny/', topic: 'investor', correct: 1,
    en: {
      prompt: "Whose offer did Shaghalny accept on air?",
      options: ["Abdallah Sallam", "Ayman Abbas", "Dina Ghabbour", "Mohamed Ismail Mansour"],
      detail: "Ayman Abbas agreed on air to invest EGP 5,000,000 for 35% of Shaghalny.",
    },
    ar: {
      prompt: "عرض أي مستثمر قبله فريق شغلني في البرنامج؟",
      options: ["عبد الله سلام", "أيمن عباس", "دينا غبور", "محمد إسماعيل منصور"],
      detail: "اتفق فريق شغلني مع أيمن عباس في البرنامج على 5,000,000 جنيه مقابل 35% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/supply-list/', topic: 'investor', correct: 3,
    en: {
      prompt: "Who agreed to invest in Supply List on the show?",
      options: ["Ahmed Tarek Khalil", "Ahmed El Sewedy", "Abdallah Sallam", "Mohamed Farouk"],
      detail: "Mohamed Farouk agreed on air to invest EGP 4,000,000 for 51% of Supply List.",
    },
    ar: {
      prompt: "من اتفق مع فريق سبلاي ليست على الاستثمار في البرنامج؟",
      options: ["أحمد طارق خليل", "أحمد السويدي", "عبد الله سلام", "محمد فاروق"],
      detail: "اتفق فريق سبلاي ليست مع محمد فاروق في البرنامج على 4,000,000 جنيه مقابل 51% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/country-house/', topic: 'investor', correct: 1,
    en: {
      prompt: "Who agreed to invest in Country House on the show?",
      options: ["Dina Ghabbour", "Ahmed Tarek Khalil", "Ayman Abbas", "Abdallah Sallam"],
      detail: "Ahmed Tarek Khalil agreed on air to invest EGP 1,500,000 for 50% of Country House.",
    },
    ar: {
      prompt: "من اتفق مع فريق كونتري هاوس على الاستثمار في البرنامج؟",
      options: ["دينا غبور", "أحمد طارق خليل", "أيمن عباس", "عبد الله سلام"],
      detail: "اتفق فريق كونتري هاوس مع أحمد طارق خليل في البرنامج على 1,500,000 جنيه مقابل 50% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/the-potcast/', topic: 'investor', correct: 0,
    en: {
      prompt: "Who agreed to invest in The Potcast Productions on the show?",
      options: ["Dina Ghabbour", "Mohamed Farouk", "Mohamed Ismail Mansour", "Ayman Abbas"],
      detail: "Dina Ghabbour agreed on air to invest EGP 6,000,000 for 20% of The Potcast Productions.",
    },
    ar: {
      prompt: "من اتفق مع فريق ذا بوتكاست على الاستثمار في البرنامج؟",
      options: ["دينا غبور", "محمد فاروق", "محمد إسماعيل منصور", "أيمن عباس"],
      detail: "اتفق فريق ذا بوتكاست مع دينا غبور في البرنامج على 6,000,000 جنيه مقابل 20% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/masafa/', topic: 'investor', correct: 2,
    en: {
      prompt: "Whose offer did Masafa accept on air?",
      options: ["Mohamed Farouk", "Ahmed El Sewedy", "Ayman Abbas", "Ahmed Tarek Khalil"],
      detail: "Ayman Abbas agreed on air to invest EGP 5,000,000 for 50% of Masafa.",
    },
    ar: {
      prompt: "عرض أي مستثمر قبله فريق مسافة في البرنامج؟",
      options: ["محمد فاروق", "أحمد السويدي", "أيمن عباس", "أحمد طارق خليل"],
      detail: "اتفق فريق مسافة مع أيمن عباس في البرنامج على 5,000,000 جنيه مقابل 50% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/carpetivity/', topic: 'investor', correct: 0,
    en: {
      prompt: "Whose offer did Carpetivity accept on air?",
      options: ["Dina Ghabbour", "Ahmed Tarek Khalil", "Ayman Abbas", "Mohamed Ismail Mansour"],
      detail: "Dina Ghabbour agreed on air to invest EGP 2,000,000 for 35% of Carpetivity.",
    },
    ar: {
      prompt: "عرض أي مستثمر قبله فريق كاربيتيفيتي في البرنامج؟",
      options: ["دينا غبور", "أحمد طارق خليل", "أيمن عباس", "محمد إسماعيل منصور"],
      detail: "اتفق فريق كاربيتيفيتي مع دينا غبور في البرنامج على 2,000,000 جنيه مقابل 35% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/ostrich-land/', topic: 'investor', correct: 0,
    en: {
      prompt: "Who agreed to invest in Ostrich Land on the show?",
      options: ["Ahmed Tarek Khalil", "Ahmed El Sewedy", "Ayman Abbas", "Dina Ghabbour"],
      detail: "Ahmed Tarek Khalil agreed on air to invest EGP 9,000,000 for 45% of Ostrich Land.",
    },
    ar: {
      prompt: "من اتفق مع فريق أوستريتش لاند على الاستثمار في البرنامج؟",
      options: ["أحمد طارق خليل", "أحمد السويدي", "أيمن عباس", "دينا غبور"],
      detail: "اتفق فريق أوستريتش لاند مع أحمد طارق خليل في البرنامج على 9,000,000 جنيه مقابل 45% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/monsters-table/', topic: 'investor', correct: 0,
    en: {
      prompt: "Who agreed to invest in Monster's Table on the show?",
      options: ["Abdallah Sallam", "Ayman Abbas", "Mohamed Ismail Mansour", "Ahmed Tarek Khalil"],
      detail: "Abdallah Sallam agreed on air to invest EGP 3,000,000 for 30% of Monster's Table.",
    },
    ar: {
      prompt: "من اتفق مع فريق مونسترز تيبل على الاستثمار في البرنامج؟",
      options: ["عبد الله سلام", "أيمن عباس", "محمد إسماعيل منصور", "أحمد طارق خليل"],
      detail: "اتفق فريق مونسترز تيبل مع عبد الله سلام في البرنامج على 3,000,000 جنيه مقابل 30% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/runners-delivery/', topic: 'investor', correct: 3,
    en: {
      prompt: "Whose offer did Runners accept on air?",
      options: ["Ayman Abbas", "Mohamed Farouk", "Ahmed El Sewedy", "Abdallah Sallam"],
      detail: "Abdallah Sallam agreed on air to invest EGP 500,000 for 20% of Runners.",
    },
    ar: {
      prompt: "عرض أي مستثمر قبله فريق رانرز في البرنامج؟",
      options: ["أيمن عباس", "محمد فاروق", "أحمد السويدي", "عبد الله سلام"],
      detail: "اتفق فريق رانرز مع عبد الله سلام في البرنامج على 500,000 جنيه مقابل 20% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/havana-socks/', topic: 'investor', correct: 0,
    en: {
      prompt: "Whose offer did HAVANA accept on air?",
      options: ["Ayman Abbas", "Ahmed El Sewedy", "Mohamed Ismail Mansour", "Mohamed Farouk"],
      detail: "Ayman Abbas agreed on air to invest EGP 5,000,000 for 25% of HAVANA.",
    },
    ar: {
      prompt: "عرض أي مستثمر قبله فريق هافانا في البرنامج؟",
      options: ["أيمن عباس", "أحمد السويدي", "محمد إسماعيل منصور", "محمد فاروق"],
      detail: "اتفق فريق هافانا مع أيمن عباس في البرنامج على 5,000,000 جنيه مقابل 25% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/bouga/', topic: 'investor', correct: 0,
    en: {
      prompt: "Whose offer did Bouga accept on air?",
      options: ["Mohamed Farouk", "Dina Ghabbour", "Mohamed Ismail Mansour", "Abdallah Sallam"],
      detail: "Mohamed Farouk agreed on air to invest EGP 500,000 for 15% of Bouga.",
    },
    ar: {
      prompt: "عرض أي مستثمر قبله فريق بوجا في البرنامج؟",
      options: ["محمد فاروق", "دينا غبور", "محمد إسماعيل منصور", "عبد الله سلام"],
      detail: "اتفق فريق بوجا مع محمد فاروق في البرنامج على 500,000 جنيه مقابل 15% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/hawk/', topic: 'investor', correct: 1,
    en: {
      prompt: "Whose offer did Hawk accept on air?",
      options: ["Abdallah Sallam", "Ahmed Tarek Khalil", "Mohamed Farouk", "Ayman Abbas"],
      detail: "Ahmed Tarek Khalil agreed on air to invest EGP 15,000,000 for 50% of Hawk.",
    },
    ar: {
      prompt: "عرض أي مستثمر قبله فريق هوك في البرنامج؟",
      options: ["عبد الله سلام", "أحمد طارق خليل", "محمد فاروق", "أيمن عباس"],
      detail: "اتفق فريق هوك مع أحمد طارق خليل في البرنامج على 15,000,000 جنيه مقابل 50% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/asfoura/', topic: 'deal', correct: 2,
    en: {
      prompt: "What stake was agreed on air for EGP 2,500,000 in Asfoura?",
      options: ["45%", "15%", "30%", "60%"],
      detail: "The agreement in Season 1, Episode 11 put the investors’ combined stake at 30% for EGP 2,500,000.",
    },
    ar: {
      prompt: "ما الحصة المتفق عليها في البرنامج مقابل 2,500,000 جنيه في عصفورة؟",
      options: ["45%", "15%", "30%", "60%"],
      detail: "نصّ الاتفاق في الحلقة 11 من الموسم 1 على حصة إجمالية قدرها 30% مقابل 2,500,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/blooms-egypt/', topic: 'deal', correct: 3,
    en: {
      prompt: "How much did the sharks agree to put into Blooms Egypt for 50%?",
      options: ["EGP 6,000,000", "EGP 18,000,000", "EGP 10,000,000", "EGP 8,000,000"],
      detail: "The agreement in Season 2, Episode 1 put the investors’ combined stake at 50% for EGP 8,000,000.",
    },
    ar: {
      prompt: "على أي مبلغ اتفق المستثمرون مع فريق بلومز إيجيبت مقابل 50%؟",
      options: ["6,000,000 جنيه", "18,000,000 جنيه", "10,000,000 جنيه", "8,000,000 جنيه"],
      detail: "نصّ الاتفاق في الحلقة 1 من الموسم 2 على حصة إجمالية قدرها 50% مقابل 8,000,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/simplex/', topic: 'deal', correct: 3,
    en: {
      prompt: "The Simplex deal was worth EGP 50,000,000 on air. What stake did the two sides agree on?",
      options: ["10%", "25%", "30%", "27.5%"],
      detail: "The agreement in Season 2, Episode 5 put the investors’ combined stake at 27.5% for EGP 50,000,000.",
    },
    ar: {
      prompt: "بلغ اتفاق سيمبلكس في البرنامج 50,000,000 جنيه. كم بلغت حصة المستثمرين؟",
      options: ["10%", "25%", "30%", "27.5%"],
      detail: "نصّ الاتفاق في الحلقة 5 من الموسم 2 على حصة إجمالية قدرها 27.5% مقابل 50,000,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/agricash/', topic: 'deal', correct: 1,
    en: {
      prompt: "What stake was agreed on air for EGP 15,000,000 in Agri Cash?",
      options: ["45%", "40%", "51%", "20%"],
      detail: "The agreement in Season 2, Episode 8 put the investors’ combined stake at 40% for EGP 15,000,000.",
    },
    ar: {
      prompt: "ما الحصة المتفق عليها في البرنامج مقابل 15,000,000 جنيه في أجري كاش؟",
      options: ["45%", "40%", "51%", "20%"],
      detail: "نصّ الاتفاق في الحلقة 8 من الموسم 2 على حصة إجمالية قدرها 40% مقابل 15,000,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/the-maker/', topic: 'deal', correct: 0,
    en: {
      prompt: "What investment did The Maker agree to on air for 35%?",
      options: ["EGP 25,000,000", "EGP 40,000,000", "EGP 15,000,000", "EGP 10,000,000"],
      detail: "The agreement in Season 2, Episode 18 put the investor’s stake at 35% for EGP 25,000,000.",
    },
    ar: {
      prompt: "على أي مبلغ اتفق فريق ذا ميكر مقابل 35%؟",
      options: ["25,000,000 جنيه", "40,000,000 جنيه", "15,000,000 جنيه", "10,000,000 جنيه"],
      detail: "نصّ الاتفاق في الحلقة 18 من الموسم 2 على حصة إجمالية قدرها 35% مقابل 25,000,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/the-box/', topic: 'deal', correct: 1,
    en: {
      prompt: "The The Box deal was worth EGP 1,000,000 on air. What stake did the two sides agree on?",
      options: ["25%", "35%", "15%", "30%"],
      detail: "The agreement in Season 2, Episode 19 put the investors’ combined stake at 35% for EGP 1,000,000.",
    },
    ar: {
      prompt: "بلغ اتفاق البوكس في البرنامج 1,000,000 جنيه. كم بلغت حصة المستثمرين؟",
      options: ["25%", "35%", "15%", "30%"],
      detail: "نصّ الاتفاق في الحلقة 19 من الموسم 2 على حصة إجمالية قدرها 35% مقابل 1,000,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/target-egypt/', topic: 'deal', correct: 1,
    en: {
      prompt: "What stake was agreed on air for EGP 8,500,000 in Targetech?",
      options: ["45%", "50%", "10%", "25%"],
      detail: "The agreement in Season 3, Episode 6 put the investors’ combined stake at 50% for EGP 8,500,000.",
    },
    ar: {
      prompt: "ما الحصة المتفق عليها في البرنامج مقابل 8,500,000 جنيه في تارجتيك؟",
      options: ["45%", "50%", "10%", "25%"],
      detail: "نصّ الاتفاق في الحلقة 6 من الموسم 3 على حصة إجمالية قدرها 50% مقابل 8,500,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/roufys/', topic: 'deal', correct: 3,
    en: {
      prompt: "How much did the sharks agree to put into Roufy's for 50%?",
      options: ["EGP 8,000,000", "EGP 20,000,000", "EGP 15,000,000", "EGP 14,000,000"],
      detail: "The agreement in Season 3, Episode 15 put the investors’ combined stake at 50% for EGP 14,000,000.",
    },
    ar: {
      prompt: "على أي مبلغ اتفق المستثمرون مع فريق روفيز مقابل 50%؟",
      options: ["8,000,000 جنيه", "20,000,000 جنيه", "15,000,000 جنيه", "14,000,000 جنيه"],
      detail: "نصّ الاتفاق في الحلقة 15 من الموسم 3 على حصة إجمالية قدرها 50% مقابل 14,000,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/basq/', topic: 'deal', correct: 3,
    en: {
      prompt: "The BASQ deal was worth EGP 3,000,000 on air. What stake did the two sides agree on?",
      options: ["15%", "50%", "10%", "25%"],
      detail: "The agreement in Season 3, Episode 20 put the investors’ combined stake at 25% for EGP 3,000,000.",
    },
    ar: {
      prompt: "بلغ اتفاق باسك في البرنامج 3,000,000 جنيه. كم بلغت حصة المستثمرين؟",
      options: ["15%", "50%", "10%", "25%"],
      detail: "نصّ الاتفاق في الحلقة 20 من الموسم 3 على حصة إجمالية قدرها 25% مقابل 3,000,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/sphinx-safety/', topic: 'deal', correct: 0,
    en: {
      prompt: "What stake was agreed on air for EGP 10,000,000 in Sphinx?",
      options: ["35%", "15%", "20%", "40%"],
      detail: "The agreement in Season 4, Episode 15 put the investors’ combined stake at 35% for EGP 10,000,000.",
    },
    ar: {
      prompt: "ما الحصة المتفق عليها في البرنامج مقابل 10,000,000 جنيه في سفنكس؟",
      options: ["35%", "15%", "20%", "40%"],
      detail: "نصّ الاتفاق في الحلقة 15 من الموسم 4 على حصة إجمالية قدرها 35% مقابل 10,000,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/go-fresh/', topic: 'deal', correct: 3,
    en: {
      prompt: "How much was offered for 15% in the Go Fresh agreement?",
      options: ["EGP 2,000,000", "EGP 1,500,000", "EGP 700,000", "EGP 1,000,000"],
      detail: "The agreement in Season 5, Episode 6 put the investor’s stake at 15% for EGP 1,000,000.",
    },
    ar: {
      prompt: "على أي مبلغ اتفق فريق جو فريش مقابل 15%؟",
      options: ["2,000,000 جنيه", "1,500,000 جنيه", "700,000 جنيه", "1,000,000 جنيه"],
      detail: "نصّ الاتفاق في الحلقة 6 من الموسم 5 على حصة إجمالية قدرها 15% مقابل 1,000,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/santi-peccatori/', topic: 'deal', correct: 2,
    en: {
      prompt: "The Santi Peccatori deal was worth EGP 10,000,000 on air. What stake did the two sides agree on?",
      options: ["45%", "50%", "40%", "15%"],
      detail: "The agreement in Season 5, Episode 10 put the investors’ combined stake at 40% for EGP 10,000,000.",
    },
    ar: {
      prompt: "بلغ اتفاق سانتي بيكاتوري في البرنامج 10,000,000 جنيه. كم بلغت حصة المستثمرين؟",
      options: ["45%", "50%", "40%", "15%"],
      detail: "نصّ الاتفاق في الحلقة 10 من الموسم 5 على حصة إجمالية قدرها 40% مقابل 10,000,000 جنيه.",
    },
  },
  {
    level: 'medium', source: '/y-studio/', topic: 'ask', correct: 2,
    en: {
      prompt: "How much did Y Studios initially ask for in exchange for 10%?",
      options: ["EGP 2,500,000", "EGP 700,000", "EGP 1,500,000", "EGP 2,000,000"],
      detail: "Y Studios opened with a request for EGP 1,500,000 for 10%. The on-air agreement was for 15%.",
    },
    ar: {
      prompt: "كم طلب فريق واي ستوديوز في البداية مقابل 10% من الشركة؟",
      options: ["2,500,000 جنيه", "700,000 جنيه", "1,500,000 جنيه", "2,000,000 جنيه"],
      detail: "بدأ فريق واي ستوديوز بطلب 1,500,000 جنيه مقابل 10% من الشركة. واتفق الطرفان على الهواء على حصة قدرها 15%.",
    },
  },
  {
    level: 'medium', source: '/tap-tag/', topic: 'ask', correct: 0,
    en: {
      prompt: "Tap Tag asked for EGP 370,000. What stake did the team offer at the start?",
      options: ["15%", "25%", "30%", "10%"],
      detail: "Tap Tag opened with a request for EGP 370,000 for 15%.",
    },
    ar: {
      prompt: "ما الحصة التي عرضها فريق تاب تاج في البداية مقابل 370,000 جنيه؟",
      options: ["15%", "25%", "30%", "10%"],
      detail: "بدأ فريق تاب تاج بطلب 370,000 جنيه مقابل 15% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/sporty-pro/', topic: 'ask', correct: 0,
    en: {
      prompt: "How much did Sporty Pro initially ask for in exchange for 7.5%?",
      options: ["EGP 3,500,000", "EGP 2,500,000", "EGP 4,000,000", "EGP 2,000,000"],
      detail: "Sporty Pro opened with a request for EGP 3,500,000 for 7.5%. The on-air agreement was for 40%.",
    },
    ar: {
      prompt: "كم طلب فريق سبورتي برو في البداية مقابل 7.5% من الشركة؟",
      options: ["3,500,000 جنيه", "2,500,000 جنيه", "4,000,000 جنيه", "2,000,000 جنيه"],
      detail: "بدأ فريق سبورتي برو بطلب 3,500,000 جنيه مقابل 7.5% من الشركة. واتفق الطرفان على الهواء على حصة قدرها 40%.",
    },
  },
  {
    level: 'medium', source: '/zee-shoes/', topic: 'ask', correct: 0,
    en: {
      prompt: "How much did ZEE initially ask for in exchange for 15%?",
      options: ["EGP 15,000,000", "EGP 30,000,000", "EGP 18,000,000", "EGP 12,000,000"],
      detail: "ZEE opened with a request for EGP 15,000,000 for 15%. The on-air agreement was for 25%.",
    },
    ar: {
      prompt: "كم طلب فريق زي في البداية مقابل 15% من الشركة؟",
      options: ["15,000,000 جنيه", "30,000,000 جنيه", "18,000,000 جنيه", "12,000,000 جنيه"],
      detail: "بدأ فريق زي بطلب 15,000,000 جنيه مقابل 15% من الشركة. واتفق الطرفان على الهواء على حصة قدرها 25%.",
    },
  },
  {
    level: 'medium', source: '/fit-and-fresh/', topic: 'ask', correct: 2,
    en: {
      prompt: "Fit & Fresh asked for EGP 10,000,000. What stake did the team offer at the start?",
      options: ["5%", "30%", "10%", "25%"],
      detail: "Fit & Fresh opened with a request for EGP 10,000,000 for 10%. The on-air agreement was for 35%.",
    },
    ar: {
      prompt: "ما الحصة التي عرضها فريق فيت آند فريش في البداية مقابل 10,000,000 جنيه؟",
      options: ["5%", "30%", "10%", "25%"],
      detail: "بدأ فريق فيت آند فريش بطلب 10,000,000 جنيه مقابل 10% من الشركة. واتفق الطرفان على الهواء على حصة قدرها 35%.",
    },
  },
  {
    level: 'medium', source: '/zink/', topic: 'ask', correct: 3,
    en: {
      prompt: "How much did ZINK initially ask for in exchange for 20%?",
      options: ["EGP 10,000,000", "EGP 7,000,000", "EGP 3,000,000", "EGP 5,000,000"],
      detail: "ZINK opened with a request for EGP 5,000,000 for 20%. The on-air agreement was for 50%.",
    },
    ar: {
      prompt: "كم طلب فريق زينك في البداية مقابل 20% من الشركة؟",
      options: ["10,000,000 جنيه", "7,000,000 جنيه", "3,000,000 جنيه", "5,000,000 جنيه"],
      detail: "بدأ فريق زينك بطلب 5,000,000 جنيه مقابل 20% من الشركة. واتفق الطرفان على الهواء على حصة قدرها 50%.",
    },
  },
  {
    level: 'medium', source: '/whip-up/', topic: 'ask', correct: 2,
    en: {
      prompt: "How much did Whip Up initially ask for in exchange for 20%?",
      options: ["EGP 15,000,000", "EGP 30,000,000", "EGP 25,000,000", "EGP 20,000,000"],
      detail: "Whip Up opened with a request for EGP 25,000,000 for 20%. The on-air agreement was for 35%.",
    },
    ar: {
      prompt: "كم طلب فريق ويب أب في البداية مقابل 20% من الشركة؟",
      options: ["15,000,000 جنيه", "30,000,000 جنيه", "25,000,000 جنيه", "20,000,000 جنيه"],
      detail: "بدأ فريق ويب أب بطلب 25,000,000 جنيه مقابل 20% من الشركة. واتفق الطرفان على الهواء على حصة قدرها 35%.",
    },
  },
  {
    level: 'medium', source: '/health-tag/', topic: 'ask', correct: 1,
    en: {
      prompt: "HealthTag asked for EGP 20,000,000. What stake did the team offer at the start?",
      options: ["10%", "15%", "30%", "20%"],
      detail: "HealthTag opened with a request for EGP 20,000,000 for 15%. The on-air agreement was for 60%.",
    },
    ar: {
      prompt: "ما الحصة التي عرضها فريق هيلث تاج في البداية مقابل 20,000,000 جنيه؟",
      options: ["10%", "15%", "30%", "20%"],
      detail: "بدأ فريق هيلث تاج بطلب 20,000,000 جنيه مقابل 15% من الشركة. واتفق الطرفان على الهواء على حصة قدرها 60%.",
    },
  },
  {
    level: 'medium', source: '/nno-home/', topic: 'ask', correct: 3,
    en: {
      prompt: "How much did NNO Home initially ask for in exchange for 25%?",
      options: ["EGP 1,500,000", "EGP 800,000", "EGP 4,000,000", "EGP 2,000,000"],
      detail: "NNO Home opened with a request for EGP 2,000,000 for 25%.",
    },
    ar: {
      prompt: "كم طلب فريق إن إن أو هوم في البداية مقابل 25% من الشركة؟",
      options: ["1,500,000 جنيه", "800,000 جنيه", "4,000,000 جنيه", "2,000,000 جنيه"],
      detail: "بدأ فريق إن إن أو هوم بطلب 2,000,000 جنيه مقابل 25% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/re-blocks/', topic: 'ask', correct: 3,
    en: {
      prompt: "How much did Re-Blocks initially ask for in exchange for 10%?",
      options: ["EGP 900,000", "EGP 2,000,000", "EGP 500,000", "EGP 1,000,000"],
      detail: "Re-Blocks opened with a request for EGP 1,000,000 for 10%.",
    },
    ar: {
      prompt: "كم طلب فريق ري بلوكس في البداية مقابل 10% من الشركة؟",
      options: ["900,000 جنيه", "2,000,000 جنيه", "500,000 جنيه", "1,000,000 جنيه"],
      detail: "بدأ فريق ري بلوكس بطلب 1,000,000 جنيه مقابل 10% من الشركة.",
    },
  },
  {
    level: 'medium', source: '/solar-sector/', topic: 'ask', correct: 0,
    en: {
      prompt: "SolarSector asked for EGP 1,000,000. What stake did the team offer at the start?",
      options: ["10%", "35%", "30%", "5%"],
      detail: "SolarSector opened with a request for EGP 1,000,000 for 10%. The on-air agreement was for 51%.",
    },
    ar: {
      prompt: "ما الحصة التي عرضها فريق سولار سيكتور في البداية مقابل 1,000,000 جنيه؟",
      options: ["10%", "35%", "30%", "5%"],
      detail: "بدأ فريق سولار سيكتور بطلب 1,000,000 جنيه مقابل 10% من الشركة. واتفق الطرفان على الهواء على حصة قدرها 51%.",
    },
  },
  {
    level: 'medium', source: '/makkook-ai/', topic: 'ask', correct: 3,
    en: {
      prompt: "How much did Makkook AI initially ask for in exchange for 5%?",
      options: ["EGP 30,000,000", "EGP 75,000,000", "EGP 15,000,000", "EGP 35,000,000"],
      detail: "Makkook AI opened with a request for EGP 35,000,000 for 5%. The on-air agreement was for 7%. That excludes the separate advisory shares.",
    },
    ar: {
      prompt: "كم طلب فريق مكوك للذكاء الاصطناعي في البداية مقابل 5% من الشركة؟",
      options: ["30,000,000 جنيه", "75,000,000 جنيه", "15,000,000 جنيه", "35,000,000 جنيه"],
      detail: "بدأ فريق مكوك للذكاء الاصطناعي بطلب 35,000,000 جنيه مقابل 5% من الشركة. واتفق الطرفان على الهواء على حصة قدرها 7%. ولا تشمل هذه النسبة أسهم الاستشارات الإضافية.",
    },
  },
  {
    level: 'medium', source: '/stepinside/', topic: 'founder', correct: 1,
    en: {
      prompt: "Who is listed as a founder of StepInside?",
      options: ["Abanoub Ramzy", "Hossam Sami", "Yasmin Mowafy", "Lilian Ghobrial"],
      detail: "Hossam Sami is a founder of StepInside, featured in Season 1, Episode 1.",
    },
    ar: {
      prompt: "من أسّس مشروع ستيب إنسايد؟",
      options: ["أبانوب رمزي", "حسام سامي", "ياسمين موافي", "ليليان غبريال"],
      detail: "ظهر مشروع ستيب إنسايد في الحلقة 1 من الموسم 1، ومن مؤسسيه حسام سامي.",
    },
  },
  {
    level: 'medium', source: '/chefs-house/', topic: 'founder', correct: 2,
    en: {
      prompt: "Which business did Mostafa Wahdan help start?",
      options: ["StepInside", "Raseedi", "Chef's House", "Think Tree"],
      detail: "Mostafa Wahdan is a founder of Chef's House, featured in Season 1, Episode 10.",
    },
    ar: {
      prompt: "أي مشروع شارك مصطفى وهدان في تأسيسه؟",
      options: ["ستيب إنسايد", "رصيدي", "شيفس هاوس", "ثينك تري"],
      detail: "ظهر مشروع شيفس هاوس في الحلقة 10 من الموسم 1، ومن مؤسسيه مصطفى وهدان.",
    },
  },
  {
    level: 'medium', source: '/fool-tank/', topic: 'founder', correct: 1,
    en: {
      prompt: "Who is listed as a founder of Fool Tank?",
      options: ["Ahmed Attallah", "Hoda Hosny", "Yasmin Mowafy", "Tamer El-Kharrat"],
      detail: "Hoda Hosny is a founder of Fool Tank, featured in Season 2, Episode 3.",
    },
    ar: {
      prompt: "من أسّس مشروع فول تانك؟",
      options: ["أحمد عطا الله", "هدى حسني", "ياسمين موافي", "تامر الخراط"],
      detail: "ظهر مشروع فول تانك في الحلقة 3 من الموسم 2، ومن مؤسسيه هدى حسني.",
    },
  },
  {
    level: 'medium', source: '/abgad/', topic: 'founder', correct: 3,
    en: {
      prompt: "Which business did Yasmin Mowafy help start?",
      options: ["AgriKemet", "StepInside", "Gabri's Wear", "Abgad"],
      detail: "Yasmin Mowafy is a founder of Abgad, featured in Season 2, Episode 12.",
    },
    ar: {
      prompt: "أي مشروع شاركت ياسمين موافي في تأسيسه؟",
      options: ["أجري كيميت", "ستيب إنسايد", "جابريز وير", "أبجد"],
      detail: "ظهر مشروع أبجد في الحلقة 12 من الموسم 2، ومن مؤسسيه ياسمين موافي.",
    },
  },
  {
    level: 'medium', source: '/agrikemet/', topic: 'founder', correct: 1,
    en: {
      prompt: "Who is listed as a founder of AgriKemet?",
      options: ["Mostafa Wahdan", "Nourhan Massoud", "Tamer El-Kharrat", "Yasmin Mowafy"],
      detail: "Nourhan Massoud is a founder of AgriKemet, featured in Season 2, Episode 14.",
    },
    ar: {
      prompt: "من أسّس مشروع أجري كيميت؟",
      options: ["مصطفى وهدان", "نورهان مسعود", "تامر الخراط", "ياسمين موافي"],
      detail: "ظهر مشروع أجري كيميت في الحلقة 14 من الموسم 2، ومن مؤسسيه نورهان مسعود.",
    },
  },
  {
    level: 'medium', source: '/gelato-on-the-wheel/', topic: 'founder', correct: 0,
    en: {
      prompt: "Which business did Ahmed Hafez help start?",
      options: ["Gelato on Wheelz", "Chef's House", "CIPPO", "AgriKemet"],
      detail: "Ahmed Hafez is a founder of Gelato on Wheelz, featured in Season 2, Episode 18.",
    },
    ar: {
      prompt: "أي مشروع شارك أحمد حافظ في تأسيسه؟",
      options: ["جيلاتو أون ذا ويل", "شيفس هاوس", "سيبو", "أجري كيميت"],
      detail: "ظهر مشروع جيلاتو أون ذا ويل في الحلقة 18 من الموسم 2، ومن مؤسسيه أحمد حافظ.",
    },
  },
  {
    level: 'medium', source: '/cippo/', topic: 'founder', correct: 2,
    en: {
      prompt: "Who is listed as a founder of CIPPO?",
      options: ["Ahmed Kadah", "Abanoub Ramzy", "Tamer El-Kharrat", "Mostafa Wahdan"],
      detail: "Tamer El-Kharrat is a founder of CIPPO, featured in Season 3, Episode 8.",
    },
    ar: {
      prompt: "من أسّس مشروع سيبو؟",
      options: ["أحمد قداح", "أبانوب رمزي", "تامر الخراط", "مصطفى وهدان"],
      detail: "ظهر مشروع سيبو في الحلقة 8 من الموسم 3، ومن مؤسسيه تامر الخراط.",
    },
  },
  {
    level: 'medium', source: '/gabris-wear/', topic: 'founder', correct: 0,
    en: {
      prompt: "Which business did Lilian Ghobrial help start?",
      options: ["Gabri's Wear", "Gelato on Wheelz", "Raseedi", "StepInside"],
      detail: "Lilian Ghobrial is a founder of Gabri's Wear, featured in Season 3, Episode 12.",
    },
    ar: {
      prompt: "أي مشروع شاركت ليليان غبريال في تأسيسه؟",
      options: ["جابريز وير", "جيلاتو أون ذا ويل", "رصيدي", "ستيب إنسايد"],
      detail: "ظهر مشروع جابريز وير في الحلقة 12 من الموسم 3، ومن مؤسسيه ليليان غبريال.",
    },
  },
  {
    level: 'medium', source: '/raseedi/', topic: 'founder', correct: 1,
    en: {
      prompt: "Who is listed as a founder of Raseedi?",
      options: ["Ahmed Hafez", "Ahmed Attallah", "Hoda Hosny", "Mostafa Wahdan"],
      detail: "Ahmed Attallah is a founder of Raseedi, featured in Season 3, Episode 19.",
    },
    ar: {
      prompt: "من أسّس مشروع رصيدي؟",
      options: ["أحمد حافظ", "أحمد عطا الله", "هدى حسني", "مصطفى وهدان"],
      detail: "ظهر مشروع رصيدي في الحلقة 19 من الموسم 3، ومن مؤسسيه أحمد عطا الله.",
    },
  },
  {
    level: 'medium', source: '/tayar/', topic: 'founder', correct: 3,
    en: {
      prompt: "Which business did Abanoub Ramzy help start?",
      options: ["Raseedi", "AgriKemet", "Think Tree", "Tayar"],
      detail: "Abanoub Ramzy is a founder of Tayar, featured in Season 4, Episode 4.",
    },
    ar: {
      prompt: "أي مشروع شارك أبانوب رمزي في تأسيسه؟",
      options: ["رصيدي", "أجري كيميت", "ثينك تري", "طيار"],
      detail: "ظهر مشروع طيار في الحلقة 4 من الموسم 4، ومن مؤسسيه أبانوب رمزي.",
    },
  },
  {
    level: 'medium', source: '/think-tree/', topic: 'founder', correct: 0,
    en: {
      prompt: "Who is listed as a founder of Think Tree?",
      options: ["Ahmed El-Adly", "Hossam Sami", "Ahmed Hafez", "Tamer El-Kharrat"],
      detail: "Ahmed El-Adly is a founder of Think Tree, featured in Season 4, Episode 9.",
    },
    ar: {
      prompt: "من أسّس مشروع ثينك تري؟",
      options: ["أحمد العدلي", "حسام سامي", "أحمد حافظ", "تامر الخراط"],
      detail: "ظهر مشروع ثينك تري في الحلقة 9 من الموسم 4، ومن مؤسسيه أحمد العدلي.",
    },
  },
  {
    level: 'medium', source: '/lolo-kids/', topic: 'founder', correct: 2,
    en: {
      prompt: "Which business did Ahmed Kadah help start?",
      options: ["Abgad", "Fool Tank", "Lolo Kids", "AgriKemet"],
      detail: "Ahmed Kadah is a founder of Lolo Kids, featured in Season 5, Episode 4.",
    },
    ar: {
      prompt: "أي مشروع شارك أحمد قداح في تأسيسه؟",
      options: ["أبجد", "فول تانك", "لولو", "أجري كيميت"],
      detail: "ظهر مشروع لولو في الحلقة 4 من الموسم 5، ومن مؤسسيه أحمد قداح.",
    },
  },
  {
    level: 'medium', source: '/cut-x/', topic: 'show', correct: 2,
    en: {
      prompt: "Which season featured Cut X?",
      options: ["Season 4", "Season 5", "Season 1", "Season 2"],
      detail: "Cut X founders Ahmed Ashraf and Ali Abdallah appeared in Season 1, Episode 2.",
    },
    ar: {
      prompt: "في أي موسم ظهر مشروع كات إكس؟",
      options: ["الموسم 4", "الموسم 5", "الموسم 1", "الموسم 2"],
      detail: "ظهر أحمد أشرف وعلي عبد الله مؤسسا كات إكس في الحلقة 2 من الموسم 1.",
    },
  },
  {
    level: 'medium', source: '/akoub/', topic: 'show', correct: 1,
    en: {
      prompt: "Which of these teams pitched in Season 1?",
      options: ["BECOM", "Akoub", "Zonta", "Venduo"],
      detail: "Akoub’s agricultural drone pitch was in the second episode of Season 1.",
    },
    ar: {
      prompt: "أي من هذه المشاريع ظهر في الموسم 1؟",
      options: ["بيكوم", "عكوب", "زونتا", "فاندو"],
      detail: "عرض فريق عكوب استخدام الطائرات المسيّرة في الزراعة في الحلقة الثانية من الموسم الأول.",
    },
  },
  {
    level: 'medium', source: '/crazy-tuna/', topic: 'show', correct: 1,
    en: {
      prompt: "Which season featured Crazy Tuna?",
      options: ["Season 4", "Season 2", "Season 5", "Season 1"],
      detail: "Crazy Tuna’s online tuna business appeared in the Season 2 opener.",
    },
    ar: {
      prompt: "في أي موسم ظهر مشروع كريزي تونة؟",
      options: ["الموسم 4", "الموسم 2", "الموسم 5", "الموسم 1"],
      detail: "شهدت أولى حلقات الموسم الثاني عرض كريزي تونة لبيع التونة عبر الإنترنت.",
    },
  },
  {
    level: 'medium', source: '/piccup/', topic: 'show', correct: 1,
    en: {
      prompt: "Which of these teams pitched in Season 2?",
      options: ["Mini Melts", "Piccup", "Venduo", "Akoub"],
      detail: "In Season 2, Episode 16, Piccup offered families school transport by monthly subscription.",
    },
    ar: {
      prompt: "أي من هذه المشاريع ظهر في الموسم 2؟",
      options: ["ميني ميلتس", "بيكأب", "فاندو", "عكوب"],
      detail: "في الحلقة 16 من الموسم 2، عرض فريق بيكأب خدمة توصيل التلاميذ باشتراك شهري.",
    },
  },
  {
    level: 'medium', source: '/becom/', topic: 'show', correct: 3,
    en: {
      prompt: "Which season featured BECOM?",
      options: ["Season 3", "Season 1", "Season 4", "Season 2"],
      detail: "BECOM’s agricultural waste collection platform featured in Season 2, Episode 18.",
    },
    ar: {
      prompt: "في أي موسم ظهر مشروع بيكوم؟",
      options: ["الموسم 3", "الموسم 1", "الموسم 4", "الموسم 2"],
      detail: "ظهرت منصة بيكوم لتجميع المخلفات الزراعية في الحلقة 18 من الموسم 2.",
    },
  },
  {
    level: 'medium', source: '/minimelts/', topic: 'show', correct: 1,
    en: {
      prompt: "Which of these teams pitched in Season 3?",
      options: ["BECOM", "Mini Melts", "Crazy Tuna", "Kick"],
      detail: "The tiny beads of ice cream were part of the Mini Melts pitch in Season 3, Episode 5.",
    },
    ar: {
      prompt: "أي من هذه المشاريع ظهر في الموسم 3؟",
      options: ["بيكوم", "ميني ميلتس", "كريزي تونة", "كيك"],
      detail: "عرض فريق ميني ميلتس حبيبات الآيس كريم في الحلقة 5 من الموسم 3.",
    },
  },
  {
    level: 'medium', source: '/renile/', topic: 'show', correct: 0,
    en: {
      prompt: "Which season featured ReNile?",
      options: ["Season 3", "Season 2", "Season 5", "Season 1"],
      detail: "ReNile presented its smart farming systems in the eighth episode of Season 3.",
    },
    ar: {
      prompt: "في أي موسم ظهر مشروع رينايل؟",
      options: ["الموسم 3", "الموسم 2", "الموسم 5", "الموسم 1"],
      detail: "عرض فريق رينايل أنظمة الزراعة الذكية في الحلقة الثامنة من الموسم الثالث.",
    },
  },
  {
    level: 'medium', source: '/zonta/', topic: 'show', correct: 3,
    en: {
      prompt: "Which brand appeared in Episode 18 of Season 3?",
      options: ["Venduo", "BECOM", "Fino", "Zonta"],
      detail: "Zonta, known for sneakers with Arabic lettering, appeared in Season 3, Episode 18.",
    },
    ar: {
      prompt: "أي علامة ظهرت في الحلقة 18 من الموسم 3؟",
      options: ["فاندو", "بيكوم", "فينو", "زونتا"],
      detail: "ظهرت زونتا، التي تستخدم الحروف العربية في تصميم أحذيتها، في الحلقة 18 من الموسم 3.",
    },
  },
  {
    level: 'medium', source: '/fino/', topic: 'show', correct: 3,
    en: {
      prompt: "Which season featured Fino?",
      options: ["Season 1", "Season 5", "Season 3", "Season 4"],
      detail: "Fino’s sandwiches on freshly baked bread featured in Season 4, Episode 7.",
    },
    ar: {
      prompt: "في أي موسم ظهر مشروع فينو؟",
      options: ["الموسم 1", "الموسم 5", "الموسم 3", "الموسم 4"],
      detail: "قدّم فريق فينو سندوتشاته بخبز طازج في الحلقة 7 من الموسم 4.",
    },
  },
  {
    level: 'medium', source: '/kick-snacks/', topic: 'show', correct: 2,
    en: {
      prompt: "Which of these teams pitched in Season 4?",
      options: ["Mini Melts", "Zonta", "Kick", "Cut X"],
      detail: "The friends behind snack brand Kick appeared in Season 4, Episode 9.",
    },
    ar: {
      prompt: "أي من هذه المشاريع ظهر في الموسم 4؟",
      options: ["ميني ميلتس", "زونتا", "كيك", "كات إكس"],
      detail: "ظهر الأصدقاء مؤسسو كيك للوجبات الخفيفة في الحلقة 9 من الموسم 4.",
    },
  },
  {
    level: 'medium', source: '/gutty/', topic: 'show', correct: 2,
    en: {
      prompt: "Which season featured Gutty?",
      options: ["Season 3", "Season 4", "Season 5", "Season 1"],
      detail: "Gutty’s fast-food pitch aired in the third episode of Season 5.",
    },
    ar: {
      prompt: "في أي موسم ظهر مشروع جاتي؟",
      options: ["الموسم 3", "الموسم 4", "الموسم 5", "الموسم 1"],
      detail: "عُرض مشروع جاتي للوجبات السريعة في الحلقة الثالثة من الموسم الخامس.",
    },
  },
  {
    level: 'medium', source: '/venduo/', topic: 'show', correct: 0,
    en: {
      prompt: "Which of these teams pitched in Season 5?",
      options: ["Venduo", "Fino", "ReNile", "Piccup"],
      detail: "Venduo pitched its marketplace linking clothing brands to factories in Season 5, Episode 4.",
    },
    ar: {
      prompt: "أي من هذه المشاريع ظهر في الموسم 5؟",
      options: ["فاندو", "فينو", "رينايل", "بيكأب"],
      detail: "في الحلقة 4 من الموسم 5، عرض فريق فاندو منصته التي تربط علامات الملابس بالمصانع.",
    },
  },
];
