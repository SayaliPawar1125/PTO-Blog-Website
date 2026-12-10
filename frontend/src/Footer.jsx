
import { ArrowUpRight } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="pto-footer" id="about">
      <div className="footer-container">

        <div className="footer-top">

          <div className="footer-brand-column">
            <a href="#home" className="footer-brand">
  <img src="/logo.png" alt="Pharma Trade Promotion Organization" />
</a>

            <p>
              Connecting pharmaceutical trade opportunities,
              promoting industry knowledge and supporting
              a stronger healthcare ecosystem.
            </p>

            <div className="footer-socials">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram"></i>
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <i className="bi bi-facebook"></i>
              </a>
            </div>
          </div>

          <div className="footer-link-column">
            <span className="footer-label">EXPLORE</span>
            <a href="#home">Home</a>
            <a href="#articles">Insights & Articles</a>
            <a href="#about">About PTO</a>
            <a href="#newsletter">Contact</a>
          </div>

          <div className="footer-link-column">
            <span className="footer-label">OUR FOCUS</span>
            <a href="#articles">Research</a>
            <a href="#articles">Healthcare Technology</a>
            <a href="#articles">Medical Innovation</a>
            <a href="#articles">Pharmaceutical Trade</a>
          </div>

          <div className="footer-contact-column">
            <span className="footer-label">LET'S CONNECT</span>
            <h3>
              Better informed.
              <br />
              Better connected.
            </h3>

            <a href="#newsletter" className="footer-cta">
              Join our newsletter
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Pharma Trade Promotion
            Organization. All rights reserved.
          </p>

          <a href="#home">Back to top ↑</a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
