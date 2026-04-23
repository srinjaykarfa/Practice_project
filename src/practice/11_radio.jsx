import React, { useState } from "react";

const Radio = () => {
  const [gender, setGender] = useState("Female");
  const [city, setCity] = useState("Kolkata");

  return (
    <>
      <form action="">
        <p>Select the gender...</p>
        <input checked={gender === "Male"} type="radio" name="gender" id="male" value="Male" onChange={(e)=>setGender(e.target.value)} />
        <label for="male">Male</label>
        <br />
        <input checked={gender === "Female"} type="radio" name="gender" id="female" value="Female" onChange={(e)=>setGender(e.target.value)} />
        <label for="female">Female</label>
        <br />
        <input checked={gender === "Other"} type="radio" name="gender" id="other" value="Other" onChange={(e)=>setGender(e.target.value)} />
        <label for="other">Other</label>
        <br />
        <br />
        <p>Select the city...</p>
        <select name="city" id="city" defaultValue="Kolkata" onChange={(e)=>setCity(e.target.value)}>
          <option value="Kolkata">Kolkata</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Delhi">Delhi</option>
        </select>
      </form>
        <p>Selected Gender: {gender}</p>
        <p>Selected City: {city}</p>
    </>
  );
};

export default Radio;
