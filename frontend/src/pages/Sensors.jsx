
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

import "./Sensors.css";

const sensors = [
  {
    id: "SN-001",
    name: "Temperature Sensor",
    type: "Temperature",
    location: "Rescue Scout 01",
    value: "38",
    unit: "°C",
    status: "Normal",
    icon: Thermometer,
  },
  {
    id: "SN-002",
    name: "Gas Detection Sensor",
    type: "Gas",
    location: "Rescue Scout 02",
    value: "12",
    unit: "PPM",
    status: "Normal",
    icon: Wind,
  },
  {
    id: "SN-003",
    name: "Flame Sensor",
    type: "Flame",
    location: "Rescue Scout 03",
    value: "Detected",
    unit: "",
    status: "Warning",
    icon: Flame,
  },
  {
    id: "SN-004",
    name: "Distance Sensor",
    type: "Ultrasonic",
    location: "Rescue Scout 01",
    value: "2.4",
    unit: "m",
    status: "Normal",
    icon: Gauge,
  },
  {
    id: "SN-005",
    name: "Battery Sensor",
    type: "Battery",
    location: "Rescue Scout 04",
    value: "21",
    unit: "%",
    status: "Critical",
    icon: Battery,
  },
  {
    id: "SN-006",
    name: "Signal Sensor",
    type: "Network",
    location: "Rescue Scout 02",
    value: "Strong",
    unit: "",
    status: "Normal",
    icon: Wifi,
  },
];

function Sensors() {
  const normal = sensors.filter(
    (sensor) => sensor.status === "Normal"
  ).length;

  const warning = sensors.filter(
    (sensor) => sensor.status === "Warning"
  ).length;

  const critical = sensors.filter(
    (sensor) => sensor.status === "Critical"
  ).length;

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

      <div className="sensor-grid">

        {sensors.map((sensor) => {

          const Icon = sensor.icon;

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
                  className={`sensor-status ${sensor.status.toLowerCase()}`}
                >
                  {sensor.status}
                </span>

              </div>

              <div className="sensor-info">

                <h3>{sensor.name}</h3>

                <span className="sensor-id">
                  {sensor.id}
                </span>

              </div>

              <div className="sensor-value">

                <strong>{sensor.value}</strong>

                <span>{sensor.unit}</span>

              </div>

              <div className="sensor-location">

                <MapPin size={14} />

                <span>{sensor.location}</span>

              </div>

              <div className="sensor-footer">

                <span>
                  Type
                </span>

                <strong>
                  {sensor.type}
                </strong>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Sensors;
