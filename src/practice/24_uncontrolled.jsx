import React, { useRef } from "react";

const Uncontrolled = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const user = document.querySelector("#name").value;
    const password = document.querySelector("#password").value;
    console.log("Username : ", user, "Password :", password);
  };

  const handleRef = (e) => {
    e.preventDefault();
    const user = userRef.current.value;
    const password = passwordRef.current.value;
    console.log("Username : ", user, "Password :", password);
  };

  const userRef = useRef();
  const passwordRef = useRef();

  return (
    <>
      <div>Uncontrolled</div>
      <form action="" method="post" onSubmit={handleRef}>
        <label htmlFor="name">Name: </label>
        <input
          ref={userRef}
          type="text"
          name="name"
          id="name"
          placeholder="Enter your name..."
        />
        <br />
        <br />
        <label htmlFor="password">Password: </label>
        <input
          ref={passwordRef}
          type="password"
          name="password"
          id="password"
          placeholder="Enter your password..."
        />
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Uncontrolled;
