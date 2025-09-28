"use client"

export function AboutSection() {
  return (
    <div className="space-y-4 text-sm">
      <div className="border-l-2 border-primary pl-4">
        <h3 className="text-primary font-semibold mb-2">Professional Summary</h3>
        <p className="text-muted-foreground leading-relaxed">
          Passionate Software Engineer with 5+ years of experience building scalable web applications. Specialized in
          React, Next.js, and modern JavaScript ecosystems. Strong advocate for accessibility, performance optimization,
          and clean code practices.
        </p>
      </div>

      <div className="border-l-2 border-accent pl-4">
        <h3 className="text-accent font-semibold mb-2">Core Competencies</h3>
        <div className="grid grid-cols-2 gap-2 text-muted-foreground">
          <div>• Full-Stack Development</div>
          <div>• UI/UX Implementation</div>
          <div>• API Design & Integration</div>
          <div>• Database Architecture</div>
          <div>• Cloud Infrastructure</div>
          <div>• Team Leadership</div>
        </div>
      </div>

      <div className="border-l-2 border-chart-1 pl-4">
        <h3 className="text-chart-1 font-semibold mb-2">Personal Interests</h3>
        <p className="text-muted-foreground leading-relaxed">
          When not coding, I enjoy contributing to open source projects, writing technical blogs, and exploring the
          latest in AI/ML technologies. I'm also passionate about mentoring junior developers and speaking at tech
          conferences.
        </p>
      </div>
    </div>
  )
}
