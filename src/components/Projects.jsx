
import { Code2, ExternalLink, FolderCode } from "lucide-react";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "Sports Tournament Management",
      category: "MICROSERVICES BACKEND",
      description:
        "A microservices-based tournament management platform featuring authentication, role-based access control, team registration, tournament management and automated notifications.",
      technologies: [
        "Java",
        "Spring Boot",
        "Microservices",
        "Spring Cloud",
        "PostgreSQL",
        "JWT",
      ],
      github:
        "https://github.com/Shivang18kumar/sports-tournament-microservices",
      featured: true,
    },
    {
      number: "02",
      title: "AI Job Portal",
      category: "BACKEND DEVELOPMENT",
      description:
        "A job portal backend supporting recruiters and students, with JWT authentication, role-based authorization, job applications, resume uploads and AI-powered job description generation.",
      technologies: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "JWT",
        "PostgreSQL",
        "Spring AI",
      ],
      github: "https://github.com/Shivang18kumar/jobportal",
    },
    {
      number: "03",
      title: "IntelliDoc",
      category: "AI APPLICATION",
      description:
        "An AI-powered document question-answering application designed to let users interact with documents and retrieve relevant information using language models.",
      technologies: [
        "Python",
        "LangChain",
        "Hugging Face",
        "LLMs",
        "Vector Search",
      ],
      github: "https://github.com/",
    },
    {
      number: "04",
      title: "Pune SmartPath",
      category: "DATA STRUCTURES & ALGORITHMS",
      description:
        "A route-finding application that uses graph algorithms to calculate efficient paths between locations in Pune.",
      technologies: [
        "C++",
        "DSA",
        "Graphs",
        "Dijkstra Algorithm",
      ],
      github: "https://github.com/",
    },
    {
      number: "05",
      title: "Bank Management System",
      category: "DESKTOP APPLICATION",
      description:
        "A Java desktop application for managing banking operations, customer information and account-related transactions.",
      technologies: [
        "Java",
        "Java Swing",
        "MySQL",
        "JDBC",
      ],
      github: "https://github.com/",
    },
  ];

  return (
    <section className="projects section" id="projects" data-aos="fade-up">
      <div className="section-heading">
        <span className="section-label">MY WORK</span>

        <h2>
          Featured <span>Projects.</span>
        </h2>

        <p className="projects-subtitle">
          A selection of projects where I turn ideas
          into practical software solutions.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article
            className={`project-card ${
              project.featured ? "featured-project" : ""
            }`}
            key={project.number}
          >
            <div className="project-top">
              <div className="project-folder">
                <FolderCode size={25} />
              </div>

              <span className="project-number">
                {project.number}
              </span>
            </div>

            <span className="project-category">
              {project.category}
            </span>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-links">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`GitHub repository for ${project.title}`}
              >
                <Code2 size={18} />
                <span>Source Code</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
