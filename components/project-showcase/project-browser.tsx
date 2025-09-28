"use client"

import { useState } from "react"
import { ProjectGrid } from "@/components/cv-sections/project-grid"
import { ProjectDetail } from "./project-detail"
import { Button } from "@/components/ui/button"

export function ProjectBrowser() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const [filter, setFilter] = useState<"all" | "live" | "completed" | "development">("all")

  if (selectedProject) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Button variant="outline" size="sm" onClick={() => setSelectedProject(null)} className="text-primary">
            ← Back to Projects
          </Button>
          <div className="text-sm text-muted-foreground">
            Use terminal command: project &lt;name&gt; for direct access
          </div>
        </div>
        <ProjectDetail projectName={selectedProject} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-3">
        <h2 className="text-xl font-bold text-primary">Project Portfolio</h2>
        <p className="text-muted-foreground">
          Explore my featured projects and technical implementations. Click on any project for detailed information.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-4 border-b border-border">
        {[
          { key: "all", label: "All Projects" },
          { key: "live", label: "Live" },
          { key: "completed", label: "Completed" },
          { key: "development", label: "In Development" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key as any)}
            className={`pb-2 text-sm font-medium transition-colors ${
              filter === tab.key
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <ProjectGrid />

      {/* Terminal Commands Help */}
      <div className="bg-card border border-border rounded-lg p-4 space-y-2">
        <h3 className="font-semibold text-primary text-sm">Terminal Commands</h3>
        <div className="text-sm text-muted-foreground space-y-1">
          <div>
            • <code className="text-primary">project ai-saas</code> - View AI SaaS Platform details
          </div>
          <div>
            • <code className="text-primary">project design-system</code> - View Design System details
          </div>
          <div>
            • <code className="text-primary">project analytics-dashboard</code> - View Analytics Dashboard
          </div>
          <div>
            • <code className="text-primary">project ai-content</code> - View AI Content Generator
          </div>
        </div>
      </div>
    </div>
  )
}
