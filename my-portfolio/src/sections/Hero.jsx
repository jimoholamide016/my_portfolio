import { ArrowDown, Code2, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <span className="availability">
          <span className="status-dot"></span>
          Welcome to my portfolio
        </span>

        <h1>
          Hi, I'm <span className="gradient-text">Tajudeen Abduljaleel Olamide</span>
        </h1>

        <h2>
          Engineering student & <span>Frontend Developer</span>
        </h2>

        <p>
          I'm a Mechatronics and System Engineering student passionate about
          technology, software development, engineering, and building digital
          experiences that solve real problems.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            Explore My Work
          </a>

          <a href="#contact" className="btn-secondary">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <Code2 size={19} />
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <ArrowUpRight size={19} />
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="hero-card">
          <div className="terminal-header">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="terminal-content">
            <p>
              <span className="code-purple">const</span> developer = {"{"}
            </p>
            <p>
              &nbsp;&nbsp;name:{" "}
              <span className="code-green">"Olamide"</span>,
            </p>
            <p>
              &nbsp;&nbsp;field:{" "}
              <span className="code-green">"Mechatronics"</span>,
            </p>
            <p>
              &nbsp;&nbsp;passion:{" "}
              <span className="code-green">"Technology"</span>,
            </p>
            <p>
              &nbsp;&nbsp;focus:{" "}
              <span className="code-green">"Building"</span>
            </p>
            <p>{"}"}</p>
            <p className="terminal-cursor">_</p>
          </div>
        </div>

        <div className="floating-tag tag-top">
          <span>⚡</span> Engineering
        </div>

        <div className="floating-tag tag-bottom">
          <span>💻</span> Frontend Development
        </div>
      </div>

      <a href="#about" className="scroll-indicator">
        <ArrowDown size={16} /> Scroll to explore
      </a>
    </section>
  );
}
