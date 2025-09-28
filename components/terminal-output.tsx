"use client"

import type React from "react"

import { useState, useEffect } from "react"

interface HistoryItem {
  type: "command" | "output" | "error" | "component"
  content: string
  timestamp: Date
  component?: React.ComponentType<any>
  componentProps?: any
}

interface TerminalOutputProps {
  history: HistoryItem[]
}

export function TerminalOutput({ history }: TerminalOutputProps) {
  const [expandedComponents, setExpandedComponents] = useState<Set<number>>(new Set())
  const [componentResults, setComponentResults] = useState<Map<number, any>>(new Map())

  useEffect(() => {
    const newExpanded = new Set<number>()
    history.forEach((item, index) => {
      if (item.type === "component" && item.component) {
        const componentName = item.component.name
        const isInformational = [
          "AboutSection",
          "SkillsMatrix",
          "ExperienceTimeline",
          "ProjectBrowser",
          "ProjectDetail",
        ].includes(componentName)

        const isPrimaryInteractive = ["ContactForm", "JobOfferForm"].includes(componentName)

        if (isInformational || isPrimaryInteractive) {
          newExpanded.add(index)
        }
      }
    })
    setExpandedComponents(newExpanded)
  }, [history])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const toggleComponent = (index: number) => {
    setExpandedComponents((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }

  const handleComponentResult = (index: number, result: any) => {
    setComponentResults((prev) => new Map(prev.set(index, result)))
    setExpandedComponents((prev) => {
      const newSet = new Set(prev)
      newSet.delete(index)
      return newSet
    })
  }

  const shouldShowToggleButton = (item: HistoryItem) => {
    if (!item.component) return false
    const componentName = item.component.name
    return ["AIChatInterface"].includes(componentName)
  }

  return (
    <div className="space-y-1">
      {history.map((item, index) => (
        <div key={index} className="flex flex-col">
          {item.type === "command" && (
            <div className="flex items-start space-x-2">
              <span className="terminal-prompt shrink-0">[{formatTime(item.timestamp)}] $</span>
              <span className="terminal-command">{item.content}</span>
            </div>
          )}

          {item.type === "output" && <div className="terminal-output pl-20 whitespace-pre-wrap">{item.content}</div>}

          {item.type === "error" && <div className="terminal-error pl-20 whitespace-pre-wrap">{item.content}</div>}

          {item.type === "component" && item.component && (
            <div className="pl-20 space-y-2">
              {shouldShowToggleButton(item) ? (
                <div className="flex items-center justify-between">
                  <span className="terminal-output text-sm">{item.content}</span>
                  <button
                    onClick={() => toggleComponent(index)}
                    className="text-xs text-primary hover:text-primary/80 border border-primary/20 px-2 py-1 rounded"
                  >
                    {expandedComponents.has(index) ? "Collapse" : "Expand"}
                  </button>
                </div>
              ) : (
                // For informational components, just show a subtle header
                <div className="text-xs text-muted-foreground mb-2 border-b border-border/30 pb-1">
                  {item.content.replace("Loading ", "").replace("...", "")}
                </div>
              )}

              {expandedComponents.has(index) && (
                <div className="border border-border rounded-lg p-4 bg-card/50 max-h-96 overflow-y-auto">
                  <item.component
                    {...(item.componentProps || {})}
                    onSubmit={
                      item.componentProps?.onSubmit
                        ? async (data: any) => {
                            const result = await item.componentProps.onSubmit(data)
                            handleComponentResult(index, result)
                            return result
                          }
                        : undefined
                    }
                    onCancel={
                      item.componentProps?.onCancel
                        ? () => {
                            const result = item.componentProps.onCancel()
                            handleComponentResult(index, result)
                            return result
                          }
                        : undefined
                    }
                  />
                </div>
              )}

              {componentResults.has(index) && (
                <div className="mt-2">
                  {(() => {
                    const result = componentResults.get(index)
                    if (result?.type === "output") {
                      return <div className="terminal-output whitespace-pre-wrap">{result.content}</div>
                    } else if (result?.type === "error") {
                      return <div className="terminal-error whitespace-pre-wrap">{result.content}</div>
                    }
                    return null
                  })()}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
