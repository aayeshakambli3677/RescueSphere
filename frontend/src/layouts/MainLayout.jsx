import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "./MainLayout.css";

function MainLayout({
  children,
  title = "Dashboard",
  description = "",
}) {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Topbar
          title={title}
          description={description}
        />

        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
}

export default MainLayout;