
import {
  Trophy,
  Medal,
  Code2,
  BrainCircuit,
  Server,
} from "lucide-react";

function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: "Winner – HackCBS 8.0",
      category: "Hackathon Winner",
      description:
        "Secured 1st position at HackCBS 8.0 by developing an AI-powered personal finance management solution.",
      tags: ["AI", "FinTech", "Innovation"],
      featured: true,
    },
    {
      icon: Code2,
      title: "Sports Tournament Microservices",
      category: "Technical Achievement",
      description:
        "Designed a distributed backend system using Spring Boot, Eureka, API Gateway, JWT authentication and PostgreSQL.",
      tags: ["Java", "Spring Boot", "Microservices"],
    },
    {
      icon: BrainCircuit,
      title: "AI-Powered Job Portal",
      category: "Technical Achievement",
      description:
        "Developed a job portal backend with role-based authentication, resume management and AI-powered job description generation.",
      tags: ["Spring AI", "JWT", "PostgreSQL"],
    },
    {
      icon: Medal,
      title: "National-Level Squash Player",
      category: "Sports Achievement",
      description:
        "Represented at the All India Inter-University Squash Nationals twice.",
      tags: ["Squash", "National Level"],
    },
    {
      icon: Trophy,
      title: "Best Athlete of the College",
      category: "Sports Achievement",
      description:
        "Recognised as the Best Athlete of the College for three consecutive years.",
      tags: ["Athletics", "Sports"],
    },
  ];

  return (
    <section className="achievements section" id="achievements" data-aos="fade-up">
      <div className="section-heading">
        <span className="section-tag">MILESTONES</span>
        <h2>
          Achievements & <span>Recognition</span>
        </h2>
        <p>
          A blend of technical innovation, competitive programming
          and sporting excellence.
        </p>
      </div>

      <div className="achievements-grid">
        {achievements.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              className={`achievement-card ${
                item.featured ? "featured-achievement" : ""
              }`}
              key={index}
            >
              <div className="achievement-top">
                <div className="achievement-icon">
                  <Icon size={24} />
                </div>

                {item.featured && (
                  <span className="winner-badge">
                    <Trophy size={13} /> WINNER
                  </span>
                )}
              </div>

              <span className="achievement-category">
                {item.category}
              </span>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="achievement-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Achievements;
