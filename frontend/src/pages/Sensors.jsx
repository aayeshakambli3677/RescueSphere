import { useEffect, useState } from "react";

import {
  Activity,
  Battery,
  Flame,
  Gauge,
  MapPin,
  Radio,
  Thermometer,
  Wind,
  Wifi,
} from "lucide-react";

import { getSensors } from "../services/sensorService";

import "./Sensors.css";

function Sensors() {
  const [sensors, setSensors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSensors = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getSensors();

      if (Array.isArray(data)) {
        setSensors(data);
      } else {
        setSensors([]);
      }
    } catch (err) {
      console.error("Failed to load sensors:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to load sensors. Please check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSensors();
  }, []);

  const normal = sensors.filter(
    (sensor) =>
      String(sensor.status).toLowerCase() === "normal"
  ).length;

  const warning = sensors.filter(
    (sensor) =>
      String(sensor.status).toLowerCase() === "warning"
  ).length;

  const critical = sensors.filter(
    (sensor) =>
      String(sensor.status).toLowerCase() === "critical"
  ).length;

  const getSensorIcon = (type) => {
    const sensorType = String(type || "").toLowerCase();

    if (sensorType.includes("temperature")) {
      return Thermometer;
    }

    if (
      sensorType.includes("gas") ||
      sensorType.includes("air")
    ) {
      return Wind;
    }

    if (sensorType.includes("flame")) {
      return Flame;
    }

    if (
      sensorType.includes("distance") ||
      sensorType.includes("ultrasonic")
    ) {
      return Gauge;
    }

    if (sensorType.includes("battery")) {
      return Battery;
    }

    if (
      sensorType.includes("network") ||
      sensorType.includes("signal")
    ) {
      return Wifi;
    }

    return Activity;
  };

  return (
    <div className="sensors-page">

      <header className="sensors-header">

        <div>
          <p className="sensors-label">
            SENSOR NETWORK
          </p>

          <h1>Sensor Monitoring</h1>

          <p>
            Monitor environmental and robot sensor
            readings across rescue zones.
          </p>
        </div>

        <div className="sensor-live">
          <span></span>
          LIVE DATA
        </div>

      </header>

      <div className="sensor-summary">

        <div className="sensor-summary-card">
          <div className="sensor-summary-icon total">
            <Radio />
          </div>

          <div>
            <strong>{sensors.length}</strong>
            <span>Total Sensors</span>
          </div>
        </div>

        <div className="sensor-summary-card">
          <div className="sensor-summary-icon normal">
            <Activity />
          </div>

          <div>
            <strong>{normal}</strong>
            <span>Normal</span>
          </div>
        </div>

        <div className="sensor-summary-card">
          <div className="sensor-summary-icon warning">
            <Activity />
          </div>

          <div>
            <strong>{warning}</strong>
            <span>Warning</span>
          </div>
        </div>

        <div className="sensor-summary-card">
          <div className="sensor-summary-icon critical">
            <Flame />
          </div>

          <div>
            <strong>{critical}</strong>
            <span>Critical</span>
          </div>
        </div>

      </div>

      <div className="sensor-toolbar">

        <div>
          <h2>Sensor Readings</h2>
          <span>Real-time monitoring overview</span>
        </div>

        <select>
          <option>All Sensors</option>
          <option>Normal</option>
          <option>Warning</option>
          <option>Critical</option>
        </select>

      </div>

      {loading && (
        <div className="sensor-message">
          Loading sensors...
        </div>
      )}

      {error && (
        <div className="sensor-error">
          {error}
        </div>
      )}

      {!loading && !error && sensors.length === 0 && (
        <div className="sensor-message">
          No sensor records found.
        </div>
      )}

      {!loading && !error && sensors.length > 0 && (

        <div className="sensor-grid">

          {sensors.map((sensor) => {

            const Icon = getSensorIcon(
              sensor.sensor_type
            );

            return (
              <div
                className="sensor-card"
                key={sensor.id}
              >

                <div className="sensor-card-top">

                  <div className="sensor-icon">
                    <Icon size={23} />
                  </div>

                  <span
                    className={`sensor-status ${String(
                      sensor.status || ""
                    ).toLowerCase()}`}
                  >
                    {sensor.status}
                  </span>

                </div>

                <div className="sensor-info">

                  <h3>
                    {sensor.sensor_name}
                  </h3>

                  <span className="sensor-id">
                    SN-{String(sensor.id).padStart(3, "0")}
                  </span>

                </div>

                <div className="sensor-value">

                  <strong>
                    {sensor.sensor_value}
                  </strong>

                  <span>
                    {sensor.unit}
                  </span>

                </div>

                <div className="sensor-location">

                  <MapPin size={14} />

                  <span>
                    Sensor ID: {sensor.id}
                  </span>

                </div>

                <div className="sensor-footer">

                  <span>
                    Type
                  </span>

                  <strong>
                    {sensor.sensor_type}
                  </strong>

                </div>

              </div>
            );
          })}

        </div>

      )}

    </div>
  );
}

export default Sensors;