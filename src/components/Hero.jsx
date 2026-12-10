
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
} from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home" data-aos="fade-up">
      <div className="hero-glow"></div>

      <div className="hero-content">
        {/* Availability badge */}
        <div className="availability">
          <span className="status-dot"></span>
          SOFTWARE DEVELOPER
        </div>

        {/* Main heading */}
        <h1>
          Building digital
          <br />
          experiences that
          <br />
          <span>make an impact.</span>
        </h1>

        {/* Introduction */}
        <p className="hero-description">
          Hi, I'm <strong>Shivang Kumar</strong>. I build scalable
          backend applications and modern software solutions
          using Java, Spring Boot and Microservices.
        </p>

        {/* Action buttons */}
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            Explore My Work
            <ArrowUpRight size={18} />
          </a>

          <a
            href="/Shivang-Kumar-Resume.pdf"
            download="Shivang-Kumar-Resume.pdf"
            className="btn-secondary"
          >
            <Download size={18} />
            Download Resume
          </a>

          <a
            href="https://github.com/Shivang18kumar"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <Code2 size={18} />
            GitHub
          </a>
        </div>

        {/* Scroll indicator */}
        <a href="#about" className="scroll-link">
          <ArrowDown size={16} />
          SCROLL TO EXPLORE
        </a>
      </div>

      {/* Section indicator */}
      <div className="hero-index">
        <span>01</span> / 05
      </div>
    </section>
  );
}

export default Hero;
