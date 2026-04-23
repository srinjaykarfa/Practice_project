import React from "react";
import ChildComponent from "./26_childcomponent";

const ParentComponent = () => {
  const displayName = (name) => {
    alert(`Hello, I am ${name}`);
  };
  const getUserData = () => {
    console.log("Fetching user data...");
  };
  return (
    <>
      <div>ParentComponent</div>
      <ChildComponent displayName={displayName} name="Srinjay Karfa" getUser={getUserData} />
      <ChildComponent displayName={displayName} name="John Doe" getUser={getUserData} />
      <ChildComponent displayName={displayName} name="Jane Smith" getUser={getUserData} />
      <ChildComponent displayName={displayName} name="Bob Johnson" getUser={getUserData} />
    </>
  );
};

export default ParentComponent;
