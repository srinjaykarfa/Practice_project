import React from "react";

const Event = () => {
  function callFun() {
    alert("Button Clicked");
  }

  const Apple = () => {
    alert("Apple is clicked");
  };

  const Fruit = (fruitName) => {
    alert(`${fruitName} is clicked`);
  };
  return (
    <>
      <h1>Click event and function call</h1>
      <button onClick={callFun}>Click Me</button>
      <br />
      <br />
      <button onClick={Apple}>Apple</button>
      <br />
      <br />
      <button onClick={() => Fruit("Mango")}>Mango</button>
      <br />
      <br />
      <button onClick={() => Fruit("Orange")}>Orange</button>
    </>
  );
};

export default Event;
