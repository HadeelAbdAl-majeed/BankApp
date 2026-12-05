import AccountCard from "./AccountCard";
import AddAccountForm from "./AddAccountForm";
import "../App.css";

function Main({
  accounts,
  numberOfAccounts,
  onAddAccount,
  onDeleteAccount,
}) {
  return (
    <main>
      <div className="accounts-counter">
        <p className="counter-label">Total Accounts</p>
        <p className="counter-value">{numberOfAccounts}</p>
      </div>

      <AddAccountForm onAddAccount={onAddAccount} />

      <h2>Bank Accounts</h2>

      {accounts.map((account) => {
        return (
          <AccountCard
            key={account.id}
            account={account}
            onDeleteAccount={onDeleteAccount}
          />
        );
      })}
    </main>
  );
}

export default Main;