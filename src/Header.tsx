import React from "react";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import StorefrontIcon from "@mui/icons-material/Storefront";
import SearchIcon from "@mui/icons-material/Search";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header__logo">
        <StorefrontIcon className="header__logoImage" fontSize="large" />
        <h2 className="header__logoTitle">eSHOP</h2>
      </div>
      <div className="header__searchbar">
        <input type="text" className="header__searchInput" />
        <SearchIcon className="header__searchIcon" fontSize="medium" />
      </div>
      <div className="header__nav">
        <div className="nav__item">
          <div className="nav__itemLineOne">Hello Guest</div>
          <div className="nav__itemLineTwo">Sign In</div>
        </div>
        <div className="nav__item">
          <div className="nav__itemLineOne">Your</div>
          <div className="nav__itemLineTwo">Shop</div>
        </div>
        <div className="nav__item cart">
          <ShoppingBasketIcon className="nav__itemIcon" fontSize="medium" />
          <span className="nav__itemLineTwo">0</span>
        </div>
      </div>
    </div>
  );
};

export default Header;
