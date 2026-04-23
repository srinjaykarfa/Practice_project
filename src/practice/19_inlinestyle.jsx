import React from "react";

const InlineStyle = () => {
  const imageStyle = {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    display: "inline-block",
    verticalAlign: "top",
    border: "1px solid black",
  };
  return (
    <>
      <p style={{ color: "green" }}>Inline Style</p>
      <div style={{ display: "flex", alignItems: "center", marginTop: "20px" }}>
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/052/755/981/small/a-man-profile-avatar-icon-with-a-white-background-free-vector.jpg"
          alt=""
          style={imageStyle}
        />
        <div
          style={{
            marginLeft: "20px",
            display: "inline-block",
            verticalAlign: "top",
            border: "1px solid black",
            padding: "10px",
          }}
        >
          <h3 style={{ color: "blue" }}>John Doe</h3>
          <p style={{ color: "gray" }}>Software Engineer</p>
        </div>
      </div>
    </>
  );
};

export default InlineStyle;
