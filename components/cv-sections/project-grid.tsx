"use client"

interface Project {
  name: string
  description: string
  technologies: string[]
  status: "Live" | "In Development" | "Completed"
  highlights: string[]
  github?: string
  demo?: string
}

const projects: Project[] = [
  {
    name: "AI-Powered SaaS Platform",
    description: "Full-stack application with AI chat, user authentication, and payment processing",
    technologies: ["Next.js", "TypeScript", "OpenAI API", "Stripe", "PostgreSQL"],
    status: "Live",
    highlights: [
      "Handles 1000+ daily active users",
      "99.9% uptime with automated monitoring",
      "Integrated multiple AI models for content generation",
    ],
    github: "github.com/user/ai-saas",
    demo: "ai-platform.demo.com",
  },
  {
    name: "E-commerce Design System",
    description: "Comprehensive component library with 50+ reusable React components",
    technologies: ["React", "TypeScript", "Storybook", "Tailwind CSS", "Jest"],
    status: "Completed",
    highlights: [
      "Used across 3 production applications",
      "95% test coverage with automated testing",
      "Comprehensive documentation and examples",
    ],
    github: "github.com/user/design-system",
  },
  {
    name: "Real-time Analytics Dashboard",
    description: "Live data visualization platform with WebSocket connections and custom charts",
    technologies: ["React", "D3.js", "Node.js", "Socket.io", "MongoDB"],
    status: "Live",
    highlights: [
      "Processes 100k+ events per minute",
      "Custom chart library with 15+ visualization types",
      "Real-time collaboration features",
    ],
    demo: "analytics.demo.com",
  },
  {
    name: "AI Content Generator",
    description: "Multi-modal AI tool for content creation with Chrome extension",
    technologies: ["Python", "OpenAI API", "Chrome APIs", "FastAPI", "Redis"],
    status: "In Development",
    highlights: [
      "1000+ active Chrome extension users",
      "Supports text, image, and video generation",
      "Advanced prompt engineering and optimization",
    ],
  },
]

export function ProjectGrid() {
  const getStatusColor = (status: Project["status"]) => {
    switch (status) {
      case "Live":
        return "text-chart-1 bg-chart-1/10"
      case "In Development":
        return "text-chart-2 bg-chart-2/10"
      case "Completed":
        return "text-chart-3 bg-chart-3/10"
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project, index) => (
        <div key={index} className="border border-border rounded-lg p-4 space-y-4 bg-card">
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-primary">{project.name}</h3>
              <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-accent uppercase tracking-wide">Key Highlights</h4>
            <ul className="space-y-1">
              {project.highlights.map((highlight, i) => (
                <li key={i} className="flex items-start text-sm text-muted-foreground">
                  <span className="text-primary mr-2 mt-1.5 w-1 h-1 bg-current rounded-full shrink-0" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1">
            {project.technologies.map((tech) => (
              <span key={tech} className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded border">
                {tech}
              </span>
            ))}
          </div>

          {(project.github || project.demo) && (
            <div className="flex gap-2 pt-2 border-t border-border">
              {project.github && (
                <a
                  href={`https://${project.github}`}
                  className="text-xs text-primary hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Code →
                </a>
              )}
              {project.demo && (
                <a
                  href={`https://${project.demo}`}
                  className="text-xs text-chart-1 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo →
                </a>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
