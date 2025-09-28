"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"

interface TerminalInputProps {
  onCommand: (command: string) => void
  disabled?: boolean
}

const AVAILABLE_COMMANDS = [
  // Portfolio Navigation
  "/help",
  "/about",
  "/skills",
  "/projects",
  "/experience",
  "/education",
  "/contact",
  "/resume",

  // AI Interaction
  "/chat",
  "/ask",

  // Contact & Opportunities
  "/job-offer",
  "/contact-form",
  "/hire",
  "/collaborate",

  // System Commands
  "/clear",
  "/whoami",
  "/date",
  "/ls",
  "/pwd",
  "/history",

  // Project Commands
  "/project",
  "/project ai-saas",
  "/project design-system",
  "/project analytics-dashboard",
  "/project ai-content",
]

export function TerminalInput({ onCommand, disabled }: TerminalInputProps) {
  const [input, setInput] = useState("")
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [showAutocomplete, setShowAutocomplete] = useState(false)
  const [filteredCommands, setFilteredCommands] = useState<string[]>([])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  // Focus input on mount and when not disabled
  useEffect(() => {
    if (!disabled && inputRef.current) {
      inputRef.current.focus()
    }
  }, [disabled])

  useEffect(() => {
    if (input.startsWith("/")) {
      const query = input.toLowerCase()
      const filtered = AVAILABLE_COMMANDS.filter(
        (cmd) => cmd.toLowerCase().includes(query) || cmd.toLowerCase().startsWith(query),
      )
      setFilteredCommands(filtered)
      setShowAutocomplete(filtered.length > 0 && input.length > 1)
      setSelectedIndex(0)
    } else {
      setShowAutocomplete(false)
      setFilteredCommands([])
    }
  }, [input])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || disabled) return

    const command = input.startsWith("/") ? input.slice(1) : input

    // Add to command history
    setCommandHistory((prev) => [...prev, input])
    setHistoryIndex(-1)

    onCommand(command.trim())
    setInput("")
    setShowAutocomplete(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (showAutocomplete && filteredCommands.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length)
        return
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length)
        return
      } else if (e.key === "Tab" || e.key === "Enter") {
        if (e.key === "Tab") {
          e.preventDefault()
        }
        setInput(filteredCommands[selectedIndex])
        setShowAutocomplete(false)
        if (e.key === "Enter") {
          // Submit the selected command
          const command = filteredCommands[selectedIndex].slice(1) // Remove leading slash
          setCommandHistory((prev) => [...prev, filteredCommands[selectedIndex]])
          setHistoryIndex(-1)
          onCommand(command.trim())
          setInput("")
        }
        return
      } else if (e.key === "Escape") {
        setShowAutocomplete(false)
        return
      }
    }

    // Original history navigation
    if (e.key === "ArrowUp") {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setInput(commandHistory[newIndex])
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      if (historyIndex >= 0) {
        const newIndex = historyIndex + 1
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1)
          setInput("")
        } else {
          setHistoryIndex(newIndex)
          setInput(commandHistory[newIndex])
        }
      }
    }
  }

  const currentTime = new Date().toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })

  return (
    <div className="border-t border-border bg-card relative">
      {showAutocomplete && filteredCommands.length > 0 && (
        <div className="absolute bottom-full left-0 right-0 bg-card border border-border rounded-t-lg max-h-48 overflow-y-auto z-10">
          <div className="p-2 text-xs text-muted-foreground border-b border-border">
            Available commands (use ↑↓ to navigate, Tab/Enter to select):
          </div>
          {filteredCommands.map((cmd, index) => (
            <div
              key={cmd}
              className={`px-4 py-2 text-sm font-mono cursor-pointer flex items-center justify-between ${
                index === selectedIndex ? "bg-primary/20 text-primary" : "hover:bg-muted/50"
              }`}
              onClick={() => {
                setInput(cmd)
                setShowAutocomplete(false)
                inputRef.current?.focus()
              }}
            >
              <span>{cmd}</span>
              {index === selectedIndex && <span className="text-xs text-muted-foreground">← selected</span>}
            </div>
          ))}
        </div>
      )}

      <div className="p-4">
        <form onSubmit={handleSubmit} className="flex items-center space-x-2">
          <span className="terminal-prompt shrink-0">[{currentTime}] $</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className="flex-1 bg-transparent border-none outline-none text-foreground font-mono text-sm placeholder:text-muted-foreground"
            placeholder={disabled ? "Processing..." : 'Type a command or start with "/" for autocomplete...'}
            autoComplete="off"
            spellCheck={false}
          />
          <div className={`typing-cursor ${!disabled && input ? "opacity-100" : "opacity-0"}`} />
        </form>

        {input.startsWith("/") && !showAutocomplete && input.length === 1 && (
          <div className="mt-2 text-xs text-muted-foreground">
            💡 Continue typing to see available commands, or try: /help, /about, /projects, /chat
          </div>
        )}
      </div>
    </div>
  )
}
