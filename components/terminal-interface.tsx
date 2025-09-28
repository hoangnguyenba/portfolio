"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { TerminalHeader } from "./terminal-header"
import { TerminalOutput } from "./terminal-output"
import { TerminalInput } from "./terminal-input"
import { useTerminalCommands } from "@/hooks/use-terminal-commands"

interface HistoryItem {
  type: "command" | "output" | "error" | "component"
  content: string
  timestamp: Date
  component?: React.ComponentType<any>
  componentProps?: any
}

export function TerminalInterface() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const terminalRef = useRef<HTMLDivElement>(null)
  const { executeCommand } = useTerminalCommands()

  // Initial welcome message
  useEffect(() => {
    const welcomeMessages: HistoryItem[] = [
      { type: "output", content: "Welcome to my interactive portfolio terminal!", timestamp: new Date() },
      {
        type: "output",
        content: 'Type "help" to see available commands or start with "/" for autocomplete.',
        timestamp: new Date(),
      },
      { type: "output", content: "", timestamp: new Date() },
    ]
    setHistory(welcomeMessages)
  }, [])

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = async (command: string) => {
    // Handle clear command specially
    if (command.toLowerCase() === "clear") {
      setHistory([])
      return
    }

    // Add command to history
    setHistory((prev) => [
      ...prev,
      {
        type: "command",
        content: command,
        timestamp: new Date(),
      },
    ])

    setIsLoading(true)

    try {
      const result = await executeCommand(command)

      const historyItem: HistoryItem = {
        type: result.type as "output" | "error" | "component",
        content: result.content,
        timestamp: new Date(),
        component: result.component,
        componentProps: result.componentProps,
      }

      setHistory((prev) => [...prev, historyItem])
    } catch (error) {
      setHistory((prev) => [
        ...prev,
        {
          type: "error",
          content: `Error: ${error instanceof Error ? error.message : "Unknown error"}`,
          timestamp: new Date(),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="h-screen flex flex-col bg-background text-foreground">
      <TerminalHeader />

      <div ref={terminalRef} className="flex-1 overflow-y-auto p-4 space-y-1 terminal-text">
        <TerminalOutput history={history} />
        {isLoading && (
          <div className="flex items-center space-x-2 text-muted-foreground">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span>Processing...</span>
          </div>
        )}
      </div>

      <TerminalInput onCommand={handleCommand} disabled={isLoading} />
    </div>
  )
}
