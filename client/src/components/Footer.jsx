import React from "react";

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About This Project</h3>
          <p>
            This project was originally inspired by a Scrimba
            tutorial and has been converted into a fully functional
            web application. The concept and initial structure were
            based on learning materials from Scrimba's curriculum.
          </p>
        </div>
        <div className="footer-section">
          <h3>Attributions</h3>
          <ul className="attribution-list">
            <li>Built with React, Vite, & Express</li>
            <li>AI powered by Anthropic Claude</li>
            <li>Inspired by Scrimba learning materials</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact & Support</h3>
          <p>
            This is a portfolio project. For questions or concerns,
            please visit my <a href="https://zacisyourmaster.github.io" target="_blank">portfolio website</a>.
          </p>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Chef Claude Recipe
            Generator. All rights reserved.
          </p>
          <p className="disclaimer">
            This project is not affiliated with Scrimba or
            Anthropic. All trademarks and registered trademarks are
            the property of their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
