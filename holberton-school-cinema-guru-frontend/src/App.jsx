import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import Authentification from "./routes/auth/Authentification";
import Dashboard from "./routes/dashboard/Dashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userUsername, setUserUserName] = useState("");

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) return;

    axios
      .post(
        "http://localhost:8000/api/auth",
        {},
        { headers: { Authorization: `Bearer ${accessToken}` } }
      )
      .then((res) => {
        setIsLoggedIn(true);
        setUserUserName(res?.data.username || "");
      })
      .catch(() => {
        console.warn("No valid session, user must log in.");
        setIsLoggedIn(false);
      });
  }, []);

  return (
    <div className="App">
      {isLoggedIn ? (
        <Dashboard userUsername={userUsername} setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <Authentification setIsLoggedIn={setIsLoggedIn} setUserUsername={setUserUserName} />
      )}
    </div>
  );
}

export default App;
