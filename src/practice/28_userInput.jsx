import React, { forwardRef } from "react";

const UserInput = forwardRef((props, ref) => {
  return (
    <>
      <div>UserInput</div>
      <label htmlFor="name">Name:</label>
      <input
        ref={ref}
        type="text"
        id="name"
        placeholder="Enter your name..."
      />
    </>
  );
});

export default UserInput;
