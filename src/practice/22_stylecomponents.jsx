import React from "react";
import styled from "styled-components";

const StyleComponents = () => {
  const Div = styled.div`
    // write capital letter for component name
    width: 300px;
    background-color: #f0f0f0;
    padding: 20px;
    border-radius: 5px;
  `;
  const Heading = styled.h1`
    color: #333;
    font-size: 24px;
  `;
  const Paragraph = styled.p`
    color: #666;
    font-size: 16px;
  `;

  //   object syntax
  const Button = styled.button({
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  });

  return (
    <Div>
      <Heading>Hello, World!</Heading>
      <Paragraph>This is a paragraph.</Paragraph>
      <Button>Click Me</Button>
    </Div>
  );
};

export default StyleComponents;
