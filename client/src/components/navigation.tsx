import { useState, useEffect } from "react";
import { Github, Linkedin, Sun, Moon, Ghost } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav className={`navigation ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <button 
            onClick={() => scrollToSection('hero')} 
            className="nav-logo"
            data-testid="logo-button"
          >
            <span className="signature-first">Jacob</span>
            <span className="signature-last">McFarland</span>
          </button>
          
          {/* Desktop Navigation */}
          <ul className="nav-links">
            <li>
              <button 
                onClick={() => scrollToSection('about')} 
                className="nav-link"
                data-testid="nav-about"
              >
                About
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('projects')} 
                className="nav-link"
                data-testid="nav-projects"
              >
                Projects
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('skills')} 
                className="nav-link"
                data-testid="nav-skills"
              >
                Skills
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="nav-link"
                data-testid="nav-contact"
              >
                Contact
              </button>
            </li>
          </ul>
          
          {/* Social Links */}
          <div className="nav-social-links">
            <a 
              href="https://github.com/jake1318" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="icon-glow icon-glow-blue"
              data-testid="link-github-nav"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/jacob-mcfarland-a826a3174/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="icon-glow icon-glow-blue"
              data-testid="link-linkedin-nav"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <button
              onClick={toggleTheme}
              className="theme-toggle icon-glow icon-glow-cyan"
              data-testid="button-theme-toggle"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : theme === 'light' ? 'halloween' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : theme === 'light' ? (
                <Ghost className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className={`mobile-menu-button ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          <li>
            <button 
              onClick={() => scrollToSection('about')} 
              data-testid="mobile-nav-about"
            >
              About
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('projects')} 
              data-testid="mobile-nav-projects"
            >
              Projects
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('skills')} 
              data-testid="mobile-nav-skills"
            >
              Skills
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('contact')} 
              data-testid="mobile-nav-contact"
            >
              Contact
            </button>
          </li>
        </ul>
        
        <div className="mobile-social-links">
          <a 
            href="https://github.com/jake1318" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github />
          </a>
          <a 
            href="https://www.linkedin.com/in/jacob-mcfarland-a826a3174/" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>
          <button
            onClick={toggleTheme}
            className="theme-toggle-mobile"
            data-testid="button-theme-toggle-mobile"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : theme === 'light' ? 'halloween' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun />
            ) : theme === 'light' ? (
              <Ghost />
            ) : (
              <Moon />
            )}
          </button>
        </div>
      </div>
    </>
  );
}
