import { Github, Linkedin, ArrowRight } from "lucide-react";
import profileImage from "@assets/me_1759605457990.jpg";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-content container">
        <div className="hero-text">
          <span className="hero-label" data-testid="text-role-badge">
            Full Stack Developer & Designer
          </span>
          
          <h1 className="hero-title" data-testid="heading-main">
            Hi, I'm <span className="name">Jacob</span>
            <span className="name-accent">McFarland</span>
          </h1>
          
          <p className="hero-description" data-testid="text-hero-description">
            Building innovative web applications with React, TypeScript, and Python. 
            Currently working on{" "}
            <a 
              href="https://cerebranet.io" 
              className="highlight" 
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="link-cerebranet"
            >
              Cerebranet.io
            </a>, 
            creating next-generation AI-powered solutions.
          </p>
          
          <div className="hero-buttons">
            <button 
              onClick={() => scrollToSection('projects')}
              className="btn btn-primary btn-glow"
              data-testid="button-view-work"
            >
              View My Work
              <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="btn"
              data-testid="button-get-in-touch"
            >
              Get In Touch
            </button>
          </div>
          
          <div className="hero-social">
            <a 
              href="https://github.com/jake1318/CerebraNetwork" 
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="link-github-hero"
              aria-label="GitHub"
            >
              <Github />
            </a>
            <a 
              href="https://www.linkedin.com/in/jacob-mcfarland-a826a3174/" 
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="link-linkedin-hero"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="image-container">
            <img 
              src={profileImage} 
              alt="Jacob McFarland - Full Stack Developer" 
              data-testid="img-professional-headshot"
            />
          </div>
          
          <div className="status-badge" data-testid="badge-availability">
            <div className="status-dot"></div>
            <span className="status-text">Available for opportunities</span>
          </div>
        </div>
      </div>
    </section>
  );
}
