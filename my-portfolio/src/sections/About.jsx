
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  GraduationCap,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

const highlights = [
  {
    icon: <Code2 size={23} />,
    title: "Frontend Development",
    description: "Building modern, responsive and interactive web experiences.",
  },
  {
    icon: <Cpu size={23} />,
    title: "Mechatronics",
    description: "Exploring the intersection of mechanical, electrical and computer engineering.",
  },
  {
    icon: <Lightbulb size={23} />,
    title: "Creative Thinking",
    description: "Turning ideas into practical and innovative digital solutions.",
  },
  {
    icon: <GraduationCap size={23} />,
    title: "Continuous Learning",
    description: "Always learning, experimenting and improving my technical skills.",
  },
];

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="about-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">GET TO KNOW ME</span>
          <h2>About <span className="gradient-text">Me.</span></h2>
          <p>A little about who I am and what drives me.</p>
        </motion.div>

        <div className="about-grid">

          <motion.div
            className="about-profile"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="profile-glow"></div>

            <div className="profile-content">
              <div className="profile-icon">
                <Code2 size={55} />
              </div>

              <span className="profile-status">
                <span></span> ALWAYS BUILDING
              </span>

              <h3>Tajudeen Abduljaleel Olamide</h3>
              <p>Developer. Engineer. Innovator.</p>

              <div className="profile-divider"></div>

              <div className="profile-info">
                <span>LOCATION</span>
                <strong>Nigeria</strong>
              </div>

              <div className="profile-info">
                <span>EDUCATION</span>
                <strong>ATBU</strong>
              </div>

              <div className="profile-info">
                <span>FIELD</span>
                <strong>Mechatronics Engineering</strong>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3>Engineering meets <span className="gradient-text">creativity.</span></h3>

            <p>
              I'm Tajudeen Abduljaleel Olamide, a Mechatronics and System Engineering
              student at Abubakar Tafawa Balewa University (ATBU),
              with a strong interest in software development and
              emerging technologies.
            </p>

            <p>
              I enjoy building websites, exploring modern frontend
              technologies and creating digital experiences that
              combine functionality with beautiful design.
            </p>

            <p>
              My long-term ambition is to become a versatile technology
              professional who can connect software, engineering and
              innovation to solve real-world problems.
            </p>

            <a href="#projects" className="about-link">
              Explore my projects <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </div>

        <div className="about-highlights">
          {highlights.map((item, index) => (
            <motion.div
              className="highlight-card"
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <div className="highlight-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
