
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldAlert,
  Siren,
  TriangleAlert,
} from "lucide-react";

import "./Alerts.css";

const alerts = [
  {
    id: "AL-001",
    title: "Victim Detected",
    message: "AI detected a possible victim in the North Zone.",
    location: "North Zone",
    time: "18:42",
    severity: "Critical",
    status: "Active",
  },
  {
    id: "AL-002",
    title: "Low Robot Battery",
    message: "Rescue Scout 03 battery level has dropped below 30%.",
    location: "East Sector",
    time: "18:31",
    severity: "Warning",
    status: "Active",
  },
  {
    id: "AL-003",
    title: "Obstacle Detected",
    message: "Large obstacle detected on the current rescue route.",
    location: "Central District",
    time: "18:17",
    severity: "Warning",
    status: "Acknowledged",
  },
  {
    id: "AL-004",
    title: "Mission Completed",
    message: "North Zone rescue mission has been completed.",
    location: "North Zone",
    time: "17:56",
    severity: "Info",
    status: "Resolved",
  },
];

function Alerts() {
  const active = alerts.filter(
    (alert) => alert.status === "Active"
  ).length;

  const critical = alerts.filter(
    (alert) => alert.severity === "Critical"
  ).length;

  const warning = alerts.filter(
    (alert) => alert.severity === "Warning"
  ).length;

  const resolved = alerts.filter(
    (alert) => alert.status === "Resolved"
  ).length;

  return (
    <div className="alerts-page">

      <header className="alerts-header">

        <div>
          <p className="alerts-label">
            EMERGENCY MONITORING
          </p>

          <h1>Emergency Alerts</h1>

          <p>
            Monitor critical events, robot warnings and
            rescue operation notifications.
          </p>
        </div>

        <div className="alert-system-status">
          <span className="status-dot"></span>
          ALERT SYSTEM ACTIVE
        </div>

      </header>

      <div className="alert-summary">

        <div className="alert-summary-card">
          <div className="alert-summary-icon total">
            <Bell />
          </div>

          <div>
            <strong>{alerts.length}</strong>
            <span>Total Alerts</span>
          </div>
        </div>

        <div className="alert-summary-card">
          <div className="alert-summary-icon critical">
            <Siren />
          </div>

          <div>
            <strong>{critical}</strong>
            <span>Critical</span>
          </div>
        </div>

        <div className="alert-summary-card">
          <div className="alert-summary-icon warning">
            <TriangleAlert />
          </div>

          <div>
            <strong>{warning}</strong>
            <span>Warnings</span>
          </div>
        </div>

        <div className="alert-summary-card">
          <div className="alert-summary-icon resolved">
            <CheckCircle2 />
          </div>

          <div>
            <strong>{resolved}</strong>
            <span>Resolved</span>
          </div>
        </div>

      </div>

      <div className="alerts-toolbar">

        <div>
          <h2>Alert Center</h2>
          <span>Latest emergency events</span>
        </div>

        <div className="alert-filter">

          <select>
            <option>All Alerts</option>
            <option>Critical</option>
            <option>Warning</option>
            <option>Info</option>
          </select>

          <select>
            <option>All Status</option>
            <option>Active</option>
            <option>Acknowledged</option>
            <option>Resolved</option>
          </select>

        </div>

      </div>

      <div className="alerts-list">

        {alerts.map((alert) => (

          <div
            className={`alert-card ${alert.severity.toLowerCase()}`}
            key={alert.id}
          >

            <div className="alert-main">

              <div className="alert-icon">

                {alert.severity === "Critical" ? (
                  <Siren size={22} />
                ) : alert.severity === "Warning" ? (
                  <TriangleAlert size={22} />
                ) : (
                  <CheckCircle2 size={22} />
                )}

              </div>

              <div className="alert-content">

                <div className="alert-title-row">

                  <h3>{alert.title}</h3>

                  <span
                    className={`severity-badge ${alert.severity.toLowerCase()}`}
                  >
                    {alert.severity}
                  </span>

                </div>

                <p>{alert.message}</p>

                <div className="alert-meta">

                  <span>
                    <MapPin size={14} />
                    {alert.location}
                  </span>

                  <span>
                    <Clock size={14} />
                    {alert.time}
                  </span>

                  <span>
                    <ShieldAlert size={14} />
                    {alert.id}
                  </span>

                </div>

              </div>

              <div
                className={`alert-status ${alert.status
                  .toLowerCase()
                  .replaceAll(" ", "-")}`}
              >
                {alert.status === "Resolved" ? (
                  <CheckCircle2 size={14} />
                ) : alert.status === "Acknowledged" ? (
                  <AlertCircle size={14} />
                ) : (
                  <Bell size={14} />
                )}

                {alert.status}
              </div>

            </div>

            {alert.status === "Active" && (
              <div className="alert-actions">
                <button className="acknowledge-btn">
                  Acknowledge Alert
                </button>

                <button className="details-btn">
                  View Details →
                </button>
              </div>
            )}

          </div>

        ))}

      </div>

      <div className="active-alert-footer">
        <span className="footer-dot"></span>

        <strong>{active}</strong>

        <span>
          active alerts require attention
        </span>
      </div>

    </div>
  );
}

export default Alerts;
