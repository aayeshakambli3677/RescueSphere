import {
  Bell,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Radio,
  ShieldAlert,
  TriangleAlert,
} from "lucide-react";

import "./Notifications.css";

const notifications = [
  {
    id: 1,
    title: "Victim Detected",
    message: "AI detected a possible victim in North Zone.",
    time: "2 minutes ago",
    type: "critical",
    location: "North Zone",
    unread: true,
  },
  {
    id: 2,
    title: "Robot Battery Low",
    message: "Rescue Scout 03 battery level is below 30%.",
    time: "11 minutes ago",
    type: "warning",
    location: "East Sector",
    unread: true,
  },
  {
    id: 3,
    title: "Mission Started",
    message: "Rescue Mission RM-004 has started successfully.",
    time: "24 minutes ago",
    type: "info",
    location: "Central District",
    unread: false,
  },
  {
    id: 4,
    title: "Robot Connected",
    message: "Rescue Scout 01 is now connected to the network.",
    time: "38 minutes ago",
    type: "success",
    location: "North Zone",
    unread: false,
  },
  {
    id: 5,
    title: "Obstacle Detected",
    message: "Obstacle detected on the current robot route.",
    time: "1 hour ago",
    type: "warning",
    location: "South Zone",
    unread: false,
  },
];

function Notifications() {
  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  return (
    <div className="notifications-page">

      <header className="notifications-header">
        <div>
          <p className="notifications-label">
            SYSTEM ACTIVITY
          </p>

          <h1>Notifications</h1>

          <p>
            Stay updated with rescue operations,
            robot activity and emergency events.
          </p>
        </div>

        <button className="mark-read-btn">
          <CheckCircle2 size={15} />
          Mark all as read
        </button>
      </header>

      <div className="notification-summary">

        <div className="notification-summary-card">
          <div className="notification-summary-icon">
            <Bell />
          </div>

          <div>
            <strong>{notifications.length}</strong>
            <span>Total Notifications</span>
          </div>
        </div>

        <div className="notification-summary-card">
          <div className="notification-summary-icon unread">
            <Info />
          </div>

          <div>
            <strong>{unreadCount}</strong>
            <span>Unread</span>
          </div>
        </div>

      </div>

      <div className="notifications-content">

        <div className="notifications-title-row">
          <div>
            <h2>Recent Notifications</h2>
            <span>Latest system updates</span>
          </div>

          <select>
            <option>All Notifications</option>
            <option>Unread</option>
            <option>Critical</option>
            <option>Warnings</option>
          </select>
        </div>

        <div className="notification-list">

          {notifications.map((notification) => (

            <div
              className={`notification-item ${
                notification.unread ? "unread-item" : ""
              }`}
              key={notification.id}
            >

              <div className={`notification-icon ${notification.type}`}>

                {notification.type === "critical" && (
                  <ShieldAlert size={19} />
                )}

                {notification.type === "warning" && (
                  <TriangleAlert size={19} />
                )}

                {notification.type === "info" && (
                  <Radio size={19} />
                )}

                {notification.type === "success" && (
                  <CheckCircle2 size={19} />
                )}

              </div>

              <div className="notification-body">

                <div className="notification-heading">

                  <h3>{notification.title}</h3>

                  {notification.unread && (
                    <span className="unread-badge">
                      NEW
                    </span>
                  )}

                </div>

                <p>{notification.message}</p>

                <div className="notification-meta">

                  <span>
                    <Clock size={12} />
                    {notification.time}
                  </span>

                  <span>
                    <MapPin size={12} />
                    {notification.location}
                  </span>

                </div>

              </div>

              <button className="notification-action">
                View →
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Notifications;