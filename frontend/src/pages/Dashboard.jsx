
import {
  Activity,
  AlertTriangle,
  Bot,
  ChevronRight,
  CircleCheck,
  MapPin,
  Radio,
  ShieldAlert,
  Users,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "./Dashboard.css";

const stats = [
  {
    title: "Active Robots",
    value: "08",
    status: "6 online",
    icon: Bot,
  },
  {
    title: "Active Missions",
    value: "05",
    status: "2 high priority",
    icon: Activity,
  },
  {
    title: "Victims Detected",
    value: "24",
    status: "7 require rescue",
    icon: Users,
  },
  {
    title: "Active Alerts",
    value: "03",
    status: "Needs attention",
    icon: ShieldAlert,
  },
];

const recentMissions = [
  {
    id: "MS-1024",
    location: "Central District",
    robot: "RS-04",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "MS-1023",
    location: "North Zone",
    robot: "RS-02",
    priority: "Medium",
    status: "Completed",
  },
  {
    id: "MS-1022",
    location: "East Sector",
    robot: "RS-07",
    priority: "High",
    status: "In Progress",
  },
];

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-content">

      {/* Statistics */}
      <section className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={21} />
                </div>

                <span className="stat-live">LIVE</span>
              </div>

              <h3>{stat.value}</h3>

              <p>{stat.title}</p>

              <span className="stat-status">
                {stat.status}
              </span>
            </div>
          );
        })}
      </section>

      {/* Rescue Operations + Emergency Alerts */}
      <section className="dashboard-grid">

        {/* Rescue Operations */}
        <div className="panel map-panel">
          <div className="panel-header">
            <div>
              <h2>Rescue Operations</h2>
              <p>Live operational overview</p>
            </div>

            <button
              className="view-button"
              onClick={() => navigate("/missions")}
            >
              Full Map
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="rescue-map">
            <div className="map-grid" />

            <div className="map-point point-one">
              <span />
              <label>Robot RS-04</label>
            </div>

            <div className="map-point point-two">
              <span />
              <label>Victim Zone</label>
            </div>

            <div className="map-point point-three">
              <span />
              <label>Mission MS-1024</label>
            </div>

            <div className="map-center">
              <MapPin size={24} />
            </div>
          </div>
        </div>

        {/* Emergency Alerts */}
        <div className="panel alert-panel">
          <div className="panel-header">
            <div>
              <h2>Emergency Alerts</h2>
              <p>Requires immediate attention</p>
            </div>

            <span className="alert-count">03</span>
          </div>

          <div className="alert-list">

            <div className="alert-item critical">
              <div className="alert-icon">
                <AlertTriangle size={18} />
              </div>

              <div>
                <strong>High Gas Level</strong>
                <p>Robot RS-04 • Zone A</p>
                <span>2 min ago</span>
              </div>
            </div>

            <div className="alert-item warning">
              <div className="alert-icon">
                <Radio size={18} />
              </div>

              <div>
                <strong>Communication Delay</strong>
                <p>Robot RS-07 • East Sector</p>
                <span>8 min ago</span>
              </div>
            </div>

            <div className="alert-item info">
              <div className="alert-icon">
                <Users size={18} />
              </div>

              <div>
                <strong>Victim Detected</strong>
                <p>North Zone • Confidence 94%</p>
                <span>12 min ago</span>
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* Recent Missions */}
      <section className="panel missions-panel">

        <div className="panel-header">
          <div>
            <h2>Recent Rescue Missions</h2>
            <p>Latest mission activity</p>
          </div>

          <button
            className="view-button"
            onClick={() => navigate("/missions")}
          >
            View All
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="mission-table">

          <div className="table-row table-head">
            <span>MISSION</span>
            <span>LOCATION</span>
            <span>ROBOT</span>
            <span>PRIORITY</span>
            <span>STATUS</span>
          </div>

          {recentMissions.map((mission) => (
            <div
              className="table-row"
              key={mission.id}
            >
              <strong>{mission.id}</strong>

              <span>{mission.location}</span>

              <span>{mission.robot}</span>

              <span
                className={`priority ${mission.priority.toLowerCase()}`}
              >
                {mission.priority}
              </span>

              <span className="mission-status">
                <CircleCheck size={15} />
                {mission.status}
              </span>
            </div>
          ))}

        </div>

      </section>

    </div>
  );
}

export default Dashboard;
