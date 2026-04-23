import React, { useState } from "react";
import "./task.css";
import showImg from "./showpassword.jpg";
import hideImg from "./hidepassword.jpg";

const Task = () => {
  const [visible, setVisible] = useState(false);

  const handleToggle = () => {
    setVisible(!visible);
  };

  return (
    <div className="password-container">
      <h1 className="title">Show / Hide Password</h1>

      <label htmlFor="password">Enter Password:</label>

      <div className="input-box">
        <input
          type={visible ? "text" : "password"}
          id="password"
          placeholder="Enter password"
        />

        <img
          onClick={handleToggle}
          src={visible ? showImg : hideImg}
          alt="toggle-password"
          className="toggle-icon"
        />
      </div>
    </div>
  );
};

export default Task;
