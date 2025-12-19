import { useState, useEffect } from "react";
import heroCampus1 from "../assets/hero-campus-1.jpg";
import heroCampus2 from "../assets/hero-campus-2.jpg";
import heroCampus3 from "../assets/hero-campus-3.jpg";
import "../styles/HeroSlider.css";

const slides = [
  {
    image: heroCampus1,
    title: "Excellence in Education",
    subtitle: "Shaping Tomorrow's Leaders Today",
  },
  {
    image: heroCampus2,
    title: "World-Class Library",
    subtitle: "Fostering Knowledge & Research",
  },
  {
    image: heroCampus3,
    title: "Modern Infrastructure",
    subtitle: "State-of-the-Art Learning Facilities",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero-slider">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide ${index === currentSlide ? "active" : ""}`}
        >
          <img src={slide.image} alt={slide.title} />
          <div className="overlay" />
        </div>
      ))}

      {/* Content */}
      <div className="hero-content">
        <div className="content-wrapper">
          <h2 key={`title-${currentSlide}`} className="fade-up">
            {slides[currentSlide].title}
          </h2>

          <p
            key={`subtitle-${currentSlide}`}
            className="fade-up delay"
          >
            {slides[currentSlide].subtitle}
          </p>

          <div className="hero-buttons">
            <a href="#admissions" className="btn secondary-btn">
              Apply Now
            </a>
            <a href="#about" className="btn primary-btn">
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Indicators */}
      <div className="indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`indicator ${
              index === currentSlide ? "active" : ""
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
