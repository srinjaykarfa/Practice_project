import React, { useState } from "react";

const Propsclock = ({ color }) => {
  const [time, setTime] = useState(new Date());
  setInterval(() => {
    setTime(new Date());
  }, 1000);
  return (
    <>
      <p
        style={{
          fontSize: "2rem",
          fontWeight: "bold",
          border: "1px solid #ccc",
          padding: "10px",
          display: "inline-block",
          margin: "10px",
          backgroundColor: "black",
          color: color,
        }}
      >
        {time.toLocaleTimeString()}
      </p>
    </>
  );
};

export default Propsclock;
