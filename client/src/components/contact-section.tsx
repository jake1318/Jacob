import { Mail, Linkedin, Github } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      message: formData.get('message') as string,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. I'll get back to you soon!",
      });

      form.reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or email me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title" data-testid="heading-contact">
            Let's Work Together
          </h2>
          <p className="section-subtitle" data-testid="text-contact-subtitle">
            I'm currently open to new opportunities and interesting projects. Let's create something amazing together.
          </p>
        </div>
        
        <div className="contact-container">
          <div className="contact-intro">
            <p>
              Feel free to reach out for project collaborations, job opportunities, or just to say hello!
            </p>
          </div>
          
          <form className="contact-form" data-testid="form-contact" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                placeholder="Your Name"
                required
                data-testid="input-name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                placeholder="your.email@example.com"
                required
                data-testid="input-email"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                name="message" 
                placeholder="Tell me about your project..."
                required
                data-testid="input-message"
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="form-submit"
              data-testid="button-submit-contact"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
          
          <div className="contact-info">
            <div className="info-card">
              <Mail className="info-icon" />
              <div className="info-label">Email</div>
              <a 
                href="mailto:jake13189@gmail.com" 
                className="info-value link-neon"
                data-testid="link-contact-email"
              >
                jake13189@gmail.com
              </a>
            </div>
            
            <div className="info-card">
              <Linkedin className="info-icon" />
              <div className="info-label">LinkedIn</div>
              <a 
                href="https://www.linkedin.com/in/jacob-mcfarland-a826a3174/" 
                target="_blank"
                rel="noopener noreferrer"
                className="info-value link-neon"
                data-testid="link-contact-linkedin"
              >
                Connect
              </a>
            </div>
            
            <div className="info-card">
              <Github className="info-icon" />
              <div className="info-label">GitHub</div>
              <a 
                href="https://github.com/jake1318" 
                target="_blank"
                rel="noopener noreferrer"
                className="info-value link-neon"
                data-testid="link-contact-github"
              >
                Follow
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
