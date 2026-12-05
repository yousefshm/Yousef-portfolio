# ETL Pipeline | خط أنابيب ETL

## العربية
**الفكرة:** نستخرج البيانات من مصدرها (Extract)، وننظفها ونحولها (Transform)، ثم نحملها إلى وجهة جاهزة للتحليل (Load). مثل المطبخ: تشتري المكونات، تغسلها وتجهزها، ثم تقدمها.

**كيف تعمل:**
1. الاستخراج: اقرأ البيانات الخام كما هي.
2. التحويل: وحّد الصيغ، حوّل الأنواع، وارفض الصفوف غير الصالحة مع ذكر السبب.
3. التحميل: اكتب النتيجة بطريقة تحتمل إعادة التشغيل دون تكرار (Idempotency).

**ETL مقابل ELT:** في ELT تُحمّل البيانات خاماً أولاً ثم تُحوّل داخل مستودع البيانات.

**متى تستخدمها:** حين تحتاج إلى تنظيف البيانات والتحقق منها قبل أن تصل إلى وجهتها، أو إخفاء البيانات الحساسة قبل تخزينها. لا تحتاج إليها إذا كان مستودع بياناتك قادراً على تخزين البيانات الخام وتحويلها بنفسه، وتريد الاحتفاظ بالأصل لإعادة معالجته لاحقاً؛ هنا يكون ELT أنسب.

**التعقيد:** هذا المثال خطي O(n) تقريباً، لكنه يحتفظ بالصفوف في الذاكرة. البيانات الكبيرة تُعالج على دفعات.

**اختبر نفسك:**
- لماذا لا نحذف الصفوف السيئة بصمت؟ لنعرف ما فُقد ولماذا.
- ماذا يحدث لو شغلنا الخط مرتين؟ يبقى عدد الصفوف نفسه بفضل المفتاح الأساسي.

## English
**Idea:** Extract data from its source, Transform it into clean and consistent data, then Load it somewhere ready for analysis. Like a kitchen: buy ingredients, wash and prepare them, then serve.

**How it works:**
1. Extract: read the raw data as it is.
2. Transform: normalize formats, cast types, reject invalid rows with a reason.
3. Load: write so that re-running creates no duplicates (idempotency).

**ETL vs ELT:** ELT loads raw data first and transforms it inside the warehouse.

**When to use:** when data must be cleaned and validated before it reaches its destination, or sensitive fields must be masked before storage. Prefer ELT when your warehouse can store raw data and transform it itself, and you want to keep the original for reprocessing later.

**Complexity:** this example is roughly linear, O(n), but keeps rows in memory. Large data is processed in batches.

**Check yourself:**
- Why not drop bad rows silently? So we know what was lost and why.
- What if the pipeline runs twice? The row count stays the same thanks to the primary key.

## Code
```python
import csv
import io
import sqlite3

RAW = """order_id,city,amount
1, riyadh ,120.50
2,JEDDAH,80
2,JEDDAH,80
3,dammam,abc
4,,50
"""

def extract(text):
    return list(csv.DictReader(io.StringIO(text)))

def transform(rows):
    clean, rejected = {}, []
    for row in rows:
        city = row["city"].strip().title()
        if not city:
            rejected.append((row, "missing city"))
            continue
        try:
            amount = float(row["amount"])
        except ValueError:
            rejected.append((row, "invalid amount"))
            continue
        order_id = int(row["order_id"])
        clean[order_id] = (order_id, city, amount)
    return list(clean.values()), rejected

def load(rows, conn):
    with conn:
        conn.execute(
            "CREATE TABLE IF NOT EXISTS orders "
            "(order_id INTEGER PRIMARY KEY, city TEXT, amount REAL)"
        )
        conn.executemany("INSERT OR REPLACE INTO orders VALUES (?, ?, ?)", rows)
```

## Visualization
Three columns (Extract, Transform, Load) with rows moving between them, plus a rejected list.
From the 5 raw rows: 2 loaded (orders 1 and 2), 1 duplicate merged, 2 rejected.
Running load twice must still leave 2 rows.
Note: browser visualization mimics the steps; it does not run Python.
