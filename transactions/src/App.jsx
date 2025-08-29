import React from "react";
import "./App.css";
import Grid from "./Grid";
import { SplitScreen } from "./SplitScreen";
import ListedDetails from "./ListedDetails";

const App = ({ theme }) => {
  return (
    <div
      className={theme === "light" ? "transaction-light" : "transaction-dark"}
    >
      <SplitScreen leftWeight={1} rightWeight={3}>
        <ListedDetails theme={theme} />
        <Grid />
      </SplitScreen>
    </div>

    // <Grid />
  );
};

export default App;
