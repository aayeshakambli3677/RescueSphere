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

import { useEffect, useState } from "react";

import {
  getDisasters,
  getDisasterById,
  createDisaster,
} from "../services/disasterService";

import "./Disasters.css";

function Disasters() {
  const [disasters, setDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    disaster_type: "",
    description: "",
    location: "",
    severity: "Medium",
  });

  const loadDisasters = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDisasters();

      setDisasters(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load disasters:", err);

      setError(
        "Unable to load disasters. Please check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDisasters();
  }, []);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleReportDisaster = async (event) => {
    event.preventDefault();

    try {
      await createDisaster(formData);

      alert("Disaster reported successfully!");

      setFormData({
        title: "",
        disaster_type: "",
        description: "",
        location: "",
        severity: "Medium",
      });

      setShowForm(false);

      await loadDisasters();
    } catch (err) {
      console.error("Failed to report disaster:", err);

      alert(
        err.response?.data?.detail ||
          "Failed to report disaster."
      );
    }
  };

  const handleViewDetails = async (disasterId) => {
    try {
      const data = await getDisasterById(disasterId);

      alert(
        `Disaster Details\n\n` +
          `Title: ${data.title}\n` +
          `Type: ${data.disaster_type}\n` +
          `Description: ${data.description}\n` +
          `Location: ${data.location}\n` +
          `Severity: ${data.severity}`
      );
    } catch (err) {
      console.error(
        "Failed to load disaster details:",
        err
      );

      alert(
        err.response?.data?.detail ||
          "Failed to load disaster details."
      );
    }
  };

  const active = disasters.filter(
    (item) => item.severity !== "Resolved"
  ).length;

  const critical = disasters.filter(
    (item) => item.severity === "Critical"
  ).length;

  /*
    Backend Disaster API मध्ये victims field नाही.
    त्यामुळे affected people सध्या 0 दाखवले जातील.
  */
  const totalVictims = 0;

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

        <button
          className="report-disaster-btn"
          onClick={() => setShowForm(true)}
        >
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

      {loading && (
        <div className="robot-message">
          Loading disasters...
        </div>
      )}

      {error && (
        <div className="robot-error">
          {error}
        </div>
      )}

      {!loading &&
        !error &&
        disasters.length === 0 && (
          <div className="robot-message">
            No disaster records found.
          </div>
        )}

      {!loading &&
        !error &&
        disasters.length > 0 && (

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
                        className={`severity ${String(
                          disaster.severity
                        ).toLowerCase()}`}
                      >
                        {disaster.severity}
                      </span>

                    </div>

                    <span className="disaster-id">
                      DS-
                      {String(disaster.id).padStart(
                        3,
                        "0"
                      )}{" "}
                      • {disaster.disaster_type}
                    </span>

                    <div className="disaster-details">

                      <span>
                        <MapPin size={14} />
                        {disaster.location}
                      </span>

                      <span>
                        <Calendar size={14} />

                        {disaster.created_at
                          ? new Date(
                              disaster.created_at
                            ).toLocaleDateString()
                          : "--"}
                      </span>

                      <span>
                        <Clock size={14} />

                        {disaster.created_at
                          ? new Date(
                              disaster.created_at
                            ).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "--"}
                      </span>

                    </div>

                  </div>

                </div>

                <div className="disaster-stats">

                  <div>
                    <Users size={16} />
                    <strong>0</strong>
                    <span>Victims</span>
                  </div>

                  <div>
                    <ShieldAlert size={16} />
                    <strong>0</strong>
                    <span>Teams</span>
                  </div>

                </div>

                <div className="disaster-status">

                  <span
                    className={`incident-status ${String(
                      disaster.severity
                    ).toLowerCase()}`}
                  >
                    {disaster.severity ===
                    "Resolved" ? (
                      <CheckCircle2 size={14} />
                    ) : (
                      <Radio size={14} />
                    )}

                    {disaster.severity}
                  </span>

                  <button
                    onClick={() =>
                      handleViewDetails(
                        disaster.id
                      )
                    }
                  >
                    View Details →
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      {showForm && (

        <div className="disaster-modal">

          <div className="disaster-modal-content">

            <div className="disaster-modal-header">

              <h2>Report Disaster</h2>

              <button
                onClick={() =>
                  setShowForm(false)
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={handleReportDisaster}
            >

              <label>
                Disaster Title
              </label>

              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Example: Building Collapse"
                required
              />

              <label>
                Disaster Type
              </label>

              <input
                name="disaster_type"
                value={formData.disaster_type}
                onChange={handleChange}
                placeholder="Example: Building Collapse"
                required
              />

              <label>
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter disaster description"
                required
              />

              <label>
                Location
              </label>

              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Example: North Zone"
                required
              />

              <label>
                Severity
              </label>

              <select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
              >
                <option value="Medium">
                  Medium
                </option>

                <option value="High">
                  High
                </option>

                <option value="Critical">
                  Critical
                </option>
              </select>

              <button
                type="submit"
                className="save-disaster-btn"
              >
                Report Disaster
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Disasters;