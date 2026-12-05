
import emailjs from "@emailjs/browser";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, MessageCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      const result = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      if (result.status === 200) {
        setStatus("success");

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Me",
      value: "abduljaleelott@gmail.com",
      link: "mailto:abduljaleelott@gmail.com",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Nigeria",
      link: null,
    },
    {
      icon: MessageCircle,
      title: "Let's Connect",
      value: "Open to opportunities",
      link: null,
    },
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">GET IN TOUCH</span>

          <h2>
            Let's Build Something <span>Great</span>
          </h2>

          <p>
            Have an idea, project or opportunity? I'd love to hear from you.
            Let's connect and create something meaningful.
          </p>
        </motion.div>

        <div className="contact-content">

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Let's Connect</h3>

            <p className="contact-intro">
              I'm always interested in discussing new projects, creative ideas
              and opportunities to contribute to innovative solutions.
            </p>

            {contactInfo.map((item) => {
              const Icon = item.icon;

              return (
                <div className="contact-info-card" key={item.title}>
                  <div className="contact-info-icon">
                    <Icon size={22} />
                  </div>

                  <div>
                    <span>{item.title}</span>

                    {item.link ? (
                      <a href={item.link}>{item.value}</a>
                    ) : (
                      <p>{item.value}</p>
                    )}
                  </div>
                </div>
              );
            })}

            <h4>Follow Me</h4>

            <div className="contact-socials">
              <a
                href="https://github.com/jimoholamide016"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                GH
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                in
              </a>

              <a
                href="mailto:abduljaleelott@gmail.com"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Send Me a Message</h3>

            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Your Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea
                name="message"
                placeholder="Write your message..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}

              {!loading && <Send size={18} />}
            </button>

            {status === "success" && (
              <p className="form-success">
                Message sent successfully! Thank you for reaching out.
              </p>
            )}

            {status === "error" && (
              <p className="form-error">
                Something went wrong. Please try again.
              </p>
            )}

          </motion.form>
        </div>
      </div>
    </section>
  );
}
