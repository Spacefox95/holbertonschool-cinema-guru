import "./navigation.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";

export default function Header({ userUsername, setIsLoggedIn }) {
  const logout = () => {
    try {
      localStorage.removeItem("accessToken");
    } finally {
      setIsLoggedIn?.(false);
    }
  };
  return (
    <nav className="header-nav">
      <div className="header-left">
        <h5>Cinema Guru</h5>
      </div>

      <div className="header-right">
                <img src="https://picsum.photos/100/100" className="header-avatar" />
        <p className="header-welcome">Welcome, {userUsername}!</p>
        <span className="header-logout" role="button" onClick={logout}>
          <FontAwesomeIcon
            icon={faRightFromBracket}
            className="header-logout-icon"
          />
          <span className="header-logout-text">Logout</span>
        </span>
      </div>
    </nav>
  );
}
