"use client"

interface Skill {
  name: string
  level: number
  category: string
}

const skills: Skill[] = [
  // Frontend
  { name: "React/Next.js", level: 95, category: "Frontend" },
  { name: "TypeScript", level: 90, category: "Frontend" },
  { name: "Tailwind CSS", level: 85, category: "Frontend" },
  { name: "Vue.js", level: 75, category: "Frontend" },

  // Backend
  { name: "Node.js", level: 88, category: "Backend" },
  { name: "Python", level: 82, category: "Backend" },
  { name: "PostgreSQL", level: 80, category: "Backend" },
  { name: "MongoDB", level: 75, category: "Backend" },

  // Cloud & DevOps
  { name: "AWS", level: 85, category: "Cloud" },
  { name: "Docker", level: 78, category: "Cloud" },
  { name: "Vercel", level: 92, category: "Cloud" },
  { name: "CI/CD", level: 80, category: "Cloud" },

  // AI/ML
  { name: "OpenAI API", level: 88, category: "AI/ML" },
  { name: "LangChain", level: 75, category: "AI/ML" },
  { name: "Vector DBs", level: 70, category: "AI/ML" },
]

export function SkillsMatrix() {
  const categories = Array.from(new Set(skills.map((skill) => skill.category)))

  const getBarColor = (level: number) => {
    if (level >= 90) return "bg-chart-1"
    if (level >= 80) return "bg-chart-2"
    if (level >= 70) return "bg-chart-3"
    return "bg-chart-4"
  }

  return (
    <div className="space-y-6">
      {categories.map((category) => (
        <div key={category} className="space-y-3">
          <h3 className="text-primary font-semibold text-sm border-b border-border pb-1">{category}</h3>
          <div className="space-y-2">
            {skills
              .filter((skill) => skill.category === category)
              .map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-foreground">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-500 ${getBarColor(skill.level)}`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  )
}
