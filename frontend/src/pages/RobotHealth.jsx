import { useEffect, useState } from "react";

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

import { getRobotHealth } from "../services/robotHealthService";

import "./RobotHealth.css";


function getHealthStatus(robot) {
  const values = [
    robot.motor_status,
    robot.camera_status,
    robot.gps_status,
    robot.network_status,
  ].map((value) => String(value || "").toLowerCase());

  if (
    values.includes("offline") ||
    values.includes("inactive") ||
    values.includes("critical")
  ) {
    return "Critical";
  }

  if (
    values.includes("warning") ||
    values.includes("weak")
  ) {
    return "Warning";
  }

  return "Healthy";
}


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
  const [robotHealth, setRobotHealth] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const loadRobotHealth = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getRobotHealth();

      console.log("Robot Health API data:", data);

      if (Array.isArray(data)) {
        setRobotHealth(data);
      } else {
        setRobotHealth([]);
      }
    } catch (err) {
      console.error("Failed to load robot health:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to load robot health records."
      );
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadRobotHealth();
  }, []);


  const healthyCount = robotHealth.filter(
    (robot) => getHealthStatus(robot) === "Healthy"
  ).length;


  const warningCount = robotHealth.filter(
    (robot) => getHealthStatus(robot) === "Warning"
  ).length;


  const criticalCount = robotHealth.filter(
    (robot) => getHealthStatus(robot) === "Critical"
  ).length;


  return (
    <div className="robot-health-page">

      <header className="health-header">

        <div>
          <p className="health-label">
            SYSTEM MONITORING
          </p>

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


      {loading && (
        <div className="health-message">
          Loading robot health...
        </div>
      )}


      {error && (
        <div className="health-error">
          {error}
        </div>
      )}


      {!loading &&
        !error &&
        robotHealth.length === 0 && (
          <div className="health-message">
            No robot health records found.
          </div>
        )}


      {!loading &&
        !error &&
        robotHealth.length > 0 && (

          <div className="health-grid">

            {robotHealth.map((robot) => {

              const status = getHealthStatus(robot);

              const battery = Number(
                robot.battery_level || 0
              );

              return (
                <div
                  className="health-card"
                  key={robot.id}
                >

                  <div className="health-card-header">

                    <div className="health-robot-icon">
                      <Bot size={25} />
                    </div>

                    <div className="health-robot-title">

                      <h2>
                        Rescue Scout{" "}
                        {String(robot.robot_id).padStart(
                          2,
                          "0"
                        )}
                      </h2>

                      <span>
                        Health ID: {robot.id}
                      </span>

                    </div>

                    <StatusBadge status={status} />

                  </div>


                  <div className="health-location">

                    <MapPin size={15} />

                    Robot ID: {robot.robot_id}

                  </div>


                  <div className="battery-section">

                    <div className="battery-top">

                      <span>
                        <Battery size={15} />
                        Battery Level
                      </span>

                      <strong>
                        {battery}%
                      </strong>

                    </div>


                    <div className="battery-bar">

                      <div
                        className={`battery-fill ${
                          battery < 30
                            ? "low"
                            : battery < 60
                            ? "medium"
                            : ""
                        }`}
                        style={{
                          width: `${battery}%`,
                        }}
                      />

                    </div>

                  </div>


                  <div className="health-temperature">

                    <Thermometer size={18} />

                    <div>

                      <span>
                        Temperature
                      </span>

                      <strong>
                        {robot.temperature}°C
                      </strong>

                    </div>

                  </div>


                  <div className="health-checks">

                    <div className="health-check">

                      <Cpu size={16} />

                      <div>

                        <span>
                          Motor
                        </span>

                        <strong
                          className={
                            String(
                              robot.motor_status
                            ).toLowerCase() ===
                            "healthy"
                              ? "ok"
                              : "bad"
                          }
                        >
                          {robot.motor_status}
                        </strong>

                      </div>

                    </div>


                    <div className="health-check">

                      <Camera size={16} />

                      <div>

                        <span>
                          Camera
                        </span>

                        <strong
                          className={
                            String(
                              robot.camera_status
                            ).toLowerCase() ===
                            "online"
                              ? "ok"
                              : "bad"
                          }
                        >
                          {robot.camera_status}
                        </strong>

                      </div>

                    </div>


                    <div className="health-check">

                      <MapPin size={16} />

                      <div>

                        <span>
                          GPS
                        </span>

                        <strong
                          className={
                            String(
                              robot.gps_status
                            ).toLowerCase() ===
                            "active"
                              ? "ok"
                              : "bad"
                          }
                        >
                          {robot.gps_status}
                        </strong>

                      </div>

                    </div>


                    <div className="health-check">

                      <Wifi size={16} />

                      <div>

                        <span>
                          Network
                        </span>

                        <strong
                          className={
                            String(
                              robot.network_status
                            ).toLowerCase() ===
                            "strong"
                              ? "ok"
                              : "bad"
                          }
                        >
                          {robot.network_status}
                        </strong>

                      </div>

                    </div>

                  </div>


                  <div className="health-card-footer">

                    <Radio size={14} />

                    Last checked just now

                  </div>

                </div>
              );
            })}

          </div>
        )}

    </div>
  );
}


export default RobotHealth;