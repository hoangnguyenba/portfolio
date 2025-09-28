"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface ProjectDetailProps {
  projectName: string
}

interface ProjectData {
  name: string
  description: string
  longDescription: string
  technologies: string[]
  status: "Live" | "In Development" | "Completed"
  highlights: string[]
  challenges: string[]
  solutions: string[]
  metrics: { label: string; value: string }[]
  github?: string
  demo?: string
  images: string[]
  timeline: string
  teamSize: string
  role: string
}

const projectsData: Record<string, ProjectData> = {
  "ai-saas": {
    name: "AI-Powered SaaS Platform",
    description: "Full-stack application with AI chat, user authentication, and payment processing",
    longDescription: `A comprehensive SaaS platform that leverages AI to help businesses automate their content creation workflows. The platform features real-time AI chat, user management, subscription billing, and advanced analytics dashboard.

Built with modern technologies and deployed on Vercel with 99.9% uptime. The application serves over 1,000 daily active users and processes thousands of AI requests per day.`,
    technologies: ["Next.js", "TypeScript", "OpenAI API", "Stripe", "PostgreSQL", "Tailwind CSS", "Vercel"],
    status: "Live",
    highlights: [
      "Handles 1000+ daily active users",
      "99.9% uptime with automated monitoring",
      "Integrated multiple AI models for content generation",
      "Real-time chat with WebSocket connections",
      "Automated billing and subscription management",
    ],
    challenges: [
      "Scaling AI API calls efficiently",
      "Managing real-time chat with high concurrency",
      "Implementing secure payment processing",
      "Optimizing database queries for large datasets",
    ],
    solutions: [
      "Implemented request queuing and rate limiting",
      "Used WebSocket pools for chat scalability",
      "Integrated Stripe with webhook validation",
      "Added database indexing and query optimization",
    ],
    metrics: [
      { label: "Daily Active Users", value: "1,000+" },
      { label: "API Requests/Day", value: "50,000+" },
      { label: "Uptime", value: "99.9%" },
      { label: "Response Time", value: "<200ms" },
    ],
    github: "github.com/user/ai-saas",
    demo: "ai-platform.demo.com",
    images: ["/ai-saas-dashboard.jpg"],
    timeline: "6 months",
    teamSize: "Solo project",
    role: "Full-Stack Developer & Product Owner",
  },
  "design-system": {
    name: "E-commerce Design System",
    description: "Comprehensive component library with 50+ reusable React components",
    longDescription: `A production-ready design system built for e-commerce applications. Features 50+ components with comprehensive documentation, automated testing, and Storybook integration.

Used across 3 production applications serving millions of users. The system includes theming, accessibility features, and responsive design patterns.`,
    technologies: ["React", "TypeScript", "Storybook", "Tailwind CSS", "Jest", "Chromatic", "npm"],
    status: "Completed",
    highlights: [
      "Used across 3 production applications",
      "95% test coverage with automated testing",
      "Comprehensive documentation and examples",
      "Automated visual regression testing",
      "Published as npm package with 500+ downloads/week",
    ],
    challenges: [
      "Ensuring consistency across multiple applications",
      "Managing component API design",
      "Implementing comprehensive testing strategy",
      "Creating maintainable documentation",
    ],
    solutions: [
      "Established design tokens and theming system",
      "Used TypeScript for strict API contracts",
      "Implemented Jest + React Testing Library",
      "Built automated Storybook documentation",
    ],
    metrics: [
      { label: "Components", value: "50+" },
      { label: "Test Coverage", value: "95%" },
      { label: "Applications Using", value: "3" },
      { label: "Weekly Downloads", value: "500+" },
    ],
    github: "github.com/user/design-system",
    images: ["/design-system-components.png"],
    timeline: "4 months",
    teamSize: "2 developers",
    role: "Lead Developer & Architect",
  },
  "analytics-dashboard": {
    name: "Real-time Analytics Dashboard",
    description: "Live data visualization platform with WebSocket connections and custom charts",
    longDescription: `A real-time analytics platform that processes and visualizes large datasets with custom D3.js charts. Features live updates via WebSocket connections and handles high-frequency data streams.

Built for a fintech company to monitor trading activities and market data. The dashboard processes over 100,000 events per minute with sub-second latency.`,
    technologies: ["React", "D3.js", "Node.js", "Socket.io", "MongoDB", "Redis", "Docker"],
    status: "Live",
    highlights: [
      "Processes 100k+ events per minute",
      "Custom chart library with 15+ visualization types",
      "Real-time collaboration features",
      "Sub-second data latency",
      "Handles concurrent users efficiently",
    ],
    challenges: [
      "Managing high-frequency data streams",
      "Creating performant custom visualizations",
      "Implementing real-time collaboration",
      "Optimizing for large datasets",
    ],
    solutions: [
      "Implemented data streaming with WebSockets",
      "Built custom D3.js chart components",
      "Used operational transformation for collaboration",
      "Added data virtualization and pagination",
    ],
    metrics: [
      { label: "Events/Minute", value: "100k+" },
      { label: "Chart Types", value: "15+" },
      { label: "Data Latency", value: "<1s" },
      { label: "Concurrent Users", value: "500+" },
    ],
    demo: "analytics.demo.com",
    images: ["/analytics-dashboard-charts.png"],
    timeline: "8 months",
    teamSize: "4 developers",
    role: "Frontend Lead & Data Visualization Specialist",
  },
  "ai-content": {
    name: "AI Content Generator",
    description: "Multi-modal AI tool for content creation with Chrome extension",
    longDescription: `A comprehensive AI-powered content creation tool that supports text, image, and video generation. Features a Chrome extension for seamless integration with existing workflows.

The tool uses advanced prompt engineering and supports multiple AI models. It has gained over 1,000 active users and processes thousands of content requests daily.`,
    technologies: ["Python", "OpenAI API", "Chrome APIs", "FastAPI", "Redis", "React", "Webpack"],
    status: "In Development",
    highlights: [
      "1000+ active Chrome extension users",
      "Supports text, image, and video generation",
      "Advanced prompt engineering and optimization",
      "Multi-model AI integration",
      "Browser extension with 4.8/5 rating",
    ],
    challenges: [
      "Integrating multiple AI models efficiently",
      "Building cross-browser extension compatibility",
      "Managing API rate limits and costs",
      "Creating intuitive user experience",
    ],
    solutions: [
      "Built model abstraction layer",
      "Used Chrome Extension Manifest V3",
      "Implemented intelligent request batching",
      "Designed progressive disclosure UI",
    ],
    metrics: [
      { label: "Active Users", value: "1,000+" },
      { label: "Content Generated", value: "10k+/day" },
      { label: "Extension Rating", value: "4.8/5" },
      { label: "API Response Time", value: "<3s" },
    ],
    images: ["/ai-content-generator-interface.png"],
    timeline: "Ongoing (5 months so far)",
    teamSize: "Solo project",
    role: "Full-Stack Developer & Product Designer",
  },
}

