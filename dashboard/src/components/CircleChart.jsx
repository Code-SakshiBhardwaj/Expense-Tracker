import React from "react";
import style from "styled-components";

const Circle = style.div`
    width: 200px;
    height:200px;
    margin: 0 auto;
    border-top: ${(props) => props.bordercolor[0]} ${(props) =>
  props.borderwidth}px solid;
    border-right: ${(props) => props.bordercolor[1]} ${(props) =>
  props.borderwidth}px solid;
    border-bottom: ${(props) => props.bordercolor[2]} ${(props) =>
  props.borderwidth}px solid;
    border-left: ${(props) => props.bordercolor[3]} ${(props) =>
  props.borderwidth}px solid;
    border-radius:50%;
`;
const CircleChart = ({ config }) => {
  const { borderTop, borderRight, borderBottom, borderLeft, borderWidth } =
    config;
  return (
    <Circle
      borderwidth={borderWidth}
      bordercolor={[borderTop, borderRight, borderBottom, borderLeft]}
    />
  );
};

export default CircleChart;
