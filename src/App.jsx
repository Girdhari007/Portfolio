import { useState, useEffect, useRef } from 'react'
import './App.css'
import profile from "./assets/profile.jpg"

const NAV_LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Stats', 'Contact']

const SKILLS = {
  Languages: ['C++', 'Java', 'Python', 'JavaScript', 'TypeScript'],
  Backend: ['Node.js', 'Fastify', 'REST APIs'],
  Frontend: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  Databases: ['MySQL', 'MongoDB', 'SQL'],
  'System Design': ['OOP', 'Clean Architecture', 'API Design', 'Scalable Systems'],
  'Dev Tools': ['Git', 'GitHub', 'GitLab', 'VS Code', 'Swagger'],
  'CS Fundamentals': ['DSA', 'DBMS', 'Operating Systems'],
}

const EXPERIENCES = [
  {
    role: 'SDE Trainee',
    company: 'Stashfin',
    period: 'Oct 2025 – Jan 2026',
    color: 'cyan',
    bullets: [
      'Designed scalable backend services using Node.js (TypeScript), Fastify & MySQL following clean layered architecture.',
      'Refactored payment search & transaction workflows, reducing query latency and improving system maintainability.',
      'Applied strong OOP principles for code reusability, testability, and long-term scalability.',
      'Collaborated cross-functionally with frontend teams to integrate REST APIs into React.js apps; documented via Swagger.',
    ],
  },
  {
    role: 'SDE Intern',
    company: 'VFin / Visorfin Tech Services',
    period: 'Jan 2025 – Jul 2025',
    color: 'emerald',
    bullets: [
      'Built optimized responsive React.js components using TypeScript, improving user engagement by 25%.',
      'Implemented financial calculation engines (SIP, FD, EMI, RD, SWP) with optimized state management.',
      'Developed a mutual fund comparison system & integrated an AI-powered chatbot (GPT-4 + RAG), boosting response performance by 30%.',
      'Independently shipped features from design to production with strong ownership.',
    ],
  },
]

const PROJECTS = [
  {
    title: 'Foundify – Lost & Found Portal',
    year: '2024',
    desc: 'Scalable community-driven platform for lost-and-found item recovery with a reward-based engagement system.',
    highlights: ['↑15% user retention', '↑20% participation', 'Reward-based system'],
    tech: ['Node.js', 'React.js', 'MongoDB'],
    icon: '🔍',
  },
  {
    title: 'Study Buddy – Learning Platform',
    year: '2024',
    desc: 'Full-stack platform enabling students to collaborate via interest-based communities with RESTful APIs.',
    highlights: ['RESTful API design', 'Interest communities', 'Full-stack'],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Bootstrap'],
    icon: '📚',
  },
]

const CODING_PROFILES = [
  { platform: 'CodeChef', rating: 1553, max: 2000, color: '#06b6d4', icon: '🏆', rank: '722nd Global' },
  { platform: 'LeetCode', rating: 1487, max: 3000, color: '#10b981', icon: '⚡', rank: 'Active' },
  { platform: 'Codeforces', rating: 1063, max: 3000, color: '#a78bfa', icon: '🔥', rank: 'Rated' },
]

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}

function AnimatedSection({ children, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  )
}

function SectionHeading({ label, title }) {
  return (
    <div className="mb-12 text-center">
      <span className="text-xs tracking-[0.3em] uppercase text-cyan-400 font-mono">{label}</span>
      <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">{title}</h2>
      <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-cyan-500 to-emerald-500" />
    </div>
  )
}

