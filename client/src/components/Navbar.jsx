import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>☕ Chai Spot</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/rewards">Rewards</Link>
      </div>
    </nav>
  );
}

export default Navbar;