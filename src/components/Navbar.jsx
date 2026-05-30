import React from "react";
import logo from "../assets/Logo.png";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        < img src={logo} alt="Logo" className="logo" />
      </div>
      
      <p>Temukan & ikuti orang-orang menarik</p>
    </nav>
  );
}

export default Navbar;