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
