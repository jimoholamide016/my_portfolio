
import { motion } from "framer-motion";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="footer">
      <div className="footer-glow"></div>

      <div className="footer-container">
        <motion.div
          className="footer-top"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              OLAMIDE<span>.</span>
            </a>

            <p>
              Building digital experiences through creativity,
              technology and engineering.
            </p>
          </div>

          <div className="footer-navigation">
            <h3>Quick Links</h3>

            <div className="footer-links">
              {links.map((link) => (
                <a key={link.name} href={link.href}>
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-connect">
            <h3>Let's Connect</h3>

            <p>Have an idea or project? Let's make it happen.</p>

            <a
              href="mailto:abduljaleelott@gmail.com"
              className="footer-email"
            >
              abduljaleelott@gmail.com
            </a>

            <div className="footer-socials">
              <a
                href="https://github.com/jimoholamide016"
                target="_blank"
                rel="noopener noreferrer"
              >
                GH
              </a>

              <a href="mailto:abduljaleelott@gmail.com">
                @
              </a>
            </div>
          </div>
        </motion.div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Tajudeen Olamide. All rights reserved.
          </p>

          <p>
            Designed & Built with <span>♥</span> and React
          </p>

          <a href="#home" className="back-to-top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
