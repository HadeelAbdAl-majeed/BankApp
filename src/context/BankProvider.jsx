import { useState, useEffect } from "react";
import { BankContext } from "./BankContext";

// Initial bank accounts
const initAccount = {
  accounts: [
    {
      id: 1,
      customerName: "Israa Othman",
      accountNumber: "123456",
      accountType: "Savings",
    },
    {
      id: 2,
      customerName: "Ahmad Zahran",
      accountNumber: "987654",
      accountType: "Student accounts",
    },
  ],
  numberOfAccounts: 2,
};

function BankProvider({ children }) {

  // Initialize state from Local Storage
  const [account, setAccount] = useState(() => {
    try {
      const savedAccounts = localStorage.getItem("bankAccounts");

      return savedAccounts ? JSON.parse(savedAccounts) : initAccount;
    } catch {
      return initAccount;
    }
  });

  // Save state whenever accounts change
  useEffect(() => {
    localStorage.setItem("bankAccounts", JSON.stringify(account));
  }, [account]);

  // Add new account
  function addAccount(newAccount) {
    const accountToAdd = {
      ...newAccount,
      id: crypto.randomUUID(),
    };

    setAccount((prevAccount) => ({
      ...prevAccount,
      accounts: [...prevAccount.accounts, accountToAdd],
      numberOfAccounts: prevAccount.numberOfAccounts + 1,
    }));
  }

  // Delete account
  function deleteAccount(id) {
    setAccount((prevAccount) => {
      const updatedAccounts = prevAccount.accounts.filter(
        (account) => account.id !== id
      );

      return {
        ...prevAccount,
        accounts: updatedAccounts,
        numberOfAccounts: updatedAccounts.length,
      };
    });
  }

  // Share state and functions
  return (
    <BankContext.Provider
      value={{
        accounts: account.accounts,
        numberOfAccounts: account.numberOfAccounts,
        addAccount,
        deleteAccount,
      }}
    >
      {children}
    </BankContext.Provider>
  );
}

export default BankProvider;