export default function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title" data-testid="heading-about">
            About Me
          </h2>
          <p className="section-subtitle" data-testid="text-about-subtitle">
            Passionate about creating exceptional digital experiences through clean code and thoughtful design
          </p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <p data-testid="text-about-description">
              I'm currently building{" "}
              <a 
                href="https://cerebranet.io" 
                className="highlight-link" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="link-cerebranet-about"
              >
                Cerebranet.io
              </a>, 
              an innovative startup focused on AI-powered solutions. As a founding team member, I lead the technical 
              development of our web platform, architecting scalable systems that combine modern frontend frameworks 
              with robust backend infrastructure.
            </p>
            <p>
              My work spans the full stack - from crafting pixel-perfect, responsive user interfaces in React and 
              TypeScript to building efficient backend services in Python. I'm passionate about creating seamless 
              user experiences while maintaining clean, maintainable code architecture.
            </p>
            <p>
              I believe great software is at the intersection of beautiful design and solid engineering. 
              My approach combines modern development practices with user-centered design thinking, ensuring 
              every project I work on is both technically sound and delightful to use.
            </p>
          </div>
          
          <div className="about-stats">
            <div className="stat-item" data-testid="stat-experience">
              <div className="stat-label">Years of Experience</div>
              <div className="stat-value">5+</div>
            </div>
            <div className="stat-item" data-testid="stat-tech">
              <div className="stat-label">Technologies Mastered</div>
              <div className="stat-value">25+</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
