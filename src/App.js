import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Sun,
  Moon,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Code2,
  Cpu,
  GraduationCap,
  Check,
  Copy,
  ExternalLink,
  ChevronRight,
  Command,
  Workflow,
  Sparkles,
  Send,
  Activity,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from './data/portfolioData';
import TerminalConsole from './components/TerminalConsole';
import CommandPalette from './components/CommandPalette';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

/**
 * Scramble / Cyber-Decode Role Cycler Hook
 */
function useScrambleText(words, intervalMs = 3200) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(words[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [words, intervalMs]);

  useEffect(() => {
    const target = words[index];
    let iteration = 0;
    const scrambleInterval = setInterval(() => {
      setDisplay(
        target
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return target[idx];
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join('')
      );
      iteration += 1 / 2;
      if (iteration >= target.length) {
        setDisplay(target);
        clearInterval(scrambleInterval);
      }
    }, 25);

    return () => clearInterval(scrambleInterval);
  }, [index, words]);

  return display;
}

/**
 * 3D Perspective Tilt Card Wrapper
 */
function TiltCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState('');

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -3.5;
    const rotateY = ((x - centerX) / centerX) * 3.5;
    setTransformStyle(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`
    );
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transition: 'transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 180ms ease',
      }}
      className={className}
    >
      {children}
    </div>
  );
}

function App() {
  const [isDark, setIsDark] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [openArchIds, setOpenArchIds] = useState({ '01': true });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const { profile, experience, projects, skills } = PORTFOLIO_DATA;
  const scrambledRole = useScrambleText(profile.roles, 3400);

  // Sync Dark Mode class
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Top Scroll Progress Bar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global Cmd+K / Ctrl+K Shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Staggered IntersectionObserver Reveal on Scroll
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-section');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.email);
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  }, [profile.email]);

  const toggleArchitecture = (id) => {
    setOpenArchIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSkillClick = (skill) => {
    setSelectedSkill((prev) => (prev === skill ? null : skill));
  };

  const skillMatchesItem = (techArray) => {
    if (!selectedSkill) return false;
    const norm = selectedSkill.toLowerCase();
    return techArray.some(
      (t) => t.toLowerCase().includes(norm) || norm.includes(t.toLowerCase())
    );
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    setFormSubmitted(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${contactForm.name}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setContactForm({ name: '', email: '', message: '' });
    }, 500);
  };

  const allSkillsFlat = skills.flatMap((g) => g.items);

  return (
    <div
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
      className={`relative min-h-screen transition-colors duration-200 ${
        isDark
          ? 'bg-[#09090b] text-zinc-100 bg-grid-pattern-dark'
          : 'bg-[#f4f4f0] text-zinc-900 bg-grid-pattern-light'
      }`}
    >
      {/* Interactive Cursor Grid Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: isDark
            ? `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.08), transparent 70%)`
            : `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.12), transparent 70%)`,
        }}
      />

      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent">
        <div
          className="h-full bg-emerald-400 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Command Palette Modal (Cmd+K / Ctrl+K) */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onCopyEmail={handleCopyEmail}
        onSelectSkill={(s) => setSelectedSkill(s)}
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b-2 border-zinc-900 dark:border-zinc-800 bg-[#f4f4f0]/90 dark:bg-[#09090b]/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <a href="#top" className="flex items-center gap-2.5 font-mono font-bold text-base group">
            <span className="w-8 h-8 flex items-center justify-center bg-emerald-400 text-zinc-950 border-2 border-zinc-900 font-extrabold shadow-[2px_2px_0px_0px_#18181b] dark:shadow-[2px_2px_0px_0px_#ffffff] group-hover:rotate-6 transition-transform">
              AP
            </span>
            <span>Ammey_Porfolio</span>
          </a>

          <nav className="hidden md:flex items-center gap-1 font-mono text-xs font-bold">
            {[
              { label: 'Experience', href: '#experience' },
              { label: 'Projects', href: '#projects' },
              { label: 'Skills', href: '#skills' },
              { label: 'Education', href: '#education' },
              { label: 'Contact', href: '#contact' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3 py-1.5 hover:bg-zinc-900 hover:text-white dark:hover:bg-emerald-400 dark:hover:text-zinc-950 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Cmd+K Launcher Button */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              title="Open Command Palette (Cmd+K / Ctrl+K)"
              className="brutal-btn flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-xs font-bold border-2 border-zinc-900 dark:border-zinc-300 bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 shadow-[3px_3px_0px_0px_#18181b] dark:shadow-[3px_3px_0px_0px_#27272a]"
            >
              <Command className="w-3.5 h-3.5 text-emerald-500" />
              <span className="hidden sm:inline">CMD+K</span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle theme"
              className="brutal-btn flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-bold border-2 border-zinc-900 dark:border-zinc-300 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-[3px_3px_0px_0px_#18181b] dark:shadow-[3px_3px_0px_0px_#10b981]"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">LIGHT</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">DARK</span>
                </>
              )}
            </button>

            {/* HIRE_ME CTA */}
            <a
              href="#contact"
              className="brutal-btn hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 font-mono text-xs font-bold border-2 border-zinc-900 bg-emerald-400 text-zinc-950 shadow-[3px_3px_0px_0px_#18181b] dark:shadow-[3px_3px_0px_0px_#ffffff]"
            >
              HIRE_ME <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-20">
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 border-2 border-zinc-900 dark:border-emerald-400/60 bg-amber-300 dark:bg-emerald-500/10 text-zinc-950 dark:text-emerald-300 font-mono text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-ping" />
              <span>{profile.currentCompany}</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                {profile.name}
              </h1>

              {/* Scramble / Typewriter Role Cycler */}
              <div className="font-mono text-sm sm:text-base font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2 h-7">
                <span>&gt;</span>
                <span className="tracking-wide">{scrambledRole}</span>
                <span className="inline-block w-2 h-4 bg-emerald-500 animate-pulse" />
              </div>
            </div>

            <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {profile.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-600 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-500" />
                B.Tech CS @ VIT Vellore
              </span>
            </div>

            {/* Tactile Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="brutal-btn inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs sm:text-sm font-bold bg-emerald-400 text-zinc-950 border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b] dark:shadow-[4px_4px_0px_0px_#ffffff]"
              >
                VIEW PROJECTS <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="brutal-btn inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs sm:text-sm font-bold bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-zinc-300 shadow-[4px_4px_0px_0px_#18181b] dark:shadow-[4px_4px_0px_0px_#27272a]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>COPIED!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="brutal-btn p-2.5 border-2 border-zinc-900 dark:border-zinc-300 bg-white dark:bg-zinc-900 hover:bg-emerald-400 hover:text-zinc-950 shadow-[4px_4px_0px_0px_#18181b] dark:shadow-[4px_4px_0px_0px_#27272a]"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="brutal-btn p-2.5 border-2 border-zinc-900 dark:border-zinc-300 bg-white dark:bg-zinc-900 hover:bg-emerald-400 hover:text-zinc-950 shadow-[4px_4px_0px_0px_#18181b] dark:shadow-[4px_4px_0px_0px_#27272a]"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Terminal */}
          <div className="lg:col-span-5">
            <TerminalConsole />
          </div>
        </section>

        {/* INFINITE INTERACTIVE TECH TICKER */}
        <div className="border-y-2 border-zinc-900 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 py-2.5 overflow-hidden">
          <div className="animate-marquee flex items-center gap-4 font-mono text-xs">
            {[...allSkillsFlat, ...allSkillsFlat].map((skill, idx) => {
              const active = selectedSkill === skill;
              return (
                <button
                  key={`${skill}-${idx}`}
                  type="button"
                  onClick={() => handleSkillClick(skill)}
                  className={`px-2.5 py-0.5 border transition-colors shrink-0 ${
                    active
                      ? 'bg-emerald-400 text-zinc-950 border-zinc-900 font-extrabold'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-zinc-700 hover:border-emerald-400'
                  }`}
                >
                  #{skill}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Skill Filter Banner (if selected) */}
        {selectedSkill && (
          <div className="flex items-center justify-between px-4 py-2.5 border-2 border-zinc-900 bg-amber-300 text-zinc-950 font-mono text-xs font-bold shadow-[4px_4px_0px_0px_#18181b]">
            <span>
              SKILL SPOTLIGHT ACTIVE: Highlighting all projects &amp; roles using &ldquo;{selectedSkill}&rdquo;
            </span>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="inline-flex items-center gap-1 px-2 py-0.5 bg-zinc-950 text-white hover:bg-zinc-800"
            >
              CLEAR <X className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="reveal-section space-y-6 scroll-mt-20">
          <div className="border-b-2 border-zinc-900 dark:border-zinc-800 pb-3 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-emerald-500" />
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Experience</h2>
          </div>

          <div className="space-y-5">
            {experience.map((exp) => {
              const isMatched = skillMatchesItem(exp.stack);
              return (
                <TiltCard
                  key={exp.id}
                  className={`border-2 bg-white dark:bg-zinc-900 p-6 ${
                    isMatched
                      ? 'border-emerald-500 ring-2 ring-emerald-400/50 shadow-[6px_6px_0px_0px_#10b981]'
                      : 'border-zinc-900 dark:border-zinc-300 shadow-[5px_5px_0px_0px_#18181b] dark:shadow-[5px_5px_0px_0px_#27272a]'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 pb-3 mb-4 border-b border-zinc-200 dark:border-zinc-800">
                    <div>
                      <h3 className="text-lg sm:text-xl font-extrabold">
                        {exp.role}{' '}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          @ {exp.company}
                        </span>
                      </h3>
                      <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {exp.location}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {exp.github && (
                        <a
                          href={exp.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="brutal-btn inline-flex items-center gap-1 px-2.5 py-1 font-mono text-xs font-bold border border-zinc-900 dark:border-zinc-600 hover:bg-emerald-400 hover:text-zinc-950"
                        >
                          <Github className="w-3.5 h-3.5" /> GITHUB
                        </a>
                      )}
                      <span className="font-mono text-xs font-bold px-2.5 py-1 bg-amber-300 text-zinc-950 border border-zinc-900">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
                    {exp.highlights.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => {
                      const active =
                        selectedSkill &&
                        (tech.toLowerCase().includes(selectedSkill.toLowerCase()) ||
                          selectedSkill.toLowerCase().includes(tech.toLowerCase()));
                      return (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => handleSkillClick(tech)}
                          className={`px-2 py-0.5 font-mono text-xs border transition-colors ${
                            active
                              ? 'bg-emerald-400 text-zinc-950 border-zinc-900 font-bold'
                              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border-zinc-300 dark:border-zinc-700 hover:border-emerald-400'
                          }`}
                        >
                          {tech}
                        </button>
                      );
                    })}
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="reveal-section space-y-6 scroll-mt-20">
          <div className="border-b-2 border-zinc-900 dark:border-zinc-800 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-emerald-500" />
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Projects</h2>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs font-bold hover:text-emerald-500 inline-flex items-center gap-1"
            >
              github.com/am-s-p <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => {
              const isArchOpen = !!openArchIds[project.id];
              const isMatched = skillMatchesItem(project.tech);
              return (
                <TiltCard
                  key={project.id}
                  className={`flex flex-col justify-between border-2 bg-white dark:bg-zinc-900 p-6 ${
                    isMatched
                      ? 'border-emerald-500 ring-2 ring-emerald-400/50 shadow-[6px_6px_0px_0px_#10b981]'
                      : 'border-zinc-900 dark:border-zinc-300 shadow-[5px_5px_0px_0px_#18181b] dark:shadow-[5px_5px_0px_0px_#27272a] hover:shadow-[6px_6px_0px_0px_#10b981]'
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        #{project.id}
                      </span>
                      <span className="px-2 py-0.5 font-bold bg-amber-300 text-zinc-950 border border-zinc-900">
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold tracking-tight">{project.title}</h3>

                    <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {project.summary}
                    </p>

                    <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 pt-1">
                      {project.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-500 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Interactive Architecture Flow Drawer */}
                    {project.architectureNodes && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => toggleArchitecture(project.id)}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          <Workflow className="w-3.5 h-3.5" />
                          <span>
                            {isArchOpen ? 'HIDE_SYSTEM_FLOW ▲' : 'INSPECT_SYSTEM_FLOW ▼'}
                          </span>
                        </button>

                        {isArchOpen && (
                          <div className="mt-2.5 p-3 border-2 border-zinc-900 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-950 space-y-2 relative overflow-hidden">
                            {/* Animated Data Packet Line */}
                            <div className="w-full h-1 bg-zinc-300 dark:bg-zinc-800 overflow-hidden mb-2">
                              <div className="w-1/3 h-full bg-emerald-400 animate-packet" />
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {project.architectureNodes.map((node, i) => (
                                <div
                                  key={node.step}
                                  className="p-2 border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 font-mono"
                                >
                                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                                    0{i + 1}. {node.step}
                                  </div>
                                  <div className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5 leading-tight">
                                    {node.detail}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="pt-5 mt-5 border-t border-zinc-200 dark:border-zinc-800 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => {
                        const active =
                          selectedSkill &&
                          (t.toLowerCase().includes(selectedSkill.toLowerCase()) ||
                            selectedSkill.toLowerCase().includes(t.toLowerCase()));
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => handleSkillClick(t)}
                            className={`px-2 py-0.5 font-mono text-[11px] border transition-colors ${
                              active
                                ? 'bg-emerald-400 text-zinc-950 border-zinc-900 font-bold'
                                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border-zinc-300 dark:border-zinc-700 hover:border-emerald-400'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-3 font-mono text-xs font-bold">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="brutal-btn inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-zinc-900 dark:border-zinc-300 bg-white dark:bg-zinc-900 hover:bg-emerald-400 hover:text-zinc-950 shadow-[3px_3px_0px_0px_#18181b] dark:shadow-[3px_3px_0px_0px_#27272a]"
                        >
                          <Github className="w-3.5 h-3.5" /> GITHUB
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="brutal-btn inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-zinc-900 bg-emerald-400 text-zinc-950 hover:bg-emerald-300 shadow-[3px_3px_0px_0px_#18181b] dark:shadow-[3px_3px_0px_0px_#ffffff]"
                        >
                          WEBSITE <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </section>

        {/* SKILLS SECTION (Interactive Cross-Highlighter) */}
        <section id="skills" className="reveal-section space-y-6 scroll-mt-20">
          <div className="border-b-2 border-zinc-900 dark:border-zinc-800 pb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-emerald-500" />
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Skills</h2>
            </div>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              Click any skill to highlight matching projects &amp; experience
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {skills.map((group) => (
              <div
                key={group.category}
                className="border-2 border-zinc-900 dark:border-zinc-300 bg-white dark:bg-zinc-900 p-5 shadow-[4px_4px_0px_0px_#18181b] dark:shadow-[4px_4px_0px_0px_#27272a]"
              >
                <h3 className="font-mono text-sm font-extrabold uppercase text-emerald-600 dark:text-emerald-400 mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const active = selectedSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => handleSkillClick(skill)}
                        className={`brutal-btn px-2.5 py-1 font-mono text-xs font-semibold border transition-all ${
                          active
                            ? 'bg-emerald-400 text-zinc-950 border-zinc-900 shadow-[2px_2px_0px_0px_#18181b]'
                            : 'bg-zinc-100 dark:bg-zinc-800 border-zinc-900 dark:border-zinc-700 hover:border-emerald-400'
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="reveal-section space-y-6 scroll-mt-20">
          <div className="border-b-2 border-zinc-900 dark:border-zinc-800 pb-3 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-emerald-500" />
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Education</h2>
          </div>

          <TiltCard className="border-2 border-zinc-900 dark:border-zinc-300 bg-white dark:bg-zinc-900 p-6 shadow-[4px_4px_0px_0px_#18181b] dark:shadow-[4px_4px_0px_0px_#27272a] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold">{profile.education.institution}</h3>
                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 font-medium mt-0.5">
                  {profile.education.degree}
                </p>
                <p className="font-mono text-xs text-zinc-500 mt-1">{profile.education.location}</p>
              </div>
              <span className="font-mono text-xs font-bold px-3 py-1.5 bg-amber-300 text-zinc-950 border border-zinc-900 self-start sm:self-center">
                {profile.education.period}
              </span>
            </div>

            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-xs text-zinc-500 mr-1">Relevant Coursework:</span>
              {profile.education.coursework.map((course) => (
                <span
                  key={course}
                  className="px-2 py-0.5 font-mono text-[11px] bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700"
                >
                  {course}
                </span>
              ))}
            </div>
          </TiltCard>
        </section>

        {/* RESTORED HIRE ME / CONTACT SECTION (04_INITIATE_HANDSHAKE + POST /api/v1/message) */}
        <section id="contact" className="reveal-section scroll-mt-20">
          <div className="border-2 border-zinc-900 dark:border-zinc-200 bg-white dark:bg-zinc-900 p-6 sm:p-10 shadow-[8px_8px_0px_0px_#18181b] dark:shadow-[8px_8px_0px_0px_#10b981]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-400 text-zinc-950 font-mono text-xs font-bold border border-zinc-900">
                  <Activity className="w-3.5 h-3.5" /> {'// 04_INITIATE_HANDSHAKE'}
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Let’s build something resilient together.
                </h2>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Whether you need a software engineer for enterprise backends, full-stack web
                  products, or AI &amp; distributed systems — drop a packet below or reach out
                  directly.
                </p>

                <div className="space-y-3 pt-2 font-mono text-xs sm:text-sm">
                  <div className="p-3.5 border-2 border-zinc-900 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 truncate">
                      <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span className="truncate">{profile.email}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="brutal-btn px-2.5 py-1 bg-zinc-900 text-white dark:bg-emerald-400 dark:text-zinc-950 font-bold text-xs shrink-0"
                    >
                      {copiedEmail ? 'COPIED!' : 'COPY'}
                    </button>
                  </div>

                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="p-3.5 border-2 border-zinc-900 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 hover:bg-emerald-400 hover:text-zinc-950 font-bold flex items-center justify-between transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{profile.phone}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brutal-btn p-3 border-2 border-zinc-900 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 hover:bg-emerald-400 hover:text-zinc-950 font-bold flex items-center justify-between transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Github className="w-4 h-4" /> GitHub
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brutal-btn p-3 border-2 border-zinc-900 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 hover:bg-emerald-400 hover:text-zinc-950 font-bold flex items-center justify-between transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Linkedin className="w-4 h-4" /> LinkedIn
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* POST /api/v1/message Contact Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  className="p-6 border-2 border-zinc-900 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-950 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-zinc-300 dark:border-zinc-800 pb-3 font-mono text-xs">
                    <span className="font-bold text-zinc-900 dark:text-emerald-400">
                      POST /api/v1/message
                    </span>
                    <span className="text-zinc-500">CONTENT-TYPE: application/json</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs font-bold uppercase mb-1.5"
                      >
                        SENDER_NAME *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, name: e.target.value })
                        }
                        placeholder="Jane Doe"
                        className="w-full px-3.5 py-2.5 font-mono text-sm bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-zinc-700 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs font-bold uppercase mb-1.5"
                      >
                        RETURN_EMAIL *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, email: e.target.value })
                        }
                        placeholder="jane@company.com"
                        className="w-full px-3.5 py-2.5 font-mono text-sm bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-zinc-700 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs font-bold uppercase mb-1.5"
                    >
                      PAYLOAD_BODY *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                      placeholder="Tell me about your role, project timeline, or engineering challenge..."
                      className="w-full px-3.5 py-2.5 font-mono text-sm bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-zinc-700 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    {formSubmitted ? (
                      <div className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" /> STATUS 200 OK: Opening mail client...
                      </div>
                    ) : (
                      <span className="font-mono text-xs text-zinc-500">
                        Direct dispatch to {profile.email}
                      </span>
                    )}

                    <button
                      type="submit"
                      className="brutal-btn px-6 py-3 font-mono text-xs sm:text-sm font-bold bg-emerald-400 text-zinc-950 border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b] dark:shadow-[4px_4px_0px_0px_#ffffff] flex items-center gap-2"
                    >
                      TRANSMIT_MESSAGE <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t-2 border-zinc-900 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-6 mt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
          <span>
            {`© ${new Date().getFullYear()} ${profile.name} // Press Cmd+K or Ctrl+K anywhere`}
          </span>
          <a href="#top" className="hover:text-emerald-500 font-bold">
            ↑ Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
