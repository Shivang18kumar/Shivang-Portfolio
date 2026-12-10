
import { useState } from "react";
import {
  Mail,
  Code2,
  BriefcaseBusiness,
  MapPin,
  Send,
  ArrowUpRight,
} from "lucide-react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:officialshivang1024@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact section" id="contact" data-aos="fade-up">
      <div className="section-heading">
        <span className="section-tag">GET IN TOUCH</span>
        <h2>Let's Build Something <span>Together</span></h2>
        <p>
          Have an opportunity, project idea or just want to connect?
          My inbox is always open.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's Connect</h3>
          <p>
            I'm always interested in discussing software development,
            backend engineering, AI and exciting opportunities.
          </p>

          <a
            href="mailto:officialshivang1024@gmail.com"
            className="contact-item"
          >
            <div className="contact-icon">
              <Mail size={21} />
            </div>
            <div>
              <span>Email</span>
              <strong>officialshivang1024@gmail.com</strong>
            </div>
            <ArrowUpRight size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/shivang-kumar-b80b46288/"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <div className="contact-icon">
              <BriefcaseBusiness size={21} />
            </div>
            <div>
              <span>LinkedIn</span>
              <strong>Connect professionally</strong>
            </div>
            <ArrowUpRight size={18} />
          </a>

          <a
            href="https://github.com/Shivang18kumar"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <div className="contact-icon">
              <Code2 size={21} />
            </div>
            <div>
              <span>GitHub</span>
              <strong>Explore my projects</strong>
            </div>
            <ArrowUpRight size={18} />
          </a>

          <div className="contact-item">
            <div className="contact-icon">
              <MapPin size={21} />
            </div>
            <div>
              <span>Location</span>
              <strong>India</strong>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send Me a Message</h3>

          <label>Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />

          <label>Your Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <label>Your Message</label>
          <textarea
            placeholder="Tell me about your opportunity or idea..."
            rows="5"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
            required
          />

          <button type="submit" className="contact-submit">
            Send Message <Send size={17} />
          </button>

          <p className="form-note">
            This form opens your default email application to send the message.
          </p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
