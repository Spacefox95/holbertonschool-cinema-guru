import { useState } from "react";
import "./auth.css";
import Button from "../../components/general/Button";
import Login from "./Login";
import Register from "./Register";
import axios from "axios";

export default function Authentication({ setIsLoggedIn, setUserUsername }) {
  const [_switch, setSwitch] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("form submitted");

    const route = _switch
      ? "http://localhost:8000/api/auth/login"
      : "http://localhost:8000/api/auth/register";

    const body = { username, password };

    try {
      const res = await axios.post(route, body);
      const token = res?.data?.accessToken;

      if (token) {
        localStorage.setItem("accessToken", token);
        setUserUsername(username);
        setIsLoggedIn(true);
      } else {
        alert("Authentication failed — no token returned.");
      }
    } catch (err) {
      console.error(
        "Authentication error:",
        err?.response?.data || err.message
      );
      alert("Authentication failed. Please try again.");
    }
  };

  return (
    <div className="auth-main">
      <div className="auth-container">
        <div className="auth-header">
          <Button
            label="Sign In"
            className={`auth-tab ${_switch ? "active" : ""}`}
            onClick={() => setSwitch(true)}
          />
          <Button
            label="Sign Up"
            className={`auth-tab ${!_switch ? "active" : ""}`}
            onClick={() => setSwitch(false)}
          />
        </div>

        <form className="auth-form-body" onSubmit={handleSubmit}>
          {_switch ? (
            <Login
              username={username}
              password={password}
              setUsername={setUsername}
              setPassword={setPassword}
            />
          ) : (
            <Register
              username={username}
              password={password}
              setUsername={setUsername}
              setPassword={setPassword}
            />
          )}
        </form>
      </div>
    </div>
  );
}
