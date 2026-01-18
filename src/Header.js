import React from "react";
import "./Header.css";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import SearchIcon from "@mui/icons-material/Search";
import StorefrontIcon from "@mui/icons-material/Storefront";
import { Link } from "react-router-dom";
import { useStateValue } from "./StateProvider";

function Header() {
const [{ basket }] = useStateValue();

return ( <div className="header">
<Link to="/" style={{ textDecoration: "none" }}> <div className="header__logo"> <StorefrontIcon className="header__logoimage" fontSize="large" /> <h2 className="header__logotitle">A.T Shop</h2> </div> </Link>

```
  <div className="header__search">
    <input
      type="text"
      className="header__searchInput"
    />
    <SearchIcon className="header__searchIcon" />
  </div>

  <div className="header__nav">
   <div className="nav__item">
  <span className="nav__itemLineone">Hello Guest</span>
  <Link to="/login" style={{ textDecoration: "none", color: "white" }}>
    <span className="nav__itemLinetwo">Sign In</span>
  </Link>
</div>


    <div className="nav__item">
      <span className="nav__itemLineone">Your</span>
      <span className="nav__itemLinetwo">Shop In</span>
    </div>

    <Link to="/Checkout" style={{ textDecoration: "none" }}>
      <div className="nav__itemBasket">
        <ShoppingBasketIcon fontSize="large" />
        <span className="nav__itemLinetwo nav__basketCount">
          {basket?.length}
        </span>
      </div>
    </Link>
  </div>
</div>


);
}

export default Header;
