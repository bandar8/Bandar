/* المصدر المركزي لمعرض المختبرات والألعاب التفاعلية. */
window.BANDAR_LAB_CATEGORIES = [
  { id: 'madar-chemistry', title: 'منصة مدار الكيمياء', description: 'منصة تعلم تفاعلية مستقلة تضم أربعة مقررات و83 درسًا ومختبرات وتحديات وشهادات' },
  { id: 'first-secondary', title: 'أول ثانوي', description: 'مختبرات ودروس كيمياء 1' },
  { id: 'second-secondary', title: 'ثاني ثانوي', description: 'مختبرات ودروس كيمياء 2' },
  { id: 'third-secondary', title: 'ثالث ثانوي', description: 'مختبرات ودروس كيمياء 3' },
  { id: 'games', title: 'ألعاب صفية', description: 'أنشطة مراجعة وتنافس جماعي' }
];

window.BANDAR_LAB_TOPICS = [
  { id: 'molecular', title: 'الجزيئات والروابط' },
  { id: 'matter', title: 'خواص المادة والتغيرات' },
  { id: 'elements', title: 'العناصر والتوزيع الإلكتروني' },
  { id: 'reactions', title: 'الأحماض والتفاعلات' },
  { id: 'mole', title: 'المول والكتلة المولية' },
  { id: 'electrochemistry', title: 'الكيمياء الكهربائية والتحليل الكهربائي' },
  { id: 'gas-laws', title: 'الغازات وقوانينها' },
  { id: 'games', title: 'ألعاب صفية' }
];

