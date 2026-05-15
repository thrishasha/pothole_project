import React, { useState } from "react";
import { Bell, CheckCircle, AlertTriangle, Info } from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "alert",
      message: "High severity pothole detected near Main Road",
      time: "2 mins ago",
      read: false
    },
    {
      id: 2,
      type: "success",
      message: "Pothole issue resolved in Nagercoil",
      time: "1 hour ago",
      read: false
    },
    {
      id: 3,
      type: "info",
      message: "System synced successfully",
      time: "Today",
      read: true
    }
  ]);

  const markAsRead = (id) => {
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    setNotifications(updated);
  };

  const getIcon = (type) => {
    if (type === "alert") return <AlertTriangle className="text-red-500" />;
    if (type === "success") return <CheckCircle className="text-green-500" />;
    return <Info className="text-blue-500" />;
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Bell />
        <h1 className="text-2xl font-semibold">Notifications</h1>
      </div>

      {/* Notification List */}
      <div className="bg-white rounded-xl shadow p-4">
        {notifications.length === 0 ? (
          <p className="text-gray-500">No notifications available</p>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              className={`flex items-center justify-between p-4 mb-3 rounded-lg border ${
                n.read ? "bg-gray-100" : "bg-white"
              }`}
            >
              <div className="flex items-center gap-4">
                {getIcon(n.type)}
                <div>
                  <p className="font-medium">{n.message}</p>
                  <span className="text-sm text-gray-500">{n.time}</span>
                </div>
              </div>

              {!n.read && (
                <button
                  onClick={() => markAsRead(n.id)}
                  className="text-sm text-blue-600 hover:underline"
                >
                  Mark as read
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;