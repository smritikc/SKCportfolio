import React from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { FaExternalLinkAlt, FaRobot, FaShieldAlt } from 'react-icons/fa'

gsap.registerPlugin(ScrollTrigger)

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend & Modern UI",
      skills: [
        { name: "Next.js & React.js", level: 95, icon: "⚛️" },
        { name: "JavaScript (ES6+) & TypeScript", level: 90, icon: "📘" },
        { name: "Tailwind CSS & 21st.dev", level: 92, icon: "🎨" },
        { name: "Modern UI & GSAP Animations", level: 88, icon: "✨" },
        { name: "Responsive Design & Figma", level: 90, icon: "📱" },
        { name: "React Component Libraries", level: 88, icon: "🧩" }
      ]
    },
    {
      category: "Full-Stack & State",
      skills: [
        { name: "Node.js & Express.js", level: 82, icon: "🟢" },
        { name: "MongoDB & REST APIs", level: 82, icon: "🍃" },
        { name: "React Query, Zustand & Redux", level: 85, icon: "🔄" },
        { name: "React Hook Form & Zod", level: 85, icon: "✅" },
        { name: "Vite, Electron & Monorepos", level: 80, icon: "⚡" },
        { name: "Website Performance Fixes", level: 90, icon: "🚀" }
      ]
    },
    {
      category: "Automation, Cloud & Security",
      skills: [
        { name: "AI Automation (n8n · Self-Learned)", level: 78, icon: "🤖" },
        { name: "Cybersecurity (TryHackMe)", level: 75, icon: "🛡️" },
        { name: "API Integrations & Auth", level: 86, icon: "🔗" },
        { name: "Git / GitHub & Agile Workflow", level: 90, icon: "🐙" },
        { name: "Vercel, Railway & Render", level: 88, icon: "☁️" },
        { name: "AWS Cloud Practitioner", level: 80, icon: "🌐" }
      ]
    }
  ]

  const allToolsAndSpecializations = [
    "Next.js",
    "React.js",
    "JavaScript (ES6+)",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "21st.dev",
    "GSAP",
    "Modern UI & Animations",
    "REST APIs",
    "React Query",
    "Zustand",
    "Redux",
    "React Hook Form",
    "Zod",
    "Vite",
    "Electron",
    "Figma",
    "Git / GitHub",
    "Vercel / Railway",
    "E-commerce Frontends",
    "React Component Libraries",
    "Dashboard UIs",
    "API Integrations",
    "Website Performance Fixes",
    "Monorepo Projects",
    "n8n AI Automation",
    "Cybersecurity (TryHackMe)"
  ]

  useGSAP(() => {
    gsap.from('.skill-bar-fill', {
      width: 0,
      duration: 1.5,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: {
        trigger: '#skills',
        start: 'top 75%',
        end: 'bottom 30%',
        toggleActions: 'play none none reverse'
      }
    })

    gsap.from('.skill-category', {
      opacity: 0,
      y: 40,
      duration: 0.9,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '#skills',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })
  })

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="section-title inline-block fade-in">
            Core Skills <span className="gradient-text">&amp; Tools</span>
          </h2>
          <p className="text-xl text-light/60 max-w-3xl mx-auto fade-in">
            Production frontend engineering, MERN stack development, modern UI animations, AI automation, and cybersecurity exploration
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="skill-category rounded-2xl glass-effect p-8"
            >
              <h3 className="text-2xl font-bold mb-8 text-center gradient-text">
                {category.category}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{skill.icon}</span>
                        <span className="font-medium text-sm md:text-base">{skill.name}</span>
                      </div>
                      <span className="text-accent font-bold text-sm">{skill.level}%</span>
                    </div>

                    {/* Skill Bar */}
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="skill-bar-fill h-full bg-linear-to-r from-accent to-cyan-500 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* AI Automation & Cybersecurity Spotlight */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 skill-category">
          <div className="rounded-2xl glass-effect p-8 card-hover border border-white/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="size-12 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
                <FaRobot className="text-2xl text-accent" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-accent font-semibold">
                  Self-Learned
                </span>
                <h4 className="text-xl font-bold text-white">AI Automation &amp; n8n Workflows</h4>
              </div>
            </div>
            <p className="text-light/75 leading-relaxed">
              Building automated workflows and AI-assisted pipelines with n8n, connecting APIs, webhooks, and productivity tools to eliminate repetitive manual tasks.
            </p>
          </div>

          <div className="rounded-2xl glass-effect p-8 card-hover border border-white/10">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
                  <FaShieldAlt className="text-2xl text-accent" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-accent font-semibold">
                    Security Interest
                  </span>
                  <h4 className="text-xl font-bold text-white">Cybersecurity &amp; TryHackMe</h4>
                </div>
              </div>
              <a
                href="https://tryhackme.com/p/smritikc1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent hover:bg-accent/20 text-xs font-semibold transition-colors shrink-0"
              >
                <span>Profile</span>
                <FaExternalLinkAlt className="text-[10px]" />
              </a>
            </div>
            <p className="text-light/75 leading-relaxed">
              Actively exploring cybersecurity fundamentals, web application security, and hands-on lab challenges on{' '}
              <a
                href="https://tryhackme.com/p/smritikc1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                tryhackme.com/p/smritikc1
              </a>
              .
            </p>
          </div>
        </div>

        {/* Full Stack & Tooling Pill Cloud */}
        <div className="mt-12 skill-category">
          <div className="rounded-2xl glass-effect p-8">
            <h4 className="text-xl font-bold mb-6 text-center">
              Technologies, Libraries &amp; Specializations
            </h4>
            <div className="flex flex-wrap justify-center gap-3">
              {allToolsAndSpecializations.map((skill, index) => (
                <div
                  key={index}
                  className="skill-pill px-4 py-2 rounded-full bg-white/5 border border-white/10 text-light/80 hover:border-accent/50 hover:text-accent transition-all duration-300 text-sm"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
