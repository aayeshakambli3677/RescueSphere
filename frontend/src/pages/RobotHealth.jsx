
import {
  Activity,
  Battery,
  Bot,
  Camera,
  CheckCircle2,
  Cpu,
  MapPin,
  Radio,
  ShieldCheck,
  Thermometer,
  Wifi,
  XCircle,
} from "lucide-react";

import "./RobotHealth.css";

const robotHealth = [
  {
    id: "RS-01",
    name: "Rescue Scout 01",
    location: "North Zone",
    battery: 92,
    temperature: 38,
    motor: "Healthy",
    camera: "Online",
    gps: "Active",
    network: "Strong",
    status: "Healthy",
  },
  {
    id: "RS-02",
    name: "Rescue Scout 02",
    location: "Central District",
    battery: 78,
    temperature: 41,
    motor: "Healthy",
    camera: "Online",
    gps: "Active",
    network: "Strong",
    status: "Healthy",
  },
  {
    id: "RS-03",
    name: "Rescue Scout 03",
    location: "East Sector",
    battery: 64,
    temperature: 44,
    motor: "Warning",
    camera: "Online",
    gps: "Active",
    network: "Good",
    status: "Warning",
  },
  {
    id: "RS-04",
    name: "Rescue Scout 04",
    location: "South Zone",
    battery: 21,
    temperature: 36,
    motor: "Offline",
    camera: "Offline",
    gps: "Inactive",
    network: "Weak",
    status: "Critical",
  },
];

function StatusBadge({ status }) {
  const isHealthy = status === "Healthy";
  const isWarning = status === "Warning";

  return (
    <span
      className={`health-status ${
        isHealthy
          ? "healthy"
          : isWarning
          ? "warning"
          : "critical"
      }`}
    >
      {isHealthy ? (
        <CheckCircle2 size={14} />
      ) : (
        <XCircle size={14} />
      )}

      {status}
    </span>
  );
}

function RobotHealth() {
  const healthyCount = robotHealth.filter(
    (robot) => robot.status === "Healthy"
  ).length;

  const warningCount = robotHealth.filter(
    (robot) => robot.status === "Warning"
  ).length;

  const criticalCount = robotHealth.filter(
    (robot) => robot.status === "Critical"
  ).length;

  return (
    <div className="robot-health-page">

      <header className="health-header">
        <div>
          <p className="health-label">SYSTEM MONITORING</p>

          <h1>Robot Health</h1>

          <p>
            Monitor the health and operational condition
            of all rescue robots.
          </p>
        </div>

        <div className="live-indicator">
          <span></span>
          LIVE MONITORING
        </div>
      </header>

      <div className="health-summary">

        <div className="health-summary-card">
          <div className="summary-icon total">
            <Bot />
          </div>

          <div>
            <strong>{robotHealth.length}</strong>
            <span>Total Robots</span>
          </div>
        </div>

        <div className="health-summary-card">
          <div className="summary-icon healthy">
            <ShieldCheck />
          </div>

          <div>
            <strong>{healthyCount}</strong>
            <span>Healthy</span>
          </div>
        </div>

        <div className="health-summary-card">
          <div className="summary-icon warning">
            <Activity />
          </div>

          <div>
            <strong>{warningCount}</strong>
            <span>Warning</span>
          </div>
        </div>

        <div className="health-summary-card">
          <div className="summary-icon critical">
            <XCircle />
          </div>

          <div>
            <strong>{criticalCount}</strong>
            <span>Critical</span>
          </div>
        </div>

      </div>

      <div className="health-grid">

        {robotHealth.map((robot) => (
          <div
            className="health-card"
            key={robot.id}
          >

            <div className="health-card-header">

              <div className="health-robot-icon">
                <Bot size={25} />
              </div>

              <div className="health-robot-title">
                <h2>{robot.name}</h2>

                <span>{robot.id}</span>
              </div>

              <StatusBadge status={robot.status} />

            </div>

            <div className="health-location">
              <MapPin size={15} />
              {robot.location}
            </div>

            <div className="battery-section">

              <div className="battery-top">
                <span>
                  <Battery size={15} />
                  Battery Level
                </span>

                <strong>{robot.battery}%</strong>
              </div>

              <div className="battery-bar">
                <div
                  className={`battery-fill ${
                    robot.battery < 30
                      ? "low"
                      : robot.battery < 60
                      ? "medium"
                      : ""
                  }`}
                  style={{
                    width: `${robot.battery}%`,
                  }}
                ></div>
              </div>

            </div>

            <div className="health-temperature">

              <Thermometer size={18} />

              <div>
                <span>Temperature</span>
                <strong>{robot.temperature}°C</strong>
              </div>

            </div>

            <div className="health-checks">

              <div className="health-check">
                <Cpu size={16} />

                <div>
                  <span>Motor</span>
                  <strong
                    className={
                      robot.motor === "Healthy"
                        ? "ok"
                        : "bad"
                    }
                  >
                    {robot.motor}
                  </strong>
                </div>
              </div>

              <div className="health-check">
                <Camera size={16} />

                <div>
                  <span>Camera</span>
                  <strong
                    className={
                      robot.camera === "Online"
                        ? "ok"
                        : "bad"
                    }
                  >
                    {robot.camera}
                  </strong>
                </div>
              </div>

              <div className="health-check">
                <MapPin size={16} />

                <div>
                  <span>GPS</span>
                  <strong
                    className={
                      robot.gps === "Active"
                        ? "ok"
                        : "bad"
                    }
                  >
                    {robot.gps}
                  </strong>
                </div>
              </div>

              <div className="health-check">
                <Wifi size={16} />

                <div>
                  <span>Network</span>
                  <strong
                    className={
                      robot.network === "Weak"
                        ? "bad"
                        : "ok"
                    }
                  >
                    {robot.network}
                  </strong>
                </div>
              </div>

            </div>

            <div className="health-card-footer">
              <Radio size={14} />
              Last checked just now
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default RobotHealth;
