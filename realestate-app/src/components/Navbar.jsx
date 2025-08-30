import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2> RealEstate</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/listings">Listings</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;
