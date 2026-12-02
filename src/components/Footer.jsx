import { ShoppingBag } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="main-footer" id="about">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">

          <div className="logo">
            <ShoppingBag size={25} />

            <span>
              NOVA<span className="logo-highlight">STORE</span>
            </span>
          </div>

          <p>
            Your destination for quality products
            and a simple shopping experience.
          </p>

          <div className="social-icons">

            <a href="#about" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="#about" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#about" aria-label="Twitter">
              <FaTwitter />
            </a>

          </div>

        </div>

        {/* Explore */}
        <div className="footer-column">
          <h3>Explore</h3>

          <a href="#home">Home</a>
          <a href="#product">Products</a>
          <a href="#categories">Categories</a>
        </div>

        {/* Customer Support */}
        <div className="footer-column">
          <h3>Customer Support</h3>

          <a href="#support">Help Center</a>
          <a href="#support">Shipping Information</a>
          <a href="#support">Return Policy</a>
        </div>

        {/* Information */}
        <div className="footer-column">
          <h3>Information</h3>

          <a href="#about">About Us</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">

        <p>
          &copy; 2026 NovaStore. All rights reserved.
        </p>

        <p>
          Designed with React & Handlebars
        </p>

      </div>

    </footer>
  );
}

export default Footer;