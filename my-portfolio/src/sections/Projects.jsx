
import { motion } from "framer-motion";
import { GitBranch, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "The Love Archive",
    category: "Web Development",
    description:
      "A cinematic multi-page digital experience featuring memories, letters, timelines and interactive galleries.",
    image: "/images/love-archive.png",
    technologies: ["React", "CSS", "JavaScript", "Framer Motion"],
    github: "",
    demo: "",
  },
  {
    title: "The J's Family",
    category: "Web Development",
    description:
      "An elegant family portfolio website with dedicated profile pages and a modern responsive design.",
    image: "/images/family-portfolio.png",
    technologies: ["React", "CSS", "JavaScript"],
    github: "",
    demo: "",
  },
  {
    title: "Tajudeen Tutor",
    category: "Educational Platform",
    description:
      "An online learning platform designed to support secondary school students through live and recorded science lessons.",
    image: "/images/tajudeen-tutor.png",
    technologies: ["React", "CSS", "JavaScript", "Node.js"],
    github: "",
    demo: "",
  },
  {
    title: "Personal Portfolio",
    category: "Web Development",
    description:
      "A futuristic personal portfolio showcasing my development skills, engineering background and creative projects.",
    image: "/images/portfolio.png",
    technologies: ["React", "Three.js", "Framer Motion", "CSS"],
    github: "",
    demo: "",
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">MY WORK</span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            A collection of projects where creativity,
            technology and problem-solving come together.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                />

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <GitBranch size={17} />
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={17} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="projects-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>More ideas. More experiments. More innovation.</p>
        </motion.div>

      </div>
    </section>
  );
}
