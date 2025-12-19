import { useState } from "react";
import { Menu, X, GraduationCap, Phone, Mail, ChevronDown } from "lucide-react";
import "../styles/Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const schools = [
    { name: "Pannai Engineering College", href: "#engineering" },
    { name: "Pannai Arts & Science College", href: "#arts" },
    { name: "Pannai Polytechnic", href: "#polytechnic" },
    { name: "Pannai Higher Secondary School", href: "#school" },
  ];

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Our Schools", href: "#schools", dropdown: schools },
    { name: "Admissions", href: "#admissions" },
    { name: "Events", href: "#events" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="header">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="contact-info">
            <a href="tel:+919876543210">
              <Phone size={14} /> <span>+91 98765 43210</span>
            </a>
            <a href="mailto:info@pannai.edu.in">
              <Mail size={14} /> <span>info@pannai.edu.in</span>
            </a>
          </div>
          {/* <a href="/admin" className="admin-btn">Admin Login</a> */}
        </div>
      </div>

      {/* Navigation */}
      <nav className="nav">
        <div className="container nav-content">
          {/* Logo */}
          <a href="#home" className="logo">
            <div className="logo-icon">
              <GraduationCap size={32} />
            </div>
            <div>
              <h1>Pannai Group</h1>
              <p>of Institutions</p>
            </div>
          </a>

          {/* Desktop Menu */}
          <ul className="menu desktop-menu">
            {navItems.map((item) => (
              <li
                key={item.name}
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a href={item.href}>
                  {item.name}
                  {item.dropdown && <ChevronDown size={16} />}
                </a>

                {item.dropdown && activeDropdown === item.name && (
                  <ul className="dropdown">
                    {item.dropdown.map((school) => (
                      <li key={school.name}>
                        <a href={school.href}>{school.name}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile Button */}
          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            <ul>
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => !item.dropdown && setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>

                  {item.dropdown && (
                    <ul className="mobile-dropdown">
                      {item.dropdown.map((school) => (
                        <li key={school.name}>
                          <a
                            href={school.href}
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {school.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
