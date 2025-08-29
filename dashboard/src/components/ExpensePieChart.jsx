import React from "react";
import CircleChart from "./CircleChart";

// import { useTheme } from "container/store";

const details = [
  { key: "Total earned CM", valueH: 44277, valueS: 0 },
  { key: "Dynamic expense", valueH: 32797.44, valueS: 0 },
  { key: "Static expense", valueH: 0, valueS: 5000 },
  { key: "Total Balance", valueH: 32797.44, valueS: 6607.11 },
];

const config = [
  {
    borderTop: "#DA70D6",
    borderRight: "blue",
    borderBottom: "#B22222",
    borderLeft: "pink",
    borderWidth: 20,
  },
  {
    borderTop: "#AFEEEE",
    borderRight: "blue",
    borderBottom: "#708090",
    borderLeft: "pink",
    borderWidth: 15,
  },
  {
    borderTop: "#FF6347",
    borderRight: "#00BFFF",
    borderBottom: "beige",
    borderLeft: "#DAA520",
    borderWidth: 22,
  },
  {
    borderTop: "lightCoral",
    borderRight: "mediumSlateBlue",
    borderBottom: "green",
    borderLeft: "darkSeaGreen",
    borderWidth: 44,
  },
];

const ExpensePieChart = () => {
  // const {theme} = useTheme();
  // console.log(theme);

  return (
    <>
      <div className="inline-block w-1/2 mr-5 expense-container">
        <div className="grid sm:grid-cols-4 gap-5 mb-6">
          {details.map((item) => {
            return (
              <div className="shadow-lg pt-2 pb-2 bg-sky-800 shadow-md shadow-sky-300 text-center">
                <p className="font-medium xl:text-2xl lg:text-xl md:text-lg sm:text-md">
                  &#x20b9;{item.valueH}
                </p>
                <p className="font-medium xl:text-2xl lg:text-xl md:text-lg sm:text-md">
                  &#x20b9;{item.valueS}
                </p>
                <p className="text-xs sm:text-sm">{item.key}</p>
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
          {config.map((itemConfig, i) => {
            return (
              <div className="shadow-lg p-5 bg-sky-800 shadow-md shadow-sky-300 text-center mb-1">
                <CircleChart key={i} config={itemConfig} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default ExpensePieChart;
