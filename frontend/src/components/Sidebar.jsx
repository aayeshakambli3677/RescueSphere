import {
  Activity,
  AlertTriangle,
  Bell,
  Bot,
  Camera,
  HeartPulse,
  MapPin,
  Radio,
  ShieldAlert,
  Users,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <ShieldAlert size={25} />
        </div>

        <div>
          <h2>RescueSphere</h2>
          <span>AI Rescue System</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">MAIN</div>

        <button
          className={`nav-item ${
            isActive("/dashboard") ? "active" : ""
          }`}
          onClick={() => navigate("/dashboard")}
        >
          <Activity size={19} />
          <span>Dashboard</span>
        </button>

        <button
          className={`nav-item ${
            isActive("/robots") ? "active" : ""
          }`}
          onClick={() => navigate("/robots")}
        >
          <Bot size={19} />
          <span>Robots</span>
        </button>

        <button
          className={`nav-item ${
            isActive("/robot-health") ? "active" : ""
          }`}
          onClick={() => navigate("/robot-health")}
        >
          <HeartPulse size={19} />
          <span>Robot Health</span>
        </button>

        <button
          className={`nav-item ${
            isActive("/sensors") ? "active" : ""
          }`}
          onClick={() => navigate("/sensors")}
        >
          <Radio size={19} />
          <span>Sensors</span>
        </button>

        <button
          className={`nav-item ${
            isActive("/disasters") ? "active" : ""
          }`}
          onClick={() => navigate("/disasters")}
        >
          <AlertTriangle size={19} />
          <span>Disasters</span>
        </button>

        <div className="nav-section">RESCUE</div>

        <button
          className={`nav-item ${
            isActive("/victims") ? "active" : ""
          }`}
          onClick={() => navigate("/victims")}
        >
          <Users size={19} />
          <span>Victims</span>
        </button>

        <button
          className={`nav-item ${
            isActive("/missions") ? "active" : ""
          }`}
          onClick={() => navigate("/missions")}
        >
          <MapPin size={19} />
          <span>Missions</span>
        </button>

        <button
          className={`nav-item ${
            isActive("/camera") ? "active" : ""
          }`}
          onClick={() => navigate("/camera")}
        >
          <Camera size={19} />
          <span>Live Camera</span>
        </button>

        <button
          className={`nav-item ${
            isActive("/alerts") ? "active" : ""
          }`}
          onClick={() => navigate("/alerts")}
        >
          <ShieldAlert size={19} />
          <span>Alerts</span>
          <span className="nav-badge">3</span>
        </button>

        <button
          className={`nav-item ${
            isActive("/notifications") ? "active" : ""
          }`}
          onClick={() => navigate("/notifications")}
        >
          <Bell size={19} />
          <span>Notifications</span>
        </button>
      </nav>

      <div className="sidebar-status">
        <div className="status-dot" />

        <div>
          <strong>System Online</strong>
          <span>All services operational</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;