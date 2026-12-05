# Bubble Sort | الترتيب الفقاعي

## العربية
**الفكرة:** نقارن كل عنصرين متجاورين ونبدلهما إذا كان ترتيبهما خاطئاً. بعد كل جولة يستقر أكبر عنصر متبقٍ في نهاية القائمة، كأنه فقاعة صعدت إلى السطح.

**كيف تعمل:**
1. ابدأ من أول القائمة.
2. قارن العنصر بالذي بعده، وبدّلهما إذا كان الأول أكبر.
3. تابع حتى نهاية الجزء غير المرتب.
4. كرر الجولة. إذا مرت جولة بلا أي تبديل فالقائمة مرتبة.

**التعقيد:** أفضل حالة O(n) (قائمة مرتبة، بفضل التوقف المبكر)، المتوسطة والأسوأ O(n²)، الذاكرة الإضافية O(1). وهي خوارزمية مستقرة.

**متى تستخدمها:** للتعلم، أو للقوائم الصغيرة شبه المرتبة. لا تستخدمها للبيانات الكبيرة؛ استخدم دالة الترتيب المدمجة.

**اختبر نفسك:**
- لماذا يقصر الجزء الذي نفحصه بعد كل جولة؟ لأن أكبر عنصر متبقٍ استقر في مكانه.
- ما فائدة المتغير swapped؟ يوقف الخوارزمية حين تصبح القائمة مرتبة.

## English
**Idea:** Compare each pair of neighbors and swap them if they are in the wrong order. After each pass, the largest remaining value settles at the end, like a bubble rising to the surface.

**How it works:**
1. Start at the beginning of the list.
2. Compare an item with the next one; swap if the first is larger.
3. Continue to the end of the unsorted part.
4. Repeat. A pass with no swaps means the list is sorted.

**Complexity:** best O(n) (already sorted, thanks to early exit), average and worst O(n²), extra space O(1). Stable.

**When to use:** learning, or tiny nearly-sorted lists. Not for large data; use the built-in sort.

**Check yourself:**
- Why does the scanned part shrink each pass? The largest remaining item is already in place.
- What is `swapped` for? It stops the algorithm once the list is sorted.

## Code
```python
def bubble_sort(items):
    arr = list(items)
    for end in range(len(arr) - 1, 0, -1):
        swapped = False
        for i in range(end):
            if arr[i] > arr[i + 1]:
                arr[i], arr[i + 1] = arr[i + 1], arr[i]
                swapped = True
        if not swapped:
            break
    return arr
```

## Visualization
Bars. Colors for: comparing, swapping, sorted. Show comparison and swap counters.
Input `[5, 1, 4, 2, 8]` must give `[1, 2, 4, 5, 8]` with 9 comparisons and 4 swaps.
