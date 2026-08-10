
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

import "./Camera.css";

const cameras = [
  {
    id: "CAM-01",
    name: "North Zone Camera",
    location: "North Zone",
    robot: "Rescue Scout 01",
    status: "Live",
  },
  {
    id: "CAM-02",
    name: "Central District Camera",
    location: "Central District",
    robot: "Rescue Scout 02",
    status: "Live",
  },
  {
    id: "CAM-03",
    name: "East Sector Camera",
    location: "East Sector",
    robot: "Rescue Scout 03",
    status: "Live",
  },
  {
    id: "CAM-04",
    name: "South Zone Camera",
    location: "South Zone",
    robot: "Rescue Scout 04",
    status: "Offline",
  },
];

function Camera() {
  return (
    <div className="camera-page">

      <header className="camera-header">

        <div>
          <p className="camera-label">
            LIVE SURVEILLANCE
          </p>

          <h1>Live Camera</h1>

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

      <div className="camera-layout">

        <div className="main-camera">

          <div className="camera-screen">

            <div className="screen-overlay">

              <div className="camera-name">
                <Circle size={9} fill="currentColor" />
                CAM-01 — North Zone
              </div>

              <div className="camera-time">
                LIVE
              </div>

            </div>

            <div className="camera-placeholder">

              <CameraIcon size={64} />

              <h2>Live Camera Feed</h2>

              <p>
                Rescue Scout 01
              </p>

              <span>
                Video stream will appear here
                when the robot camera is connected.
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
              <span>North Zone</span>
            </div>

            <div>
              <Radio size={15} />
              <span>Rescue Scout 01</span>
            </div>

            <div>
              <Signal size={15} />
              <span>Strong Signal</span>
            </div>

          </div>

        </div>

        <div className="camera-list">

          <div className="camera-list-header">
            <h2>Camera Feeds</h2>
            <span>{cameras.length} cameras</span>
          </div>

          {cameras.map((camera) => (

            <div
              className={`camera-item ${
                camera.status === "Offline"
                  ? "offline"
                  : ""
              }`}
              key={camera.id}
            >

              <div className="camera-thumbnail">

                <CameraIcon size={23} />

                {camera.status === "Live" && (
                  <span className="thumbnail-live">
                    <Circle size={6} fill="currentColor" />
                    LIVE
                  </span>
                )}

              </div>

              <div className="camera-item-info">

                <h3>{camera.name}</h3>

                <span>{camera.id}</span>

                <p>
                  <MapPin size={11} />
                  {camera.location}
                </p>

                <small>
                  {camera.robot}
                </small>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Camera;
