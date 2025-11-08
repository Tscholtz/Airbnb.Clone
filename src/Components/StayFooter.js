import React from "react";
import "./StayFooter.css";

const StayFooter = () => {
  return (
    <footer className="stay-footer">
      <div className="footer-content">
        <div className="footer-column">
          <h4>Support</h4>
          <ul>
            <li>Help Center</li>
            <li>AirCover</li>
            <li>Anti-discrimination</li>
            <li>Disability support</li>
            <li>Cancellation options</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Hosting</h4>
          <ul>
            <li>Airbnb your home</li>
            <li>AirCover for Hosts</li>
            <li>Hosting resources</li>
            <li>Community forum</li>
            <li>Responsible hosting</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Airbnb</h4>
          <ul>
            <li>Newsroom</li>
            <li>New features</li>
            <li>Careers</li>
            <li>Investors</li>
            <li>Gift cards</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Airbnb Clone. All rights reserved.</p>
        <div className="social-icons">
          <span>🌐</span>
          <span>📸</span>
          <span>🐦</span>
        </div>
      </div>
    </footer>
  );
};

export default StayFooter;
