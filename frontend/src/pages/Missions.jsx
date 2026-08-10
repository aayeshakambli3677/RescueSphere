
import {
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Play,
  Shield,
  Users,
} from "lucide-react";

import "./Missions.css";

const missions = [
  {
    id: "MS-001",
    title: "North Zone Rescue",
    robot: "Rescue Scout 01",
    location: "North Zone",
    team: "Alpha Team",
    priority: "Critical",
    status: "Active",
    progress: 72,
    victims: 8,
    startTime: "18:10",
  },
  {
    id: "MS-002",
    title: "Central Flood Search",
    robot: "Rescue Scout 02",
    location: "Central District",
    team: "Bravo Team",
    priority: "High",
    status: "Active",
    progress: 48,
    victims: 5,
    startTime: "17:35",
  },
  {
    id: "MS-003",
    title: "East Sector Fire Rescue",
    robot: "Rescue Scout 03",
    location: "East Sector",
    team: "Charlie Team",
    priority: "High",
    status: "Completed",
    progress: 100,
    victims: 7,
    startTime: "14:20",
  },
  {
    id: "MS-004",
    title: "South Zone Assessment",
    robot: "Rescue Scout 04",
    location: "South Zone",
    team: "Delta Team",
    priority: "Medium",
    status: "Pending",
    progress: 0,
    victims: 3,
    startTime: "19:00",
  },
];

function Missions() {
  const active = missions.filter(
    (mission) => mission.status === "Active"
  ).length;

  const completed = missions.filter(
    (mission) => mission.status === "Completed"
  ).length;

  const pending = missions.filter(
    (mission) => mission.status === "Pending"
  ).length;

  const totalVictims = missions.reduce(
    (total, mission) => total + mission.victims,
    0
  );

  return (
    <div className="missions-page">

      <header className="missions-header">

        <div>
          <p className="missions-label">
            RESCUE OPERATIONS
          </p>

          <h1>Rescue Missions</h1>

          <p>
            Create, monitor and manage active rescue
            missions across disaster zones.
          </p>
        </div>

        <button className="create-mission-btn">
          <Play size={16} />
          Create Mission
        </button>

      </header>

      <div className="mission-summary">

        <div className="mission-summary-card">
          <div className="mission-summary-icon total">
            <Navigation />
          </div>

          <div>
            <strong>{missions.length}</strong>
            <span>Total Missions</span>
          </div>
        </div>

        <div className="mission-summary-card">
          <div className="mission-summary-icon active">
            <Play />
          </div>

          <div>
            <strong>{active}</strong>
            <span>Active</span>
          </div>
        </div>

        <div className="mission-summary-card">
          <div className="mission-summary-icon completed">
            <CheckCircle2 />
          </div>

          <div>
            <strong>{completed}</strong>
            <span>Completed</span>
          </div>
        </div>

        <div className="mission-summary-card">
          <div className="mission-summary-icon victims">
            <Users />
          </div>

          <div>
            <strong>{totalVictims}</strong>
            <span>People Assisted</span>
          </div>
        </div>

      </div>

      <div className="mission-toolbar">

        <div>
          <h2>Mission Operations</h2>
          <span>Current rescue mission status</span>
        </div>

        <select>
          <option>All Missions</option>
          <option>Active</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>

      </div>

      <div className="mission-list">

        {missions.map((mission) => (

          <div
            className="mission-card"
            key={mission.id}
          >

            <div className="mission-top">

              <div className="mission-title">

                <div className="mission-icon">
                  <Navigation size={22} />
                </div>

                <div>
                  <h3>{mission.title}</h3>

                  <span>
                    {mission.id}
                  </span>
                </div>

              </div>

              <span
                className={`mission-priority ${mission.priority.toLowerCase()}`}
              >
                {mission.priority}
              </span>

            </div>

            <div className="mission-details">

              <div>
                <Bot size={15} />
                <span>{mission.robot}</span>
              </div>

              <div>
                <MapPin size={15} />
                <span>{mission.location}</span>
              </div>

              <div>
                <Shield size={15} />
                <span>{mission.team}</span>
              </div>

              <div>
                <Clock size={15} />
                <span>{mission.startTime}</span>
              </div>

            </div>

            <div className="mission-progress">

              <div className="progress-header">

                <span>Mission Progress</span>

                <strong>
                  {mission.progress}%
                </strong>

              </div>

              <div className="progress-bar">
                <div
                  style={{
                    width: `${mission.progress}%`,
                  }}
                ></div>
              </div>

            </div>

            <div className="mission-bottom">

              <div className="mission-victims">
                <Users size={15} />
                <span>
                  {mission.victims} people
                </span>
              </div>

              <span
                className={`mission-status ${mission.status.toLowerCase()}`}
              >
                {mission.status === "Completed" ? (
                  <CheckCircle2 size={14} />
                ) : mission.status === "Active" ? (
                  <Play size={14} />
                ) : (
                  <Clock size={14} />
                )}

                {mission.status}
              </span>

              <button>
                View Mission →
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Missions;