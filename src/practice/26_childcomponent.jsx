import React from "react";

const ChildComponent = ({ displayName, name, getUser }) => {
  return (
    <>
      <div>ChildComponent</div>
      <button
        onClick={() => {
          displayName(name);
        }}
      >
        Display Name
      </button>
      <button onClick={getUser}>Get User Data</button>
    </>
  );
};

export default ChildComponent;
