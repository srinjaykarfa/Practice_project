import React, { useState } from "react";
import "./task.css";

const Task = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <>
      <div className="container">
        <h1 className="title">Counter App</h1>
        <p className="description">This is a simple task component.</p>
        <p className="count">Count: {count}</p>
        <div className="button-group">
          <button className="increment" onClick={handleIncrement}>
            Increment
          </button>
          <button
            className="decrement"
            onClick={handleDecrement}
            disabled={count === 0}
          >
            Decrement
          </button>
          <button
            disabled={count === 0}
            className="reset"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
};

export default Task;
