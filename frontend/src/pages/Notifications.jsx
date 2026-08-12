import { useEffect, useState } from "react";

import {
  Bell,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Radio,
  ShieldAlert,
  TriangleAlert,
} from "lucide-react";

import {
  getNotifications,
  markNotificationAsRead,
} from "../services/notificationService";

import "./Notifications.css";


function Notifications() {

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const loadNotifications = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getNotifications();

      setNotifications(data);

    } catch (err) {

      console.error(
        "Error loading notifications:",
        err
      );

      setError(
        "Unable to load notifications. Please check whether the backend is running."
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    loadNotifications();

  }, []);


  const unreadCount = notifications.filter(
    (notification) =>
      !notification.is_read
  ).length;


  const getNotificationType = (notification) => {

    const type =
      notification.notification_type?.toLowerCase();

    if (
      type === "critical" ||
      type === "warning" ||
      type === "info" ||
      type === "success"
    ) {
      return type;
    }

    return "info";
  };


  const formatTime = (date) => {

    if (!date) {
      return "--";
    }

    const notificationDate =
      new Date(date);

    return notificationDate.toLocaleString(
      [],
      {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "short",
      }
    );

  };


  const handleMarkAsRead = async (
    notificationId
  ) => {

    try {

      await markNotificationAsRead(
        notificationId
      );

      await loadNotifications();

    } catch (err) {

      console.error(
        "Error marking notification as read:",
        err
      );

      setError(
        "Unable to mark notification as read."
      );

    }

  };


  const handleMarkAllAsRead = async () => {

    try {

      const unreadNotifications =
        notifications.filter(
          (notification) =>
            !notification.is_read
        );

      for (
        const notification
        of unreadNotifications
      ) {

        await markNotificationAsRead(
          notification.id
        );

      }

      await loadNotifications();

    } catch (err) {

      console.error(
        "Error marking all notifications as read:",
        err
      );

      setError(
        "Unable to mark all notifications as read."
      );

    }

  };


  return (

    <div className="notifications-page">


      <header className="notifications-header">

        <div>

          <p className="notifications-label">
            SYSTEM ACTIVITY
          </p>

          <h1>
            Notifications
          </h1>

          <p>
            Stay updated with rescue operations,
            robot activity and emergency events.
          </p>

        </div>


        <button
          className="mark-read-btn"
          onClick={
            handleMarkAllAsRead
          }
          disabled={
            unreadCount === 0
          }
        >

          <CheckCircle2 size={15} />

          Mark all as read

        </button>

      </header>



      <div className="notification-summary">


        <div className="notification-summary-card">

          <div className="notification-summary-icon">

            <Bell />

          </div>


          <div>

            <strong>
              {notifications.length}
            </strong>

            <span>
              Total Notifications
            </span>

          </div>

        </div>



        <div className="notification-summary-card">

          <div className="notification-summary-icon unread">

            <Info />

          </div>


          <div>

            <strong>
              {unreadCount}
            </strong>

            <span>
              Unread
            </span>

          </div>

        </div>


      </div>



      <div className="notifications-content">


        <div className="notifications-title-row">

          <div>

            <h2>
              Recent Notifications
            </h2>

            <span>
              Latest system updates
            </span>

          </div>


          <select>

            <option>
              All Notifications
            </option>

            <option>
              Unread
            </option>

            <option>
              Critical
            </option>

            <option>
              Warnings
            </option>

          </select>

        </div>



        {loading && (

          <div className="robot-message">
            Loading notifications...
          </div>

        )}



        {error && (

          <div className="robot-error">
            {error}
          </div>

        )}



        {!loading &&
          !error &&
          notifications.length === 0 && (

            <div className="robot-message">
              No notification records found.
            </div>

          )}



        {!loading &&
          !error &&
          notifications.length > 0 && (

            <div className="notification-list">


              {notifications.map(
                (notification) => {

                  const type =
                    getNotificationType(
                      notification
                    );


                  return (

                    <div
                      className={`notification-item ${
                        !notification.is_read
                          ? "unread-item"
                          : ""
                      }`}
                      key={
                        notification.id
                      }
                    >


                      <div
                        className={`notification-icon ${type}`}
                      >

                        {type ===
                          "critical" && (

                          <ShieldAlert
                            size={19}
                          />

                        )}


                        {type ===
                          "warning" && (

                          <TriangleAlert
                            size={19}
                          />

                        )}


                        {type ===
                          "info" && (

                          <Radio
                            size={19}
                          />

                        )}


                        {type ===
                          "success" && (

                          <CheckCircle2
                            size={19}
                          />

                        )}

                      </div>



                      <div className="notification-body">


                        <div className="notification-heading">

                          <h3>
                            {
                              notification.title
                            }
                          </h3>


                          {!notification.is_read && (

                            <span className="unread-badge">
                              NEW
                            </span>

                          )}

                        </div>



                        <p>
                          {
                            notification.message
                          }
                        </p>



                        <div className="notification-meta">


                          <span>

                            <Clock size={12} />

                            {
                              formatTime(
                                notification.created_at
                              )
                            }

                          </span>


                          <span>

                            <MapPin size={12} />

                            Emergency Zone

                          </span>


                        </div>


                      </div>



                      <button
                        className="notification-action"
                        onClick={() =>
                          handleMarkAsRead(
                            notification.id
                          )
                        }
                      >

                        {notification.is_read
                          ? "Read ✓"
                          : "View →"}

                      </button>


                    </div>

                  );

                }

              )}


            </div>

          )}


      </div>


    </div>

  );

}


export default Notifications;