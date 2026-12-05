---
title: ETL Pipeline
---

## Idea

Extract data from its source, Transform it into clean and consistent data, then Load it somewhere ready for analysis. Like a kitchen: buy ingredients, wash and prepare them, then serve.

## How it works

1. Extract: read the raw data as it is.
2. Transform: normalize formats, cast types, reject invalid rows with a reason.
3. Load: write so that re-running creates no duplicates (idempotency).

## ETL vs ELT

ELT loads raw data first and transforms it inside the warehouse.

## When to use

when data must be cleaned and validated before it reaches its destination, or sensitive fields must be masked before storage. Prefer ELT when your warehouse can store raw data and transform it itself, and you want to keep the original for reprocessing later.

## Complexity

this example is roughly linear, O(n), but keeps rows in memory. Large data is processed in batches.

## Check yourself

- Why not drop bad rows silently? So we know what was lost and why.
- What if the pipeline runs twice? The row count stays the same thanks to the primary key.
