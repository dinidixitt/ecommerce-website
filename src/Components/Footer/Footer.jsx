import React from "react";
import "./Footer.css";
import footer_logo from "../Assets/Frontend_Assets/logo_big.png";
import instagram_icon from "../Assets/Frontend_Assets/instagram_icon.png";
import pinterest_icon from "../Assets/Frontend_Assets/pintester_icon.png";
import whatsapp_icon from "../Assets/Frontend_Assets/whatsapp_icon.png";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <img src={footer_logo} alt="logo" />
          <p>SHOPPER</p>
        </div>

        <ul className="footer-links">
          <li>Company</li>
          <li>Products</li>
          <li>Offices</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <div className="footer-social">
          <img src={instagram_icon} alt="Instagram" />
          <img src={pinterest_icon} alt="Pinterest" />
          <img src={whatsapp_icon} alt="WhatsApp" />
        </div>
      </div>

      <div className="footer-bottom">
        <hr />
        <p>Copyright © 2025 SHOPPER — All Rights Reserved</p>
      </div>
    </div>
  );
};

export default Footer;
