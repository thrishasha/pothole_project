import cv2
from ultralytics import YOLO
import mysql.connector
from datetime import datetime
from gps import get_gps   # your GPS file

# ================== CONFIG ==================
MODEL_PATH = "model/pothole_seg_best.pt"

# ================== DATABASE ==================
try:
    db = mysql.connector.connect(
        host="localhost",
        user="pothole_user",
        password="1234",
        database="pothole_db"
    )
    cursor = db.cursor()
    print("✅ Database Connected Successfully")
except Exception as e:
    print("❌ Database Error:", e)
    exit()

# ================== LOAD MODEL ==================
try:
    model = YOLO(MODEL_PATH)
    print("✅ YOLO Model Loaded")
except Exception as e:
    print("❌ Model Error:", e)
    exit()

# ================== CAMERA ==================
cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("❌ Camera not working")
    exit()

print("🎥 Camera Started... Press ESC to exit")

# ================== MAIN LOOP ==================
while True:
    ret, frame = cap.read()
    if not ret:
        print("❌ Frame not captured")
        break

    results = model(frame)

    detection_found = False  # flag

    for r in results:
        if len(r.boxes) > 0:
            detection_found = True

            for box in r.boxes:
                confidence = float(box.conf[0])

                print("🔥 Detection Found | Confidence:", confidence)

                # ================== SEVERITY ==================
                if confidence > 0.8:
                    severity = "High"
                elif confidence > 0.6:
                    severity = "Medium"
                else:
                    severity = "Low"

                # ================== GPS ==================
                lat, lon = get_gps()

                print("📡 GPS RAW:", lat, lon)

                # 🚨 Fallback if GPS not ready
                if lat is None or lon is None:
                    print("⚠️ GPS not ready → using fallback")
                    lat, lon = 8.1784, 77.4326

                print(f"📍 Location: {lat}, {lon}")

                # ================== INSERT QUERY ==================
                try:
                    query = """
                    INSERT INTO detections
                    (latitude, longitude, confidence, severity, detected_at, location_name)
                    VALUES (%s, %s, %s, %s, %s, %s)
                    """

                    values = (
                        lat,
                        lon,
                        confidence,
                        severity,
                        datetime.now(),
                        "Live GPS"
                    )

                    cursor.execute(query, values)
                    db.commit()

                    print("✅ Data Stored in Database")

                except Exception as e:
                    print("❌ DB Insert Error:", e)

    if not detection_found:
        print("⚠️ No pothole detected")

    # ================== DISPLAY ==================
    cv2.imshow("🚧 Pothole Detection", frame)

    # Press ESC to exit
    if cv2.waitKey(1) & 0xFF == 27:
        break

# ================== CLEANUP ==================
cap.release()
cv2.destroyAllWindows()
db.close()

print("🛑 Program Stopped")