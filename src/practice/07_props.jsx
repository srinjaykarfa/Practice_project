// import React, { useState } from "react";
import Propsexample from "./08_propsexample";

const Props = () => {
  //   const name = "Srinjay";
  //   const user1 = {
  //     name: "Srinjay",
  //     age: 22,
  //     city: "Kolkata",
  //   };
  //   const user2 = {
  //     name: "Alice",
  //     age: 25,
  //     city: "New York",
  //   };

//   const [name, setName] = useState("Srinjay");

  return (
    <>
      <p>Props in React</p>
      <Propsexample username="Srinjay" />
      {/* <Propsexample user={user1} />
      <Propsexample user={user2} /> */}
      {/* <button onClick={()=>{setName("Ritesh")}}>Change name</button>
      {name && <Propsexample name={name} />} */}
    </>
  );
};

export default Props;