window.BANDAR_LABS = [
  {
    id: 'madar-chemistry',
    title: 'مدار الكيمياء',
    category: 'madar-chemistry',
    topics: [],
    description: 'منصة تعلم تفاعلية مستقلة: اقرأ الفكرة، صِل البطاقات، حل التحديات، وجرّب المختبرات الافتراضية',
    meta: '4 مقررات · 83 درسًا · منصة مستقلة ←',
    icon: 'orbit',
    preview: 'molecule',
    search: 'مدار الكيمياء منصة تعليمية مقررات دروس تحديات مختبرات شهادات'
  },
  {
    id: 'gas-laws',
    title: 'مختبر قوانين الغازات',
    category: 'second-secondary',
    topics: ['gas-laws'] ,
    description: 'استكشاف قوانين بويل وشارل وجاي-لوساك والقانون العام للغازات من خلال محاكاة تفاعلية ورسوم بيانية وتسجيل القراءات',
    meta: 'كيمياء 2-1 · الدرس 7-1 ←',
    icon: 'flask-conical',
    preview: 'bars',
    search: 'الغازات قوانين بويل شارل جاي لوساك القانون العام الضغط الحجم الحرارة'
  },
  {
    id: 'gas-laws-lesson-7-1',
    title: 'عرض درس قوانين الغازات',
    category: 'second-secondary',
    topics: ['gas-laws'],
    description: 'عرض تفاعلي موسع لقوانين بويل وشارل وجاي-لوساك والقانون العام مع محاكاة وحاسبة وتقويم وبطاقة خروج',
    meta: 'كيمياء 2 · الدرس 7-1 · عرض تفاعلي ←',
    icon: 'presentation',
    preview: 'bars',
    search: 'عرض درس قوانين الغازات بويل شارل جاي لوساك القانون العام الضغط الحجم الحرارة حاسبة تقويم'
  },
  {
    id: 'ionic-metals-review',
    title: 'المركبات الأيونية والفلزات',
    category: 'second-secondary',
    topics: ['molecular'] ,
    description: 'تكوين الأيونات والمركبات الأيونية، الشبكة البلورية، التسمية، الروابط الفلزية والسبائك',
    meta: 'كيمياء 2-1 · الفصل 3 ←',
    icon: 'layers-3',
    preview: 'periodic',
    search: 'الأيونات تكوين الأيونات الروابط الأيونية الشبكة البلورية التسمية الروابط الفلزية السبائك'
  },
  {
    id: 'covalent-bonds',
    title: 'مختبر الروابط التساهمية',
    category: 'third-secondary',
    topics: ['molecular'] ,
    description: 'تشارك الإلكترونات وتراكيب لويس والسالبية والقطبية وأشكال الجزيئات وفق VSEPR',
    meta: 'مختبر تفاعلي متقدم ←',
    icon: 'share-2',
    preview: 'molecule',
    search: 'تراكيب لويس أشكال الجزيئات السالبية القطبية VSEPR'
  },
  {
    id: 'metallic-bond',
    title: 'مختبر الرابطة الفلزية',
    category: 'second-secondary',
    topics: ['molecular'] ,
    description: 'نموذج بحر الإلكترونات وعلاقته بالتوصيل والطرق والسحب والصلادة والسبائك',
    meta: 'كيمياء 2-1 · الدرس 3-4 ←',
    icon: 'zap',
    preview: 'bars',
    search: 'بحر الإلكترونات التوصيل السبائك خواص الفلزات'
  },
  {
    id: 'daily-molecules',
    title: 'جزيئات من حياتنا اليومية',
    category: 'third-secondary',
    topics: ['molecular'] ,
    description: 'استكشاف نماذج ثلاثية الأبعاد لجزيئات ومركبات من الحياة اليومية مع التعرف إلى الذرات والروابط',
    meta: 'فتح الصفحة المستقلة ←',
    icon: 'atom',
    preview: 'molecule',
    search: 'نماذج ثلاثية الأبعاد مركبات الحياة اليومية'
  },
  {
    id: 'molecular-shapes',
    title: 'أشكال الجزيئات',
    category: 'third-secondary',
    topics: ['molecular'] ,
    description: 'تطبيق نموذج VSEPR لاستكشاف أشكال الجزيئات والتهجين وزوايا الروابط وأثر الأزواج غير الرابطة',
    meta: 'فتح الصفحة المستقلة ←',
    icon: 'atom',
    preview: 'molecule',
    search: 'أشكال الجزيئات التهجين زوايا الروابط'
  },
  {
    id: 'molecular-structures',
    title: 'التراكيب الجزيئية',
    category: 'third-secondary',
    topics: ['molecular'] ,
    description: 'التفريق بين الصيغة الجزيئية والبنائية ورسم تراكيب لويس وفهم الرنين والرابطة التساهمية التناسقية',
    meta: 'فتح الصفحة المستقلة ←',
    icon: 'share-2',
    preview: 'molecule',
    search: 'تراكيب لويس الرنين الروابط التساهمية التناسقية'
  },
  {
    id: 'mole-chemistry-1',
    title: 'عرض درس المول – كيمياء 1',
    category: 'first-secondary',
    topics: ['mole'],
    description: 'عرض تفاعلي موسع للفصل الخامس: قياس المادة، الكتلة والمول، ومولات المركبات مع أمثلة وتدريبات ومحاكاة واختبار قصير',
    meta: 'كيمياء 1 · الفصل 5 · عرض تفاعلي ←',
    icon: 'scale',
    preview: 'periodic',
    search: 'المول قياس المادة الكتلة المولية مولات المركبات عدد أفوجادرو كيمياء 1 أول ثانوي'
  },
  {
    id: 'atomic-structure',
    title: 'مختبر مكونات الذرة',
    category: 'first-secondary',
    topics: ['elements'] ,
    description: 'تطور نماذج الذرة وتجارب اكتشاف الإلكترون والنواة والبروتون والنيوترون',
    meta: 'كيمياء 1 · أول ثانوي ←',
    icon: 'atom',
    preview: 'periodic',
    search: 'مكونات الذرة كيمياء 1 أول ثانوي دالتون الإلكترون طومسون رذرفورد البروتون النيوترون'
  },
  {
    id: 'molecular',
    title: 'تدرج خواص العناصر',
    category: 'first-secondary',
    topics: ['elements'] ,
    description: 'استكشاف الاتجاهات الدورية ومقارنة خواص العناصر وطاقات التأين المتتالية',
    meta: 'فتح الصفحة المستقلة ←',
    icon: 'atom',
    preview: 'periodic',
    search: 'تدرج خواص العناصر الاتجاهات الدورية'
  },
  {
    id: 'elements',
    title: 'العناصر والمركبات والجدول الدوري',
    category: 'first-secondary',
    topics: ['elements'] ,
    description: 'تمييز العناصر والمركبات والمخاليط واستكشاف مواضع العناصر في الجدول الدوري',
    meta: 'فتح الصفحة المستقلة ←',
    icon: 'layers',
    preview: 'periodic',
    search: 'العناصر المركبات المخاليط المواد النقية الجدول الدوري خواص المركبات'
  },
  {
    id: 'lesson',
    title: 'مختبر التوزيع الإلكتروني',
    category: 'first-secondary',
    topics: ['elements'] ,
    description: 'تمثيل التوزيع الإلكتروني للعناصر بنموذج بور والترميز الإلكتروني ومخطط أوفباو وتمثيل لويس',
    meta: 'فتح الصفحة المستقلة ←',
    icon: 'book-open-check',
    preview: 'periodic',
    search: 'التوزيع الإلكتروني مستويات الطاقة العناصر'
  },
  {
    id: 'conductivity',
    title: 'خواص الأحماض والقواعد',
    category: 'second-secondary',
    topics: ['reactions'] ,
    description: 'تمييز الأحماض والقواعد واختبار الأدلة والتوصيل الكهربائي وتفاعلها مع الفلزات والكربونات',
    meta: 'فتح الصفحة المستقلة ←',
    icon: 'zap',
    preview: 'bars',
    search: 'الأحماض القواعد التوصيل الكهربائي'
  },
  {
    id: 'acid-ph',
    title: 'قوة الأحماض والقواعد والرقم الهيدروجيني',
    category: 'second-secondary',
    topics: ['reactions'] ,
    description: 'مقارنة قوة الأحماض والقواعد والرقم الهيدروجيني وثوابت التأين للأحماض والقواعد الضعيفة',
    meta: 'فتح الصفحة المستقلة ←',
    icon: 'flask-conical',
    preview: 'bars',
    search: 'قوة الأحماض القواعد الرقم الهيدروجيني pH'
  },
  {
    id: 'reaction-types',
    title: 'تصنيف التفاعلات الكيميائية',
    category: 'first-secondary',
    topics: ['reactions'] ,
    description: 'تصنيف الأنواع الخمسة للتفاعلات وكتابة صيغها واستخدام سلاسل النشاط للتنبؤ بالإحلال الأحادي',
    meta: 'فتح الصفحة المستقلة ←',
    icon: 'shuffle',
    preview: 'equation',
    search: 'أنواع التفاعلات الكيميائية تصنيفها'
  },
  {
    id: 'electrolysis-chemistry-3',
    title: 'مختبر التحليل الكهربائي – كيمياء 3',
    category: 'third-secondary',
    topics: ['electrochemistry'],
    description: 'سبورة تفاعلية للدرس 4-3 تستكشف التحليل الكهربائي للماء ومصهور كلوريد الصوديوم وماء البحر والألومنيوم وتنقية النحاس والطلاء بالكهرباء',
    meta: 'كيمياء 3 · الفصل 4 · الدرس 4-3 · عرض تفاعلي ←',
    icon: 'zap',
    preview: 'bars',
    search: 'التحليل الكهربائي كيمياء 3 الكيمياء الكهربائية خلية داون ماء البحر الألومنيوم تنقية النحاس الطلاء بالكهرباء'
  },
  {
    id: 'redox',
    title: 'الأكسدة والاختزال',
    category: 'third-secondary',
    topics: ['reactions'] ,
    description: 'تتبع انتقال الإلكترونات وحساب أعداد التأكسد وموازنة معادلات الأكسدة والاختزال',
    meta: 'فتح الصفحة المستقلة ←',
    icon: 'refresh-cw',
    preview: 'equation',
    search: 'الأكسدة الاختزال انتقال الإلكترونات أعداد التأكسد موازنة'
  },
  {
    id: 'reactions-equations',
    title: 'التفاعلات والمعادلات',
    category: 'first-secondary',
    topics: ['reactions'] ,
    description: 'التعرف على دلائل التغير الكيميائي وتمثيل التفاعلات بالمعادلات الكيميائية الموزونة',
    meta: 'فتح الصفحة المستقلة ←',
    icon: 'shuffle',
    preview: 'equation',
    search: 'التفاعلات المعادلات الكيميائية وزن المعادلات'
  },
  {
    id: 'matter-properties-changes-chemistry-1',
    title: 'المادة: الخواص والتغيرات',
    category: 'first-secondary',
    topics: ['matter'],
    description: 'عرض تفاعلي شامل لخواص المادة والتغيرات الفيزيائية والكيميائية والمخاليط والعناصر والمركبات مع أنشطة تصنيف ومطابقة واختبارات قصيرة',
    meta: 'كيمياء 1 · الفصل الثاني · عرض تفاعلي ←',
    icon: 'flask-conical',
    preview: 'bars',
    search: 'المادة خواص المادة التغيرات الفيزيائية التغيرات الكيميائية المخاليط العناصر المركبات حالات المادة قانون حفظ الكتلة أول ثانوي كيمياء 1'
  },
  {
    id: 'compound-struggle',
    title: 'صراع المركبات',
    category: 'games',
    topics: ['games'] ,
    description: 'مسابقة جماعية لمراجعة رموز العناصر والصيغ والمركبات والروابط الكيميائية',
    meta: 'فتح اللعبة ←',
    icon: 'trophy',
    preview: 'equation',
    search: 'مسابقة جماعية العناصر المركبات الروابط الكيميائية لعبة'
  },
  {
    id: 'tahsili-challenge',
    title: 'تحدي التحصيلي — كيمياء 1',
    category: 'games',
    topics: ['games'] ,
    description: 'مسابقة فرق في خمسة محاور: مقدمة الكيمياء، خواص المادة، تركيب الذرة، التفاعلات الكيميائية، والمول',
    meta: 'فتح اللعبة ←',
    icon: 'trophy',
    preview: 'equation',
    search: 'مسابقة فرق أسئلة تحصيلية كيمياء 1 خمسة محاور لعبة'
  },
  {
    id: 'chemistry-challenge',
    title: 'تحدي الكيمياء 1',
    category: 'games',
    topics: ['games'] ,
    description: 'مراجعة تنافسية في مقدمة الكيمياء وخواص المادة وتركيب الذرة والتفاعلات والموازنة والمول',
    meta: 'فتح اللعبة ←',
    icon: 'gamepad-2',
    preview: 'equation',
    search: 'مراجعة اختيار من متعدد صح وخطأ موازنة المعادلات لعبة'
  }
];
