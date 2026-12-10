
import { Briefcase, CalendarDays, MapPin } from "lucide-react";

function Experience() {
  return (
    <section className="experience section" id="experience" data-aos="fade-up">

      <div className="section-heading">
        <span className="section-label">
          MY PROFESSIONAL JOURNEY
        </span>

        <h2>
          Work <span>Experience.</span>
        </h2>

        <p className="experience-subtitle">
          My professional journey and upcoming opportunities.
        </p>
      </div>

      <div className="experience-timeline">

        <div className="timeline-line"></div>

        <div className="experience-card">

          <div className="timeline-dot"></div>

          <div className="experience-card-header">

            <div className="experience-icon">
              <Briefcase size={25} />
            </div>

            <div className="experience-status">
              UPCOMING
            </div>

          </div>

          <span className="experience-date">
            <CalendarDays size={15} />
            January 2027
          </span>

          <h3>Software Developer Intern</h3>

          <h4>Sarvatra Technologies</h4>

          <p className="experience-description">
            Joining Sarvatra Technologies as a Software
            Developer Intern to gain professional experience,
            contribute to software development projects and
            strengthen my engineering skills.
          </p>

          <div className="experience-details">
            <span>
              <MapPin size={14} />
              India
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;