function Navbar() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-950/90 backdrop-blur border-b border-slate-800' : ''
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-6 md:px-8 lg:px-10 flex items-center justify-between h-16">
        <span className="font-mono text-cyan-400 font-bold text-lg tracking-tight">
          GL<span className="text-white">.</span>
        </span>

        <div className="hidden md:flex gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className={`text-sm font-mono transition-colors ${
                active === link ? 'text-cyan-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              {link}
            </button>
          ))}
        </div>

        <button
          onClick={() => setMenuOpen((open) => !open)}
          className="md:hidden text-slate-400 hover:text-white"
          aria-label="Toggle navigation menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                menuOpen
                  ? 'M6 18L18 6M6 6l12 12'
                  : 'M4 6h16M4 12h16M4 18h16'
              }
            />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-slate-950 border-t border-slate-800 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-sm font-mono text-slate-300 hover:text-cyan-400 text-left"
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">

      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/8 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl w-full mx-auto">

        {/* Main Layout */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-16">

          {/* LEFT SIDE IMAGE */}
          <div className="flex justify-center md:w-1/2">
            <div className="relative group">

              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition duration-300" />

              <img
                src={profile}
                alt="Girdhari Lal"
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover object-[center_35%] border-4 border-slate-800 shadow-2xl hover:scale-105 transition duration-300"
              />
            </div>
          </div>

          {/* RIGHT SIDE CONTENT */}
          <div className="text-center md:text-left md:w-1/2">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-slate-800/60 border border-slate-700 rounded-full px-4 py-1.5 mb-8 backdrop-blur">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-slate-400">
                Available for opportunities
              </span>
            </div>

            {/* Name */}
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-none tracking-tight mb-4">
              Girdhari <br />
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Godara
              </span>
            </h1>

            {/* Role */}
            <p className="text-lg md:text-xl text-slate-400 font-mono mt-6 mb-4">
              Software Development Engineer
            </p>

            {/* Description */}
            <p className="text-slate-500 text-sm leading-relaxed mb-10 max-w-xl">
              Building scalable backend systems & performant frontend experiences.
              NIT Patna · TypeScript · Node.js · React.js
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a
                href="mailto:girdharigodara007@gmail.com"
                className="px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-all duration-200 hover:scale-105"
              >
                Get In Touch
              </a>

              <a
                href="https://github.com/girdhari007/"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-lg border border-slate-700 text-slate-300 hover:border-cyan-500 hover:text-cyan-400 font-semibold text-sm transition-all duration-200"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/girdhari-godara-96763b250/"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-lg border border-slate-700 text-slate-300 hover:border-emerald-500 hover:text-emerald-400 font-semibold text-sm transition-all duration-200"
              >
                LinkedIn ↗
              </a>
            </div>

            {/* Stats */}
            <div className="mt-14 flex gap-10 justify-center md:justify-start">
              {[
                ['700+', 'DSA Problems'],
                ['2+', 'Work Experiences'],
                ['722nd', 'CodeChef Global'],
              ].map(([value, label]) => (
                <div key={label}>
                  <div className="text-2xl font-bold text-cyan-400 font-mono">
                    {value}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {label}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-screen-xl mx-auto">
        <AnimatedSection>
          <SectionHeading label="01 / About" title="Who I Am" />
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-5 text-slate-400 leading-relaxed">
              <p>
                I'm a final-year B.Tech student from <span className="text-cyan-400">NIT Patna</span> in Electronics & Communication Engineering with a strong passion for building robust software systems.
              </p>
              <p>
                My experience spans designing <span className="text-emerald-400">scalable backend architectures</span> at Stashfin and building <span className="text-emerald-400">performant frontend interfaces</span> at VFin. I love the full picture — from system design to UI polish.
              </p>
              <p>
                Beyond work, I'm a competitive programmer who has solved <span className="text-cyan-400">700+ DSA problems</span> and ranked in the <span className="text-cyan-400">top 3 percentile</span> in JEE Mains among 1.2M+ candidates.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Degree', value: 'B.Tech — ECE, NIT Patna' },
                { label: 'Duration', value: 'Oct 2021 – Jun 2025' },
                { label: 'Email', value: 'girdharigodara007@gmail.com' },
                { label: 'Phone', value: '+91 9523618593' },
                { label: '12th Grade', value: 'PCM 83% — Prince SSS, Sikar' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-xs font-mono text-cyan-400 min-w-[80px] pt-0.5">{item.label}</span>
                  <span className="text-sm text-slate-300">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-slate-900/40">
      <div className="max-w-screen-xl mx-auto">
        <AnimatedSection>
          <SectionHeading label="02 / Skills" title="Technical Toolkit" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Object.entries(SKILLS).map(([category, items]) => (
              <div key={category} className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-600 transition-colors">
                <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-4">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded-md bg-slate-800 text-slate-300 border border-slate-700 hover:border-cyan-800 hover:text-cyan-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-screen-xl mx-auto">
        <AnimatedSection>
          <SectionHeading label="03 / Experience" title="Work History" />
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-emerald-500 to-transparent" />
            <div className="space-y-12">
              {EXPERIENCES.map((exp, index) => (
                <div key={index} className="pl-12 relative">
                  <div
                    className={`absolute left-0 top-1.5 w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                      exp.color === 'cyan'
                        ? 'border-cyan-500 bg-cyan-500/20'
                        : 'border-emerald-500 bg-emerald-500/20'
                    }`}
                  >
                    <div className={`w-2.5 h-2.5 rounded-full ${exp.color === 'cyan' ? 'bg-cyan-400' : 'bg-emerald-400'}`} />
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-600 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                        <p className={`text-sm font-mono mt-0.5 ${exp.color === 'cyan' ? 'text-cyan-400' : 'text-emerald-400'}`}>
                          {exp.company}
                        </p>
                      </div>
                      <span className="text-xs font-mono text-slate-500 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {exp.bullets.map((bullet, bulletIndex) => (
                        <li key={bulletIndex} className="flex gap-3 text-sm text-slate-400">
                          <span
                            className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                              exp.color === 'cyan' ? 'bg-cyan-500' : 'bg-emerald-500'
                            }`}
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-slate-900/40">
      <div className="max-w-screen-xl mx-auto">
        <AnimatedSection>
          <SectionHeading label="04 / Projects" title="Featured Work" />
          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((project, index) => (
              <div
                key={index}
                className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-cyan-800 transition-all hover:-translate-y-1 duration-200 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{project.icon}</span>
                  <span className="text-xs font-mono text-slate-500 bg-slate-800 px-2 py-1 rounded">
                    {project.year}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.highlights.map((highlight) => (
                    <span key={highlight} className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {highlight}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800">
                  {project.tech.map((technology) => (
                    <span key={technology} className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

function RatingBar({ rating, max, color }) {
  const [width, setWidth] = useState(0)
  const [ref, inView] = useInView()

  useEffect(() => {
    if (inView) {
      const timeout = setTimeout(() => {
        setWidth((rating / max) * 100)
      }, 200)
      return () => clearTimeout(timeout)
    }
  }, [inView, rating, max])

  return (
    <div ref={ref} className="h-2 rounded-full bg-slate-800 overflow-hidden">
      <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${width}%`, background: color }} />
    </div>
  )
}

function Stats() {
  return (
    <section id="stats" className="py-24 px-6">
      <div className="max-w-screen-xl mx-auto">
        <AnimatedSection>
          <SectionHeading label="05 / Stats" title="By The Numbers" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { val: '700+', label: 'DSA Problems Solved', accent: 'text-cyan-400' },
              { val: '722nd', label: 'CodeChef Global Rank', accent: 'text-emerald-400' },
              { val: 'Top 3%', label: 'JEE Mains (1.2M+ candidates)', accent: 'text-violet-400' },
              { val: 'Top 5', label: 'College Participants', accent: 'text-amber-400' },
            ].map((item) => (
              <div key={item.label} className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center hover:border-slate-600 transition-colors">
                <div className={`text-2xl md:text-3xl font-bold font-mono ${item.accent} mb-1`}>{item.val}</div>
                <div className="text-xs text-slate-500 leading-snug">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <h3 className="text-sm font-mono text-slate-500 uppercase tracking-widest mb-6">
              Competitive Programming Ratings
            </h3>
            {CODING_PROFILES.map((profile) => (
              <div key={profile.platform} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{profile.icon}</span>
                    <div>
                      <span className="font-bold text-white text-sm">{profile.platform}</span>
                      <span className="text-xs text-slate-500 ml-2 font-mono">{profile.rank}</span>
                    </div>
                  </div>
                  <span className="text-lg font-bold font-mono" style={{ color: profile.color }}>
                    {profile.rating}
                  </span>
                </div>
                <RatingBar rating={profile.rating} max={profile.max} color={profile.color} />
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-slate-600 font-mono">0</span>
                  <span className="text-xs text-slate-600 font-mono">Max Rating</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-gradient-to-br from-slate-900 to-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="text-sm font-mono text-cyan-400 uppercase tracking-widest mb-5">Achievements</h3>
            <ul className="space-y-3">
              {[
                'Solved 700+ DSA problems across Codeforces, CodeChef, and LeetCode.',
                '722nd global rank in CodeChef contests; ranked top 5 within college participants.',
                'Top 3 percentile among 1.2M+ candidates in JEE-Mains; qualified JEE-Advanced.',
              ].map((achievement, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-slate-400">
                  <span className="text-cyan-400 font-mono mt-0.5">▸</span>
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-slate-900/40">
      <div className="max-w-screen-xl mx-auto text-center">
        <AnimatedSection>
          <SectionHeading label="06 / Contact" title="Let's Connect" />
          <p className="text-slate-400 mb-10 leading-relaxed">
            I'm open to full-time SDE roles and interesting projects. Feel free to reach out — I usually respond within 24 hours.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {[
              { label: 'Email', value: 'girdharigodara007@gmail.com', href: 'mailto:girdharigodara007@gmail.com', icon: '📧' },
              { label: 'Phone', value: '+91 9523618593', href: 'tel:+919523618593', icon: '📱' },
              { label: 'Location', value: 'India', href: null, icon: '📍' },
            ].map((item) => (
              <div key={item.label} className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-cyan-800 transition-colors">
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="text-xs font-mono text-slate-500 mb-1">{item.label}</div>
                {item.href ? (
                  <a href={item.href} className="text-sm text-cyan-400 hover:text-cyan-300 break-all">
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm text-slate-300">{item.value}</p>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/girdhari-godara-96763b250/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-700 text-slate-300 hover:border-cyan-500 hover:text-cyan-400 text-sm transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <a
              href="https://github.com/Girdhari007/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-700 text-slate-300 hover:border-emerald-500 hover:text-emerald-400 text-sm transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8 px-6 text-center">
      <p className="text-xs font-mono text-slate-600">
        © 2025 <span className="text-slate-500">Girdhari Lal</span> · Built with React.js & Tailwind CSS
      </p>
    </footer>
  )
}

export default function App() {
  return (
    <div className="bg-slate-950 min-h-screen font-sans antialiased">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Stats />
      <Contact />
      <Footer />
    </div>
  )
}
