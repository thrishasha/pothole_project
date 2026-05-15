import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [useRealApi, setUseRealApi] = useState(true);
  const [apiStatus, setApiStatus] = useState("disconnected");

  const BASE_URL = "http://127.0.0.1:5000";

  const fetchData = async () => {
    try {
      setLoading(true);

      // ✅ SAFE API CALLS (prevents crash)
      const dashboardRes = await axios
        .get(`${BASE_URL}/dashboard`)
        .catch(() => ({ data: {} }));

      const detectionsRes = await axios
        .get(`${BASE_URL}/detections`)
        .catch(() => ({ data: [] }));

      const dashboard = dashboardRes.data || {};
      const detections = detectionsRes.data || [];

      // ================= SEVERITY COUNT =================
      let high = 0, medium = 0, low = 0;

      detections.forEach(d => {
        const sev = (d.severity || "").toLowerCase();

        if (sev === "high") high++;
        else if (sev === "medium") medium++;
        else if (sev === "low") low++;
      });

      // ================= CHART DATA =================
      const severityData = [
        { name: "High", value: high, color: "#dc2626" },
        { name: "Medium", value: medium, color: "#f59e0b" },
        { name: "Low", value: low, color: "#10b981" }
      ];

      // ================= CITY DATA =================
      const cityMap = {};

      detections.forEach(d => {
        const city = d.city || "Unknown";

        if (!cityMap[city]) {
          cityMap[city] = { city, potholes: 0, resolved: 0 };
        }

        cityMap[city].potholes++;

        if (d.status === "Resolved") {
          cityMap[city].resolved++;
        }
      });

      const cityWiseData = Object.values(cityMap);

      // ================= CALCULATIONS =================
      const citiesCovered = dashboard.cities || cityWiseData.length;

      const totalResolved = detections.filter(d => d.status === "Resolved").length;

      const resolutionRate =
        detections.length > 0
          ? ((totalResolved / detections.length) * 100).toFixed(0) + "%"
          : "0%";

      // ================= MAP DATA =================
      const mapLocations = detections.map(d => ({
        lat: d.latitude,
        lng: d.longitude,
        severity: d.severity
      }));

      // ================= FINAL STATE (FIXED SAFELY) =================
      setData({
        totalPotholes: dashboard.total_potholes || 0,
        highSeverity: dashboard.high_severity || high,
        mediumSeverity: medium,
        lowSeverity: low,

        severityData,

        cityWiseData,
        citiesCovered,

        // ✅ FIXED LINE
        resolutionRate:
          dashboard.resolution_rate !== undefined
            ? dashboard.resolution_rate + "%"
            : resolutionRate,

        recentDetections: detections.slice(0, 5),
        mapLocations,
        allPotholes: detections
      });

      setApiStatus("connected");

    } catch (error) {
      console.error("API ERROR:", error);
      setApiStatus("error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (useRealApi) {
      fetchData();
    }
  }, [useRealApi]);

  const toggleApiMode = () => setUseRealApi(!useRealApi);

  return (
    <AppContext.Provider
      value={{
        data,
        loading,
        useRealApi,
        apiStatus,
        toggleApiMode
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);