import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Sparkles } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
  huggingface?: string;
  status: "live" | "beta" | "archived";
}

export default function ProjectCard({
  title,
  description,
  image,
  technologies,
  github,
  demo,
  huggingface,
  status,
}: ProjectCardProps) {
  const statusColors = {
    live: "bg-green-500/20 text-green-700 dark:text-green-400",
    beta: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400",
    archived: "bg-gray-500/20 text-gray-700 dark:text-gray-400",
  };

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:border-primary/50">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="mb-3 flex items-start justify-between">
          <h3 className="text-lg font-bold text-foreground">{title}</h3>
          <Badge className={statusColors[status]} variant="secondary">
            {status === "live" && <Sparkles className="mr-1 h-3 w-3" />}
            {status}
          </Badge>
        </div>

        {/* Description */}
        <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>

        {/* Technologies */}
        <div className="mb-4 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {github && (
            <Button
              size="sm"
              variant="outline"
              asChild
              className="flex-1"
            >
              <a href={github} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                Code
              </a>
            </Button>
          )}
          {demo && (
            <Button
              size="sm"
              variant="default"
              asChild
              className="flex-1"
            >
              <a href={demo} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Demo
              </a>
            </Button>
          )}
          {huggingface && (
            <Button
              size="sm"
              variant="outline"
              asChild
              className="flex-1"
            >
              <a href={huggingface} target="_blank" rel="noopener noreferrer">
                🤗 HF
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
