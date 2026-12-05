---
title: Bubble Sort
---

## In short

- Compares neighboring items and swaps them if they are in the wrong order.
- After each pass, the largest remaining item settles at the end.
- Stops early when a pass makes no swaps.
- Time: O(n²) average and worst, O(n) when the list is already sorted.
- Stable and easy to learn, but slow on large data.

## Idea

Compare each pair of neighbors and swap them if they are in the wrong order. After each pass, the largest remaining value settles at the end, like a bubble rising to the surface.

## Key terms

- **Stable sort:** keeps equal items in the same order they had before sorting.
- **Pass:** one walk through the unsorted part of the list.
- **Early exit:** stopping as soon as nothing is left to sort.
- **Time complexity:** how the number of steps grows as the data grows.

## How it works

1. Start at the beginning of the list.
2. Compare an item with the next one; swap if the first is larger.
3. Continue to the end of the unsorted part.
4. Repeat. A pass with no swaps means the list is sorted.

## Complexity

Best O(n) (already sorted, thanks to early exit), average and worst O(n²), extra space O(n) in this code because it copies the list, or O(1) when sorting the list itself. Stable.

## When to use

Learning, or tiny nearly-sorted lists. Not for large data; use the built-in sort.

## Common mistakes

- Comparing up to the last item, so `i + 1` goes past the end and raises `IndexError`.
- Not shrinking the scanned part after each pass, so settled items are compared again.
- Setting `swapped = False` once before all passes instead of at the start of each pass, which breaks the early exit.
- Using it in real projects instead of `sorted()` or `list.sort()`.

## Check yourself

- Why does the scanned part shrink each pass? The largest remaining item is already in place.
- What is `swapped` for? It stops the algorithm once the list is sorted.

## References

- [Sorting Techniques: Python documentation](https://docs.python.org/3/howto/sorting.html)
- [Bubble sort: Wikipedia](https://en.wikipedia.org/wiki/Bubble_sort)
