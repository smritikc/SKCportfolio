import React from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  FaBriefcase,
  FaGraduationCap,
  FaExternalLinkAlt,
  FaMapMarkerAlt,
  FaStar,
  FaLaptopCode,
  FaUserCheck,
  FaCertificate
} from 'react-icons/fa'

gsap.registerPlugin(ScrollTrigger)

const Experience = () => {
  const experiences = [
    {
      role: "Frontend Developer Intern",
      company: "Zylux IT Solution",
      period: "Apr 2026 – Aug 2026",
      location: "Remote · 4 months",
      icon: <FaBriefcase className="text-accent" />,
      achievements: [
        "Built and shipped 5 production websites for real clients using React.js and Next.js (including Remodelers Nepal, RPL Certify, Easy Car Rental Nepal, and Kasthamandap Group).",
        "Translated Figma designs into pixel-accurate, reusable components, improving consistency and speeding up delivery.",
        "Collaborated with backend and design teams in an agile workflow, participating in code reviews and sprint planning.",
        "Optimized page performance and cross-browser compatibility ahead of production releases."
      ],
      skills: ["Next.js", "React.js", "Tailwind CSS", "Figma", "Performance Optimization"]
    },
    {
      role: "MERN Stack Intern",
      company: "Code IT, Dharan",
      period: "Apr 15, 2026 – Jul 10, 2026",
      location: "Remote · 3 months · Full Stack Developer (MERN)",
      icon: <FaLaptopCode className="text-accent" />,
      achievements: [
        "Developed frontend features with React.js and Next.js and backend services with Node.js and Express.js.",
        "Designed and managed MongoDB data models and integrated them with full-stack application logic.",
        "Handled end-to-end feature delivery: version control (Git/GitHub), debugging, and deployment via Vercel/Netlify/Render.",
        "Recognized as hardworking, adaptable, and team-oriented; completed all assigned tasks with strong ownership."
      ],
      skills: ["MongoDB", "Express.js", "React.js", "Node.js", "Next.js", "Git/GitHub"]
    },
    {
      role: "MERN Stack Development Course",
      company: "Code IT, Dharan",
      period: "Jan 2026 – Mar 2026",
      location: "3-month intensive program",
      icon: <FaCertificate className="text-accent" />,
      achievements: [
        "Completed structured training covering MongoDB, Express.js, React.js, and Node.js fundamentals through full-stack projects.",
        "Built practical exercises applying REST API integration, authentication concepts, and CRUD operations."
      ],
      skills: ["MERN Stack", "REST APIs", "Authentication", "CRUD Operations"]
    },
    {
      role: "Biometric Test Taker & Invigilator",
      company: "NHPC (Nepal Health Professional Council)",
      period: "Examination Operations",
      location: "Nepal",
      icon: <FaUserCheck className="text-accent" />,
      achievements: [
        "Conducted biometric identity verification and candidate check-in for NHPC licensing examinations.",
        "Maintained exam hall integrity, compliance protocols, and smooth test-day operations as an invigilator."
      ],
      skills: ["Biometric Verification", "Exam Invigilation", "Compliance", "Attention to Detail"]
    },
    {
      role: "Frontend Intern",
      company: "Aeric Tech",
      period: "Jan 2023 – Mar 2023",
      location: "Kathmandu, Nepal",
      icon: <FaBriefcase className="text-accent" />,
      achievements: [
        "Early hands-on experience with HTML, CSS, JavaScript, and React.js components in a professional team setting."
      ],
      skills: ["HTML", "CSS", "JavaScript", "React.js"]
    }
  ]

  const education = [
    {
      degree: "Bachelor in Computer Science & IT (CSIT)",
      institution: "Padmakanya Multiple Campus, Tribhuvan University",
      period: "Jan 2022 – Jan 2026",
      location: "Kathmandu, Nepal",
      icon: <FaGraduationCap className="text-accent" />,
      details: [
        "Key Coursework: Web Technologies, Data Structures & Algorithms, Database Systems, Software Engineering, OOP.",
        "GPA: 3.5/4.0"
      ],
      highlights: ["B.Sc. CSIT", "GPA 3.5/4.0"]
    },
    {
      degree: "IELTS Academic",
      institution: "British Council",
      period: "2021",
      location: "Kathmandu, Nepal",
      icon: <FaStar className="text-accent" />,
      details: ["Overall Band Score: 7.0", "CEFR Level: C1 (Advanced)"],
      highlights: ["Band 7.0", "C1 Advanced"]
    }
  ]

  const certifications = [
    {
      title: "Full Stack Developer (MERN) Internship Certificate",
      issuer: "Code IT, Dharan",
      period: "2026",
      link: null
    },
    {
      title: "Frontend Development Professional Certificate",
      issuer: "Broadway Infosys",
      period: "Verified",
      link: "https://drive.google.com/file/d/1HxlQ_7fBUp0jKt6FsxBu_-TXapf4ENUq/view"
    },
    {
      title: "AWS Cloud Practitioner Essentials",
      issuer: "Amazon Web Services",
      period: "Verified",
      link: "https://certificates.simplicdn.net/share/9665197_9927662_1767206334184.pdf"
    }
  ]

  useGSAP(() => {
    gsap.from('.timeline-item', {
      opacity: 0,
      x: -30,
      duration: 0.7,
      stagger: 0.15,
      scrollTrigger: {
        trigger: '#experience',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })

    gsap.from('.certification-item', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.15,
      scrollTrigger: {
        trigger: '#experience',
        start: 'top 70%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })
  })

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="section-title inline-block fade-in">
            Experience &amp; <span className="gradient-text">Education</span>
          </h2>
          <p className="text-xl text-light/60 max-w-3xl mx-auto fade-in mt-4">
            Internship delivery, full-stack training, examination operations, and academic background
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience Section */}
          <div>
            <h3 className="text-2xl font-bold mb-8 gradient-text flex items-center gap-3">
              <FaBriefcase className="text-xl" />
              Professional Experience
            </h3>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-linear-to-b from-accent via-cyan-500 to-transparent"></div>

              {experiences.map((exp, index) => (
                <div key={index} className="timeline-item relative mb-10 ml-12">
                  {/* Timeline dot */}
                  <div className="absolute -left-12 top-0 size-6 rounded-full bg-linear-to-r from-accent to-cyan-500 border-4 border-dark"></div>

                  <div
                    className="glass-effect p-6 rounded-2xl card-hover"
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className="size-12 rounded-full flex items-center justify-center shrink-0"
                        style={{
                          background: 'rgba(0, 112, 243, 0.15)',
                          border: '1px solid rgba(0, 112, 243, 0.3)'
                        }}
                      >
                        {exp.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                          <span
                            className="text-secondary text-xs sm:text-sm px-3 py-1 rounded-full w-fit"
                            style={{
                              background: 'rgba(10, 10, 10, 0.5)',
                              color: '#9ca3af'
                            }}
                          >
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-accent font-medium" style={{ color: 'var(--accent)' }}>{exp.company}</p>
                        <div className="flex items-center gap-2 text-sm text-light/60 mt-1">
                          <FaMapMarkerAlt className="text-xs" />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div
                            className="size-2 rounded-full shrink-0 mt-2"
                            style={{ background: 'var(--accent)' }}
                          ></div>
                          <span className="text-light/80">{achievement}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skills used */}
                    <div className="mt-6 pt-4 border-t border-white/10">
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 text-sm rounded-full"
                            style={{
                              background: 'rgba(0, 112, 243, 0.1)',
                              color: 'var(--accent)'
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Section */}
          <div>
            <h3 className="text-2xl font-bold mb-8 gradient-text flex items-center gap-3">
              <FaGraduationCap className="text-xl" />
              Education &amp; Certifications
            </h3>

            <div className="space-y-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="timeline-item glass-effect p-6 rounded-2xl card-hover"
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className="size-12 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: 'rgba(0, 112, 243, 0.15)',
                        border: '1px solid rgba(0, 112, 243, 0.3)'
                      }}
                    >
                      {edu.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                        <span
                          className="text-secondary text-xs sm:text-sm px-3 py-1 rounded-full w-fit"
                          style={{
                            background: 'rgba(10, 10, 10, 0.5)',
                            color: '#9ca3af'
                          }}
                        >
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-accent font-medium" style={{ color: 'var(--accent)' }}>{edu.institution}</p>
                      <div className="flex items-center gap-2 text-sm text-light/60 mt-1">
                        <FaMapMarkerAlt className="text-xs" />
                        {edu.location}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    {edu.details.map((detail, idx) => (
                      <p key={idx} className="text-light/80">{detail}</p>
                    ))}
                  </div>

                  {edu.highlights && (
                    <div className="flex flex-wrap gap-2">
                      {edu.highlights.map((highlight, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 text-sm rounded-full"
                          style={{
                            background: 'rgba(0, 112, 243, 0.1)',
                            color: 'var(--accent)'
                          }}
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="mt-12">
              <h4 className="text-xl font-bold mb-6 gradient-text">Certifications</h4>
              <div className="grid grid-cols-1 gap-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="certification-item">
                    <div
                      className="glass-effect p-4 rounded-xl card-hover"
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <h5 className="font-bold text-white">{cert.title}</h5>
                          <p className="text-light/60 text-sm">{cert.issuer} • {cert.period}</p>
                        </div>
                        {cert.link ? (
                          <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 text-sm rounded-full transition-colors duration-300 flex items-center gap-2 shrink-0"
                            style={{
                              background: 'rgba(0, 112, 243, 0.1)',
                              color: 'var(--accent)'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = 'rgba(0, 112, 243, 0.2)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'rgba(0, 112, 243, 0.1)';
                            }}
                          >
                            View
                            <FaExternalLinkAlt className="text-xs" />
                          </a>
                        ) : (
                          <span
                            className="px-3 py-1.5 text-xs rounded-full shrink-0"
                            style={{
                              background: 'rgba(0, 112, 243, 0.1)',
                              color: 'var(--accent)'
                            }}
                          >
                            Certified
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Achievements */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <h3 className="text-2xl font-bold mb-8 gradient-text text-center">Achievements &amp; Highlights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              className="glass-effect p-6 rounded-2xl text-center card-hover"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="text-4xl mb-4">🚀</div>
              <h4 className="text-xl font-bold mb-2 text-white">5 Production Client Sites</h4>
              <p className="text-light/70">Built and deployed React &amp; Next.js applications live for real businesses</p>
            </div>

            <div
              className="glass-effect p-6 rounded-2xl text-center card-hover"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="text-4xl mb-4">⚡</div>
              <h4 className="text-xl font-bold mb-2 text-white">90+ Lighthouse Scores</h4>
              <p className="text-light/70">Optimized performance across Vercel deployments and portfolio builds</p>
            </div>

            <div
              className="glass-effect p-6 rounded-2xl text-center card-hover"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div className="text-4xl mb-4">🔓</div>
              <h4 className="text-xl font-bold mb-2 text-white">10+ Public Repositories</h4>
              <p className="text-light/70">Open source contributor exploring n8n automation &amp; cybersecurity</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
