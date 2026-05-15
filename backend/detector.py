from ultralytics import YOLO

MODEL_PATH = "../model/pothole_seg_best.pt"

model = YOLO(MODEL_PATH)

def detect_potholes(frame):
    results = model(frame)

    detections = []

    for r in results:
        for box in r.boxes:
            confidence = float(box.conf[0])

            if confidence > 0.8:
                severity = "High"
            elif confidence > 0.6:
                severity = "Medium"
            else:
                severity = "Low"

            detections.append({
                "confidence": confidence,
                "severity": severity
            })

    return detections