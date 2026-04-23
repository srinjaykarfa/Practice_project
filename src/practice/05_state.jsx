import React, { useState } from "react";

const State = () => {
  const [fruit, setFruit] = useState("Mango");
  const chnageFruit = () => {
    setFruit("Apple");
  };

  const [counter, setCounter] = useState(0);

  return (
    <>
      <p>State in React</p>
      <p>{fruit}</p>
      <button onClick={chnageFruit}>Change Fruit</button>
      <p>{counter}</p>
      <button
        onClick={() => {
          setCounter(counter + 1);
        }}
      >
        Increase
      </button>
    </>
  );
};

export default State;
