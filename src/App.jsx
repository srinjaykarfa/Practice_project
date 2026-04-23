import React, { useState } from "react";
import "./App.css";

import Task from "./Task 1/Task";
import PasswordApp from "./Task 2/Task";

const App = () => {
  const [app, setApp] = useState("");

  return (
    <div className="app-container">
      <h1 className="heading">React Practice Apps</h1>

      <ul className="menu">
        <li>
          <button onClick={() => setApp("counter")}>
            Counter App
          </button>
        </li>

        <li>
          <button onClick={() => setApp("password")}>
            Password Visible App
          </button>
        </li>
      </ul>

      <div className="component-box">
        {app === "counter" && <Task />}
        {app === "password" && <PasswordApp />}
      </div>
    </div>
  );
};

export default App;