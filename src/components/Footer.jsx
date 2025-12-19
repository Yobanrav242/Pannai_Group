import React from "react";
import { 
  GraduationCap, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  ArrowRight
} from "lucide-react";
import "../styles/Footer.css";

const Footer = () => {
  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Admissions", href: "#admissions" },
    { name: "Courses", href: "#courses" },
    { name: "Faculty", href: "#faculty" },
    { name: "Events", href: "#events" },
    { name: "Contact Us", href: "#contact" },
  ];

  const institutions = [
    { name: "Engineering College", href: "#engineering" },
    { name: "Arts & Science College", href: "#arts" },
    { name: "Polytechnic", href: "#polytechnic" },
    { name: "Higher Secondary School", href: "#school" },
  ];

  const resources = [
    { name: "Student Portal", href: "#" },
    { name: "Library", href: "#" },
    { name: "E-Learning", href: "#" },
    { name: "Exam Results", href: "#" },
    { name: "Downloads", href: "#" },
    { name: "Career Portal", href: "#" },
  ];

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-grid">
          {/* About Section */}
          <div className="footer-about">
            <div className="footer-logo">
              <div className="logo-icon">
                <GraduationCap size={28} />
              </div>
              <div>
                <h3>Pannai Group</h3>
                <p>of Institutions</p>
              </div>
            </div>
            <p className="footer-about-text">
              Established in 1985, Pannai Group of Institutions has been a beacon of 
              educational excellence, nurturing generations of leaders and professionals.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" aria-label="Youtube"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map(link => (
                <li key={link.name}>
                  <a href={link.href}><ArrowRight size={14} /> {link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Institutions & Resources */}
          <div className="footer-links">
            <h4>Our Institutions</h4>
            <ul>
              {institutions.map(link => (
                <li key={link.name}>
                  <a href={link.href}><ArrowRight size={14} /> {link.name}</a>
                </li>
              ))}
            </ul>
            <h4>Resources</h4>
            <ul>
              {resources.slice(0, 4).map(link => (
                <li key={link.name}>
                  <a href={link.href}><ArrowRight size={14} /> {link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="footer-contact">
            <h4>Contact Us</h4>
            <ul>
              <li><MapPin size={20} /><span>Pannai Nagar, NH-45, Sivakasi - 626124, Tamil Nadu, India</span></li>
              <li><Phone size={18} /><a href="tel:+919876543210">+91 98765 43210</a></li>
              <li><Mail size={18} /><a href="mailto:info@pannai.edu.in">info@pannai.edu.in</a></li>
              <li><Clock size={18} /><span>Mon - Sat: 8:00 AM - 5:00 PM<br />Sunday: Closed</span></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© 2024 Pannai Group of Institutions. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
