import React from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { FaMapMarkerAlt, FaGraduationCap, FaAward, FaPhone, FaEnvelope } from 'react-icons/fa'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  useGSAP(() => {
    gsap.from('.about-content', {
      opacity: 0,
      y: 50,
      duration: 1,
      scrollTrigger: {
        trigger: '#about',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })
  })

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title inline-block fade-in">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-light/60 max-w-3xl mx-auto fade-in">
            Frontend Developer specializing in Next.js, React.js &amp; modern web experiences
          </p>
        </div>

        <div className="about-content grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image/Stats */}
          <div className="space-y-8">
            <div className="relative">
              <div className="w-2/3 h-2/3 mx-auto rounded-2xl overflow-hidden border-4 border-accent/30">
                <div className="w-full h-full bg-linear-to-br from-accent/20 to-cyan-500/20 flex items-center justify-center">
                  <div className="text-6xl"><img src="/skimg.png" alt="image" /></div>
                </div>
              </div>
             <div className="absolute -top-4 -right-4 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-linear-to-r from-blue-600 to-cyan-500 flex items-center justify-center animate-float">
  
</div>
            </div>

            {/* Contact Info */}
            <div className="glass-effect p-6 rounded-2xl">
              <h4 className="text-xl font-bold mb-4 gradient-text">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-accent" />
                  <span>Kathmandu, Nepal</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhone className="text-accent" />
                  <span>+977-9865505771</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-accent" />
                  <span>smritikc588@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaGraduationCap className="text-accent" />
                  <span>B.Sc. CSIT Graduate · Tribhuvan University (GPA 3.5/4.0)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Info */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold mb-4">
              Frontend Developer | Next.js &amp; React Specialist
            </h3>
            
            <p className="text-light/80 text-lg leading-relaxed">
              Frontend developer focused on Next.js and React, helping clients turn designs and ideas into fast, responsive, production-ready websites and web apps. Backed by hands-on MERN stack (MongoDB, Express, React, Node.js) experience, I deliver clean component architecture, polished UI with modern animations, and reliable performance — from single landing pages to full-stack applications.
            </p>

            <p className="text-light/80 text-lg leading-relaxed">
              Beyond web engineering, I self-learn AI workflow automation with n8n, actively explore cybersecurity labs on{' '}
              <a
                href="https://tryhackme.com/p/smritikc1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-medium"
              >
                TryHackMe
              </a>
              , and have worked with NHPC as a Biometric Test Taker &amp; Invigilator.
            </p>

            {/* Tech Highlights */}
            <div className="pt-4">
              <h4 className="text-xl font-bold mb-4 gradient-text">Tech Highlights</h4>
              <div className="flex flex-wrap gap-3">
                {[
                  'Next.js',
                  'React.js',
                  'TypeScript',
                  'Tailwind CSS',
                  'GSAP & Modern UI',
                  'Node.js & Express',
                  'MongoDB',
                  'n8n AI Automation',
                  'Cybersecurity (TryHackMe)',
                  'Figma'
                ].map((tech, index) => (
                  <span
                    key={index}
                    className="skill-pill"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="glass-effect p-4 rounded-2xl text-center">
                <div className="text-2xl font-bold gradient-text mb-1">5+</div>
                <div className="text-sm text-light/70">Live Client Sites</div>
              </div>
              <div className="glass-effect p-4 rounded-2xl text-center">
                <div className="text-2xl font-bold gradient-text mb-1">90+</div>
                <div className="text-sm text-light/70">Lighthouse Score</div>
              </div>
              <div className="glass-effect p-4 rounded-2xl text-center">
                <div className="text-2xl font-bold gradient-text mb-1">10+</div>
                <div className="text-sm text-light/70">Public Repos</div>
              </div>
              <div className="glass-effect p-4 rounded-2xl text-center">
                <div className="text-2xl font-bold gradient-text mb-1">IELTS 7.0</div>
                <div className="text-sm text-light/70">C1 Advanced English</div>
              </div>
            </div>

            <div className="pt-6 flex gap-4">
            <a
  href="/smritikc-CV.pdf"
  download
  className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-accent to-cyan-500 text-dark font-semibold rounded-full hover:shadow-lg hover:shadow-accent/30 transition-all duration-300"
>
  Download CV
  <span className="text-lg">📄</span>
</a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-accent/30 text-accent font-semibold rounded-full hover:bg-accent/10 transition-all duration-300"
              >
                View Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About