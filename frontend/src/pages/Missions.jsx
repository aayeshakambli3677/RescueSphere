import {
  Bot,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Play,
  Shield,
  Users,
  X,
} from "lucide-react";

import { useEffect, useState } from "react";

import {
  createMission,
  getMissions,
  getMissionById,
} from "../services/missionService";

import "./Missions.css";

function Missions() {
  const [missionList, setMissionList] = useState([]);

  const [creating, setCreating] = useState(false);

  const [filter, setFilter] = useState("All Missions");

  const [selectedMission, setSelectedMission] =
    useState(null);

  const [loadingDetails, setLoadingDetails] =
    useState(false);

  useEffect(() => {
    loadMissions();
  }, []);

  const loadMissions = async () => {
    try {
      const data = await getMissions();

      console.log("Missions from backend:", data);

      if (Array.isArray(data)) {
        const formattedMissions = data.map(
          (mission, index) => ({
            backendId: mission.id,

            id: mission.id
              ? `MS-${String(mission.id).padStart(3, "0")}`
              : `MS-${String(index + 1).padStart(
                  3,
                  "0"
                )}`,

            title:
              mission.mission_type ||
              "Rescue Mission",

            robot: mission.robot_id
              ? `Rescue Scout ${String(
                  mission.robot_id
                ).padStart(2, "0")}`
              : "Unassigned",

            location:
              mission.location || "Unknown",

            team:
              mission.team || "Unassigned",

            priority:
              mission.priority || "Medium",

            status:
              mission.status || "Pending",

            progress:
              Number(mission.progress) || 0,

            victims:
              Number(mission.victims) || 0,

            startTime:
              mission.start_time || "--",
          })
        );

        setMissionList(formattedMissions);
      }
    } catch (error) {
      console.error(
        "Failed to load missions:",
        error
      );
    }
  };

  const handleCreateMission = async () => {
    if (creating) return;

    try {
      setCreating(true);

      const missionData = {
        disaster_id: 1,
        robot_id: 1,
        mission_type: "Search and Rescue",
        location: "North Zone",
        team: "Alpha Team",
        priority: "Medium",
        status: "Pending",
        progress: 0,
        victims: 0,
        start_time: "18:10",
      };

      const response =
        await createMission(missionData);

      console.log(
        "Mission created:",
        response
      );

      alert(
        "Mission created successfully!"
      );

      await loadMissions();
    } catch (error) {
      console.error(
        "Failed to create mission:",
        error
      );

      alert(
        error.response?.data?.detail ||
          "Failed to create mission."
      );
    } finally {
      setCreating(false);
    }
  };

  const handleViewMission = async (missionId) => {
    if (!missionId) {
      alert("Mission ID not found.");
      return;
    }

    try {
      setLoadingDetails(true);

      const data =
        await getMissionById(missionId);

      console.log(
        "Mission details:",
        data
      );

      setSelectedMission(data);
    } catch (error) {
      console.error(
        "Failed to load mission details:",
        error
      );

      alert(
        error.response?.data?.detail ||
          "Failed to load mission details."
      );
    } finally {
      setLoadingDetails(false);
    }
  };

  const active = missionList.filter(
    (mission) =>
      mission.status === "Active"
  ).length;

  const completed = missionList.filter(
    (mission) =>
      mission.status === "Completed"
  ).length;

  const totalVictims =
    missionList.reduce(
      (total, mission) =>
        total +
        Number(mission.victims || 0),
      0
    );

  const filteredMissions =
    filter === "All Missions"
      ? missionList
      : missionList.filter(
          (mission) =>
            mission.status === filter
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
            Create, monitor and manage active
            rescue missions across disaster
            zones.
          </p>
        </div>

        <button
          className="create-mission-btn"
          onClick={handleCreateMission}
          disabled={creating}
        >
          <Play size={16} />

          {creating
            ? "Creating..."
            : "Create Mission"}
        </button>

      </header>

      <div className="mission-summary">

        <div className="mission-summary-card">
          <div className="mission-summary-icon total">
            <Navigation />
          </div>

          <div>
            <strong>
              {missionList.length}
            </strong>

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
            <strong>
              {totalVictims}
            </strong>

            <span>People Assisted</span>
          </div>
        </div>

      </div>

      <div className="mission-toolbar">

        <div>
          <h2>Mission Operations</h2>

          <span>
            Current rescue mission status
          </span>
        </div>

        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        >
          <option>All Missions</option>
          <option>Active</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>

      </div>

      <div className="mission-list">

        {filteredMissions.length === 0 ? (

          <div className="mission-card">
            <p>
              No missions found.
            </p>
          </div>

        ) : (

          filteredMissions.map(
            (mission) => (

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
                      <h3>
                        {mission.title}
                      </h3>

                      <span>
                        {mission.id}
                      </span>
                    </div>

                  </div>

                  <span
                    className={`mission-priority ${String(
                      mission.priority
                    ).toLowerCase()}`}
                  >
                    {mission.priority}
                  </span>

                </div>

                <div className="mission-details">

                  <div>
                    <Bot size={15} />
                    <span>
                      {mission.robot}
                    </span>
                  </div>

                  <div>
                    <MapPin size={15} />
                    <span>
                      {mission.location}
                    </span>
                  </div>

                  <div>
                    <Shield size={15} />
                    <span>
                      {mission.team}
                    </span>
                  </div>

                  <div>
                    <Clock size={15} />
                    <span>
                      {mission.startTime}
                    </span>
                  </div>

                </div>

                <div className="mission-progress">

                  <div className="progress-header">

                    <span>
                      Mission Progress
                    </span>

                    <strong>
                      {mission.progress}%
                    </strong>

                  </div>

                  <div className="progress-bar">

                    <div
                      style={{
                        width: `${mission.progress}%`,
                      }}
                    />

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
                    className={`mission-status ${String(
                      mission.status
                    ).toLowerCase()}`}
                  >

                    {mission.status ===
                    "Completed" ? (
                      <CheckCircle2
                        size={14}
                      />
                    ) : mission.status ===
                      "Active" ? (
                      <Play size={14} />
                    ) : (
                      <Clock size={14} />
                    )}

                    {mission.status}

                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      handleViewMission(
                        mission.backendId
                      )
                    }
                    disabled={loadingDetails}
                  >
                    {loadingDetails
                      ? "Loading..."
                      : "View Mission →"}
                  </button>

                </div>

              </div>

            )
          )

        )}

      </div>


      {/* ================================
          VIEW MISSION MODAL
      ================================= */}

      {selectedMission && (

        <div className="mission-modal">

          <div className="mission-modal-content">

            <div className="mission-modal-header">

              <div>
                <h2>
                  Mission Details
                </h2>

                <span>
                  Mission ID:{" "}
                  {selectedMission.id
                    ? `MS-${String(
                        selectedMission.id
                      ).padStart(3, "0")}`
                    : "--"}
                </span>
              </div>

              <button
                type="button"
                className="mission-modal-close"
                onClick={() =>
                  setSelectedMission(null)
                }
              >
                <X size={20} />
              </button>

            </div>


            <div className="mission-modal-body">

              <div className="mission-detail-row">
                <strong>
                  Mission Type
                </strong>

                <span>
                  {selectedMission.mission_type ||
                    "Search and Rescue"}
                </span>
              </div>


              <div className="mission-detail-row">
                <strong>
                  Disaster ID
                </strong>

                <span>
                  {selectedMission.disaster_id ||
                    "--"}
                </span>
              </div>


              <div className="mission-detail-row">
                <strong>
                  Robot ID
                </strong>

                <span>
                  {selectedMission.robot_id ||
                    "--"}
                </span>
              </div>


              <div className="mission-detail-row">
                <strong>
                  Location
                </strong>

                <span>
                  {selectedMission.location ||
                    "--"}
                </span>
              </div>


              <div className="mission-detail-row">
                <strong>
                  Team
                </strong>

                <span>
                  {selectedMission.team ||
                    "Unassigned"}
                </span>
              </div>


              <div className="mission-detail-row">
                <strong>
                  Priority
                </strong>

                <span>
                  {selectedMission.priority ||
                    "Medium"}
                </span>
              </div>


              <div className="mission-detail-row">
                <strong>
                  Status
                </strong>

                <span>
                  {selectedMission.status ||
                    "Pending"}
                </span>
              </div>


              <div className="mission-detail-row">
                <strong>
                  Progress
                </strong>

                <span>
                  {selectedMission.progress ?? 0}%
                </span>
              </div>


              <div className="mission-detail-row">
                <strong>
                  Victims
                </strong>

                <span>
                  {selectedMission.victims ?? 0}
                </span>
              </div>


              <div className="mission-detail-row">
                <strong>
                  Start Time
                </strong>

                <span>
                  {selectedMission.start_time ||
                    "--"}
                </span>
              </div>

            </div>


            <div className="mission-modal-footer">

              <button
                type="button"
                onClick={() =>
                  setSelectedMission(null)
                }
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Missions;