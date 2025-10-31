import "./dashboard.css";
import Header from "../../components/navigation/Header";
import Sidebar from "../../components/navigation/Sidebar";
import HomePage from "./Homepage";
import Favorites from "./Favorites";
import WatchLater from "./WatchLater";
import { Routes, Route, Navigate } from "react-router-dom";

export default function Dashboard({ userUsername, setIsLoggedIn }) {
  return (
    <div className="dashboard">
      <Header userUsername={userUsername} setIsLoggedIn={setIsLoggedIn} />

      <div className="dashboard-layout">
        <Sidebar />

        <div className="dashboard-content">
          <Routes>
            <Route path="/home" element={<HomePage />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/watchlater" element={<WatchLater />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
