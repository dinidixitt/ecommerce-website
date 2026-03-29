import React, { useContext, useState, useRef } from 'react';
import './Navbar.css';

import logo from '../Assets/Frontend_Assets/logo.png';
import cart_icon from '../Assets/Frontend_Assets/cart_icon.png';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';
import nav_dropdown from '../Assets/Frontend_Assets/nav_dropdown.png';

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const { getTotalCartItems } = useContext(ShopContext);
  const menuRef = useRef();

  const dropdown_toggle = (e) => {
    menuRef.current.classList.toggle('nav-menu-visible');
    e.target.classList.toggle('open');
  }

  return (
    <div className='navbar'>
      <div className="nav-logo">
        <img src={logo} alt="logo" />
        <p>SHOPPER</p>
      </div>

      <img className='nav_dropdown' onClick={dropdown_toggle} src={nav_dropdown} alt="menu" />

      <ul ref={menuRef} className="nav-menu">
        <li className={menu === "shop" ? "active" : ""} onClick={() => setMenu("shop")}>
          <Link to='/'>Shop</Link>
        </li>
        <li className={menu === "mens" ? "active" : ""} onClick={() => setMenu("mens")}>
          <Link to='/men'>Men</Link>
        </li>
        <li className={menu === "womens" ? "active" : ""} onClick={() => setMenu("womens")}>
          <Link to='/women'>Women</Link>
        </li>
        <li className={menu === "kids" ? "active" : ""} onClick={() => setMenu("kids")}>
          <Link to='/kids'>Kids</Link>
        </li>
      </ul>

      <div className="nav-login-cart">
        <Link to='/login'><button>Login</button></Link>

        <div className="cart-icon-wrapper">
          <Link to='/cart'><img src={cart_icon} alt="cart" /></Link>
          <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
