import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import type { CaseStudy } from "@shared/schema";
import { usePageViewTracking } from "@/hooks/use-analytics";

export default function CaseStudy() {
  usePageViewTracking();
  const { slug } = useParams();
  
  const { data: caseStudy, isLoading, error } = useQuery<CaseStudy>({
    queryKey: ["/api/case-studies", slug],
    queryFn: async () => {
      const res = await fetch(`/api/case-studies/${slug}`);
      if (!res.ok) throw new Error("Case study not found");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground pt-20">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <div className="animate-pulse space-y-6">
            <div className="h-12 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
            <div className="space-y-3">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !caseStudy) {
    return (
      <div className="min-h-screen bg-background text-foreground pt-20">
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4" data-testid="heading-not-found">Case Study Not Found</h1>
          <p className="text-muted-foreground mb-8">The case study you're looking for doesn't exist.</p>
          <Link href="/#projects" className="inline-flex items-center gap-2 text-primary hover:underline" data-testid="link-back-projects">
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="relative pt-32 pb-16 bg-gradient-to-b from-background to-secondary/20">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-primary hover:underline mb-8" data-testid="link-back-projects">
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
          <h1 className="text-4xl md:text-5xl font-black mb-6" data-testid="heading-case-study-title">
            {caseStudy.projectName}
          </h1>
          <p className="text-xl text-muted-foreground mb-6" data-testid="text-description">
            {caseStudy.description}
          </p>
          <div className="flex flex-wrap gap-3 mb-6">
            {caseStudy.demoUrl && (
              <a 
                href={caseStudy.demoUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-all"
                data-testid="link-demo"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
            {caseStudy.codeUrl && (
              <a 
                href={caseStudy.codeUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-foreground font-semibold rounded-lg border border-border hover:bg-card transition-all"
                data-testid="link-code"
              >
                <Github className="w-4 h-4" />
                View Code
              </a>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {caseStudy.techStack.map((tech) => (
              <span 
                key={tech}
                className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-lg"
                data-testid={`tech-${tech.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Project Image */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="rounded-2xl overflow-hidden border border-border">
          <img 
            src={caseStudy.imageUrl} 
            alt={caseStudy.projectName}
            className="w-full h-auto object-cover"
            data-testid="img-project"
          />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 pb-20">
        {/* Challenge */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6" data-testid="heading-challenge">The Challenge</h2>
          <div 
            className="prose prose-invert prose-lg max-w-none prose-p:text-muted-foreground prose-p:leading-relaxed"
            data-testid="content-challenge"
            dangerouslySetInnerHTML={{ __html: caseStudy.challenge.replace(/\n/g, '<br />') }}
          />
        </div>

        {/* Solution */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6" data-testid="heading-solution">The Solution</h2>
          <div 
            className="prose prose-invert prose-lg max-w-none prose-p:text-muted-foreground prose-p:leading-relaxed"
            data-testid="content-solution"
            dangerouslySetInnerHTML={{ __html: caseStudy.solution.replace(/\n/g, '<br />') }}
          />
        </div>

        {/* Results/Outcome */}
        <div className="glass-effect p-8 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <h2 className="text-3xl font-bold mb-6" data-testid="heading-outcome">Results & Impact</h2>
          <div 
            className="prose prose-invert prose-lg max-w-none prose-p:text-foreground prose-p:leading-relaxed prose-strong:text-primary"
            data-testid="content-outcome"
            dangerouslySetInnerHTML={{ __html: caseStudy.outcome.replace(/\n/g, '<br />') }}
          />
        </div>
      </div>
    </div>
  );
}
