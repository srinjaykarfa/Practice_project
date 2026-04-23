import React, { useTransition } from "react";

const UseTransition = () => {
  const [pending, startTransition] = useTransition();

  const handleSubmit = () => {
    startTransition(async () => {
      await new Promise((res) => setTimeout(res, 2000));
    });
  };
  return (
    <>
      <div>UseTransition</div>
      {pending ? (
        <img
          src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExa3o1bnJhbGZndmo3OGJ5dnI5MGo2dHBwa2xmNmwwOXhndDV1ejhyaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3oEjI6SIIHBdRxXI40/giphy.gif"
          alt="placeholder"
          width={"100px"}
          height={"100px"}
        />
      ) : null}
      <button disabled={pending} onClick={handleSubmit}>
        click me
      </button>
    </>
  );
};

export default UseTransition;
