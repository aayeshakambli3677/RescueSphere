import { useEffect, useState } from "react";
import {
  Battery,
  Bot,
  CircleCheck,
  Search,
  Trash2,
  Plus,
  X,
} from "lucide-react";

import {
  getRobots,
  createRobot,
  deleteRobot,
} from "../services/robotService";

import "./Robots.css";

function Robots() {
  const [robots, setRobots] = useState([]);
  const [allRobots, setAllRobots] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    robot_type: "",
    battery_level: "",
  });

  // Load robots from backend
  const loadRobots = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getRobots();

      const robotData = Array.isArray(data) ? data : [];

      setRobots(robotData);
      setAllRobots(robotData);
    } catch (err) {
      console.error("Failed to load robots:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to load robots. Please check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRobots();
  }, []);

  // Form input change
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  // Add robot
  const handleAddRobot = async (event) => {
    event.preventDefault();

    if (creating) return;

    try {
      setCreating(true);

      const robotData = {
        name: formData.name.trim(),
        robot_type: formData.robot_type.trim(),
        battery_level: Number(formData.battery_level),
      };

      await createRobot(robotData);

      alert("Robot created successfully!");

      setFormData({
        name: "",
        robot_type: "",
        battery_level: "",
      });

      setShowForm(false);

      await loadRobots();
    } catch (err) {
      console.error("Failed to create robot:", err);

      alert(
        err.response?.data?.detail ||
          "Failed to create robot."
      );
    } finally {
      setCreating(false);
    }
  };

  // Delete robot
  const handleDelete = async (robotId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this robot?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(robotId);

      await deleteRobot(robotId);

      setRobots((currentRobots) =>
        currentRobots.filter(
          (robot) => robot.id !== robotId
        )
      );

      setAllRobots((currentRobots) =>
        currentRobots.filter(
          (robot) => robot.id !== robotId
        )
      );

      alert("Robot deleted successfully!");
    } catch (err) {
      console.error("Failed to delete robot:", err);

      alert(
        err.response?.data?.detail ||
          "Failed to delete robot."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Search robots
  const handleSearch = (event) => {
    const search = event.target.value
      .toLowerCase()
      .trim();

    if (!search) {
      setRobots(allRobots);
      return;
    }

    const filteredRobots = allRobots.filter((robot) =>
      robot.name?.toLowerCase().includes(search)
    );

    setRobots(filteredRobots);
  };

  // Active robot count
  const onlineCount = robots.filter(
    (robot) =>
      robot.is_active === true ||
      robot.status?.toLowerCase() === "online" ||
      robot.status?.toLowerCase() === "active"
  ).length;

  return (
    <div className="robots-page">

      <header className="robots-header">

        <div>
          <p className="robots-label">
            RESCUE FLEET
          </p>

          <h1>Robot Management</h1>

          <p>
            Monitor and manage rescue robots
            deployed in disaster zones.
          </p>
        </div>

        <button
          className="add-robot-btn"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add Robot
        </button>

      </header>

      <div className="robot-summary">

        <div className="robot-summary-card">

          <Bot />

          <div>
            <strong>{robots.length}</strong>
            <span>Total Robots</span>
          </div>

        </div>

        <div className="robot-summary-card online">

          <CircleCheck />

          <div>
            <strong>{onlineCount}</strong>
            <span>Active Robots</span>
          </div>

        </div>

      </div>

      <div className="robot-toolbar">

        <div className="robot-search">

          <Search size={18} />

          <input
            placeholder="Search robots..."
            onChange={handleSearch}
          />

        </div>

      </div>

      {loading && (
        <div className="robot-message">
          Loading robots...
        </div>
      )}

      {error && (
        <div className="robot-error">
          {error}
        </div>
      )}

      {!loading &&
        !error &&
        robots.length === 0 && (
          <div className="robot-message">
            No robots found. Add your first rescue robot.
          </div>
        )}

      {!loading &&
        !error &&
        robots.length > 0 && (

          <div className="robot-grid">

            {robots.map((robot) => (

              <div
                className="robot-card"
                key={robot.id}
              >

                <div className="robot-card-top">

                  <div className="robot-icon">
                    <Bot size={28} />
                  </div>

                  <span
                    className={`robot-status ${
                      robot.is_active
                        ? "online"
                        : "offline"
                    }`}
                  >
                    {robot.is_active
                      ? "Active"
                      : "Inactive"}
                  </span>

                </div>

                <div className="robot-info">

                  <h2>{robot.name}</h2>

                  <span className="robot-id">
                    Robot ID: {robot.id}
                  </span>

                  <p className="robot-type">
                    Type: {robot.robot_type}
                  </p>

                </div>

                <div className="robot-metrics">

                  <div className="robot-metric">

                    <Battery size={18} />

                    <div>
                      <span>
                        Battery
                      </span>

                      <strong>
                        {robot.battery_level ?? 0}%
                      </strong>
                    </div>

                  </div>

                  <div className="robot-metric">

                    <CircleCheck size={18} />

                    <div>
                      <span>
                        Status
                      </span>

                      <strong>
                        {robot.status || "Available"}
                      </strong>
                    </div>

                  </div>

                </div>

                <button
                  className="robot-delete"
                  onClick={() =>
                    handleDelete(robot.id)
                  }
                  disabled={deletingId === robot.id}
                >

                  <Trash2 size={16} />

                  {deletingId === robot.id
                    ? "Deleting..."
                    : "Delete Robot"}

                </button>

              </div>

            ))}

          </div>

        )}

      {showForm && (

        <div className="robot-modal">

          <div className="robot-modal-content">

            <div className="robot-modal-header">

              <h2>Add Rescue Robot</h2>

              <button
                type="button"
                onClick={() =>
                  setShowForm(false)
                }
              >
                <X size={20} />
              </button>

            </div>

            <form onSubmit={handleAddRobot}>

              <label>
                Robot Name
              </label>

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Example: Rescue Scout 01"
                required
              />

              <label>
                Robot Type
              </label>

              <input
                name="robot_type"
                value={formData.robot_type}
                onChange={handleChange}
                placeholder="Example: Ground Robot"
                required
              />

              <label>
                Battery Level (%)
              </label>

              <input
                name="battery_level"
                type="number"
                min="0"
                max="100"
                value={formData.battery_level}
                onChange={handleChange}
                placeholder="Example: 85"
                required
              />

              <button
                type="submit"
                className="save-robot-btn"
                disabled={creating}
              >
                {creating
                  ? "Adding..."
                  : "Add Robot"}
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Robots;