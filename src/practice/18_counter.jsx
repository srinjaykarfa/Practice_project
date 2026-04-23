import React, { useEffect } from "react";

const Counter = ({ count, data }) => {
  function countChange() {
    console.log("Count is changed");
  }

  function dataChange() {
    console.log("Data is changed");
  }

  function countDataChange() {
    console.log("Count and Data is changed");
  }

  useEffect(() => {
    countDataChange();
    // call every time count and data is changed
  });

  useEffect(() => {
    countChange();
    // call every once if array is empty
  }, []);

  useEffect(() => {
    dataChange();
    // call every time data is changed
  }, [data]);

  useEffect(() => {
    return () => {
      console.log("Unmount phase");
    };
  }, []);

  return (
    <div>
      <p>Count: {count}</p>
      <p>Data: {data}</p>
    </div>
  );
};

export default Counter;
