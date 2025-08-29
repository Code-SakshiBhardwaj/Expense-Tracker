import React from "react";
import { RegularList } from "./RegularList";
import { transactions } from "./data";
import { useState } from "react";
import { SmallTransactionsItem } from "./listed_detail_items/small_transaction_item";
import { LargeTransactionsItem } from "./listed_detail_items/large_transaction_item";

const ListedDetails = ({ theme }) => {
  const [smallViewType, setSmallViewType] = useState(true);
  return (
    <div className="listed-container">
      <span className="transaction-recent-heading">Recent Transactions</span>
      <button
        className={`transaction-view-btn ${
          theme === "light"
            ? "transaction-view-btn-light"
            : "transaction-view-btn-dark"
        }`}
        onClick={() => setSmallViewType(!smallViewType)}
      >
        {smallViewType ? "Detailed" : "Compact"}
      </button>
      <hr />
      <RegularList
        items={transactions}
        resourceName="transaction"
        itemComponent={
          smallViewType ? SmallTransactionsItem : LargeTransactionsItem
        }
      />
    </div>
  );
};

export default ListedDetails;
