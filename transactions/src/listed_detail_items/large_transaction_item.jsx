export const LargeTransactionsItem = ({ transaction }) => {
  const { date, particulars, widrawal, deposit, acch } = transaction;
  return (
    <>
      <div className="large_trans_item">
        <p>Date : {date}</p>
        <p>Particulars : {particulars}</p>
        <p>
          {widrawal > 0 ? (
            <span id="negetive">{widrawal}</span>
          ) : (
            <span id="positive">{deposit}</span>
          )}
          {widrawal > 0 ? " debited from" : " credited to"}
          {acch === "Yes" ? " HDFC" : " SBI"}
        </p>
      </div>
      <hr />
    </>
  );
};
