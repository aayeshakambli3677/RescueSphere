import { Bell, Wifi } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Topbar.css";

function Topbar({ title = "Dashboard", description = "" }) {
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div className="topbar-heading">
        <p className="header-label">RESCUE COMMAND CENTER</p>

        <h1>{title}</h1>

        {description && (
          <p className="header-description">{description}</p>
        )}
      </div>

      <div className="header-actions">
        <div className="connection-status">
          <Wifi size={17} />
          System Connected
        </div>

        <button
          className="topbar-notification"
          onClick={() => navigate("/notifications")}
          title="Notifications"
        >
          <Bell size={19} />
          <span>3</span>
        </button>

        <div className="user-profile">
          <div className="profile-avatar">A</div>

          <div>
            <strong>Administrator</strong>
            <span>Command Center</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;