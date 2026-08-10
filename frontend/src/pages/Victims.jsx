
import {
  AlertTriangle,
  Brain,
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  Shield,
  UserRound,
} from "lucide-react";

import "./Victims.css";

const victims = [
  {
    id: "V-001",
    name: "Detected Person #01",
    location: "North Zone",
    detectedBy: "Rescue Scout 01",
    time: "18:42",
    confidence: 96,
    status: "Needs Rescue",
  },
  {
    id: "V-002",
    name: "Detected Person #02",
    location: "Central District",
    detectedBy: "Rescue Scout 02",
    time: "18:35",
    confidence: 91,
    status: "Rescue In Progress",
  },
  {
    id: "V-003",
    name: "Detected Person #03",
    location: "East Sector",
    detectedBy: "Rescue Scout 03",
    time: "18:21",
    confidence: 87,
    status: "Needs Rescue",
  },
  {
    id: "V-004",
    name: "Detected Person #04",
    location: "South Zone",
    detectedBy: "Rescue Scout 04",
    time: "17:58",
    confidence: 78,
    status: "Rescued",
  },
];

function Victims() {
  const needsRescue = victims.filter(
    (victim) => victim.status === "Needs Rescue"
  ).length;

  const inProgress = victims.filter(
    (victim) => victim.status === "Rescue In Progress"
  ).length;

  const rescued = victims.filter(
    (victim) => victim.status === "Rescued"
  ).length;

  return (
    <div className="victims-page">

      <header className="victims-header">

        <div>
          <p className="victims-label">
            AI VICTIM DETECTION
          </p>

          <h1>Victim Detection</h1>

          <p>
            Monitor AI-detected victims and coordinate
            rescue operations in real time.
          </p>
        </div>

        <div className="ai-status">
          <Brain size={17} />
          AI SYSTEM ACTIVE
        </div>

      </header>

      <div className="victim-summary">

        <div className="victim-summary-card">
          <div className="victim-summary-icon total">
            <UserRound />
          </div>

          <div>
            <strong>{victims.length}</strong>
            <span>Total Detected</span>
          </div>
        </div>

        <div className="victim-summary-card">
          <div className="victim-summary-icon danger">
            <AlertTriangle />
          </div>

          <div>
            <strong>{needsRescue}</strong>
            <span>Needs Rescue</span>
          </div>
        </div>

        <div className="victim-summary-card">
          <div className="victim-summary-icon progress">
            <Shield />
          </div>

          <div>
            <strong>{inProgress}</strong>
            <span>Rescue In Progress</span>
          </div>
        </div>

        <div className="victim-summary-card">
          <div className="victim-summary-icon rescued">
            <CheckCircle2 />
          </div>

          <div>
            <strong>{rescued}</strong>
            <span>Rescued</span>
          </div>
        </div>

      </div>

      <div className="victim-toolbar">

        <div>
          <h2>Detected Victims</h2>
          <span>AI detection results from rescue robots</span>
        </div>

        <div className="victim-search">
          <Search size={16} />
          <input placeholder="Search victims..." />
        </div>

      </div>

      <div className="victim-grid">

        {victims.map((victim) => (

          <div
            className="victim-card"
            key={victim.id}
          >

            <div className="victim-card-top">

              <div className="victim-avatar">
                <UserRound size={25} />
              </div>

              <span
                className={`victim-status ${
                  victim.status
                    .toLowerCase()
                    .replaceAll(" ", "-")
                }`}
              >
                {victim.status}
              </span>

            </div>

            <div className="victim-info">

              <h3>{victim.name}</h3>

              <span className="victim-id">
                {victim.id}
              </span>

            </div>

            <div className="victim-location">

              <MapPin size={14} />

              <span>{victim.location}</span>

            </div>

            <div className="victim-meta">

              <div>
                <Camera size={14} />
                <span>{victim.detectedBy}</span>
              </div>

              <div>
                <Clock size={14} />
                <span>{victim.time}</span>
              </div>

            </div>

            <div className="confidence">

              <div className="confidence-header">
                <span>AI Confidence</span>
                <strong>{victim.confidence}%</strong>
              </div>

              <div className="confidence-bar">
                <div
                  style={{
                    width: `${victim.confidence}%`,
                  }}
                ></div>
              </div>

            </div>

            <button className="victim-details">
              View Detection Details →
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Victims;
