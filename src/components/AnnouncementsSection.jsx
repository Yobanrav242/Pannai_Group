import React from "react";
import { Calendar, ArrowRight, Bell } from "lucide-react";
import "../styles/AnnouncementsSection.css";

const announcements = [
  {
    id: 1,
    title: "Admissions Open 2024-25",
    date: "December 1, 2024",
    category: "Admissions",
    description:
      "Applications are now open for all courses. Early bird discounts available for registrations before January 31st.",
    important: true,
  },
  {
    id: 2,
    title: "National Level Technical Symposium",
    date: "January 15, 2024",
    category: "Events",
    description:
      "Join us for TECHNOVATE 2024 - A two-day technical symposium featuring workshops, competitions, and expert talks.",
    important: true,
  },
  {
    id: 3,
    title: "Semester Exam Schedule Released",
    date: "December 5, 2024",
    category: "Academic",
    description:
      "The examination schedule for the current semester has been published. Students can download from the portal.",
    important: false,
  },
  {
    id: 4,
    title: "Campus Recruitment Drive",
    date: "December 20, 2024",
    category: "Placements",
    description:
      "Top IT companies including TCS, Infosys, and Wipro will be visiting for campus placements.",
    important: true,
  },
  {
    id: 5,
    title: "Annual Cultural Festival",
    date: "February 10, 2024",
    category: "Events",
    description:
      "PANNAI UTSAV 2024 promises three days of music, dance, drama, and celebrations.",
    important: false,
  },
];

const AnnouncementsSection = () => {
  return (
    <section className="announcements-section">
      <div className="container">
        <div className="section-header">
          <h2>Important Announcements</h2>
          <p>
            Stay updated with the latest news and events from our
            institutions
          </p>
        </div>

        <div className="announcements-grid">
          {announcements.map((item, index) => (
            <article
              key={item.id}
              className={`announcement-card ${
                item.important ? "important" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`icon-box ${item.important ? "important-icon" : ""}`}
              >
                {item.important ? (
                  <Bell size={24} />
                ) : (
                  <Calendar size={24} />
                )}
              </div>

              <div className="announcement-content">
                <div className="announcement-meta">
                  <span className="category">{item.category}</span>
                  <span className="date">{item.date}</span>
                </div>

                <h3 className="announcement-title">{item.title}</h3>
                <p className="announcement-description">{item.description}</p>

                <a href="#" className="read-more">
                  Read More <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="view-all">
          <a href="#" className="btn-view-all">
            View All Announcements <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default AnnouncementsSection;
