import React from "react";
import { Send } from "lucide-react";
import "./Footer.css";
const Footer = () => {
  return (
    <>
      <div className="footer py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-md-3">
              <div className="footerCol">
                <h2>Exlusive</h2>
                <h4>Subscribe</h4>
                <p>Get 10% off your first order</p>
                <form className="headerSearchForm">
                  <div className="footerInput">
                    <input type="text" placeholder="Enter your email" />
                    <Send color="white" />
                  </div>
                </form>
              </div>
            </div>
            <div className="col-md-3">
              <div className="footerCol">
                <h2>Support</h2>
                <ul>
                  <li>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</li>
                  <li>exclusive@gmail.com</li>
                  <li>+88015-88888-9999</li>
                </ul>
              </div>
            </div>
            <div className="col-md-3">
              <div className="footerCol">
                <h2>Account</h2>
                <ul>
                  <li>My Account</li>
                  <li>Login / Register</li>
                  <li>Cart</li>
                  <li>Wishlist</li>
                  <li>Shop</li>
                </ul>
              </div>
            </div>
            <div className="col-md-3">
              <div className="footerCol">
                <h2>Quick Link</h2>
                <ul>
                  <li>Privacy Policy</li>
                  <li>Terms Of Use</li>
                  <li>FAQ</li>
                  <li>Contact</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="copyrights">
            <p>&copy; Copyright Jubayer fahim 2026. All right reserved</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
