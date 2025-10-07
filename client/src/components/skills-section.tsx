import { 
  SiReact, SiTypescript, SiJavascript, SiHtml5, SiCss3, SiTailwindcss, SiSass,
  SiPython, SiNodedotjs, SiExpress, SiPostgresql, SiMongodb,
  SiGit, SiGithub, SiVite, SiWebpack, SiDocker, SiFigma,
  SiDjango, SiFlask, SiFastapi, SiPandas, SiNumpy, SiPytorch
} from "react-icons/si";

export default function SkillsSection() {
  const skills = [
    { name: "React", icon: SiReact },
    { name: "TypeScript", icon: SiTypescript },
    { name: "JavaScript", icon: SiJavascript },
    { name: "HTML5", icon: SiHtml5 },
    { name: "CSS3", icon: SiCss3 },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "SCSS", icon: SiSass },
    { name: "Python", icon: SiPython },
    { name: "Django", icon: SiDjango },
    { name: "Flask", icon: SiFlask },
    { name: "FastAPI", icon: SiFastapi },
    { name: "Pandas", icon: SiPandas },
    { name: "NumPy", icon: SiNumpy },
    { name: "PyTorch", icon: SiPytorch },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "Express", icon: SiExpress },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "MongoDB", icon: SiMongodb },
    { name: "Git", icon: SiGit },
    { name: "GitHub", icon: SiGithub },
    { name: "Vite", icon: SiVite },
    { name: "Webpack", icon: SiWebpack },
    { name: "Docker", icon: SiDocker },
    { name: "Figma", icon: SiFigma }
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title" data-testid="heading-skills">
            Skills & Technologies
          </h2>
          <p className="section-subtitle" data-testid="text-skills-subtitle">
            A comprehensive toolkit for building modern, scalable web applications
          </p>
        </div>
        
        <div className="skills-grid">
          {skills.map((skill) => {
            const IconComponent = skill.icon;
            return (
              <div 
                key={skill.name}
                className="skill-card"
                data-testid={`card-skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              >
                <div className="skill-icon">
                  <IconComponent />
                </div>
                <div className="skill-name">{skill.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
