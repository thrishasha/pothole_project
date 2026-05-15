from gps import get_gps

print("🚀 Testing GPS...")

while True:
    lat, lon = get_gps()
    print("Latitude:", lat, "Longitude:", lon)