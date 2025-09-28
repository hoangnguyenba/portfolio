"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface JobOfferFormProps {
  onSubmit: (data: JobOfferData) => void
  onCancel: () => void
}

export interface JobOfferData {
  company: string
  position: string
  email: string
  salary?: string
  location: string
  type: "full-time" | "contract" | "part-time"
  description: string
}

export function JobOfferForm({ onSubmit, onCancel }: JobOfferFormProps) {
  const [formData, setFormData] = useState<JobOfferData>({
    company: "",
    position: "",
    email: "",
    salary: "",
    location: "",
    type: "full-time",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <div className="border border-terminal-green/30 rounded p-4 bg-terminal-dark/50">
      <div className="text-terminal-green font-mono text-sm mb-4">
        <span className="text-terminal-cyan">$</span> job-offer --interactive
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-terminal-green text-xs font-mono block mb-1">Company *</label>
            <Input
              value={formData.company}
              onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
              className="bg-terminal-dark border-terminal-green/30 text-terminal-green font-mono text-sm"
              placeholder="Acme Corp"
              required
            />
          </div>

          <div>
            <label className="text-terminal-green text-xs font-mono block mb-1">Position *</label>
            <Input
              value={formData.position}
              onChange={(e) => setFormData((prev) => ({ ...prev, position: e.target.value }))}
              className="bg-terminal-dark border-terminal-green/30 text-terminal-green font-mono text-sm"
              placeholder="Senior Software Engineer"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-terminal-green text-xs font-mono block mb-1">Email *</label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              className="bg-terminal-dark border-terminal-green/30 text-terminal-green font-mono text-sm"
              placeholder="hr@company.com"
              required
            />
          </div>

          <div>
            <label className="text-terminal-green text-xs font-mono block mb-1">Salary Range</label>
            <Input
              value={formData.salary}
              onChange={(e) => setFormData((prev) => ({ ...prev, salary: e.target.value }))}
              className="bg-terminal-dark border-terminal-green/30 text-terminal-green font-mono text-sm"
              placeholder="$120k - $150k"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-terminal-green text-xs font-mono block mb-1">Location *</label>
            <Input
              value={formData.location}
              onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
              className="bg-terminal-dark border-terminal-green/30 text-terminal-green font-mono text-sm"
              placeholder="Remote / San Francisco"
              required
            />
          </div>

          <div>
            <label className="text-terminal-green text-xs font-mono block mb-1">Type *</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value as JobOfferData["type"] }))}
              className="w-full bg-terminal-dark border border-terminal-green/30 text-terminal-green font-mono text-sm rounded px-3 py-2"
              required
            >
              <option value="full-time">Full-time</option>
              <option value="contract">Contract</option>
              <option value="part-time">Part-time</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-terminal-green text-xs font-mono block mb-1">Job Description *</label>
          <Textarea
            value={formData.description}
            onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
            className="bg-terminal-dark border-terminal-green/30 text-terminal-green font-mono text-sm min-h-[100px]"
            placeholder="Tell me about the role, tech stack, team, and what makes this opportunity exciting..."
            required
          />
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            type="submit"
            className="bg-terminal-green text-terminal-dark hover:bg-terminal-green/80 font-mono text-sm"
          >
            Submit Offer
          </Button>
          <Button
            type="button"
            onClick={onCancel}
            variant="outline"
            className="border-terminal-green/30 text-terminal-green hover:bg-terminal-green/10 font-mono text-sm bg-transparent"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
