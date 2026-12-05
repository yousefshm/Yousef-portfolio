import sqlite3

from etl import RAW, extract, load, transform

rows = extract(RAW)
clean, rejected = transform(rows)

# expected result stated in visualization.md
assert len(rows) == 5
assert sorted(clean) == [(1, "Riyadh", 120.5), (2, "Jeddah", 80.0)], clean
assert [reason for _, reason in rejected] == ["invalid amount", "missing city"], rejected
assert len(rows) - len(clean) - len(rejected) == 1, "one duplicate merged"

conn = sqlite3.connect(":memory:")
load(clean, conn)
load(clean, conn)
assert conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0] == 2, "running load twice keeps 2 rows"
print("etl ok")
