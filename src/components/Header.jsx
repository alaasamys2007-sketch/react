import "./Header.css";
import { Link } from "react-router-dom";

function Header({ storeName, couter }) {
  return (
    <header>
      <Link className="brand" to="/">
        {storeName}
      </Link>

      <nav className="navbar">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/products">Shop</Link>
          </li>

          <li>
           <Link to="/categories">Categories</Link>
          </li>
        </ul>


        <Link to="/cart" className="cart-button">
          🛒 Cart ({couter})
        </Link>
      </nav>
    </header>
  );
}

export default Header;