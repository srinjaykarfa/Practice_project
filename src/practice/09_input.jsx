import React, { useState } from "react";

const Input = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [mail, setMail] = useState("");
  return (
    <>
      <div>Input</div>
      <br />
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        placeholder="Enter text here..."
      />
      <br />
      <br />
      <input
        type="password"
        placeholder="Enter password here..."
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
        }}
      />
      <br />
      <br />
      <input
        type="email"
        placeholder="Enter mail here..."
        value={mail}
        onChange={(e) => {
          setMail(e.target.value);
        }}
      />
      <br />
      <br />

      <button
        onClick={() => {
          (setName(""), setPassword(""), setMail(""));
        }}
      >
        Clear
      </button>
      
      <p>{name}</p>
      <p>{password}</p>
      <p>{mail}</p>
      
    </>
  );
};

export default Input;
