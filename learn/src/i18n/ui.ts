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
    onThisPage: 'في هذه الصفحة', previous: 'الدرس السابق', next: 'الدرس التالي', ready: 'متاح', soon: 'قريباً',
    player: { play: 'تشغيل', pause: 'إيقاف مؤقت', back: 'خطوة للخلف', next: 'خطوة للأمام', reset: 'إعادة' },
    sections: { idea: 'الفكرة', how: 'كيف تعمل', viz: 'الرسم التفاعلي والكود', complexity: 'التعقيد', when: 'متى تستخدمها', quiz: 'اختبر نفسك', answer: 'أظهر الإجابة' },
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
    onThisPage: 'On this page', previous: 'Previous lesson', next: 'Next lesson', ready: 'Available', soon: 'Coming soon',
    player: { play: 'Play', pause: 'Pause', back: 'Step back', next: 'Step forward', reset: 'Reset' },
    sections: { idea: 'Idea', how: 'How it works', viz: 'Visualization and code', complexity: 'Complexity', when: 'When to use', quiz: 'Check yourself', answer: 'Show answer' },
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
    theme: 'Toggle theme',
    portfolio: 'Portfolio',
    skip: 'Skip to content',
  },
} as const;
