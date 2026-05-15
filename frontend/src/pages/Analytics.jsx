import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell
} from "recharts";
import { TrendingUp, AlertTriangle, CheckCircle, Clock, Download } from "lucide-react";

const Analytics = () => {
  const [data, setData] = useState([]);
  const [severityData, setSeverityData] = useState([]);
  const [count, setCount] = useState(0);

  // 📡 FETCH FROM BACKEND
  const fetchData = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/detections");
      setData(res.data);
      setCount(res.data.length);

      // 🔥 Calculate Severity Counts
      const low = res.data.filter(d => d.severity === "Low").length;
      const medium = res.data.filter(d => d.severity === "Medium").length;
      const high = res.data.filter(d => d.severity === "High").length;

      setSeverityData([
        { name: "Low", value: low, color: "#10b981" },
        { name: "Medium", value: medium, color: "#f59e0b" },
        { name: "High", value: high, color: "#dc2626" },
      ]);

    } catch (err) {
      console.log("API ERROR:", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // 🔁 auto refresh
    return () => clearInterval(interval);
  }, []);

  // 📈 Monthly (Mock for visualization)
  const monthlyData = [
    { month: "Jan", potholes: 10 },
    { month: "Feb", potholes: 25 },
    { month: "Mar", potholes: 40 },
    { month: "Apr", potholes: 55 },
    { month: "May", potholes: 70 },
  ];

  // 📊 Stats Cards
  const statsCards = [
    {
      title: "Total Detections",
      value: count,
      change: "Live Data",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      title: "High Severity",
      value: severityData.find(s => s.name === "High")?.value || 0,
      change: "Critical",
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-red-50"
    },
    {
      title: "Detection Accuracy",
      value: "94%",
      change: "AI Model",
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Response Time",
      value: "48 hrs",
      change: "Avg",
      icon: Clock,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
  ];

  return (
    <div className="space-y-6 p-4">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">📊 Analytics</h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Download size={16} />
          Export
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, i) => (
          <div key={i} className="card">
            <p className="text-gray-500">{stat.title}</p>
            <h2 className="text-2xl font-bold">{stat.value}</h2>
            <p className="text-sm">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* CHARTS */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* LINE */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-2">Trend</h2>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="potholes" stroke="#dc2626" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* PIE */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-2">Severity</h2>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={severityData} dataKey="value">
                {severityData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* TABLE */}
      <div className="card">
        <h2 className="text-lg font-semibold mb-2">Recent Data</h2>

        <table className="w-full">
          <thead>
            <tr>
              <th>Lat</th>
              <th>Lng</th>
              <th>Confidence</th>
              <th>Severity</th>
            </tr>
          </thead>

          <tbody>
            {data.slice(0, 10).map((d, i) => (
              <tr key={i}>
                <td>{d.latitude}</td>
                <td>{d.longitude}</td>
                <td>{d.confidence}</td>
                <td>{d.severity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Analytics;