import { Github, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="brand-logo">JM</div>
            <p className="brand-tagline">
              Full Stack Developer & Designer passionate about creating exceptional web experiences.
            </p>
            <div className="brand-social">
              <a 
                href="https://github.com/jake1318" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="GitHub"
                data-testid="footer-link-github"
              >
                <Github />
              </a>
              <a 
                href="https://www.linkedin.com/in/jacob-mcfarland-a826a3174/" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-testid="footer-link-linkedin"
              >
                <Linkedin />
              </a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-title">Quick Links</h4>
            <ul>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  data-testid="footer-link-about"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('projects')}
                  data-testid="footer-link-projects"
                >
                  Projects
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('skills')}
                  data-testid="footer-link-skills"
                >
                  Skills
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-title">Featured Work</h4>
            <ul>
              <li>
                <a 
                  href="https://cerebranet.io" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  data-testid="footer-work-cerebranet-io"
                >
                  Cerebranet.io
                </a>
              </li>
              <li>
                <a 
                  href="https://cerebra-network.vercel.app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  data-testid="footer-work-cerebranetwork"
                >
                  CerebraNetwork
                </a>
              </li>
              <li>
                <a 
                  href="https://github.com/jake1318" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  data-testid="footer-work-all-projects"
                >
                  All Projects
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="footer-copyright" data-testid="text-copyright">
            © <span className="year">{currentYear}</span> Jacob McFarland. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
