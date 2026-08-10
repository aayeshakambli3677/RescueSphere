import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Robots from "./pages/Robots";
import RobotHealth from "./pages/RobotHealth";
import Sensors from "./pages/Sensors";
import Disasters from "./pages/Disasters";
import Victims from "./pages/Victims";
import Missions from "./pages/Missions";
import Alerts from "./pages/Alerts";
import Camera from "./pages/Camera";
import Notifications from "./pages/Notifications";

import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            <MainLayout
              title="Dashboard"
              description="Monitor rescue operations, robots and emergency situations."
            >
              <Dashboard />
            </MainLayout>
          }
        />

        <Route
          path="/robots"
          element={
            <MainLayout
              title="Robots"
              description="Manage and monitor rescue robots."
            >
              <Robots />
            </MainLayout>
          }
        />

        <Route
          path="/robot-health"
          element={
            <MainLayout
              title="Robot Health"
              description="Monitor robot health and performance."
            >
              <RobotHealth />
            </MainLayout>
          }
        />

        <Route
          path="/sensors"
          element={
            <MainLayout
              title="Sensors"
              description="Monitor sensor readings and status."
            >
              <Sensors />
            </MainLayout>
          }
        />

        <Route
          path="/disasters"
          element={
            <MainLayout
              title="Disasters"
              description="Monitor and manage disaster situations."
            >
              <Disasters />
            </MainLayout>
          }
        />

        <Route
          path="/victims"
          element={
            <MainLayout
              title="Victims"
              description="Track detected victims and rescue status."
            >
              <Victims />
            </MainLayout>
          }
        />

        <Route
          path="/missions"
          element={
            <MainLayout
              title="Missions"
              description="Manage rescue missions."
            >
              <Missions />
            </MainLayout>
          }
        />

        <Route
          path="/alerts"
          element={
            <MainLayout
              title="Alerts"
              description="View and manage emergency alerts."
            >
              <Alerts />
            </MainLayout>
          }
        />

        <Route
          path="/camera"
          element={
            <MainLayout
              title="Live Camera"
              description="Monitor live rescue camera feeds."
            >
              <Camera />
            </MainLayout>
          }
        />

        <Route
          path="/notifications"
          element={
            <MainLayout
              title="Notifications"
              description="View system notifications."
            >
              <Notifications />
            </MainLayout>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;