import Header from "./Header";
import Main from "./Main";
import Footer from "./Footer";
import { useState , useEffect } from "react";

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

function Home() {
  //   const [account, setAccount] = useState(initAccount);

  const [account, setAccount] = useState(() => {
    try {
      const savedAccounts = localStorage.getItem("bankAccounts");

      return savedAccounts ? JSON.parse(savedAccounts) : initAccount;
    } catch {
      return initAccount;
    }
  });

  useEffect(() => {
    localStorage.setItem("bankAccounts", JSON.stringify(account));
  }, [account]);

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

  function deleteAccount(id) {
    setAccount((prevAccount) => {
      const updatedAccounts = prevAccount.accounts.filter(
        (account) => account.id !== id,
      );

      return {
        ...prevAccount,
        accounts: updatedAccounts,
        numberOfAccounts: updatedAccounts.length,
      };
    });
  }

  return (
    <>
      <Header />
      <Main
        accounts={account.accounts}
        numberOfAccounts={account.numberOfAccounts}
        onAddAccount={addAccount}
        onDeleteAccount={deleteAccount}
      />
      <Footer />
    </>
  );
}

export default Home;
