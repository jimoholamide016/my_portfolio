import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowUpRight, Download } from "lucide-react";

import Scene from "./three/Scene";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Journey from "./sections/Journey";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
    <main>
      <Navbar />

      {/* HOME SECTION */}
      <section className="hero" id="home">
        <Scene />

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="hero-tag">
            <span className="status-dot"></span>
            WELCOME TO MY DIGITAL WORLD
          </p>

          <h1>
            I'm Tajudeen
            <br />
            <span className="gradient-text">Olamide.</span>
          </h1>

          <h2>
            I'm a{" "}
            <span className="typing-text">
              <TypeAnimation
                sequence={[
                  "Frontend Developer",
                  2000,
                  "Mechatronics Engineer",
                  2000,
                  "Creative Developer",
                  2000,
                  "Tech Enthusiast",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
              />
            </span>
          </h2>

          <p className="hero-description">
            I build interactive digital experiences and explore the connection
            between technology, engineering and creativity. My goal is to create
            technology that makes a difference.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="/cv.pdf" className="secondary-btn" download>
              Download CV <Download size={18} />
            </a>
          </div>

          <div className="hero-socials">
            <span>BASED IN NIGERIA</span>
            <span className="social-line"></span>
            <span>BUILDING THE FUTURE</span>
          </div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <About />

      {/* SKILLS SECTION */}
      <Skills />

      <Projects />
      <Journey />
      <Contact />
    </main>
    <Footer/>
    </>
    
  );
}

export default App;
