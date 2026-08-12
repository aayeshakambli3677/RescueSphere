import { useEffect, useState } from "react";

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

import { getVictims } from "../services/victimService";

import "./Victims.css";

function Victims() {
  const [victims, setVictims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadVictims = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getVictims();

      setVictims(data);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to load victims. Please check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVictims();
  }, []);

  const filteredVictims = victims.filter((victim) => {
    const searchText = search.toLowerCase();

    return (
      victim.name?.toLowerCase().includes(searchText) ||
      victim.location?.toLowerCase().includes(searchText) ||
      victim.condition?.toLowerCase().includes(searchText)
    );
  });

  const needsRescue = victims.filter(
    (victim) =>
      victim.condition?.toLowerCase().includes("need")
  ).length;

  const inProgress = victims.filter(
    (victim) =>
      victim.status?.toLowerCase() === "in progress"
  ).length;

  const rescued = victims.filter(
    (victim) =>
      victim.status?.toLowerCase() === "rescued"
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

          <span>
            AI detection results from rescue robots
          </span>
        </div>


        <div className="victim-search">

          <Search size={16} />

          <input
            placeholder="Search victims..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

        </div>

      </div>


      {loading && (
        <div className="robot-message">
          Loading victims...
        </div>
      )}


      {error && (
        <div className="robot-error">
          {error}
        </div>
      )}


      {!loading &&
        !error &&
        filteredVictims.length === 0 && (

          <div className="robot-message">
            No victim records found.
          </div>

        )}


      {!loading &&
        !error &&
        filteredVictims.length > 0 && (

          <div className="victim-grid">

            {filteredVictims.map((victim) => (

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
                      victim.condition
                        ?.toLowerCase()
                        .includes("need")
                        ? "needs-rescue"
                        : victim.status
                        ?.toLowerCase()
                        .includes("rescued")
                        ? "rescued"
                        : "rescue-in-progress"
                    }`}
                  >

                    {victim.condition
                      ?.toLowerCase()
                      .includes("need")
                      ? "Needs Rescue"
                      : victim.status
                      ?.toLowerCase()
                      .includes("rescued")
                      ? "Rescued"
                      : "Rescue In Progress"}

                  </span>

                </div>


                <div className="victim-info">

                  <h3>
                    {victim.name}
                  </h3>

                  <span className="victim-id">
                    V-{String(victim.id).padStart(3, "0")}
                  </span>

                </div>


                <div className="victim-location">

                  <MapPin size={14} />

                  <span>
                    {victim.location}
                  </span>

                </div>


                <div className="victim-meta">

                  <div>

                    <Camera size={14} />

                    <span>
                      Disaster ID: {victim.disaster_id}
                    </span>

                  </div>


                  <div>

                    <Clock size={14} />

                    <span>
                      Status: {victim.status}
                    </span>

                  </div>

                </div>


                <div className="confidence">

                  <div className="confidence-header">

                    <span>
                      Condition
                    </span>

                    <strong>
                      {victim.condition}
                    </strong>

                  </div>


                  <div className="confidence-bar">

                    <div
                      style={{
                        width: "100%",
                      }}
                    ></div>

                  </div>

                </div>


                <div className="victim-age">

                  <UserRound size={14} />

                  <span>
                    Age: {victim.age}
                  </span>

                </div>


                {/* VIEW DETAILS BUTTON */}

                <button
                  className="victim-details"
                  onClick={() => {
                    alert(
                      `Victim: ${victim.name}\n` +
                      `Age: ${victim.age}\n` +
                      `Condition: ${victim.condition}\n` +
                      `Location: ${victim.location}\n` +
                      `Disaster ID: ${victim.disaster_id}\n` +
                      `Status: ${victim.status}`
                    );
                  }}
                >
                  View Detection Details →
                </button>


              </div>

            ))}

          </div>

        )}

    </div>
  );
}

export default Victims;