
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Cpu,
  Rocket,
  Lightbulb,
} from "lucide-react";

const milestones = [
  {
    year: "Academic Journey",
    title: "Started Mechatronics Engineering",
    description:
      "Began my academic journey at Abubakar Tafawa Balewa University, studying Mechatronics and Systems Engineering.",
    icon: GraduationCap,
    side: "left",
  },
  {
    year: "The Beginning",
    title: "Discovered Web Development",
    description:
      "Started exploring web technologies, learning HTML, CSS and JavaScript while developing an interest in building digital experiences.",
    icon: Code2,
    side: "right",
  },
  {
    year: "Growing Skills",
    title: "Entered the React Ecosystem",
    description:
      "Moved into React development, component architecture, responsive interfaces and modern frontend technologies.",
    icon: Lightbulb,
    side: "left",
  },
  {
    year: "Engineering & Technology",
    title: "Exploring the World of Engineering",
    description:
      "Continued developing my understanding of electronics, automation, robotics and the relationship between software and hardware.",
    icon: Cpu,
    side: "right",
  },
  {
    year: "The Future",
    title: "Building Bigger Things",
    description:
      "Working towards becoming a versatile engineer and developer, creating innovative solutions that connect software, technology and engineering.",
    icon: Rocket,
    side: "left",
  },
];

export default function Journey() {
  return (
    <section className="journey-section" id="journey">
      <div className="journey-container">

        <motion.div
          className="journey-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">MY STORY</span>

          <h2>
            The <span>Journey</span> So Far
          </h2>

          <p>
            Every great destination begins with a first step.
            Here's the story behind my growth, experiences
            and ambitions.
          </p>
        </motion.div>

        <div className="journey-timeline">
          <div className="timeline-line" />

          {milestones.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className={`journey-item ${item.side}`}
                key={item.title}
                initial={{
                  opacity: 0,
                  x: item.side === "left" ? -60 : 60,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                }}
              >
                <div className="timeline-dot">
                  <Icon size={22} />
                </div>

                <div className="journey-card">
                  <span className="journey-year">
                    {item.year}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
