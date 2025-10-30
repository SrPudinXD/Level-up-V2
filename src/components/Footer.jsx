import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="social-links">
          <a
            href="https://facebook.com/LevelUpGamer"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            Facebook
          </a>
          <a
            href="https://instagram.com/LevelUpGamer"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            Instagram
          </a>
          <a
            href="https://twitter.com/LevelUpGamer"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            Twitter
          </a>
          <a
            href="https://youtube.com/LevelUpGamer"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            YouTube
          </a>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} <strong>Level-Up</strong> — Alvaro Prieto
        </p>
      </div>
    </footer>
  );
}
