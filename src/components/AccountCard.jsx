import { BankContext } from "../context/BankContext";
import { useContext } from "react";
import "./style.css";

function AccountCard({ account }) {
   const { deleteAccount } = useContext(BankContext);
  return (
    <div className="card">
      <div key={account.id}>
        <h3>{account.customerName}</h3>
        <p className="subTitle">Account Number</p>
        <p>{account.accountNumber}</p>
        <p className="subTitle">Account Type</p>
        <p>{account.accountType}</p>
        <button
          className="delete-account-btn"
          onClick={() => deleteAccount(account.id)}
        >
          Delete Account
        </button>
      </div>
    </div>
  );
}

export default AccountCard;
