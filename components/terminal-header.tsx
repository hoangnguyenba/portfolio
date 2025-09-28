"use client"

export function TerminalHeader() {
  return (
    <div className="bg-card border-b border-border p-4">
      {/* ASCII Art Logo */}
      <div className="ascii-art text-center mb-4">
        <pre className="text-lg font-bold">
          {`
 ██████╗  ██████╗ ██████╗ ████████╗███████╗ ██████╗ ██╗     ██╗ ██████╗ 
 ██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔════╝██╔═══██╗██║     ██║██╔═══██╗
 ██████╔╝██║   ██║██████╔╝   ██║   █████╗  ██║   ██║██║     ██║██║   ██║
 ██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══╝  ██║   ██║██║     ██║██║   ██║
 ██║     ╚██████╔╝██║  ██║   ██║   ██║     ╚██████╔╝███████╗██║╚██████╔╝
 ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝ 
`}
        </pre>
      </div>

      {/* Terminal Info */}
      <div className="text-center space-y-1 text-sm text-muted-foreground">
        <p>Interactive Portfolio Terminal v1.0</p>
        <p>Software Engineer & Full-Stack Developer</p>
        <p className="text-xs">
          Type <span className="text-primary">"help"</span> for available commands
        </p>
      </div>
    </div>
  )
}
