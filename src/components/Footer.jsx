
import {
  Code2,
  ArrowUp,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <Code2 size={23} />
            <span>Shivang<span className="logo-accent">.</span></span>
          </a>

          <p>
            Building meaningful digital experiences through
            backend engineering, problem solving and innovation.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-connect">
          <h4>Connect With Me</h4>

          <a href="https://github.com/Shivang18kumar"
            target="_blank" rel="noreferrer">
            <Code2 size={17} /> GitHub
          </a>

          <a href="https://www.linkedin.com/in/shivang-kumar-b80b46288/"
            target="_blank" rel="noreferrer">
            <BriefcaseBusiness size={17} /> LinkedIn
          </a>

          <a href="mailto:officialshivang1024@gmail.com">
            <Mail size={17} /> Email
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Shivang Kumar. All rights reserved.</p>

        <a href="#home" className="back-to-top">
          Back to Top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;

