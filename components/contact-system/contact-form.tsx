"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface ContactFormProps {
  onSubmit: (data: ContactData) => void
  onCancel: () => void
}

export interface ContactData {
  name: string
  email: string
  subject: string
  message: string
  type: "collaboration" | "consulting" | "general"
}

export function ContactForm({ onSubmit, onCancel }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    type: "general",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <div className="border border-terminal-green/30 rounded p-4 bg-terminal-dark/50">
      <div className="text-terminal-green font-mono text-sm mb-4">
        <span className="text-terminal-cyan">$</span> contact --form
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-terminal-green text-xs font-mono block mb-1">Name *</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              className="bg-terminal-dark border-terminal-green/30 text-terminal-green font-mono text-sm"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="text-terminal-green text-xs font-mono block mb-1">Email *</label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              className="bg-terminal-dark border-terminal-green/30 text-terminal-green font-mono text-sm"
              placeholder="john@example.com"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-terminal-green text-xs font-mono block mb-1">Subject *</label>
            <Input
              value={formData.subject}
              onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
              className="bg-terminal-dark border-terminal-green/30 text-terminal-green font-mono text-sm"
              placeholder="Project Collaboration"
              required
            />
          </div>

          <div>
            <label className="text-terminal-green text-xs font-mono block mb-1">Type *</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value as ContactData["type"] }))}
              className="w-full bg-terminal-dark border border-terminal-green/30 text-terminal-green font-mono text-sm rounded px-3 py-2"
              required
            >
              <option value="general">General Inquiry</option>
              <option value="collaboration">Collaboration</option>
              <option value="consulting">Consulting</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-terminal-green text-xs font-mono block mb-1">Message *</label>
          <Textarea
            value={formData.message}
            onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
            className="bg-terminal-dark border-terminal-green/30 text-terminal-green font-mono text-sm min-h-[100px]"
            placeholder="Tell me about your project, idea, or how we can work together..."
            required
          />
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            type="submit"
            className="bg-terminal-green text-terminal-dark hover:bg-terminal-green/80 font-mono text-sm"
          >
            Send Message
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
