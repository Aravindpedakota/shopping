import { Link } from "react-router-dom";
import mainLogo from "../../assets/images/logo.png";
import { FiHome, FiShoppingCart, FiBox } from "react-icons/fi";
import "./Navbar.css";

const Navbar = () => (
  <nav className="nav-container">
    <div className="nav-logo">
      <Link to="/">
        <img src={mainLogo} alt="main-logo" className="image" />
      </Link>
    </div>
    <ul className="nav-menu">
      <li className="nav-item">
        <FiHome />
        <Link to="/" className="nav-link">
          Home
        </Link>
      </li>
      <li className="nav-item">
        <FiBox />
        <Link to="/products" className="nav-link">
          Products
        </Link>
      </li>
      <li className="nav-item">
        <FiShoppingCart />
        <Link to="/cart" className="nav-link">
          Cart
        </Link>
      </li>
    </ul>
  </nav>
);

export default Navbar;
