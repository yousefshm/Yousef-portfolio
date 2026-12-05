---
title: Bubble Sort
---

## Idea

Compare each pair of neighbors and swap them if they are in the wrong order. After each pass, the largest remaining value settles at the end, like a bubble rising to the surface.

## How it works

1. Start at the beginning of the list.
2. Compare an item with the next one; swap if the first is larger.
3. Continue to the end of the unsorted part.
4. Repeat. A pass with no swaps means the list is sorted.

## Complexity

Best O(n) (already sorted, thanks to early exit), average and worst O(n²), extra space O(1). Stable.

## When to use

Learning, or tiny nearly-sorted lists. Not for large data; use the built-in sort.

## Check yourself

- Why does the scanned part shrink each pass? The largest remaining item is already in place.
- What is `swapped` for? It stops the algorithm once the list is sorted.
