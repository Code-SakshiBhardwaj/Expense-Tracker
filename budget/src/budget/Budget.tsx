import React from "react";
import style from "styled-components";

type CompProps = {
  value: String;
};

type chartProps = {
  size: any;
  color1: any;
  color2: any;
};

const SemiChart = style.div<chartProps>`
  width: ${(props) => props.size}rem;
  height: ${(props) => props.size / 2}rem; 
  border: ${(props) => props.size}px solid ${(props) => props.color2};
  border-left : ${(props) => props.size}px solid ${(props) => props.color1};
  border-bottom:none;
  border-top-left-radius: ${(props) => props.size}rem; 
  border-top-right-radius: ${(props) => props.size}rem;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  margin:1.7px;
`;

const Budget = ({ value }: CompProps) => {
  return (
    <div className="budget-container">
      <div className="budget-chart-container">
        <h2 className="budget-heading">Budget</h2>
        <SemiChart size={25} color1={"#3d7ff1"} color2={"#3d7ff1"}>
          <SemiChart size={22} color1={"#d42828ff"} color2={"#d8dbdcff"}>
            <div className="center-budget">
              <span className="bold-budget">&#8377;2400</span>
              <span className="budget-category">OUTFLOWS</span>
            </div>
          </SemiChart>
        </SemiChart>
        <div className="budget-details">
          <div className="budget-details-items">
            <div className="color-notation blue"></div>
            <span className="budget-category">SPENT</span>
            <span className="bold-budget">&#8377;2800</span>
          </div>
          <div className="budget-details-items">
            <div className="color-notation grey"></div>
            <span className="budget-category">AVAILABLE</span>
            <span className="bold-budget">&#8377;0</span>
          </div>
          <div className="budget-details-items">
            <div className="color-notation red"></div>
            <span className="budget-category">OVERBUDGET</span>
            <span className="bold-budget">&#8377;400</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Budget;
