import React from "react";
import "./navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="nav-logo">
        <a href="#home">
          <img
            src="/images/brainzy-bee-logo.png"
            alt="Brainzy Bee"
          />
        </a>
      </div>

      {/* Discount Announcement */}
      <div className="discount-alert">

        <div className="alert-heading">
          <span className="live-dot"></span>
          LIVE DISCOUNT ALERT
        </div>

        <div className="discount-content">

          <span className="limited-text">
            LIMITED TIME OFFER
          </span>

          <div className="price-container">
            <del>₹45,000</del>
            <strong>₹40,000</strong>
            <span className="discount-tag">11.11% OFF</span>
          </div>

          <p>
            Price may increase anytime.
            <span> Grab this offer now!</span>
          </p>

        </div>
      </div>

      {/* CTA Button */}
      <button
  type="button"
  className="nav-cta"
  onClick={() => window.dispatchEvent(new Event("openCourseForm"))}
>
  Grab Offer <span>↗</span>
</button>

    </nav>
  );
}

export default Navbar;