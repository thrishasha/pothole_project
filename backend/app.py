from flask import Flask, jsonify, Response, request
from flask_cors import CORS
import mysql.connector
import csv
import io

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# ================= DB CONNECTION =================
def connect_db():
    return mysql.connector.connect(
        host="localhost",
        user="pothole_user",
        password="1234",
        database="pothole_db",
        ssl_disabled=True
    )

db = connect_db()

def get_db():
    global db
    try:
        db.ping(reconnect=True, attempts=3, delay=2)
    except:
        db = connect_db()
    return db


# ================= HOME =================
@app.route("/")
def home():
    return "🚀 PaveAI Backend Running"


# ================= EXPORT CSV =================
@app.route("/export")
def export_data():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)

        cursor.execute("SELECT * FROM detections ORDER BY id DESC")
        data = cursor.fetchall()

        output = io.StringIO()
        writer = csv.writer(output)

        writer.writerow(["ID", "Latitude", "Longitude", "Confidence", "Severity", "Date"])

        for row in data:
            writer.writerow([
                row["id"],
                row["latitude"],
                row["longitude"],
                row["confidence"],
                row["severity"],
                row.get("detected_at", "")
            ])

        output.seek(0)

        return Response(
            output,
            mimetype="text/csv",
            headers={"Content-Disposition": "attachment;filename=report.csv"}
        )

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ================= GET ALL DETECTIONS =================
@app.route("/detections")
def get_detections():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)

        cursor.execute("""
            SELECT id, latitude, longitude, confidence, severity, detected_at
            FROM detections
            ORDER BY detected_at DESC
        """)

        return jsonify(cursor.fetchall())

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ================= TOTAL COUNT =================
@app.route("/count")
def get_count():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)

        cursor.execute("SELECT COUNT(*) AS total FROM detections")
        result = cursor.fetchone()

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ================= SEVERITY =================
@app.route("/severity")
def get_severity():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)

        cursor.execute("""
            SELECT severity, COUNT(*) AS count
            FROM detections
            GROUP BY severity
        """)

        return jsonify(cursor.fetchall())

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ================= LATEST =================
@app.route("/latest")
def get_latest():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)

        cursor.execute("""
            SELECT * FROM detections
            ORDER BY detected_at DESC
            LIMIT 1
        """)

        return jsonify(cursor.fetchone())

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ================= SETTINGS =================
@app.route("/settings", methods=["GET"])
def get_settings():
    return jsonify({
        "apiUrl": "http://127.0.0.1:5000",
        "autoSync": True,
        "syncInterval": 30
    })


@app.route("/settings", methods=["POST"])
def save_settings():
    data = request.json
    print("Saved Settings:", data)

    return jsonify({
        "message": "Settings saved successfully"
    })


# ================= DASHBOARD (FIXED) =================
@app.route("/dashboard")
def dashboard():
    try:
        db = get_db()
        cursor = db.cursor(dictionary=True)

        # Total potholes
        cursor.execute("SELECT COUNT(*) AS total FROM detections")
        total = cursor.fetchone()["total"]

        # High severity
        cursor.execute("SELECT COUNT(*) AS high FROM detections WHERE severity='high'")
        high = cursor.fetchone()["high"]

        return jsonify({
            "total_potholes": total,
            "high_severity": high,
            "cities": 1,
            "resolution_rate": 0
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ================= RUN =================
if __name__ == "__main__":
    app.run(debug=True)