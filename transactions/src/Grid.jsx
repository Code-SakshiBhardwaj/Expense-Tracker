import React, { useState } from "react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { transactions } from "./data";

ModuleRegistry.registerModules([AllCommunityModule]);

const Grid = () => {
  const [rowData, setRowData] = useState(transactions);

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "date",
      sortable: true,
      headerName: "Date",
      filter: true,
      width: 100,
      flex: null,
    },
    {
      field: "particulars",
      sortable: true,
      headerName: "Particulars",
      filter: true,
      width: 220,
      flex: null,
    },
    {
      field: "widrawal",
      sortable: true,
      headerName: "Widrawal",
      filter: true,
      width: 100,
      flex: null,
    },
    {
      field: "deposit",
      sortable: true,
      headerName: "Deposit",
      filter: true,
      width: 100,
      flex: null,
    },
    {
      field: "acch",
      sortable: true,
      headerName: "Acc H",
      filter: true,
      width: 100,
      flex: null,
    },
    {
      field: "accS",
      sortable: true,
      headerName: "Acc S",
      filter: true,
      width: 100,
      flex: null,
    },
    {
      field: "balanceh",
      sortable: true,
      headerName: "Balance H",
      filter: true,
      width: 120,
      flex: null,
    },
    {
      field: "balances",
      sortable: true,
      headerName: "Balance S",
      filter: true,
      width: 120,
      flex: null,
    },
  ]);

  return (
    <div style={{ height: "90vh", width: "962px" }}>
      <div
        className="ag-theme-alpine"
        style={{ height: "100%", width: "100%" }}
      >
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={{
            minWidth: 100,
            resizable: true,
          }}
          onGridReady={(params) => {
            console.log("Grid Ready", params);
          }}
        />
      </div>
    </div>
  );
};

export default Grid;
