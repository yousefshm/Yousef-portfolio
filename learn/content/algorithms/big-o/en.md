---
title: Big O Notation
---

## In short

- Big O describes how the work of an algorithm grows as the input grows.
- It ignores constants and smaller terms: `3n + 5` is O(n).
- Common classes, fastest first: O(1), O(log n), O(n), O(n log n), O(n²).
- It usually describes the worst case.
- It measures time (steps) and space (extra memory).

## Idea

Imagine looking for a name in a phone book. If you know the page, you open it directly: O(1). If you use the alphabetical order and halve the book each time: O(log n). If you read every name: O(n). If you compare every name with every other name to find duplicates: O(n²). Big O does not measure seconds; it tells you how the work grows when the book gets bigger.

## Key terms

- **Input size:** the number of items the algorithm works on, written n.
- **Time complexity:** how the number of steps grows as the data grows.
- **Space complexity:** how the extra memory grows as the data grows.
- **Worst case:** the input that makes the algorithm do the most work.
- **Logarithm:** log n is how many times you can halve n before 1 is left. log₂ of 1,000 is about 10.

## How it works

1. Decide what n is: the thing that grows, such as the length of a list.
2. Count how many times the main step runs, as a function of n.
3. Loops one after another add up: n + n = 2n, which is O(n).
4. A loop inside a loop over the same data multiplies: n × n = n², which is O(n²).
5. Keep the fastest-growing term and drop the constants: `3n² + 2n + 7` is O(n²).

## Complexity

The four functions in the code, in the worst case: `first_item` O(1), `binary_search` O(log n), `linear_search` O(n), `has_duplicate` O(n²). It compares about n²/2 pairs, and Big O drops the ½. None of them uses extra memory that grows with n, so their space is O(1).

## When to use

Use Big O to compare approaches before writing code, and to explain your choices in interviews. It is not a stopwatch: for small inputs an O(n²) solution can be faster than an O(n log n) one, so measure when speed really matters.

## Common mistakes

- Thinking O(n) means exactly n steps or n seconds. It describes growth, not exact time.
- Keeping constants, such as writing O(2n) instead of O(n).
- Assuming every nested loop is O(n²). If the inner loop always runs 3 times, the total is O(n).
- Forgetting the cost of built-in operations: `x in my_list` is O(n), `my_list.sort()` is O(n log n), and `x in my_set` is O(1) on average.
- Ignoring space: copying a list costs O(n) extra memory.

## Check yourself

- What is the Big O of `5n + 20`? O(n), because constants and smaller terms are dropped.
- Two loops over the same list, one after the other: O(n) or O(n²)? O(n). They add up to 2n; they do not multiply.
- Why is binary search O(log n)? Each step halves the items that are left to search.

## References

- [Time complexity of operations on built-in types: Python documentation](https://docs.python.org/3/builtins/time-complexity.html)
- [Big O notation: Wikipedia](https://en.wikipedia.org/wiki/Big_O_notation)
