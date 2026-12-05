
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, } from "lucide-react";
import "./Projects.css";

const projects = [
  {
    title: "The Love Archive",
    category: "Personal Website",
    description:
      "A cinematic multi-page digital archive designed around memories, appreciation and storytelling.",
    image: "/images/love.jpeg",
    live: "https://our-love-story-sandy.vercel.app/",
    github: "",
    technologies: ["React", "CSS", "Framer Motion"],
  },
  {
    title: "The J's Family",
    category: "Family Portfolio",
    description:
      "An elegant family website featuring individual profile pages and a modern luxury design.",
    image: "/images/js.jpeg",
    live: "https://the-j-s-inky.vercel.app",
    github: "",
    technologies: ["React", "CSS", "JavaScript"],
  },
  {
    title: "Personal Portfolio",
    category: "Portfolio Website",
    description:
      "My futuristic portfolio showcasing my development skills, engineering background and projects.",
    image: "/images/port.jpeg",
    live: "YOUR_PORTFOLIO_URL",
    github: "",
    technologies: ["React", "Three.js", "Framer Motion"],
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">MY WORK</span>
          <h2>Featured <span>Projects</span></h2>
          <p>
            A selection of projects where I combine creativity,
            technology and problem-solving.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.title}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />

                <div className="project-overlay">
                  {project.live !== "YOUR_LOVE_ARCHIVE_URL" &&
                    project.live !== "YOUR_FAMILY_WEBSITE_URL" &&
                    project.live !== "YOUR_TAJUDEEN_TUTOR_URL" &&
                    project.live !== "YOUR_PORTFOLIO_URL" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title}`}
                      >
                        <ExternalLink size={24} />
                      </a>
                    )}
                </div>
              </div>

              <div className="project-details">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.live.startsWith("https://") && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Preview <ArrowUpRight size={17} />
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>GH</span> Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}