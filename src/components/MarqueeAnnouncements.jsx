import { Bell, Star } from "lucide-react";
import "../styles/MarqueeAnnouncements.css";

const announcements = [
  " Admissions Open for 2024-25 Academic Year - Apply Now!",
  " Our Students Secured Top Ranks in State Board Exams",
  " Annual Sports Day on 15th January 2024",
  " Convocation Ceremony Scheduled for 20th December",
  " New Courses Added: AI & Machine Learning, Data Science",
  " 100% Placement Record for Engineering Batch 2023",
];

const MarqueeAnnouncements = () => {
  return (
    <section className="marquee-section">
      <div className="marquee-wrapper">
        {/* Left Label */}
        <div className="marquee-label">
          <Bell size={18} />
          <span>Latest Updates</span>
        </div>

        {/* Marquee */}
        <div className="marquee-container">
          <div className="marquee-track">
            {[...announcements, ...announcements].map((text, index) => (
              <span className="marquee-item" key={index}>
                <Star size={14} className="star-icon" />
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarqueeAnnouncements;
