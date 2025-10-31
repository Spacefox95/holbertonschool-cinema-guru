import { useEffect, useState } from "react";
import "./navigation.css";
import Activity from "../Activity";
import axios from "axios";

import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFolder,
  faStar,
  faClock,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

export default function Sidebar() {
  const [selected, setSelected] = useState("home");
  const [small, setSmall] = useState(true);
  const [activities, setActivities] = useState([]);
  const [showActivities, setShowActivities] = useState(false);

  const navigate = useNavigate();

  const setPage = (pageName) => {
    setSelected(pageName);
    switch (pageName) {
      case "home":
        navigate("./home");
        break;
      case "favorites":
        navigate("/favorites");
        break;
      case "watchlater":
        navigate("/watchlater");
        break;
      default:
        navigate("/home");
    }
  };

  useEffect(() => {
    axios
      .get("/api/activity")
      .then((res) => {
        setActivities(res.data || []);
      })
      .catch((err) => console.error("Failed to activities:", err.message));
  }, []);

  return (
    <nav className={`sidebar ${small ? "small" : ""}`}>
      <div className="sidebar-nav">
        <ul className="sidebar-list">
          <li
            className={selected === "home" ? "active" : ""}
            onClick={() => setPage("home")}
          >
            <FontAwesomeIcon icon={faFolder} />
            <span>Home</span>
            <FontAwesomeIcon className="arrow" icon={faArrowRight} />
          </li>

          <li
            className={selected === "favorites" ? "active" : ""}
            onClick={() => setPage("favorites")}
          >
            <FontAwesomeIcon icon={faStar} />
            <span>Favorites</span>
            <FontAwesomeIcon className="arrow" icon={faArrowRight} />
          </li>

          <li
            className={selected === "watchlater" ? "active" : ""}
            onClick={() => setPage("watchlater")}
          >
            <FontAwesomeIcon icon={faClock} /> <span>Watch Later</span>
            <FontAwesomeIcon className="arrow" icon={faArrowRight} />
          </li>
        </ul>
      </div>

      <div className="sidebar-activity">
        <div
          className="sidebar-activity-header"
          onClick={() => setShowActivities(!showActivities)}
        ></div>
        {showActivities && (
          <ul className="activity-list">
            {activities.slice(0, 10).map((activity, i) => (
              <Activity key={i} activity={activity} />
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}
