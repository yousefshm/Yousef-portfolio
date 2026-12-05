# خطة النسخة الأولى

نفّذ مرحلة واحدة في كل مرة، وراجع النتيجة قبل الانتقال.

## 1. الهيكل
> Read CLAUDE.md and content/. Propose a plan and folder structure. Do not write code yet.

ثم:
> Build the skeleton: ar/en routing, layout, home page, lesson list, language switcher.

**جاهز عندما:** تعمل الصفحتان محلياً ويتغير الاتجاه مع اللغة.

## 2. الدرس الأول (القالب)
> Implement the lesson template using content/01-bubble-sort.md, with a reusable step player.

**جاهز عندما:** الرسم يتقدم ويرجع خطوة خطوة، والسطر المظلل يطابقه، ويعمل على الجوال.

## 3. النشر
> Add the GitHub Actions workflow for GitHub Pages with base path /learn. List what I must set manually.

**جاهز عندما:** يفتح yousef.click/learn. انشر بدرس واحد ولا تنتظر البقية.

## 4. Dijkstra
> Add content/02-dijkstra.md. Reuse the step player; add a graph view and a distance table.

## 5. ETL
> Add content/03-etl.md. Show rows moving through Extract, Transform, Load, with rejected rows and reasons.

## 6. المراجعة
> Audit: RTL layout, mobile, accessibility, hreflang, sitemap, structured data, broken links.

ثم أضف رابط /learn في موقعك الشخصي وأرسل خريطة الموقع إلى Search Console.

## لاحقاً
Binary Search ثم BFS ثم A* ثم Hash Table ثم Database Indexing ثم Data Modeling.
