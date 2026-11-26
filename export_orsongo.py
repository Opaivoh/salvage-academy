import sqlite3, json, os, hashlib

db_path = r"C:\Program Files (x86)\OrsongoSRS Legacy\Database\school_results.db"
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
cur = conn.cursor()

# Check all table names for PIN storage
cur.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = [r["name"] for r in cur.fetchall()]
pin_tables = [t for t in tables if "pin" in t.lower() or "portal" in t.lower() or "card" in t.lower()]
print("PIN-related tables:", pin_tables)
for pt in pin_tables:
    cur.execute(f"SELECT * FROM {pt} LIMIT 3;")
    print(pt, "sample:", [dict(r) for r in cur.fetchall()])

# Get active session & term from Settings
cur.execute("SELECT CurrentSession, CurrentTerm, HeadTeacherRemarkDefault FROM Settings LIMIT 1;")
settings = cur.fetchone()
session = settings["CurrentSession"] if settings else "2026/2027"
term = settings["CurrentTerm"] if settings else "First Term"
default_remark = settings["HeadTeacherRemarkDefault"] if settings else "Keep upholding Learning and Integrity."

# Load GradingScales
cur.execute("SELECT MinScore, MaxScore, GradeLetter FROM GradingScales;")
scales = cur.fetchall()
def get_grade(total):
    for g in scales:
        if g["MinScore"] <= total <= g["MaxScore"]:
            return g["GradeLetter"]
    if total >= 70: return "A"
    if total >= 60: return "B"
    if total >= 50: return "C"
    if total >= 45: return "D"
    return "F"

# Fetch Students & Classes
cur.execute("""
    SELECT s.Id, s.AdmissionNo, s.FullName, c.ClassName
    FROM Students s
    LEFT JOIN Classes c ON s.SchoolClassId = c.Id
""")
students = cur.fetchall()

exported = []
for stu in students:
    cur.execute("""
        SELECT sub.SubjectName, sc.CA1, sc.CA2, sc.Exam
        FROM Scores sc
        JOIN Subjects sub ON sc.SubjectId = sub.Id
        WHERE sc.StudentId = ? AND sc.Session = ? AND sc.Term = ?
    """, (stu["Id"], session, term))
    score_rows = cur.fetchall()

    scores_list = []
    for sr in score_rows:
        ca1 = sr["CA1"] or 0
        ca2 = sr["CA2"] or 0
        exam = sr["Exam"] or 0
        total = ca1 + ca2 + exam
        scores_list.append({
            "subject": sr["SubjectName"],
            "ca1": ca1,
            "ca2": ca2,
            "exam": exam,
            "total": total,
            "grade": get_grade(total)
        })

    # Fetch Principal/HeadTeacher remark if entered
    cur.execute("""
        SELECT HeadTeacherRemark FROM StudentRemarks
        WHERE StudentId = ? AND SessionName = ? AND Term = ?
    """, (stu["Id"], session, term))
    rem = cur.fetchone()
    remark = rem["HeadTeacherRemark"] if (rem and rem["HeadTeacherRemark"]) else default_remark

    # Fallback deterministic 8-char PIN if no PIN table exists
    fallback_pin = hashlib.sha256(f"{stu['AdmissionNo']}-{session}-{term}".encode()).hexdigest()[:8].upper()

    exported.append({
        "regNo": stu["AdmissionNo"],
        "pin": fallback_pin,
        "name": stu["FullName"],
        "class": stu["ClassName"] or "",
        "term": f"{term} {session}",
        "remark": remark,
        "scores": scores_list
    })

os.makedirs("data", exist_ok=True)
with open("data/results.json", "w", encoding="utf-8") as f:
    json.dump(exported, f, indent=2)

print(f"SUCCESS! Exported {len(exported)} students for {term} ({session}) to data/results.json")
conn.close()

import csv
with open("data/website_pins.csv", "w", newline="", encoding="utf-8") as cf:
    writer = csv.writer(cf)
    writer.writerow(["Student Name", "Class", "Admission No", "Term", "Online Result PIN"])
    for item in exported:
        writer.writerow([item["name"], item["class"], item["regNo"], item["term"], item["pin"]])

print("PIN SHEET READY: Open data/website_pins.csv in Excel to print student PINs!")
