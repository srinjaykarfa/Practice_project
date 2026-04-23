import React,{useState} from "react";
import Propsclock from "./15_propsclock";

const Propscolor = () => {
  const [color, setColor] = useState("red");

  return (
    <>
    <br />
      <select name="color" id="color" value={color} onChange={(e) => setColor(e.target.value)}>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
      </select>
      <br />
      <Propsclock color={color} />
    </>
  );
};

export default Propscolor;
