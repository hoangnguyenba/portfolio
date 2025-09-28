"use client"

interface Experience {
  title: string
  company: string
  period: string
  location: string
  description: string[]
  technologies: string[]
  achievements: string[]
}

const experiences: Experience[] = [
  {
    title: "Senior Frontend Engineer",
    company: "TechCorp Inc.",
    period: "2023 - Present",
    location: "San Francisco, CA",
    description: [
      "Lead development of customer-facing web applications serving 100k+ users",
      "Architect and implement scalable React components and design systems",
      "Collaborate with product and design teams on user experience optimization",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "GraphQL"],
    achievements: [
      "Improved page load times by 40% through code splitting and optimization",
      "Mentored 3 junior developers, leading to 2 promotions",
      "Led accessibility initiative achieving WCAG 2.1 AA compliance",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "StartupXYZ",
    period: "2021 - 2023",
    location: "Remote",
    description: [
      "Built and maintained 5 production web applications from concept to deployment",
      "Developed RESTful APIs and microservices using Node.js and Python",
      "Implemented CI/CD pipelines and automated testing workflows",
    ],
    technologies: ["React", "Node.js", "Python", "PostgreSQL", "AWS", "Docker"],
    achievements: [
      "Reduced deployment time by 60% through automation",
      "Built real-time chat system handling 10k+ concurrent users",
      "Led migration from JavaScript to TypeScript across all projects",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Digital Agency Pro",
    period: "2020 - 2021",
    location: "New York, NY",
    description: [
      "Created responsive websites and web applications for diverse clients",
      "Specialized in e-commerce platforms and marketing websites",
      "Worked directly with clients on requirements and project management",
    ],
    technologies: ["React", "Vue.js", "Sass", "WordPress", "Shopify"],
    achievements: [
      "Delivered 20+ client projects with 95+ Lighthouse scores",
      "Increased client retention rate by 30% through quality delivery",
      "Developed reusable component library used across 15+ projects",
    ],
  },
]

export function ExperienceTimeline() {
  return (
    <div className="space-y-8">
      {experiences.map((exp, index) => (
        <div key={index} className="relative">
          {/* Timeline line */}
          {index < experiences.length - 1 && <div className="absolute left-2 top-8 w-0.5 h-full bg-border" />}

          {/* Timeline dot */}
          <div className="absolute left-0 top-2 w-4 h-4 bg-primary rounded-full border-2 border-background" />

          {/* Content */}
          <div className="ml-8 space-y-3">
            <div className="space-y-1">
              <h3 className="text-primary font-semibold">{exp.title}</h3>
              <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                <span className="font-medium">{exp.company}</span>
                <span>•</span>
                <span>{exp.period}</span>
                <span>•</span>
                <span>{exp.location}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-accent uppercase tracking-wide">Responsibilities</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {exp.description.map((desc, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-primary mr-2 mt-1.5 w-1 h-1 bg-current rounded-full shrink-0" />
                    {desc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-chart-1 uppercase tracking-wide">Key Achievements</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-chart-1 mr-2 mt-1.5 w-1 h-1 bg-current rounded-full shrink-0" />
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1">
              {exp.technologies.map((tech) => (
                <span key={tech} className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded border">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
