
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import heroImage from "./assets/hero-pharma.jpg";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-line"></span>
            PHARMACEUTICAL INDUSTRY INSIGHTS
          </span>

          <h1>
            Advancing the future of
            <span> pharmaceutical trade.</span>
          </h1>

          <p>
            Explore industry insights, healthcare innovation and
            meaningful perspectives shaping the pharmaceutical
            trade ecosystem.
          </p>

          <div className="hero-actions">
            <a href="#articles" className="hero-primary-btn">
              Explore Insights <ArrowUpRight size={18} />
            </a>

            <a href="#about" className="hero-secondary-btn">
              Discover PTO
            </a>
          </div>

          <div className="hero-note">
            <span className="hero-note-dot"></span>
            Knowledge. Innovation. Industry Growth.
          </div>
        </div>

        <div className="hero-visual">
          <img src={heroImage} alt="Pharmaceutical industry and research" />

          <div className="hero-image-label">
            <span>INDUSTRY PERSPECTIVE</span>
            <strong>Ideas that move healthcare forward.</strong>
          </div>

          <div className="hero-number-card">
            <span>01</span>
            <p>Explore new perspectives</p>
          </div>
        </div>

      </div>

      <a href="#articles" className="hero-scroll">
        <ArrowDownRight size={17} />
        SCROLL TO EXPLORE
      </a>
    </section>
  );
}

export default Hero;
