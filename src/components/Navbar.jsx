
import React from "react";

const Navbar = () => (
  <nav id="Navbar">
    <div id="MenuBox" className="menuBox">
      <span className="MenuText">Menu</span>
      <div className="MenuBlockWrapper">
        <div className="MenuBlock" />
        <div className="MenuBlock" />
      </div>
    </div>
    <div id="MenuOut">
      <h3><a href="#HeroSection">HOMEPAGE</a></h3>
      <h3><a href="#GallerySection">PROJECTS</a></h3>
      <h3><a href="#PricingContainer">PACKAGES</a></h3>
      <h3><a href="#PhilosophySection">PHILOSOPHY</a></h3>
    </div>
  </nav>
);

export default Navbar;
