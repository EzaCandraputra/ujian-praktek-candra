import React from "react";
import logo from "../assets/Logo.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <img src={logo} alt="Logo" className="logo" />
      </div>
      <div className="footer-right">
        <p>Data dari JSONPlaceholder API</p>
        <p>© 2026 Eza Candra Putra</p>
      </div>
    </footer>
  );
}

export default Footer;