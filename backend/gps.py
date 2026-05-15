import serial

ser = serial.Serial("COM3", 9600, timeout=1)

def get_gps():
    try:
        line = ser.readline().decode('utf-8').strip()

        print("RAW GPS:", line)   # 🔥 DEBUG LINE

        if "LAT" in line:
            parts = line.split(",")

            lat = float(parts[0].split(":")[1])
            lon = float(parts[1].split(":")[1])

            print(f"PARSED GPS → {lat}, {lon}")  # 🔥 DEBUG

            return lat, lon

    except Exception as e:
        print("GPS ERROR:", e)

    return None, None