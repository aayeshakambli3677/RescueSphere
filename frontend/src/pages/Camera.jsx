import { useEffect, useState } from "react";

import {
  Camera as CameraIcon,
  Circle,
  Maximize2,
  MapPin,
  Mic,
  Radio,
  RotateCcw,
  Signal,
  Volume2,
} from "lucide-react";

import { getCameras } from "../services/cameraService";

import "./Camera.css";


function Camera() {

  const [cameras, setCameras] = useState([]);
  const [selectedCamera, setSelectedCamera] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const loadCameras = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getCameras();

      setCameras(data);

      if (data.length > 0) {
        setSelectedCamera(data[0]);
      }

    } catch (err) {

      console.error("Error loading cameras:", err);

      setError(
        "Unable to load cameras. Please check whether the backend is running."
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {
    loadCameras();
  }, []);


  const getCameraName = (camera) => {

    return camera
      ? `${camera.camera_type || "Camera"}`
      : "Live Camera";

  };


  const getCameraStatus = (camera) => {

    if (!camera) {
      return "Offline";
    }

    if (camera.is_streaming) {
      return "Live";
    }

    if (
      camera.status?.toLowerCase() === "active" ||
      camera.status?.toLowerCase() === "online"
    ) {
      return "Live";
    }

    return "Offline";

  };


  return (
    <div className="camera-page">


      <header className="camera-header">

        <div>

          <p className="camera-label">
            LIVE SURVEILLANCE
          </p>

          <h1>
            Live Camera
          </h1>

          <p>
            Monitor live video feeds from rescue robots
            deployed across disaster zones.
          </p>

        </div>


        <div className="camera-system-status">

          <span className="live-dot"></span>

          LIVE SYSTEM

        </div>

      </header>



      {loading && (

        <div className="robot-message">
          Loading camera feeds...
        </div>

      )}



      {error && (

        <div className="robot-error">
          {error}
        </div>

      )}



      {!loading &&
        !error &&
        cameras.length === 0 && (

          <div className="robot-message">
            No camera records found.
          </div>

        )}



      {!loading &&
        !error &&
        cameras.length > 0 && (

          <div className="camera-layout">


            <div className="main-camera">


              <div className="camera-screen">


                <div className="screen-overlay">


                  <div className="camera-name">

                    <Circle
                      size={9}
                      fill="currentColor"
                    />

                    CAM-{String(
                      selectedCamera?.id
                    ).padStart(2, "0")}

                    {" — "}

                    Robot {selectedCamera?.robot_id}

                  </div>


                  <div className="camera-time">

                    {getCameraStatus(selectedCamera)}

                  </div>

                </div>



                <div className="camera-placeholder">

                  <CameraIcon size={64} />

                  <h2>
                    Live Camera Feed
                  </h2>


                  <p>

                    Robot {selectedCamera?.robot_id}

                  </p>


                  <span>

                    {selectedCamera?.is_streaming
                      ? "Video stream is active."
                      : "Video stream will appear here when the robot camera is connected."}

                  </span>

                </div>



                <div className="camera-controls">


                  <button>
                    <Mic size={17} />
                  </button>


                  <button>
                    <Volume2 size={17} />
                  </button>


                  <button>
                    <RotateCcw size={17} />
                  </button>


                  <button className="fullscreen">
                    <Maximize2 size={17} />
                  </button>


                </div>


              </div>



              <div className="camera-info">


                <div>

                  <MapPin size={15} />

                  <span>
                    Robot {selectedCamera?.robot_id}
                  </span>

                </div>


                <div>

                  <Radio size={15} />

                  <span>
                    {getCameraName(selectedCamera)}
                  </span>

                </div>


                <div>

                  <Signal size={15} />

                  <span>
                    {selectedCamera?.resolution || "Unknown"}
                  </span>

                </div>


              </div>


            </div>



            <div className="camera-list">


              <div className="camera-list-header">

                <h2>
                  Camera Feeds
                </h2>

                <span>
                  {cameras.length} cameras
                </span>

              </div>



              {cameras.map((camera) => (

                <div
                  className={`camera-item ${
                    getCameraStatus(camera) === "Offline"
                      ? "offline"
                      : ""
                  }`}
                  key={camera.id}
                  onClick={() => setSelectedCamera(camera)}
                  style={{
                    cursor: "pointer",
                  }}
                >


                  <div className="camera-thumbnail">

                    <CameraIcon size={23} />


                    {getCameraStatus(camera) === "Live" && (

                      <span className="thumbnail-live">

                        <Circle
                          size={6}
                          fill="currentColor"
                        />

                        LIVE

                      </span>

                    )}

                  </div>



                  <div className="camera-item-info">


                    <h3>

                      {getCameraName(camera)}

                    </h3>


                    <span>

                      CAM-{String(
                        camera.id
                      ).padStart(2, "0")}

                    </span>


                    <p>

                      <MapPin size={11} />

                      Robot {camera.robot_id}

                    </p>


                    <small>

                      {camera.resolution || "Resolution unavailable"}

                    </small>


                  </div>


                </div>

              ))}


            </div>


          </div>

        )}

    </div>
  );
}


export default Camera;