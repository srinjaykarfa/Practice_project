import React, { useState } from "react";

const Toggle = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <>
      <h1>Toggle Component</h1>
      <button onClick={() => setToggle(!toggle)}>
        {toggle ? "Hide" : "Show"}
      </button>
      {toggle && <h1>Srinjay Karfa</h1>}
    </>
  );
};

export default Toggle;
