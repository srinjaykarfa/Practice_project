import React from "react";

const Hello = () => {
  const name = "Srinjay Karfa";
  let x= 20;
  let y=30;

  const callFun = () => {
    alert("Button Clicked");
  };

  return (
    <>
      <h1>{name} Todos</h1>
      <p>The sum of x and y is {x+y}</p>
      <img
        src="https://imgs.search.brave.com/7vz__3f66mYPrkO9hsH-xbZ8PnILeyQteSikqc7W8-4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9hYnN0cmFjdC13/aGl0ZS13YXZlcy1i/bGFjay1iYWNrZ3Jv/dW5kLXdhbGxwYXBl/ci1waG9uZV83NjQw/NjctOTI0NS5qcGc_/c2VtdD1haXNfaHli/cmlkJnc9NzQwJnE9/ODA"
        alt="Todos"
        width={200}
        height={200}
      />
      <ul>
        <li>Learn React</li>
        <li>Learn JavaScript</li>
        <li>Learn HTML</li>
      </ul>
      <button onClick={callFun}>Click Me</button>
    </>
  );
};

export default Hello;
