import React from "react";

const LoopComponent = ({ data }) => {
  return (
    <>
      <div style={{ border: '1px solid white', padding: '10px', margin: '10px' }}>
        <p>Name: {data.name}</p>
        <p>Email: {data.email}</p>
      </div>
    </>
  );
};

export default LoopComponent;
