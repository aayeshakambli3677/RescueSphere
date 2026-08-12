import { useEffect, useState } from "react";

import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldAlert,
  Siren,
  TriangleAlert,
} from "lucide-react";

import {
  getAlerts,
  resolveAlert,
} from "../services/alertService";

import "./Alerts.css";


function Alerts() {

  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAlert, setSelectedAlert] = useState(null);


  const loadAlerts = async () => {
    try {

      setLoading(true);
      setError("");

      const data = await getAlerts();

      setAlerts(data);

    } catch (err) {

      console.error("Error loading alerts:", err);

      setError(
        "Unable to load alerts. Please check whether the backend is running."
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {
    loadAlerts();
  }, []);


  const active = alerts.filter(
    (alert) => !alert.is_resolved
  ).length;


  const critical = alerts.filter(
    (alert) =>
      alert.severity?.toLowerCase() === "critical"
  ).length;


  const warning = alerts.filter(
    (alert) =>
      alert.severity?.toLowerCase() === "warning"
  ).length;


  const resolved = alerts.filter(
    (alert) => alert.is_resolved
  ).length;


  const formatTime = (date) => {

    if (!date) {
      return "--";
    }

    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };


  const getStatus = (alert) => {

    return alert.is_resolved
      ? "Resolved"
      : "Active";
  };


  const handleResolve = async (alertId) => {

    try {

      await resolveAlert(alertId);

      await loadAlerts();

    } catch (err) {

      console.error(
        "Error resolving alert:",
        err
      );

      setError(
        "Unable to resolve alert."
      );

    }
  };


  const handleViewDetails = (alertItem) => {

    setSelectedAlert(alertItem);

  };


  const closeDetails = () => {

    setSelectedAlert(null);

  };


  return (
    <div className="alerts-page">


      <header className="alerts-header">

        <div>

          <p className="alerts-label">
            EMERGENCY MONITORING
          </p>

          <h1>
            Emergency Alerts
          </h1>

          <p>
            Monitor critical events, robot warnings and
            rescue operation notifications.
          </p>

        </div>


        <div className="alert-system-status">

          <span className="status-dot"></span>

          ALERT SYSTEM ACTIVE

        </div>

      </header>



      <div className="alert-summary">


        <div className="alert-summary-card">

          <div className="alert-summary-icon total">
            <Bell />
          </div>

          <div>

            <strong>
              {alerts.length}
            </strong>

            <span>
              Total Alerts
            </span>

          </div>

        </div>



        <div className="alert-summary-card">

          <div className="alert-summary-icon critical">
            <Siren />
          </div>

          <div>

            <strong>
              {critical}
            </strong>

            <span>
              Critical
            </span>

          </div>

        </div>



        <div className="alert-summary-card">

          <div className="alert-summary-icon warning">
            <TriangleAlert />
          </div>

          <div>

            <strong>
              {warning}
            </strong>

            <span>
              Warnings
            </span>

          </div>

        </div>



        <div className="alert-summary-card">

          <div className="alert-summary-icon resolved">
            <CheckCircle2 />
          </div>

          <div>

            <strong>
              {resolved}
            </strong>

            <span>
              Resolved
            </span>

          </div>

        </div>


      </div>



      <div className="alerts-toolbar">

        <div>

          <h2>
            Alert Center
          </h2>

          <span>
            Latest emergency events
          </span>

        </div>


        <div className="alert-filter">

          <select>

            <option>
              All Alerts
            </option>

            <option>
              Critical
            </option>

            <option>
              Warning
            </option>

            <option>
              Info
            </option>

          </select>


          <select>

            <option>
              All Status
            </option>

            <option>
              Active
            </option>

            <option>
              Resolved
            </option>

          </select>

        </div>

      </div>



      {loading && (

        <div className="robot-message">
          Loading alerts...
        </div>

      )}



      {error && (

        <div className="robot-error">
          {error}
        </div>

      )}



      {!loading &&
        !error &&
        alerts.length === 0 && (

          <div className="robot-message">
            No alert records found.
          </div>

        )}



      {!loading &&
        !error &&
        alerts.length > 0 && (

          <div className="alerts-list">


            {alerts.map((alertItem) => {

              const status =
                getStatus(alertItem);

              const severity =
                alertItem.severity || "medium";

              const severityClass =
                severity.toLowerCase();


              return (

                <div
                  className={`alert-card ${severityClass}`}
                  key={alertItem.id}
                >


                  <div className="alert-main">


                    <div className="alert-icon">

                      {severityClass === "critical" ? (

                        <Siren size={22} />

                      ) : severityClass === "warning" ? (

                        <TriangleAlert size={22} />

                      ) : (

                        <CheckCircle2 size={22} />

                      )}

                    </div>



                    <div className="alert-content">


                      <div className="alert-title-row">

                        <h3>
                          {alertItem.alert_type}
                        </h3>


                        <span
                          className={`severity-badge ${severityClass}`}
                        >
                          {severity}
                        </span>

                      </div>



                      <p>
                        {alertItem.message}
                      </p>



                      <div className="alert-meta">


                        <span>

                          <MapPin size={14} />

                          Emergency Zone

                        </span>


                        <span>

                          <Clock size={14} />

                          {formatTime(
                            alertItem.created_at
                          )}

                        </span>


                        <span>

                          <ShieldAlert size={14} />

                          AL-
                          {String(
                            alertItem.id
                          ).padStart(3, "0")}

                        </span>


                      </div>


                    </div>



                    <div
                      className={`alert-status ${
                        status
                          .toLowerCase()
                          .replaceAll(
                            " ",
                            "-"
                          )
                      }`}
                    >

                      {status === "Resolved" ? (

                        <CheckCircle2 size={14} />

                      ) : (

                        <Bell size={14} />

                      )}

                      {status}

                    </div>


                  </div>



                  <div className="alert-actions">


                    {status === "Active" && (

                      <button
                        className="acknowledge-btn"
                        onClick={() =>
                          handleResolve(
                            alertItem.id
                          )
                        }
                      >
                        Acknowledge Alert
                      </button>

                    )}


                    <button
                      type="button"
                      className="details-btn"
                      onClick={() =>
                        handleViewDetails(
                          alertItem
                        )
                      }
                    >
                      View Details →
                    </button>


                  </div>


                </div>

              );

            })}


          </div>

        )}



      <div className="active-alert-footer">

        <span className="footer-dot"></span>

        <strong>
          {active}
        </strong>

        <span>
          active alerts require attention
        </span>

      </div>



      {selectedAlert && (

        <div
          className="alert-details-overlay"
          onClick={closeDetails}
        >

          <div
            className="alert-details-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="alert-details-header">

              <div>

                <h2>
                  Alert Details
                </h2>

                <span>
                  AL-
                  {String(
                    selectedAlert.id
                  ).padStart(3, "0")}
                </span>

              </div>

              <button
                type="button"
                onClick={closeDetails}
              >
                ×
              </button>

            </div>


            <div className="alert-details-content">


              <div>
                <strong>
                  Alert Type
                </strong>

                <span>
                  {selectedAlert.alert_type}
                </span>
              </div>


              <div>
                <strong>
                  Message
                </strong>

                <span>
                  {selectedAlert.message}
                </span>
              </div>


              <div>
                <strong>
                  Severity
                </strong>

                <span>
                  {selectedAlert.severity}
                </span>
              </div>


              <div>
                <strong>
                  Status
                </strong>

                <span>
                  {selectedAlert.is_resolved
                    ? "Resolved"
                    : "Active"}
                </span>
              </div>


              <div>
                <strong>
                  Created At
                </strong>

                <span>
                  {selectedAlert.created_at
                    ? new Date(
                        selectedAlert.created_at
                      ).toLocaleString()
                    : "--"}
                </span>
              </div>


            </div>


            <button
              type="button"
              className="details-close-btn"
              onClick={closeDetails}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}


export default Alerts;