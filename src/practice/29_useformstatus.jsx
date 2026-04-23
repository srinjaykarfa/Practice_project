import React from "react";
import { useFormStatus } from "react-dom";

const UseFormStatus = () => {
  const handlesubmit = async () => {
    await new Promise((res) => setTimeout(res, 2000));
    alert("Form submitted successfully!");
  };

  const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <button disabled={pending} type="submit">
      {pending ? "Submitting..." : "Submit"}
    </button>
  );
};
  return (
    <>
      <div>UseFormStatus</div>
      <form action={handlesubmit}>
        <label htmlFor="text">Enter your name: </label>
        <input type="text" id="text" placeholder="Enter your name..." />
        <br /><br />
        <label htmlFor="email">Enter your email: </label>
        <input type="email" id="email" placeholder="Enter your email..." />
        <br /><br />
        <SubmitButton />
      </form>
    </>
  );
};

export default UseFormStatus;
