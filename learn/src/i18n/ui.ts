import type { Lang } from '../lib/parse';

export const LANGS: Lang[] = ['ar', 'en'];

export const ui = {
  ar: {
    dir: 'rtl',
    siteName: 'دروس يوسف',
    homeTitle: 'دروس علوم الحاسب وهندسة البيانات',
    homeIntro: 'أساسيات علوم الحاسب وهندسة البيانات: شرح وكود ورسوم تفاعلية خطوة بخطوة.',
    lessons: 'الدروس',
    allLessons: 'كل الدروس',
    comingSoon: 'محتوى هذا الدرس قيد الإعداد.',
    switchTo: 'English',
    home: {
      start: 'ابدأ التعلم', aboutButton: 'عن الموقع', aboutTitle: 'عن الموقع',
      about: [
        'بدأ هذا الموقع ملاحظاتٍ شخصية تفاعلية، ثم قررت أن أجعله منصة بسيطة لمشاركة المعرفة.',
        'يجمع كل درس بين الفكرة والكود ورسم يمشي خطوة بخطوة، حتى ترى ما تفعله الخوارزمية بدل أن تحفظه.',
      ],
    },
    tracks: 'المسارات', trackMap: 'خريطة المسار', preparing: 'قيد الإعداد', progress: 'الدروس المنشورة: {n} من {total}', menu: 'القائمة',
    levels: { beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدم' },
    onThisPage: 'في هذه الصفحة', previous: 'الدرس السابق', next: 'الدرس التالي', ready: 'متاح', soon: 'قريباً',
    player: { play: 'تشغيل', pause: 'إيقاف مؤقت', back: 'خطوة للخلف', next: 'خطوة للأمام', reset: 'إعادة' },
    sections: { summary: 'باختصار', terms: 'المصطلحات', mistakes: 'أخطاء شائعة', references: 'المراجع', idea: 'الفكرة', how: 'كيف تعمل', viz: 'الرسم التفاعلي والكود', complexity: 'التعقيد', when: 'متى تستخدمها', quiz: 'اختبر نفسك', answer: 'أظهر الإجابة' },
    etl: {
      raw: 'الصفوف الخام', clean: 'الصفوف النظيفة', table: 'جدول orders', rejected: 'المرفوضة', merged: 'المكررة المدمجة', loaded: 'المحمّلة', runs: 'مرات التحميل', empty: 'فارغ',
      note: 'الرسم يحاكي خطوات الكود في المتصفح، ولا يشغّل Python.', noscript: 'يحتاج الرسم التفاعلي إلى تفعيل JavaScript.',
      reasons: { 'missing city': 'المدينة مفقودة', 'invalid amount': 'المبلغ غير صالح' },
      states: { waiting: 'تنتظر', active: 'قيد المعالجة', kept: 'مقبولة', merged: 'مكررة', rejected: 'مرفوضة' },
      actions: {
        start: 'البيانات الخام لم تُقرأ بعد.', extract: 'استخرجنا الصفوف كما هي.', clean: 'نوحّد اسم المدينة في الطلب {id}.',
        reject: 'نرفض الطلب {id}: {reason}.', keep: 'الطلب {id} صالح، فنضيفه إلى الصفوف النظيفة.', merge: 'الطلب {id} موجود من قبل، فندمجه بالمفتاح نفسه.',
        load: 'نحمّل الطلب {id} إلى الجدول.', reload: 'نشغّل التحميل مرة ثانية: الطلب {id} يحل محل نفسه.', done: 'انتهينا. عدد صفوف الجدول بقي كما هو بعد التشغيل الثاني.',
      },
    },
    graph: {
      queue: 'طابور الأولوية', graphLabel: 'رسم بياني غير موجه بالأضلاع:', node: 'النقطة', distance: 'المسافة', previous: 'السابقة',
      current: 'النقطة الحالية', checking: 'قيد الفحص', updated: 'مسافة محدثة', finished: 'معتمدة', noscript: 'يحتاج الرسم التفاعلي إلى تفعيل JavaScript.',
      actions: {
        start: 'نبدأ من النقطة A: مسافتها 0 وبقية النقاط ما لا نهاية.', pop: 'نأخذ أقرب عنصر في الطابور: النقطة {node} بمسافة {value}.',
        stale: 'المسافة {value} للنقطة {node} قديمة، فنتجاهلها.', check: 'هل الوصول إلى {neighbor} عبر {node} بمسافة {value} أقصر؟',
        update: 'نعم، نحدّث مسافة {neighbor} إلى {value}.', push: 'نضيف {neighbor} إلى الطابور بمسافة {value}.',
        done: 'انتهينا. أقصر مسار إلى E: {path}',
      },
    },
    sort: {
      comparing: 'مقارنة', swapping: 'تبديل', sorted: 'في مكانه النهائي', comparisons: 'المقارنات', swaps: 'التبديلات',
      noscript: 'يحتاج الرسم التفاعلي إلى تفعيل JavaScript.',
      actions: {
        start: 'ننسخ القائمة قبل ترتيبها.', pass: 'تبدأ جولة جديدة.', compare: 'نقارن {a} و {b}.',
        swap: 'بدلنا العنصرين، فأصبحا {a} ثم {b}.', mark: 'نسجل أن تبديلاً حدث في هذه الجولة.',
        check: 'انتهت الجولة. هل حدث تبديل؟', stop: 'لم يحدث تبديل، فنتوقف مبكراً.', done: 'القائمة مرتبة.',
      },
    },
    bigO: {
      growthTitle: 'كيف يكبر العمل', pick: 'اختر حجم المدخلات', logNote: 'عدد الخطوات في أسوأ حالة. الأعمدة بمقياس لوغاريتمي حتى يظهر الفرق كله.',
      raceTitle: 'سباق البحث', target: 'الهدف', binary: 'البحث الثنائي', linear: 'البحث الخطي', steps: 'الخطوات',
      checking: 'قيد الفحص', excluded: 'خارج البحث', found: 'وُجد', noscript: 'يحتاج الرسم التفاعلي إلى تفعيل JavaScript.',
      actions: {
        start: 'نبحث عن {target} في قائمة مرتبة من {count} عنصراً. يأخذ كل بحث خطوة واحدة في كل مرة.',
        step: 'البحث الثنائي يفحص المنتصف {b}، والبحث الخطي يفحص {l}.',
        binaryDone: 'البحث الثنائي وجد {target}. البحث الخطي ما زال يفحص {l}.',
        done: 'وجد البحثان {target}. عدد خطوات البحث الثنائي: {b}، والبحث الخطي: {l}.',
      },
    },
    glossary: {
      title: 'المصطلحات', intro: 'كل المصطلحات الأساسية في الدروس المنشورة، بالعربية والإنجليزية، مع الدروس التي وردت فيها.',
      filter: 'ابحث عن مصطلح', usedIn: 'ورد في', none: 'لا يوجد مصطلح بهذا الاسم.',
    },
    interview: {
      title: 'التحضير للمقابلات', intro: 'مراجعة سريعة لكل درس منشور: الملخص وأسئلة اختبر نفسك. افتح الدرس حين تحتاج التفاصيل.',
      open: 'افتح الدرس', questions: 'أسئلة',
    },
    author: {
      title: 'عن الكاتب', role: 'مهندس بيانات ومحلل بيانات في الرياض.', certificates: 'الشهادات', inProgress: 'قيد التقدم', portfolio: 'الموقع الشخصي والسيرة الذاتية',
    },
    verify: {
      title: 'كيف نتحقق من الدقة',
      points: [
        'لكل درس اختبار يشغّل كود Python الحقيقي ويتحقق من النتائج المذكورة في الدرس.',
        'ونختبر الرسم التفاعلي أيضاً: يجب أن تصل خطواته إلى النتائج نفسها.',
        'تعمل كل الاختبارات تلقائياً قبل كل نشر، وأي نتيجة خاطئة توقف النشر.',
        'يذكر كل درس مراجعه وتاريخ آخر تحديث له.',
      ],
      source: 'الكود والاختبارات على GitHub',
    },
    meta: {
      minutes: (n: number) => (n === 1 ? 'دقيقة قراءة' : n === 2 ? 'دقيقتا قراءة' : n <= 10 ? `${n} دقائق قراءة` : `${n} دقيقة قراءة`),
      updated: 'آخر تحديث: {date}', prerequisites: 'المتطلبات السابقة',
    },
    source: 'الكود المصدري على GitHub',
    theme: 'تبديل المظهر',
    portfolio: 'الموقع الشخصي',
    skip: 'انتقل إلى المحتوى',
  },
  en: {
    dir: 'ltr',
    siteName: 'Yousef Learn',
    homeTitle: 'Computer Science and Data Engineering Lessons',
    homeIntro: 'Computer science and data engineering fundamentals: theory, code and step-by-step interactive visualizations.',
    lessons: 'Lessons',
    allLessons: 'All lessons',
    comingSoon: 'This lesson is being prepared.',
    switchTo: 'العربية',
    home: {
      start: 'Start learning', aboutButton: 'About', aboutTitle: 'About this site',
      about: [
        'This site started as my own interactive notes, and I decided to turn it into a simple platform for sharing knowledge.',
        'Each lesson pairs the idea and the code with a step-by-step visualization, so you can see what an algorithm does instead of memorizing it.',
      ],
    },
    tracks: 'Tracks', trackMap: 'Track map', preparing: 'In preparation', progress: 'Published lessons: {n} of {total}', menu: 'Menu',
    levels: { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' },
    onThisPage: 'On this page', previous: 'Previous lesson', next: 'Next lesson', ready: 'Available', soon: 'Coming soon',
    player: { play: 'Play', pause: 'Pause', back: 'Step back', next: 'Step forward', reset: 'Reset' },
    sections: { summary: 'In short', terms: 'Key terms', mistakes: 'Common mistakes', references: 'References', idea: 'Idea', how: 'How it works', viz: 'Visualization and code', complexity: 'Complexity', when: 'When to use', quiz: 'Check yourself', answer: 'Show answer' },
    etl: {
      raw: 'Raw rows', clean: 'Clean rows', table: 'orders table', rejected: 'Rejected', merged: 'Duplicates merged', loaded: 'Loaded', runs: 'Load runs', empty: 'Empty',
      note: 'The visualization mimics the steps of the code in your browser; it does not run Python.', noscript: 'The visualization needs JavaScript.',
      reasons: { 'missing city': 'missing city', 'invalid amount': 'invalid amount' },
      states: { waiting: 'Waiting', active: 'Processing', kept: 'Accepted', merged: 'Duplicate', rejected: 'Rejected' },
      actions: {
        start: 'The raw data has not been read yet.', extract: 'Rows extracted exactly as they are.', clean: 'Normalize the city name of order {id}.',
        reject: 'Reject order {id}: {reason}.', keep: 'Order {id} is valid, so add it to the clean rows.', merge: 'Order {id} is already there, so it merges under the same key.',
        load: 'Load order {id} into the table.', reload: 'Run the load a second time: order {id} replaces itself.', done: 'Done. The table has the same number of rows after the second run.',
      },
    },
    graph: {
      queue: 'Priority queue', graphLabel: 'Undirected graph with edges:', node: 'Node', distance: 'Distance', previous: 'Previous',
      current: 'Current node', checking: 'Checking', updated: 'Distance updated', finished: 'Finished', noscript: 'The visualization needs JavaScript.',
      actions: {
        start: 'Start at node A: its distance is 0, all others are infinity.', pop: 'Take the closest queue entry: node {node} at distance {value}.',
        stale: 'Distance {value} for node {node} is outdated, so skip it.', check: 'Is reaching {neighbor} through {node}, at {value}, shorter?',
        update: 'Yes, update the distance of {neighbor} to {value}.', push: 'Add {neighbor} to the queue with distance {value}.',
        done: 'Done. Shortest path to E: {path}',
      },
    },
    sort: {
      comparing: 'Comparing', swapping: 'Swapping', sorted: 'In final place', comparisons: 'Comparisons', swaps: 'Swaps',
      noscript: 'The visualization needs JavaScript.',
      actions: {
        start: 'Copy the list before sorting it.', pass: 'A new pass starts.', compare: 'Compare {a} and {b}.',
        swap: 'Swapped: now {a} then {b}.', mark: 'Remember that this pass made a swap.',
        check: 'The pass is over. Was there a swap?', stop: 'No swaps, so stop early.', done: 'The list is sorted.',
      },
    },
    bigO: {
      growthTitle: 'How the work grows', pick: 'Choose the input size', logNote: 'Worst-case steps. The bars use a log scale so the whole difference fits.',
      raceTitle: 'Search race', target: 'Target', binary: 'Binary search', linear: 'Linear search', steps: 'Steps',
      checking: 'Checking', excluded: 'Out of the search', found: 'Found', noscript: 'The visualization needs JavaScript.',
      actions: {
        start: 'Search for {target} in a sorted list of {count} items. Each search takes one step at a time.',
        step: 'Binary search checks the middle, {b}. Linear search checks {l}.',
        binaryDone: 'Binary search found {target}. Linear search is still checking {l}.',
        done: 'Both searches found {target}. Binary search took {b} steps, linear search took {l}.',
      },
    },
    glossary: {
      title: 'Glossary', intro: 'Every key term from the published lessons, in English and Arabic, with the lessons that use it.',
      filter: 'Search for a term', usedIn: 'Used in', none: 'No term matches that search.',
    },
    interview: {
      title: 'Interview prep', intro: 'A quick review of every published lesson: the summary and the check-yourself questions. Open the lesson when you need the details.',
      open: 'Open lesson', questions: 'Questions',
    },
    author: {
      title: 'About the author', role: 'Data engineer and data analyst in Riyadh.', certificates: 'Certificates', inProgress: 'In progress', portfolio: 'Portfolio and CV',
    },
    verify: {
      title: 'How accuracy is checked',
      points: [
        "Every lesson has a test that runs its real Python code and checks the results stated in the lesson.",
        'The visualizations are tested too: their steps must reach the same results.',
        'All tests run automatically before every deploy, and any wrong result stops the deploy.',
        'Every lesson lists its references and the date it was last updated.',
      ],
      source: 'Code and tests on GitHub',
    },
    meta: {
      minutes: (n: number) => `${n} min read`,
      updated: 'Last updated: {date}', prerequisites: 'Prerequisites',
    },
    source: 'Source code on GitHub',
    theme: 'Toggle theme',
    portfolio: 'Portfolio',
    skip: 'Skip to content',
  },
} as const;
