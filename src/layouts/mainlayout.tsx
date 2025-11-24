import { Outlet } from "react-router-dom";
import "./MainLayout.css";

function MainLayout() {
  return (
    <div className="layout-container">
      <main className="layout-main">
        <Outlet />
      </main>
    </div>
  );
}

export { MainLayout };
