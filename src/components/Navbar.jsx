
import { Code2, UserRound, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Achievements", "#achievements"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        shivang<span>.</span>
      </a>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {links.map(([name, link]) => (
          <a key={name} href={link} onClick={() => setMenuOpen(false)}>
            {name}
          </a>
        ))}
      </div>

      <div className="nav-socials">
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          <Code2 size={19} />
        </a>
        <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
          <UserRound size={19} />
        </a>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}

export default Navbar;
