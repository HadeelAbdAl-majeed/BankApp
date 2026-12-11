import { useState } from "react";
import { BankContext } from "../context/BankContext";
import { useContext } from "react";
import "../App.css";

function AddAccountForm() {
  const { addAccount } = useContext(BankContext);
  const [formData, setFormData] = useState({
    customerName: "",
    accountNumber: "",
    accountType: "",
  });

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const success = await addAccount(formData);

    if (success) {
      setFormData({
        customerName: "",
        accountNumber: "",
        accountType: "",
      });
      alert("Account added successfully!");
    } else {
      alert("Failed to add account.");
    }
  }

  return (
    <div className="accounts-counter">
      <h1>Add New Account</h1>
      <form
        action=""
        onSubmit={handleSubmit}
        className="add-account-form form-group"
      >
        <label htmlFor="customerName" className="counter-label">
          Customer Name
        </label>
        <input
          type="text"
          id="customerName"
          className="counter-value"
          name="customerName"
          value={formData.customerName}
          onChange={handleChange}
          placeholder="Enter customer name"
        />
        <label htmlFor="accountNumber">Account Number</label>
        <input
          type="text"
          id="accountNumber"
          className="counter-value"
          name="accountNumber"
          value={formData.accountNumber}
          onChange={handleChange}
          placeholder="Enter account number"
        />
        <label htmlFor="accountType">Account Type</label>
        <select
          id="accountType"
          name="accountType"
          value={formData.accountType}
          onChange={handleChange}
        >
          <option value="">Select account type</option>
          <option value="Savings">Savings</option>
          <option value="Student accounts">Student accounts</option>
          <option value="Current Account">Current Account</option>
          <option value="Business Account">Business Account</option>
        </select>
        <button className="add-account-btn" type="submit">
          + Add Account
        </button>
      </form>
    </div>
  );
}

export default AddAccountForm;
