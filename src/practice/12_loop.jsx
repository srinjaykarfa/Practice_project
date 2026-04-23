import React from "react";
import "../App.css";
import LoopComponent from "./13_loopcomponent";

const Loop = () => {
  const userData = [
    {
      id: 1,
      name: "Srinjay",
      email: "srinjay@test.com",
    },
    {
      id: 2,
      name: "Shankha",
      email: "shankha@test.com",
    },
    {
      id: 3,
      name: "Sourav",
      email: "sourav@test.com",
    },
    {
      id: 4,
      name: "Dipika",
      email: "dipika@test.com",
    },
  ];
  return (
    <>
      {/* <p>Loop</p>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {userData.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table> */}
      {userData.map((user) => (
        <div key={user.id}>
          <LoopComponent data={user} />
        </div>
      ))}
    </>
  );
};

export default Loop;
