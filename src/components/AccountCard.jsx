import "./style.css";

function AccountCard({ account, onDeleteAccount }) {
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
          onClick={() => onDeleteAccount(account.id)}
        >
          Delete Account
        </button>
      </div>
    </div>
  );
}

export default AccountCard;
