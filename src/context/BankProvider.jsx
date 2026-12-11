import { useState, useEffect } from "react";
import { BankContext } from "./BankContext";
import api from "../api/axios";

function BankProvider({ children }) {
  const [accounts, setAccounts] = useState([]);

  const numberOfAccounts = accounts.length;

  async function getAccounts() {
    try {
      const response = await api.get("/accounts");
      setAccounts(response.data);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getAccounts();
  }, []);

  // POST - Create a new account
  async function addAccount(newAccount) {
    try {
      const response = await api.post("/accounts", newAccount);

      setAccounts((prevAccounts) => [...prevAccounts, response.data]);
      return true;
    } catch (error) {
      console.error(error.message);
      return false;
    }
  }
  // DELETE - Delete account
  async function deleteAccount(id) {
    try {
      await api.delete(`/accounts/${id}`);

      setAccounts((prevAccounts) =>
        prevAccounts.filter((account) => account.id !== id),
      );
      return true;
    } catch (error) {
      console.error(error.message);
      return false;
    }
  }

  return (
    <BankContext.Provider
      value={{
        accounts,
        numberOfAccounts,
        getAccounts,
        addAccount,
        deleteAccount,
      }}
    >
      {children}
    </BankContext.Provider>
  );
}

export default BankProvider;
