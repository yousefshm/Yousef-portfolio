# Visualization

Growth comparison. The reader picks n: 10, 100 or 1000.
For each function in the code, a bar shows its worst-case steps on a log scale,
with the exact number written on the bar and its class (O(1), O(log n), O(n), O(n²)).
Worst case: `items = list(range(n))`, the target `n` is missing, and there are no duplicates.

| n | first_item | binary_search | linear_search | has_duplicate |
|---|---|---|---|---|
| 10 | 1 | 4 | 10 | 45 |
| 100 | 1 | 7 | 100 | 4950 |
| 1000 | 1 | 10 | 1000 | 499500 |

Second part: step player for `binary_search` and `linear_search` side by side on the
same sorted list of 16 items, highlighting the checked item and the Python line,
so the reader sees one search halving the list while the other walks it.
Input: `list(range(1, 17))` and the target `13`. Binary search finds it in 4 steps, linear search in 13.
