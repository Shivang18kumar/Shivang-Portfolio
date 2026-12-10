
import {
  Code2,
  Server,
  Database,
  Globe,
  Wrench,
  BrainCircuit,
} from "lucide-react";

function Skills() {
  const categories = [
    {
      icon: <Code2 />,
      title: "Programming Languages",
      skills: ["Java", "C++", "Python", "JavaScript", "SQL"],
    },
    {
      icon: <Server />,
      title: "Backend Development",
      skills: [
        "Spring Boot",
        "Spring Security",
        "Hibernate",
        "JDBC",
        "REST APIs",
        "Microservices",
      ],
    },
    {
      icon: <Globe />,
      title: "Frontend Development",
      skills: ["React.js", "HTML5", "CSS3", "JavaScript"],
    },
    {
      icon: <Database />,
      title: "Databases",
      skills: ["PostgreSQL", "MySQL", "H2 Database"],
    },
    {
      icon: <Wrench />,
      title: "Tools & Technologies",
      skills: [
        "Git",
        "GitHub",
        "Maven",
        "Postman",
        "IntelliJ IDEA",
        "Docker",
      ],
    },
    {
      icon: <BrainCircuit />,
      title: "AI & Machine Learning",
      skills: [
        "LangChain",
        "Hugging Face",
        "LLM Integration",
        "Prompt Engineering",
      ],
    },
  ];

  return (
    <section className="skills section" id="skills" data-aos="fade-up">
      <div className="section-heading">
        <span className="section-label">
          MY TECH STACK
        </span>

        <h2>
          Technical <span>Skills.</span>
        </h2>

        <p className="skills-subtitle">
          Technologies and tools I use to build
          scalable applications and solve problems.
        </p>
      </div>

      <div className="skills-grid">
        {categories.map((category, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-card-header">
              <div className="skill-icon">
                {category.icon}
              </div>

              <h3>{category.title}</h3>
            </div>

            <div className="skill-list">
              {category.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
