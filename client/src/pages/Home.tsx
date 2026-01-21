import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Github, Linkedin, Mail, Search } from "lucide-react";
import { useState, useMemo } from "react";

const PROJECTS = [
  {
    title: "Hydrogen Template 2026",
    description: "Modern Shopify Headless Commerce starter with Remix, Vite, and SEO optimization.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=300&fit=croph=300https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=300&fit=cropfit=crop",
    technologies: ["Shopify", "Remix", "React", "TypeScript", "Tailwind"],
    github: "https://github.com/AbdulElahOthmanGwaith/hydrogen-template",
    demo: "https://hydrogen-template-2026.netlify.app",
    huggingface: "https://huggingface.co/AbdulElahGwaith/hydrogen-template-2026",
    status: "live" as const,
  },
  {
    title: "CSP Security Project",
    description: "Comprehensive Content Security Policy guide and implementation suite in Arabic.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    technologies: ["Security", "Web", "Arabic", "Education"],
    github: "https://github.com/AbdulElahOthmanGwaith/csp-security-project",
    demo: "https://abdulelahothmangwaith.github.io/csp-security-project",
    huggingface: "https://huggingface.co/AbdulElahGwaith/csp-security-project",
    status: "live" as const,
  },
  {
    title: "TaskFlow Pro",
    description: "Professional Kanban board and task management system with RTL support.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop",
    technologies: ["JavaScript", "React", "Kanban", "Productivity"],
    github: "https://github.com/AbdulElahOthmanGwaith/TaskFlow-Pro",
    demo: "https://huggingface.co/spaces/AbdulElahGwaith/TaskFlow-Pro-Live",
    huggingface: "https://huggingface.co/AbdulElahGwaith/TaskFlow-Pro",
    status: "live" as const,
  },
  {
    title: "RepoGuard AI",
    description: "Automated security scanning and monitoring for GitHub repositories.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=500&h=300&fit=croph=300https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=500&h=300&fit=cropfit=crop",
    technologies: ["AI", "Security", "GitHub", "Python"],
    github: "https://github.com/AbdulElahOthmanGwaith/RepoGuard-AI",
    huggingface: "https://huggingface.co/AbdulElahGwaith/RepoGuard-AI",
    status: "beta" as const,
  },
  {
    title: "Awesome Projects Hub",
    description: "Central command center for all projects with unified portfolio and statistics.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
    technologies: ["GitHub", "Portfolio", "Showcase"],
    github: "https://github.com/AbdulElahOthmanGwaith/Awesome-AbdulElah-Projects",
    status: "live" as const,
  },
  {
    title: "Enhanced Portfolio",
    description: "Modern professional portfolio showcasing software engineering expertise.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    technologies: ["React", "Portfolio", "Web Design"],
    github: "https://github.com/AbdulElahOthmanGwaith/enhanced-portfolio-abdullah",
    demo: "https://abdulelahothmangwaith.github.io",
    status: "live" as const,
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  // Extract all unique technologies
  const allTechs = useMemo(() => {
    const techs = new Set<string>();
    PROJECTS.forEach((p) => p.technologies.forEach((t) => techs.add(t)));
    return Array.from(techs).sort();
  }, []);

  // Filter projects
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesTech =
        !selectedTech || project.technologies.includes(selectedTech);

      return matchesSearch && matchesTech;
    });
  }, [searchQuery, selectedTech]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <span className="text-sm font-bold text-primary-foreground">AG</span>
            </div>
            <h1 className="text-lg font-bold">AbdulElah Projects</h1>
          </div>
          <nav className="flex items-center gap-4">
            <a
              href="/analytics"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
            >
              Analytics
            </a>
            <a
              href="https://github.com/AbdulElahOthmanGwaith"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://huggingface.co/AbdulElahGwaith"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors font-bold"
            >
              🤗
            </a>
            <a
              href="mailto:abdulelahothmanhgwaith@outlook.sa"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="h-5 w-5" />
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-16 md:py-24">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Welcome to My Tech Ecosystem
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Explore my portfolio of innovative projects spanning e-commerce, security, AI, and modern web development. Each project represents a commitment to quality, performance, and user experience.
          </p>
          <div className="flex gap-3">
            <Button asChild size="lg">
              <a href="/analytics">
                📊 View Analytics
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://github.com/AbdulElahOthmanGwaith" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-5 w-5" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="container py-8 border-t border-border/40">
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Technology Filter */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedTech === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedTech(null)}
            >
              All
            </Button>
            {allTechs.map((tech) => (
              <Button
                key={tech}
                variant={selectedTech === tech ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTech(tech)}
              >
                {tech}
              </Button>
            ))}
          </div>

          {/* Results Count */}
          <p className="text-sm text-muted-foreground">
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="container py-12 pb-24">
        {filteredProjects.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-lg font-semibold text-foreground mb-2">
              No projects found
            </p>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30 py-8">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 AbdulElah Othman Gwaith. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="https://github.com/AbdulElahOthmanGwaith"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://huggingface.co/AbdulElahGwaith"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Hugging Face
            </a>
            <a
              href="mailto:abdulelahothmanhgwaith@outlook.sa"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
