import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ExternalLink, Github, FileText } from "lucide-react";
import type { CaseStudy } from "@shared/schema";
import cerebranetImage from "@assets/image_1759614476363.png";
import portfolioImage from "@assets/image_1759717170577.png";

export default function ProjectsSection() {
  const { data: caseStudies } = useQuery<CaseStudy[]>({
    queryKey: ["/api/case-studies"],
  });

  const techStackMain = [
    "React", "TypeScript", "Vite", "Node.js", "RESTful APIs", "SCSS"
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title" data-testid="heading-projects">
            Featured Projects
          </h2>
          <p className="section-subtitle" data-testid="text-projects-subtitle">
            A selection of projects that showcase my technical skills and creative problem-solving
          </p>
        </div>
        
        <div className="projects-grid">
          {/* Featured Project - CerebraNetwork */}
          <div className="project-card" data-testid="card-featured-project">
            <div className="project-image">
              <img 
                src={cerebranetImage} 
                alt="CerebraNetwork DEX Trading Interface" 
                data-testid="img-cerebranetwork-preview"
              />
              <div className="project-overlay"></div>
            </div>
            
            <div className="project-content">
              <div className="project-header">
                <h3 className="project-title" data-testid="heading-cerebranetwork">
                  CerebraNetwork
                </h3>
                <p className="project-subtitle">AI-Powered Web Application</p>
              </div>
              
              <p className="project-description" data-testid="text-cerebranetwork-description">
                A cutting-edge web application built with React, TypeScript, and modern web technologies. 
                Features include real-time data processing, responsive design, and seamless user interactions.
              </p>
              
              <div className="project-tech">
                <span className="badge badge-green" data-testid="badge-tech-react">React</span>
                <span className="badge badge-magenta" data-testid="badge-tech-typescript">TypeScript</span>
                <span className="badge badge-blue" data-testid="badge-tech-vite">Vite</span>
                <span className="badge badge-green" data-testid="badge-tech-node.js">Node.js</span>
                <span className="badge badge-magenta" data-testid="badge-tech-restful apis">RESTful APIs</span>
                <span className="badge badge-blue" data-testid="badge-tech-scss">SCSS</span>
              </div>
              
              <div className="project-actions">
                <a 
                  href="https://cerebranet.io" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  data-testid="link-cerebranetwork-demo"
                >
                  <ExternalLink className="w-5 h-5" />
                  Live Demo
                </a>
                <a 
                  href="https://github.com/jake1318/CerebraNetwork" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  data-testid="link-cerebranetwork-code"
                >
                  <Github className="w-5 h-5" />
                  View Code
                </a>
                {caseStudies && caseStudies.length > 0 && (
                  <Link 
                    to={`/case-study/${caseStudies[0].slug}`}
                    className="btn"
                    data-testid="link-cerebranetwork-case-study"
                  >
                    <FileText className="w-5 h-5" />
                    Case Study
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Portfolio Website Card */}
          <div className="project-card" data-testid="card-portfolio-project">
            <div className="project-image">
              <img 
                src={portfolioImage} 
                alt="Portfolio Project Preview" 
                data-testid="img-portfolio-preview"
              />
              <div className="project-overlay"></div>
            </div>
            
            <div className="project-content">
              <div className="project-header">
                <h3 className="project-title">Professional Portfolio</h3>
                <p className="project-subtitle">Personal Brand Website</p>
              </div>
              
              <p className="project-description">
                A modern, responsive portfolio showcasing web development skills with smooth animations, 
                dark theme, and optimized performance.
              </p>
              
              <div className="project-tech">
                <span className="badge badge-green">React</span>
                <span className="badge badge-magenta">SCSS</span>
                <span className="badge badge-blue">TypeScript</span>
              </div>
              
              <div className="project-actions">
                <a 
                  href="#"
                  className="btn btn-primary"
                  data-testid="link-portfolio-demo"
                >
                  <ExternalLink className="w-5 h-5" />
                  Live Demo
                </a>
                <a 
                  href="#"
                  className="btn btn-secondary"
                  data-testid="link-portfolio-code"
                >
                  <Github className="w-5 h-5" />
                  View Code
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
