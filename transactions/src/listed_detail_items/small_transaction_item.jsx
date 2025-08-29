export const SmallTransactionsItem = ({ transaction }) => {
  const { date, widrawal, deposit } = transaction;
  return (
    <>
      <p>
        Date : {date}{" "}
        {widrawal > 0 ? (
          <span id="negetive" className="alignRight">
            -{widrawal}
          </span>
        ) : (
          <span id="positive" className="alignRight">
            {deposit}
          </span>
        )}
      </p>
      <hr />
    </>
  );
};
