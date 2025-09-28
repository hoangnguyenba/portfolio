"use client"

import type React from "react"

import { useState } from "react"
import { AboutSection } from "@/components/cv-sections/about-section"
import { SkillsMatrix } from "@/components/cv-sections/skills-matrix"
import { ExperienceTimeline } from "@/components/cv-sections/experience-timeline"
import { ProjectBrowser } from "@/components/project-showcase/project-browser"
import { ProjectDetail } from "@/components/project-showcase/project-detail"
import { AIChatInterface } from "@/components/ai-chat-interface"
import { JobOfferForm, type JobOfferData } from "@/components/contact-system/job-offer-form"
import { ContactForm, type ContactData } from "@/components/contact-system/contact-form"

interface CommandResult {
  type: "output" | "error" | "component"
  content: string
  component?: React.ComponentType<any>
  componentProps?: any
}

export function useTerminalCommands() {
  const [isProcessing, setIsProcessing] = useState(false)

  const handleJobOfferSubmit = async (data: JobOfferData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "job-offer", ...data }),
      })

      const result = await response.json()

      if (result.success) {
        return {
          type: "output",
          content: `✅ SUCCESS!\n\n${result.message}\n\nSubmission ID: ${result.id}\nTimestamp: ${new Date(result.timestamp).toLocaleString()}\n\nI'll review your offer and get back to you within 24 hours.\nThank you for considering me for this opportunity!\n\n💬 Want to discuss more? Try: chat Tell me about this role`,
        }
      } else {
        throw new Error(result.message)
      }
    } catch (error) {
      return {
        type: "error",
        content: `❌ Failed to submit job offer: ${error instanceof Error ? error.message : "Unknown error"}\n\nPlease try again or contact me directly at your.email@example.com`,
      }
    }
  }

  const handleContactSubmit = async (data: ContactData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "contact", ...data }),
      })

      const result = await response.json()

      if (result.success) {
        return {
          type: "output",
          content: `✅ MESSAGE SENT!\n\n${result.message}\n\nSubmission ID: ${result.id}\nTimestamp: ${new Date(result.timestamp).toLocaleString()}\n\nI'll respond to your message within 24 hours.\nThank you for reaching out!\n\n💬 Want to continue the conversation? Try: chat Let's discuss this further`,
        }
      } else {
        throw new Error(result.message)
      }
    } catch (error) {
      return {
        type: "error",
        content: `❌ Failed to send message: ${error instanceof Error ? error.message : "Unknown error"}\n\nPlease try again or contact me directly at your.email@example.com`,
      }
    }
  }

  const executeCommand = async (command: string): Promise<CommandResult> => {
    setIsProcessing(true)

    await new Promise((resolve) => setTimeout(resolve, 300))

    const [cmd, ...args] = command.toLowerCase().split(" ")

    try {
      switch (cmd) {
        case "help":
          return {
            type: "output",
            content: `Available commands:

PORTFOLIO NAVIGATION:
help                 - Show this help message
about               - Learn about me (detailed profile)
skills              - View technical skills matrix
projects            - Browse project portfolio  
project <name>      - View specific project details
experience          - View work experience timeline
education           - View education background
contact             - Get contact information
resume              - Download resume options

AI INTERACTION:
chat [message]      - Start AI chat or send message
ask <question>      - Quick AI question (same as chat)

CONTACT & OPPORTUNITIES:
job-offer           - Submit a job offer (interactive form)
contact-form        - Send a general message (interactive form)
hire                - Information about hiring me
collaborate         - Collaboration opportunities

SYSTEM COMMANDS:
clear               - Clear terminal
whoami              - Display current user info
date                - Show current date and time
ls                  - List available sections
pwd                 - Show current directory
history             - Show command history

PROJECT COMMANDS:
project ai-saas              - AI-Powered SaaS Platform
project design-system        - E-commerce Design System  
project analytics-dashboard  - Real-time Analytics Dashboard
project ai-content          - AI Content Generator

💡 TIP: Start typing "/" for autocomplete suggestions!

Type any command to explore my portfolio!`,
          }

        case "job-offer":
          return {
            type: "component",
            content: "Opening job offer submission form...",
            component: JobOfferForm,
            componentProps: {
              onSubmit: handleJobOfferSubmit,
              onCancel: () => ({
                type: "output",
                content: "Job offer form cancelled. Use 'contact' for alternative ways to reach me.",
              }),
            },
          }

        case "contact-form":
          return {
            type: "component",
            content: "Opening contact form...",
            component: ContactForm,
            componentProps: {
              onSubmit: handleContactSubmit,
              onCancel: () => ({
                type: "output",
                content: "Contact form cancelled. Use 'contact' for alternative ways to reach me.",
              }),
            },
          }

        case "projects":
          return {
            type: "component",
            content: "Loading project portfolio browser...",
            component: ProjectBrowser,
          }

        case "project":
          if (args.length === 0) {
            return {
              type: "output",
              content: `Project Showcase
===============

Usage: project <project-name>

Available Projects:
• ai-saas              - AI-Powered SaaS Platform
• design-system        - E-commerce Design System
• analytics-dashboard  - Real-time Analytics Dashboard  
• ai-content          - AI Content Generator

Examples:
• project ai-saas
• project design-system

Or use 'projects' to browse all projects interactively.`,
            }
          }

          const projectName = args.join("-")
          const validProjects = ["ai-saas", "design-system", "analytics-dashboard", "ai-content"]

          if (!validProjects.includes(projectName)) {
            return {
              type: "error",
              content: `Project not found: ${projectName}

Available projects:
• ai-saas              - AI-Powered SaaS Platform
• design-system        - E-commerce Design System
• analytics-dashboard  - Real-time Analytics Dashboard
• ai-content          - AI Content Generator

Try: project ai-saas`,
            }
          }

          return {
            type: "component",
            content: `Loading project details for: ${projectName}`,
            component: ProjectDetail,
            componentProps: { projectName },
          }

        case "about":
          return {
            type: "component",
            content: "Loading detailed profile...",
            component: AboutSection,
          }

        case "skills":
          return {
            type: "component",
            content: "Loading skills matrix...",
            component: SkillsMatrix,
          }

        case "experience":
          return {
            type: "component",
            content: "Loading experience timeline...",
            component: ExperienceTimeline,
          }

        case "chat":
          const chatMessage = args.length > 0 ? args.join(" ") : undefined
          return {
            type: "component",
            content: chatMessage ? `Starting AI chat with: "${chatMessage}"` : "Starting AI chat interface...",
            component: AIChatInterface,
            componentProps: { initialMessage: chatMessage },
          }

        case "ask":
          if (args.length === 0) {
            return {
              type: "output",
              content: `AI Quick Ask
===========

Usage: ask <your question>

Examples:
• ask What's your experience with React?
• ask Tell me about your biggest project
• ask What makes you different from other developers?
• ask Are you available for freelance work?

This will start a quick AI chat session to answer your question.
For longer conversations, use the 'chat' command.`,
            }
          }

          const question = args.join(" ")
          return {
            type: "component",
            content: `AI answering: "${question}"`,
            component: AIChatInterface,
            componentProps: { initialMessage: question },
          }

        case "education":
          return {
            type: "output",
            content: `Education & Certifications
=========================

🎓 FORMAL EDUCATION
───────────────────
Bachelor of Science in Computer Science
University of Technology (2016 - 2020)
• Graduated Magna Cum Laude (GPA: 3.8/4.0)
• Dean's List: 6 consecutive semesters
• Outstanding Student Award - Computer Science Department

Relevant Coursework:
• Data Structures & Algorithms    • Software Engineering
• Database Systems               • Computer Networks  
• Web Development               • Machine Learning
• Human-Computer Interaction    • Cybersecurity

📜 PROFESSIONAL CERTIFICATIONS
─────────────────────────────
✓ AWS Certified Solutions Architect - Associate (2023)
✓ Google Cloud Professional Cloud Developer (2022)  
✓ Meta Frontend Developer Professional Certificate (2021)
✓ MongoDB Certified Developer Associate (2021)
✓ Certified Kubernetes Application Developer (2022)

🏆 ACHIEVEMENTS & HONORS
───────────────────────
• Hackathon Winner - University Tech Challenge 2019
  Project: AI-powered accessibility tool for web content
• Published Research: "Improving Web Accessibility Through 
  Automated Testing" - ACM Digital Library (2020)
• Google Summer of Code Participant (2019)
• Teaching Assistant - Web Development Course (2019-2020)

📚 CONTINUOUS LEARNING
─────────────────────
Currently Pursuing:
• Advanced AI/ML Specialization - Stanford Online
• System Design Interview Course - Educative.io

Recent Completions:
• React Performance Optimization - Frontend Masters
• Advanced TypeScript Patterns - Total TypeScript
• Microservices Architecture - Pluralsight

Conference Attendance:
• React Conf 2023, 2022    • Next.js Conf 2023, 2022
• AWS re:Invent 2023       • Google I/O 2023`,
          }

        case "contact":
          return {
            type: "output",
            content: `Contact Information
==================

📧 PRIMARY CONTACT
─────────────────
Email: your.email@example.com
Response Time: Usually within 24 hours
Best for: Job opportunities, project inquiries

📱 PROFESSIONAL NETWORKS  
────────────────────────
LinkedIn: linkedin.com/in/yourprofile
GitHub: github.com/yourusername
Portfolio: yourportfolio.com
Twitter: @yourusername

📍 LOCATION & AVAILABILITY
─────────────────────────
Based in: San Francisco, CA
Timezone: PST (UTC-8)
Remote Work: ✅ Available worldwide
Relocation: Open to discussion for the right opportunity

💼 CURRENTLY OPEN TO
──────────────────
✓ Senior/Lead Frontend Engineer roles
✓ Full-Stack Developer positions  
✓ Technical Leadership opportunities
✓ Freelance/Contract projects (20+ hours/week)
✓ Technical consulting engagements
✓ Speaking at conferences/meetups
✓ Open source collaboration

📞 PHONE CONSULTATION
───────────────────
Available for: Technical discussions, project scoping
Schedule: calendly.com/yourname
Phone: +1 (555) 123-4567 (by appointment)

💡 QUICK CONTACT OPTIONS
──────────────────────
• job-offer     - Submit a job opportunity (interactive form)
• contact-form  - Send a general message (interactive form)
• chat          - Discuss the role with AI

💬 Want to know more? Try: chat Tell me about your availability`,
          }

        case "hire":
          return {
            type: "output",
            content: `Why Hire Me?
============

🚀 IMMEDIATE VALUE
────────────────
• Hit the ground running with modern tech stack
• Proven track record of delivering on time and budget
• Strong communication skills for cross-functional teams
• Experience scaling applications to 100k+ users

💡 TECHNICAL LEADERSHIP
─────────────────────
• Mentored 5+ junior developers with 80% promotion rate
• Led architectural decisions for mission-critical systems
• Established coding standards and best practices
• Experience with technical interviews and team building

🎯 BUSINESS IMPACT
────────────────
• Improved page load times by 40% (direct revenue impact)
• Reduced deployment time by 60% (operational efficiency)
• Built systems handling $1M+ in transactions
• Created reusable solutions saving 100+ development hours

🔧 PROBLEM SOLVING
────────────────
• Debug complex issues across full stack
• Optimize performance bottlenecks
• Design scalable architectures
• Balance technical debt with feature delivery

💼 WORK STYLE
───────────
• Proactive communication and status updates
• Documentation-first approach
• Test-driven development advocate
• Continuous learning and adaptation

📊 AVAILABILITY
─────────────
• Full-time: 2-week notice required
• Contract: Available immediately
• Consulting: Flexible scheduling
• Part-time: 20+ hours/week minimum

💰 COMPENSATION EXPECTATIONS
──────────────────────────
• Full-time: $120k-160k (negotiable based on equity/benefits)
• Contract: $80-120/hour
• Consulting: $150-200/hour

🎯 READY TO HIRE ME?
──────────────────
• job-offer     - Submit your job opportunity
• contact-form  - Send me a message
• chat          - Discuss the role with AI

Ready to discuss how I can contribute to your team's success!

💬 Want to discuss specifics? Try: chat I'm interested in hiring you`,
          }

        case "collaborate":
          return {
            type: "output",
            content: `Collaboration Opportunities
==========================

🤝 OPEN SOURCE CONTRIBUTIONS
──────────────────────────
Currently Contributing To:
• React ecosystem tools and libraries
• Accessibility testing frameworks  
• Developer productivity tools
• AI/ML integration libraries

Looking to Contribute:
• Next.js plugins and extensions
• TypeScript utility libraries
• Performance monitoring tools
• Design system components

🎤 SPEAKING & CONTENT
───────────────────
Available For:
• Technical conference talks
• Workshop facilitation
• Podcast interviews
• Technical blog writing
• Code review sessions

Recent Topics:
• "Building Accessible React Applications"
• "Performance Optimization in Next.js"
• "AI Integration Best Practices"
• "Scaling Frontend Architecture"

👥 MENTORSHIP & EDUCATION
───────────────────────
Offering:
• 1-on-1 mentorship for junior developers
• Code review and feedback sessions
• Career guidance and interview prep
• Technical skill development plans

Focus Areas:
• Frontend development mastery
• Full-stack architecture
• Career progression in tech
• Building technical leadership skills

🚀 STARTUP ADVISORY
─────────────────
Services:
• Technical architecture review
• Technology stack recommendations
• Development process optimization
• Team building and hiring guidance

Ideal For:
• Early-stage startups (pre-Series A)
• Technical co-founder search
• MVP development planning
• Scaling engineering teams

💡 INNOVATION PROJECTS
────────────────────
Interested In:
• AI-powered developer tools
• Accessibility automation
• Performance optimization tools
• Next-generation web frameworks

Collaboration Style:
• Equity-based partnerships
• Revenue sharing models
• Open source contributions
• Joint research projects

📧 GET IN TOUCH
─────────────
Email: collaborate@yourname.com
Subject: [COLLABORATION] Your Project Name

Include:
• Project overview and goals
• Collaboration type and timeline
• Expected time commitment
• Compensation/equity structure (if applicable)

Let's build something amazing together!

💬 Want to explore collaboration? Try: chat I have a project idea`,
          }

        case "whoami":
          return {
            type: "output",
            content: `Current User: guest
Role: Portfolio Visitor  
Session: ${new Date().toISOString()}
Terminal: Portfolio Terminal v1.0
Location: ${typeof window !== "undefined" ? window.location.hostname : "localhost"}
User Agent: ${typeof navigator !== "undefined" ? navigator.userAgent.split(" ")[0] : "Unknown"}

You are currently browsing my interactive portfolio.
Type 'help' to see what you can explore!

💬 Want to know more about me? Try: chat Tell me about yourself`,
          }

        case "date":
          return {
            type: "output",
            content: new Date().toString(),
          }

        case "ls":
          return {
            type: "output",
            content: `Available sections:
drwxr-xr-x  about/
drwxr-xr-x  skills/
drwxr-xr-x  projects/
drwxr-xr-x  experience/
drwxr-xr-x  education/
drwxr-xr-x  contact/
-rw-r--r--  resume.pdf
-rw-r--r--  README.md

💬 Try: project <name> for detailed project information`,
          }

        case "pwd":
          return {
            type: "output",
            content: "/home/portfolio",
          }

        case "clear":
          return {
            type: "output",
            content: "CLEAR_TERMINAL",
          }

        default:
          return {
            type: "error",
            content: `Command not found: ${cmd}

Type 'help' to see available commands or start with "/" for autocomplete.
Did you mean one of these?
• about    • skills    • projects
• contact  • resume    • chat
• hire     • collaborate
• job-offer • contact-form
• project <name>

💡 TIP: Use "/" prefix for autocomplete suggestions!
💬 Or try asking: chat What can you help me with?`,
          }
      }
    } finally {
      setIsProcessing(false)
    }
  }

  return { executeCommand, isProcessing }
}
