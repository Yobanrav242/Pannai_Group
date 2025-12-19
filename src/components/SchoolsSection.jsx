import {
  GraduationCap,
  Building2,
  BookOpen,
  School,
} from "lucide-react";
import "../styles/SchoolsSection.css";

const schools = [
  {
    id: "engineering",
    name: "Pannai Engineering College",
    description:
      "Offering B.E/B.Tech programs in Computer Science, Electronics, Mechanical, and Civil Engineering with state-of-the-art labs.",
    icon: Building2,
    color: "primary",
    students: "2500+",
    courses: "8 Programs",
  },
  {
    id: "arts",
    name: "Pannai Arts & Science College",
    description:
      "Comprehensive undergraduate and postgraduate programs in Arts, Science, and Commerce with experienced faculty.",
    icon: BookOpen,
    color: "accent",
    students: "1800+",
    courses: "15 Programs",
  },
  {
    id: "polytechnic",
    name: "Pannai Polytechnic",
    description:
      "Technical diploma courses with hands-on training and industry partnerships for practical skill development.",
    icon: GraduationCap,
    color: "gold",
    students: "1200+",
    courses: "6 Programs",
  },
  {
    id: "school",
    name: "Pannai Higher Secondary School",
    description:
      "Quality education from primary to higher secondary with focus on holistic development and competitive exam preparation.",
    icon: School,
    color: "navy",
    students: "3000+",
    courses: "K-12 Education",
  },
];

const SchoolsSection = () => {
  return (
    <section id="schools" className="schools-section">
      <div className="container">
        {/* Heading */}
        <div className="section-header">
          <h2>Our Institutions</h2>
          <p>
            A group of premier educational institutions committed to academic
            excellence
          </p>
        </div>

        {/* Cards */}
        <div className="schools-grid">
          {schools.map((school, index) => {
            const Icon = school.icon;
            return (
              <article
                key={school.id}
                id={school.id}
                className="school-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`icon-box ${school.color}`}>
                  <Icon size={32} />
                </div>

                <h3>{school.name}</h3>
                <p className="description">{school.description}</p>

                <div className="stats">
                  <div>
                    <span className="stat-value">{school.students}</span>
                    <span className="stat-label">Students</span>
                  </div>
                  <div>
                    <span className="stat-value">{school.courses}</span>
                    <span className="stat-label">Available</span>
                  </div>
                </div>

                <a href={`#${school.id}`} className="learn-more">
                  Learn More
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SchoolsSection;
