import sqlite3, json, os

# Point this path to your OrsongoSRS school_results.db file
DB_PATH = r"C:\OrsongoSRS\Database\school_results.db"
OUT_PATH = os.path.join("data", "results.json")

if not os.path.exists(DB_PATH):
    print(f"Database not found at {DB_PATH}. Update DB_PATH inside export_orsongo.py to match your OrsongoSRS folder.")
else:
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.execute("SELECT name FROM sqlite_master WHERE type='table';")
    print("Connected! Tables found in school_results.db:", [t[0] for t in cur.fetchall()])
    conn.close()
