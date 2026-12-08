import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <h1>Bank App</h1>
      <p>Bank Account Management</p>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/add-account">Add Account</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export default Header;
