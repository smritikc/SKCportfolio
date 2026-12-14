import React from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { FaGithub, FaExternalLinkAlt, FaGlobe, FaBriefcase, FaCode } from 'react-icons/fa'

gsap.registerPlugin(ScrollTrigger)

const Projects = () => {
  const clientProjects = [
    {
      title: "Remodelers Nepal",
      category: "Interior Design & Renovation Company",
      domain: "remodelersnepal.com",
      image: "/remodelers-nepal.jpg",
      description:
        "Built the marketing website for a Kathmandu interior design and renovation company, including services, portfolio, and quote-request flow.",
      tech: ["Next.js", "React", "Tailwind CSS", "Quote Flow"],
      live: "https://remodelersnepal.com",
      gradient: "from-amber-500/20 via-blue-600/20 to-transparent"
    },
    {
      title: "RPL Certify",
      category: "Client Portal · Australian Education Platform",
      domain: "rplcertify.com.au",
      image: "/rpl-certify.jpg",
      description:
        "Built a marketing site with an authenticated client portal, eligibility checker, and multi-industry qualification browser.",
      tech: ["Next.js", "Client Portal", "Auth", "Qualification Browser"],
      live: "https://www.rplcertify.com.au/",
      gradient: "from-cyan-500/20 via-blue-500/20 to-transparent"
    },
    {
      title: "Easy Car Rental Nepal",
      category: "Vehicle Rental Booking Platform",
      domain: "easycarrental.com.np",
      image: "/easy-car-rental.jpg",
      description:
        "Built a car rental site with vehicle search/filtering, category browsing, individual vehicle pages, and a blog.",
      tech: ["Next.js", "Search & Filtering", "Dynamic Pages", "Blog"],
      live: "https://easycarrental.com.np",
      gradient: "from-indigo-500/20 via-blue-500/20 to-transparent"
    },
    {
      title: "Kasthamandap Group",
      category: "Corporate Multi-Company Website",
      domain: "kasthamandapgroup.com",
      image: "/kasthamandap-group.jpg",
      description:
        "Built a corporate group website unifying multiple sister companies, with product catalogs, services, and a news/press section.",
      tech: ["Next.js", "Corporate UI", "Product Catalog", "Press Section"],
      live: "https://www.kasthamandapgroup.com/",
      gradient: "from-emerald-500/20 via-teal-500/20 to-transparent"
    }
  ]

  const projects = [
    {
      title: "SecretShield",
      category: "Cybersecurity · DevSecOps Monorepo",
      description:
        "Multi-layer secret and credential leak scanner for codebases, Git pre-commit hooks, CI/CD pipelines, and GitHub PRs, featuring a live Next.js scanner playground, CLI tool, and 18+ detection rules.",
      tech: ["Next.js", "TypeScript", "Turborepo", "Fastify", "Prisma"],
      github: "https://github.com/smritikc/SecretShield",
      live: "https://secretshield-orcin.vercel.app/",
      image: "/secretshield.jpg",
      gradient: "from-emerald-500/25 via-cyan-500/15 to-transparent"
    },
    {
      title: "EventScout",
      category: "Full-Stack Event & Ticketing Platform",
      description:
        "Full-stack event discovery and ticketing platform with interactive Leaflet maps, QR ticket generation & scanning, OAuth authentication, Stripe payments, and Capacitor Android support.",
      tech: ["Next.js", "Express", "MongoDB", "Leaflet", "GSAP"],
      github: "https://github.com/smritikc/EventScout",
      live: "https://event-scout-mocha.vercel.app/",
      image: "/eventscout.jpg",
      gradient: "from-blue-600/25 via-purple-500/15 to-transparent"
    },
    {
      title: "SecureNotes",
      category: "OWASP Security · Web Application",
      description:
        "Security-hardened note-taking web application built with Python and Flask, implementing scrypt password hashing, CSRF defense, rate limiting, CSP headers, and Bandit/Pytest security checks.",
      tech: ["Python", "Flask", "SQLite", "OWASP", "Pytest"],
      github: "https://github.com/smritikc/securenotes",
      live: "https://securenotes-secret.vercel.app/login",
      image: "/securenotes.png",
      gradient: "from-cyan-500/25 via-indigo-500/15 to-transparent"
    },
    {
      title: "Automation Initial Phase",
      category: "Workflow & AI Automation",
      description:
        "n8n workflow automation integrating form submission triggers, conditional Switch routing, record updates, and an AI Agent powered by Google Gemini Chat Model.",
      tech: ["n8n", "AI Agent", "Google Gemini", "Workflows", "APIs"],
      github: "https://github.com/smritikc/Automation-Initial-phase",
      image: "/automation-n8n.jpg",
      gradient: "from-violet-500/25 via-blue-500/15 to-transparent"
    },
    {
      title: "Interactive Apple iPhone Showcase",
      description: "Responsive iPhone product page with animated sections using GSAP scroll triggers and smooth transitions.",
      tech: ["React", "Tailwind CSS", "GSAP"],
      github: "https://github.com/smritikc/Apple-Site",
      live: "https://apple-site-brown.vercel.app/",
      image: "/phone.png",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "Real-time Weather Application",
      description: "Responsive weather app fetching real-time data from external API with dynamic metrics display.",
      tech: ["React", "Vite", "REST API"],
      github: "https://github.com/smritikc/Weather-App",
      live: "https://weatherapp-brown-seven.vercel.app/",
      image: "/weather.jpg",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Interactive Dice Game",
      description: "A straightforward dice game focused on core React concepts like state management and event handling.",
      tech: ["React", "JavaScript", "State Management", "Event Handling"],
      github: "https://github.com/smritikc/Dice_Game",
      live: "https://dicegame-gray-zeta.vercel.app/",
      image: "/dice.png",
      gradient: "from-blue-600/20 to-purple-600/20"
    },
    {
      title: "Town Treasure Marketplace",
      description: "Frontend e-commerce simulation with user authentication, product management, and shopping cart functionality.",
      tech: ["React", "State Management", "Context API", "Vercel"],
      github: "https://github.com/smritikc/town-treasure",
      live: "https://town-treasure-five.vercel.app/",
      image: "/shopping.jpg",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      title: "CodeFlow AI Landing Page Clone",
      description: "Modern SaaS landing page clone focusing on responsive layout and interactive UI elements.",
      tech: ["React", "Vite", "Tailwind CSS"],
      github: "https://github.com/smritikc/Code-flow-site-clone",
      live: "https://code-flow-site-clone.vercel.app/",
      image: "/code.png",
      gradient: "from-orange-500/20 to-red-500/20"
    },
    {
      title: "Developer Portfolio Website",
      description: "Advanced portfolio with modern dark theme, GSAP animations, and interactive UI components.",
      tech: ["React", "Tailwind CSS", "GSAP", "EmailJS", "Vercel"],
      github: "https://github.com/smritikc/smriti-portfolio",
      live: "https://smriti-portfolio-weld.vercel.app/",
      image: "/portfolio.jpg",
      gradient: "from-indigo-500/20 to-violet-500/20"
    }
  ]

  const projectRef = React.useRef(null)

  useGSAP(() => {
    if (!projectRef.current) return

    const projectCards = gsap.utils.toArray('.project-card')

    projectCards.forEach((card, index) => {
      gsap.from(card, {
        opacity: 0,
        y: 40,
        duration: 0.7,
        delay: (index % 4) * 0.08,
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      })
    })

    gsap.from('.section-title', {
      opacity: 0,
      y: -30,
      duration: 1,
      scrollTrigger: {
        trigger: '#projects',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    })
  }, { scope: projectRef })

  return (
    <section
      id="projects"
      ref={projectRef}
      className="min-h-screen py-24 relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="section-title inline-block fade-in">
            Featured <span className="gradient-text">Work &amp; Projects</span>
          </h2>
          <p className="text-xl text-light/60 max-w-3xl mx-auto fade-in mt-4">
            Live production client websites and personal full-stack, security, automation, and UI projects
          </p>
        </div>

        {/* Live Client Websites Subsection */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-semibold mb-3">
                <FaBriefcase />
                <span>Zylux IT Solution · Internship Work</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Live Client <span className="gradient-text">Websites</span>
              </h3>
              <p className="text-light/60 mt-2">
                Production websites built during my internship — live and in use by real businesses today.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
            {clientProjects.map((client, index) => (
              <div
                key={index}
                className="project-card group relative overflow-hidden rounded-2xl glass-effect card-hover flex flex-col"
              >
                {/* Screenshot Container */}
                <div className="h-56 md:h-64 relative overflow-hidden border-b border-white/10">
                  <img
                    src={client.image}
                    alt={`${client.title} website preview`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div
                    className={`absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent`}
                  ></div>

                  {/* Domain Pill */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs text-white">
                    <FaGlobe className="text-accent" />
                    <span>{client.domain}</span>
                  </div>

                  {/* Live Status Indicator */}
                  <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-green-500/30">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-medium text-green-400">
                      Live in Production
                    </span>
                  </div>

                  {/* Tech Badges */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                    {client.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-black/70 backdrop-blur-md border border-white/15 text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-accent font-semibold mb-1">
                      {client.category}
                    </p>
                    <h4 className="text-xl md:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300 mb-3">
                      {client.title}
                    </h4>
                    <p className="text-light/80 mb-6 text-sm md:text-base leading-relaxed">
                      {client.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <a
                      href={client.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-accent hover:text-cyan-300 transition-all duration-300 font-semibold text-sm"
                    >
                      <FaExternalLinkAlt />
                      <span>Visit Live Website</span>
                    </a>
                    <span className="text-xs text-light/50 group-hover:text-accent transition-colors">
                      Production →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Personal Projects Subsection */}
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Personal <span className="gradient-text">Projects</span>
            </h3>
            <p className="text-light/60 mt-2">
              Full-stack, cybersecurity, workflow automation, and interactive frontend projects.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
            {projects.map((project, index) => (
              <div
                key={index}
                className="project-card group relative overflow-hidden rounded-2xl glass-effect card-hover flex flex-col justify-between"
              >
                {project.image ? (
                  /* Project Image Container */
                  <div className="h-52 md:h-60 relative overflow-hidden border-b border-white/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&auto=format&fit=crop`;
                      }}
                    />

                    {/* Gradient Overlay */}
                    <div
                      className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent"
                    ></div>

                    {/* Tech Stack Badges */}
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-black/70 backdrop-blur-md border border-white/15 text-cyan-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Live Status Indicator */}
                    {project.live ? (
                      <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-green-500/30">
                        <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs font-medium text-green-400">
                          Live
                        </span>
                      </div>
                    ) : (
                      <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15">
                        <span className="text-xs font-medium text-light/80">
                          GitHub Repo
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Styled Header for Repo / App without static screenshot */
                  <div className={`p-6 md:p-8 pb-5 border-b border-white/10 bg-linear-to-br ${project.gradient}`}>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 border border-white/10 text-xs text-accent font-medium">
                        <FaCode />
                        <span>{project.category}</span>
                      </div>
                      {project.live ? (
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-xs font-medium px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                            Live
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-light/70 border border-white/10">
                          GitHub Repo
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span key={techIndex} className="skill-pill text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Project Content */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl md:text-2xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h4>
                    <p className="text-light/80 mb-6 text-sm md:text-base leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Project Links */}
                  <div className="flex flex-wrap items-center justify-between pt-4 border-t border-white/10 gap-4">
                    <div className="flex flex-wrap items-center gap-4 md:gap-6">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-light/60 hover:text-white transition-all duration-300 hover:scale-105"
                      >
                        <FaGithub className="text-xl" />
                        <span className="text-sm font-medium">Code</span>
                      </a>

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-light/60 hover:text-white transition-all duration-300 hover:scale-105"
                        >
                          <FaExternalLinkAlt className="text-lg" />
                          <span className="text-sm font-medium">Live Demo</span>
                        </a>
                      )}
                    </div>

                    {/* Hover Effect Indicator */}
                    <div className="opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                      <span className="text-sm font-semibold text-accent">
                        Explore →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View More Button */}
        <div className="text-center mt-16 fade-in">
          <a
            href="https://github.com/smritikc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 glass-effect"
          >
            <span className="text-accent">View All Projects on GitHub</span>
            <FaExternalLinkAlt className="text-accent" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
