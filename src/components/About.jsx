
import {
  GraduationCap,
  Code2,
  Trophy,
  Users,
  Award,
  Briefcase,
} from "lucide-react";

function About() {
  const highlights = [
    {
      icon: <Briefcase size={22} />,
      title: "Professional Experience",
      description: "Software Developer at Sarvatra Technologies",
    },
    {
      icon: <GraduationCap size={22} />,
      title: "Education",
      description: "Army Institute of Technology, Pune",
    },
    {
      icon: <Code2 size={22} />,
      title: "Development",
      description: "Java, Spring Boot & Microservices",
    },
    {
      icon: <Users size={22} />,
      title: "Leadership",
      description: "ENTC Branch Head – 480 Students",
    },
    {
      icon: <Trophy size={22} />,
      title: "National Squash Player",
      description: "2-Time All India Inter-University Nationals",
    },
    {
      icon: <Award size={22} />,
      title: "Best Athlete",
      description: "Best Athlete of College – 4 Consecutive Years",
    },
  ];

  return (
    <section className="about section" id="about" data-aos="fade-up">

      <div className="section-heading">
        <span className="section-label">
          GET TO KNOW ME
        </span>

        <h2>
          About <span>Me.</span>
        </h2>
      </div>

      <div className="about-grid">

        {/* About Description */}
        <div className="about-text">

          <h3>
            Turning ideas into
            <span> scalable solutions.</span>
          </h3>

          <p>
            I'm Shivang Kumar, a Software Developer at
            Sarvatra Technologies with an engineering
            background from Army Institute of Technology,
            Pune. I'm passionate about software development,
            technology and problem solving.
          </p>

          <p>
            My primary interests lie in backend development,
            building REST APIs, designing microservices
            architectures and integrating AI into applications.
            I enjoy developing scalable and efficient software
            solutions using Java and Spring Boot.
          </p>

          <p>
            Beyond coding, I've taken leadership
            responsibilities as ENTC Branch Head,
            managing a branch of around 480 students.
            These experiences have strengthened my
            communication, teamwork and management skills.
          </p>

          <p>
            I'm also a 2-time All India Inter-University
            National Squash Player, representing my university
            at the national level. I've also been recognized
            as the Best Athlete of my college for four
            consecutive years.
          </p>

          <div className="about-tags">
            <span>Problem Solving</span>
            <span>Backend Development</span>
            <span>Microservices</span>
            <span>Leadership</span>
            <span>Teamwork</span>
            <span>Sports</span>
          </div>

        </div>

        {/* Highlight Cards */}
        <div className="about-highlights">

          {highlights.map((item, index) => (
            <div className="highlight-card" key={index}>

              <div className="highlight-icon">
                {item.icon}
              </div>

              <div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default About;
