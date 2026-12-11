import AccountCard from "./AccountCard";
import { BankContext } from "../context/BankContext";
import { useContext } from "react";
import "../App.css";

function Main() {
  const { accounts, numberOfAccounts, getAccounts } = useContext(BankContext);

  return (
    <main>
      <div className="accounts-counter">
        <p className="counter-label">Total Accounts</p>
        <p className="counter-value">{numberOfAccounts}</p>
      </div>

      {/* <AddAccountForm /> */}

      <h2>Bank Accounts</h2>

      {/* <button className="add-account-btn" onClick={getAccounts}>
        Refresh Accounts
      </button> */}

      {accounts.map((account) => {
        return <AccountCard key={account.id} account={account} />;
      })}
    </main>
  );
}

export default Main;
