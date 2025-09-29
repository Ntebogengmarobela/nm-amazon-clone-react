import { useContext } from "react";
import React from "react";
import { Link, NavLink, Routes, Route } from "react-router-dom";
import "./Header.css";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
// import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import FmdGoodOutlinedIcon from "@mui/icons-material/FmdGoodOutlined";
import ShoppingContext from "../../context/shopping/shoppingContext";
import { auth } from "../../firebase";
import Checkout from "../Checkout";

{/* <Routes>
  <Route path="/checkout" element={<Checkout />} />
</Routes>; */}

const Header = () => {
  const shoppingContext = useContext(ShoppingContext);
  const { basket, user } = shoppingContext;

  const handleAuthentication = () => {
    if (user) {
      auth.signOut();
    }
  };

  return (
    <header className="header">
      <Link to="/">
        <img
          className="header_logo"
          src="http://pngimg.com/uploads/amazon/amazon_PNG11.png"
          alt="Amazon logo"
        />
      </Link>
      <span className="header_domain">.co.za</span>
      <div className="header_delivery">
        <FmdGoodOutlinedIcon className="header_locationIcon" />
        <div className="header_destination">
          <span className="header_city">Deliver to Pretoria 012</span>
          <span className="header_update">Update Location</span>
        </div>
      </div>
      <div className="header_search">
        <input className="header_input" type="text" placeholder="Search Amazon.co.za" />
        <SearchIcon className="search_icon" />
      </div>
      <div className="header_nav">
        <Link to={!user && "/login"}>
          <div className="header_option" onClick={handleAuthentication}>
            <span className="header_optionOne">
              Hello, {!user ? "Guest" : user.email}
            </span>
            <span className="header_optionTwo">
              {user ? "Sign Out" : "Sign In"}
            </span>
          </div>
        </Link>
      </div>
      <div className="header_nav">
        <Link to="/orders">
          <div className="header_option">
            <span className="header_optionOne">Returns</span>
            <span className="header_optionTwo">& Orders</span>
          </div>
        </Link>
      </div>
      <div className="header_nav_cart">
        <Link to="/checkout">
          <div className="header_optionCart">
            <span className="header_optionTwo header_basketCount">
              {basket?.length}
            </span>
            <ShoppingCartOutlinedIcon className="cart_icon" />
            <span className="basketcart_title">Basket</span>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default Header;
