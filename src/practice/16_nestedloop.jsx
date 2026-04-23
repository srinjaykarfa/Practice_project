import React from "react";

const NesteLloop = () => {
  const collegeDtata = [
    {
      id: 1,
      name: "Dnyaneshwar College",
      city: "Pune",

      students: [
        {
          id: 1,
          name: "Rahul",
          age: 21,
          course: "MCA",
        },
        {
          id: 2,
          name: "Rohit",
          age: 22,
          course: "BBA",
        },
        {
          id: 3,
          name: "Ramesh",
          age: 23,
          course: "BCA",
        },
      ],
    },
    {
      id: 2,
      name: "Fergusson College",
      city: "Kolkata",
      students: [
        {
          id: 1,
          name: "Suresh",
          age: 24,
          course: "MCA",
        },
        {
          id: 2,
          name: "Soham",
          age: 25,
          course: "BBA",
        },
        {
          id: 3,
          name: "Sanjay",
          age: 26,
          course: "BCA",
        },
      ],
    },
    {
      id: 3,
      name: "Symbiosis College",
      city: "Mumbai",
      students: [
        {
          id: 1,
          name: "Nikhil",
          age: 27,
          course: "MCA",
        },
        {
          id: 2,
          name: "Naveen",
          age: 28,
          course: "BBA",
        },
        {
          id: 3,
          name: "Nitin",
          age: 29,
          course: "BCA",
        },
      ],
    },
  ];
  return (
    <>
      <div>NesteLloop</div>
      {collegeDtata.map((college) => (
        <div key={college.id}>
          <h2>{college.name}</h2>
          <p>{college.city}</p>
          <p>
            Students:
            <ul>
              {college.students.map((student) => (
                <li key={student.id}>
                  {student.name} - {student.age} - {student.course}
                </li>
              ))}
            </ul>
          </p>
        </div>
      ))}
    </>
  );
};

export default NesteLloop;
