---
title: ETL Pipeline
---

## In short

- Extract: read the data from its source as it is.
- Transform: clean and normalize the data, and reject invalid rows with a reason.
- Load: write the result to a destination ready for analysis.
- Design the load so that re-running it creates no duplicate rows.
- In ELT, loading comes before transforming, and the transform runs inside the warehouse.

## Idea

Extract data from its source, Transform it into clean and consistent data, then Load it somewhere ready for analysis. Like a kitchen: buy ingredients, wash and prepare them, then serve.

## Key terms

- **Data warehouse:** a database designed for analysis and reporting.
- **Idempotency:** running an operation once or many times gives the same result.
- **Primary key:** a column whose value never repeats and identifies each row.
- **Type casting:** converting a value from one type to another, such as the text `"80"` to the number `80.0`.
- **Batch:** a group of rows processed together.

## How it works

1. Extract: read the raw data as it is.
2. Transform: normalize formats, cast types, reject invalid rows with a reason.
3. Load: write so that re-running creates no duplicates (idempotency).

## ETL vs ELT

ELT loads raw data first and transforms it inside the warehouse.

## When to use

When data must be cleaned and validated before it reaches its destination, or sensitive fields must be masked before storage. Prefer ELT when your warehouse can store raw data and transform it itself, and you want to keep the original for reprocessing later.

## Complexity

This example is roughly linear, O(n), but keeps rows in memory. Large data is processed in batches.

## Common mistakes

- Dropping bad rows silently without recording why.
- Loading with a plain `INSERT`, so re-running duplicates the rows.
- Trusting the source's data types without casting and validating them.
- Merging duplicates without a clear rule for which copy wins. In this example the last copy wins.
- Reading a huge file into memory at once instead of processing it in batches.

## Check yourself

- Why not drop bad rows silently? So we know what was lost and why.
- What if the pipeline runs twice? The row count stays the same thanks to the primary key.

## References

- [csv: Python documentation](https://docs.python.org/3/library/csv.html)
- [sqlite3: Python documentation](https://docs.python.org/3/library/sqlite3.html)
- [ON CONFLICT: SQLite documentation](https://www.sqlite.org/lang_conflict.html)
- [Extract, transform, load: Wikipedia](https://en.wikipedia.org/wiki/Extract,_transform,_load)
