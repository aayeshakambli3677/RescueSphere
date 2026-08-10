
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Radio,
  ShieldAlert,
  Users,
} from "lucide-react";

import "./Disasters.css";

const disasters = [
  {
    id: "DS-001",
    title: "Urban Building Collapse",
    type: "Building Collapse",
    location: "North Zone",
    date: "09 Aug 2026",
    time: "18:20",
    severity: "Critical",
    status: "Active",
    victims: 18,
    teams: 3,
  },
  {
    id: "DS-002",
    title: "Flood Emergency",
    type: "Flood",
    location: "Central District",
    date: "09 Aug 2026",
    time: "16:45",
    severity: "High",
    status: "Active",
    victims: 12,
    teams: 2,
  },
  {
    id: "DS-003",
    title: "Industrial Fire",
    type: "Fire",
    location: "East Sector",
    date: "09 Aug 2026",
    time: "14:10",
    severity: "High",
    status: "Under Control",
    victims: 7,
    teams: 2,
  },
  {
    id: "DS-004",
    title: "Road Accident",
    type: "Accident",
    location: "South Zone",
    date: "08 Aug 2026",
    time: "21:30",
    severity: "Medium",
    status: "Resolved",
    victims: 5,
    teams: 1,
  },
];

function Disasters() {
  const active = disasters.filter(
    (item) => item.status === "Active"
  ).length;

  const critical = disasters.filter(
    (item) => item.severity === "Critical"
  ).length;

  const totalVictims = disasters.reduce(
    (total, item) => total + item.victims,
    0
  );

  return (
    <div className="disasters-page">

      <header className="disasters-header">

        <div>
          <p className="disasters-label">
            EMERGENCY OPERATIONS
          </p>

          <h1>Disaster Management</h1>

          <p>
            Monitor disaster incidents and coordinate
            emergency rescue operations.
          </p>
        </div>

        <button className="report-disaster-btn">
          <AlertTriangle size={17} />
          Report Disaster
        </button>

      </header>

      <div className="disaster-summary">

        <div className="disaster-summary-card">
          <div className="disaster-summary-icon total">
            <Radio />
          </div>

          <div>
            <strong>{disasters.length}</strong>
            <span>Total Incidents</span>
          </div>
        </div>

        <div className="disaster-summary-card">
          <div className="disaster-summary-icon active">
            <ShieldAlert />
          </div>

          <div>
            <strong>{active}</strong>
            <span>Active Incidents</span>
          </div>
        </div>

        <div className="disaster-summary-card">
          <div className="disaster-summary-icon critical">
            <AlertTriangle />
          </div>

          <div>
            <strong>{critical}</strong>
            <span>Critical</span>
          </div>
        </div>

        <div className="disaster-summary-card">
          <div className="disaster-summary-icon victims">
            <Users />
          </div>

          <div>
            <strong>{totalVictims}</strong>
            <span>Affected People</span>
          </div>
        </div>

      </div>

      <div className="disaster-toolbar">

        <div>
          <h2>Active Disaster Incidents</h2>
          <span>Latest emergency situations</span>
        </div>

        <select>
          <option>All Severity</option>
          <option>Critical</option>
          <option>High</option>
          <option>Medium</option>
        </select>

      </div>

      <div className="disaster-list">

        {disasters.map((disaster) => (

          <div
            className="disaster-card"
            key={disaster.id}
          >

            <div className="disaster-card-left">

              <div className="disaster-icon">
                <AlertTriangle size={24} />
              </div>

              <div className="disaster-main">

                <div className="disaster-title-row">

                  <h3>{disaster.title}</h3>

                  <span
                    className={`severity ${disaster.severity.toLowerCase()}`}
                  >
                    {disaster.severity}
                  </span>

                </div>

                <span className="disaster-id">
                  {disaster.id} • {disaster.type}
                </span>

                <div className="disaster-details">

                  <span>
                    <MapPin size={14} />
                    {disaster.location}
                  </span>

                  <span>
                    <Calendar size={14} />
                    {disaster.date}
                  </span>

                  <span>
                    <Clock size={14} />
                    {disaster.time}
                  </span>

                </div>

              </div>

            </div>

            <div className="disaster-stats">

              <div>
                <Users size={16} />
                <strong>{disaster.victims}</strong>
                <span>Victims</span>
              </div>

              <div>
                <ShieldAlert size={16} />
                <strong>{disaster.teams}</strong>
                <span>Teams</span>
              </div>

            </div>

            <div className="disaster-status">

              <span
                className={`incident-status ${
                  disaster.status
                    .toLowerCase()
                    .replace(" ", "-")
                }`}
              >
                {disaster.status === "Resolved" ? (
                  <CheckCircle2 size={14} />
                ) : (
                  <Radio size={14} />
                )}

                {disaster.status}
              </span>

              <button>
                View Details →
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Disasters;
