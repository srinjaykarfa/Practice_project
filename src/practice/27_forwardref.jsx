import React, { useRef } from "react";
import UserInput from "./28_userInput";

const ForwardRef = () => {
  const inputRef = useRef(null);

  const updateName = () => {
    inputRef.current.value = "Srinjay Karfa";
    inputRef.current.focus();
  };

  return (
    <>
      <div>ForwardRef</div>
      <UserInput ref={inputRef} />
      <br />
      <br />
      <button onClick={updateName}>Update input field</button>
    </>
  );
};

export default ForwardRef;