export function ProjectDetail({ projectName }: ProjectDetailProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "technical" | "metrics">("overview")

  const project = projectsData[projectName.toLowerCase().replace(/\s+/g, "-")]

  if (!project) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Project not found: {projectName}</p>
        <p className="text-sm text-muted-foreground mt-2">
          Available projects: ai-saas, design-system, analytics-dashboard, ai-content
        </p>
      </div>
    )
  }

  const getStatusColor = (status: ProjectData["status"]) => {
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
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-bold text-primary">{project.name}</h2>
          <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(project.status)}`}>{project.status}</span>
        </div>
        <p className="text-muted-foreground leading-relaxed">{project.description}</p>

        {/* Quick Stats */}
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <span className="text-muted-foreground">Timeline:</span>
            <span className="text-foreground">{project.timeline}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-muted-foreground">Team:</span>
            <span className="text-foreground">{project.teamSize}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-muted-foreground">Role:</span>
            <span className="text-foreground">{project.role}</span>
          </div>
        </div>

        {/* Links */}
        {(project.github || project.demo) && (
          <div className="flex gap-3">
            {project.github && (
              <Button variant="outline" size="sm" asChild>
                <a href={`https://${project.github}`} target="_blank" rel="noopener noreferrer">
                  View Code
                </a>
              </Button>
            )}
            {project.demo && (
              <Button size="sm" asChild>
                <a href={`https://${project.demo}`} target="_blank" rel="noopener noreferrer">
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex space-x-6">
          {["overview", "technical", "metrics"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`pb-2 text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Project Image */}
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
              <img
                src={project.images[0] || "/placeholder.svg"}
                alt={project.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Long Description */}
            <div className="space-y-3">
              <h3 className="font-semibold text-primary">Project Overview</h3>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{project.longDescription}</p>
            </div>

            {/* Key Highlights */}
            <div className="space-y-3">
              <h3 className="font-semibold text-primary">Key Highlights</h3>
              <ul className="space-y-2">
                {project.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start text-muted-foreground">
                    <span className="text-chart-1 mr-3 mt-1.5 w-1.5 h-1.5 bg-current rounded-full shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "technical" && (
          <div className="space-y-6">
            {/* Technologies */}
            <div className="space-y-3">
              <h3 className="font-semibold text-primary">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1 text-sm bg-muted text-muted-foreground rounded-full border">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Challenges & Solutions */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-destructive">Challenges</h3>
                <ul className="space-y-2">
                  {project.challenges.map((challenge, i) => (
                    <li key={i} className="flex items-start text-muted-foreground">
                      <span className="text-destructive mr-3 mt-1.5 w-1.5 h-1.5 bg-current rounded-full shrink-0" />
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-chart-1">Solutions</h3>
                <ul className="space-y-2">
                  {project.solutions.map((solution, i) => (
                    <li key={i} className="flex items-start text-muted-foreground">
                      <span className="text-chart-1 mr-3 mt-1.5 w-1.5 h-1.5 bg-current rounded-full shrink-0" />
                      {solution}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === "metrics" && (
          <div className="space-y-6">
            <h3 className="font-semibold text-primary">Project Metrics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.metrics.map((metric, i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-primary">{metric.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
