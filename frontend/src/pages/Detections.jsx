import { useEffect, useState } from "react";
import axios from "axios";
import { Search, Filter, Download } from "lucide-react";

const Detections = () => {
  const [detectionsList, setDetectionsList] = useState([]);
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");

  // 🔥 FETCH DATA
  const fetchDetections = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/detections");

      const formatted = res.data.map((d) => ({
        id: d.id,
        area: d.location_name || "GPS Location",
        severity: d.severity,
        confidence: d.confidence,
        timestamp: d.detected_at,
        status: "Pending",
      }));

      setDetectionsList(formatted);
    } catch (error) {
      console.error("❌ Error:", error);
    }
  };

  useEffect(() => {
    fetchDetections();
  }, []);

  // 🔍 FILTER
  const filteredDetections = detectionsList.filter((d) => {
    const matchesSearch = d.area.toLowerCase().includes(search.toLowerCase());
    const matchesSeverity =
      severityFilter === "All" || d.severity === severityFilter;

    return matchesSearch && matchesSeverity;
  });

  // ✅ 🔥 EXPORT ONLY HIGH SEVERITY
  const handleExportHigh = () => {
    const highData = detectionsList.filter(d => d.severity === "High");

    if (highData.length === 0) {
      alert("No High Severity Data Found!");
      return;
    }

    const csvRows = [
      ["ID", "Location", "Severity", "Confidence", "Date"]
    ];

    highData.forEach(d => {
      csvRows.push([
        d.id,
        d.area,
        d.severity,
        (d.confidence * 100).toFixed(0) + "%",
        new Date(d.timestamp).toLocaleString()
      ]);
    });

    const csvContent =
      "data:text/csv;charset=utf-8," +
      csvRows.map(e => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "High_Severity_Report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const severityColors = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  return (
    <div className="space-y-6 p-4">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">All Detections</h1>

        {/* 🔥 EXPORT BUTTON */}
        <button
          onClick={handleExportHigh}
          className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Download size={16} />
          Export High
        </button>
      </div>

      {/* FILTERS */}
      <div className="flex gap-4 flex-wrap">

        <input
          type="text"
          placeholder="Search location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded"
        />

        {["All", "High", "Medium", "Low"].map((sev) => (
          <button
            key={sev}
            onClick={() => setSeverityFilter(sev)}
            className={`px-3 py-2 rounded ${
              severityFilter === sev
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {sev}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <table className="w-full border mt-4">
        <thead>
          <tr className="bg-gray-100">
            <th>ID</th>
            <th>Location</th>
            <th>Severity</th>
            <th>Confidence</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {filteredDetections.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.area}</td>
              <td>
                <span className={`px-2 py-1 rounded ${severityColors[d.severity]}`}>
                  {d.severity}
                </span>
              </td>
              <td>{(d.confidence * 100).toFixed(0)}%</td>
              <td>{new Date(d.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Detections;