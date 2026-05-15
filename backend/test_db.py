import mysql.connector

# 🔌 CONNECT DATABASE
db = mysql.connector.connect(
    host="localhost",
    user="pothole_user",
    password="1234",
    database="pothole_db"
)

cursor = db.cursor()

print("✅ Database Connected")

# 🧪 TEST INSERT
cursor.execute("""
INSERT INTO detections 
(latitude, longitude, confidence, severity, detected_at, location_name)
VALUES (12.9716, 77.5946, 0.85, 'High', NOW(), 'Test Location')
""")

db.commit()

print("✅ Test Insert Done")