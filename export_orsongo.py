import sqlite3, json, os, hashlib, csv, shutil

db_path = r"C:\Program Files (x86)\OrsongoSRS Legacy\Database\school_results.db"
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
cur = conn.cursor()

cur.execute("SELECT CurrentSession, CurrentTerm, HeadTeacherRemarkDefault FROM Settings LIMIT 1;")
settings = cur.fetchone()
session = settings["CurrentSession"] if settings else "2026/2027"
term = settings["CurrentTerm"] if settings else "First Term"
default_remark = settings["HeadTeacherRemarkDefault"] if settings else "Keep upholding Wisdom, Honesty and Integrity."

cur.execute("SELECT MinScore, MaxScore, GradeLetter FROM GradingScales;")
scales = cur.fetchall()
def get_grade(total):
    for g in scales:
        if g["MinScore"] <= total <= g["MaxScore"]:
            return g["GradeLetter"]
    return "A" if total >= 70 else "B" if total >= 60 else "C" if total >= 50 else "D" if total >= 45 else "F"

def to_num(val):
    try:
        return float(str(val).replace(",", "").strip()) if val else 0.0
    except ValueError:
        return 0.0

# Load FeeStructures per ClassName
cur.execute("SELECT ClassName, TuitionAmount, OtherLevies FROM FeeStructures WHERE Session = ? AND Term = ?", (session, term))
fee_map = {}
for fs in cur.fetchall():
    fee_map[fs["ClassName"]] = to_num(fs["TuitionAmount"]) + to_num(fs["OtherLevies"])

cur.execute("""
    SELECT s.Id, s.AdmissionNo, s.FullName, s.PhotoPath, c.ClassName
    FROM Students s
    LEFT JOIN Classes c ON s.SchoolClassId = c.Id
""")
students = cur.fetchall()

exported = []
for stu in students:
    cls_name = stu["ClassName"] or ""
    # Fetch Scores
    cur.execute("""
        SELECT sub.SubjectName, sc.CA1, sc.CA2, sc.Exam
        FROM Scores sc
        JOIN Subjects sub ON sc.SubjectId = sub.Id
        WHERE sc.StudentId = ? AND sc.Session = ? AND sc.Term = ?
    """, (stu["Id"], session, term))
    scores_list = []
    for sr in cur.fetchall():
        ca1, ca2, exam = sr["CA1"] or 0, sr["CA2"] or 0, sr["Exam"] or 0
        total = ca1 + ca2 + exam
        scores_list.append({
            "subject": sr["SubjectName"], "ca1": ca1, "ca2": ca2,
            "exam": exam, "total": total, "grade": get_grade(total)
        })

    # Fetch FeePayments for this student
    cur.execute("""
        SELECT ReceiptNo, AmountPaid, PaymentMethod, PaymentDate
        FROM FeePayments
        WHERE (StudentId = ? OR AdmissionNo = ?) AND Session = ? AND Term = ?
    """, (stu["Id"], stu["AdmissionNo"], session, term))
    payments = cur.fetchall()
    total_paid = sum(to_num(p["AmountPaid"]) for p in payments)
    expected_fee = fee_map.get(cls_name, 0.0)
    balance = max(0.0, expected_fee - total_paid)
    cleared = (expected_fee == 0.0 and total_paid > 0) or (expected_fee > 0 and balance <= 0)
    receipts = [f"{p['ReceiptNo']} (N{to_num(p['AmountPaid']):,.0f} on {p['PaymentDate']})" for p in payments]

    # Fetch Remark
    cur.execute("""
        SELECT HeadTeacherRemark FROM StudentRemarks
        WHERE StudentId = ? AND SessionName = ? AND Term = ?
    """, (stu["Id"], session, term))
    rem = cur.fetchone()
    remark = rem["HeadTeacherRemark"] if (rem and rem["HeadTeacherRemark"]) else default_remark

    pin = hashlib.sha256(f"{stu['AdmissionNo']}-{session}-{term}".encode()).hexdigest()[:8].upper()

    os.makedirs("images/passports", exist_ok=True)
    web_photo = "images/logo.png"
    raw_photo = (stu["PhotoPath"] or "").strip()
    if raw_photo and os.path.exists(raw_photo):
        ext = os.path.splitext(raw_photo)[1] or ".jpg"
        safe_name = stu["AdmissionNo"].replace("/", "_") + ext
        dest = os.path.join("images", "passports", safe_name)
        shutil.copy2(raw_photo, dest)
        web_photo = f"images/passports/{safe_name}"

    exported.append({
        "regNo": stu["AdmissionNo"],
        "pin": pin,
        "name": stu["FullName"],
        "photo": web_photo,
        "class": cls_name,
        "term": f"{term} {session}",
        "remark": remark,
        "fees": {
            "expected": expected_fee,
            "paid": total_paid,
            "balance": balance,
            "cleared": cleared,
            "receipts": receipts
        },
        "scores": scores_list
    })

os.makedirs("data", exist_ok=True)
with open("data/results.json", "w", encoding="utf-8") as f:
    public_exported = [{**s, "pin": ""} for s in exported]
    json.dump(public_exported, f, indent=2)
with open("data/results.js", "w", encoding="utf-8") as jf:
    jf.write("window.RESULTS_DATA = " + json.dumps(public_exported, indent=2) + ";\n")

with open("data/website_pins.csv", "w", newline="", encoding="utf-8") as cf:
    writer = csv.writer(cf)
    writer.writerow(["Student Name", "Class", "Admission No", "Term", "Online Result PIN", "Fee Status"])
    for item in exported:
        status = "CLEARED" if item["fees"]["cleared"] else f"OWING N{item['fees']['balance']:,.0f}"
        writer.writerow([item["name"], item["class"], item["regNo"], item["term"], item["pin"], status])

print(f"SUCCESS! Exported {len(exported)} students with real OrsongoSRS fee clearance!")
conn.close()

with open("data/results.js", "w", encoding="utf-8") as jf:
    jf.write("window.RESULTS_DATA = " + json.dumps(exported, indent=2) + ";\n")
print("Also saved data/results.js for direct file:/// offline access!")

# --- FIREBASE FIRESTORE CLOUD SYNC ---
try:
    import firebase_admin
    from firebase_admin import credentials, firestore

    if not firebase_admin._apps:
        cred = credentials.Certificate("serviceAccountKey.json")
        firebase_admin.initialize_app(cred)

    db = firestore.client()
    batch = db.batch()
    count = 0

    for item in exported:
        # Use sanitized regNo as document ID (e.g., SAJ/2026/001 -> SAJ_2026_001)
        doc_id = str(item["regNo"]).strip().upper().replace("/", "_")
        doc_ref = db.collection("students").document(doc_id)
        batch.set(doc_ref, item, merge=True)
        count += 1

        # Firestore batches allow max 500 writes at once
        if count % 400 == 0:
            batch.commit()
            batch = db.batch()

    if count % 400 != 0:
        batch.commit()

    print(f"FIREBASE SYNC COMPLETE! Uploaded {count} students to Firestore.")
except FileNotFoundError:
    print("SKIPPED FIREBASE SYNC: Put 'serviceAccountKey.json' in this folder to enable cloud sync.")
except Exception as e:
    print(f"FIREBASE SYNC ERROR: {e}")
