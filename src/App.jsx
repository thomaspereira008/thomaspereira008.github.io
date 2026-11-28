import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  CaretDown,
  Check,
  Code,
  Copy,
  EnvelopeSimple,
  FilmStrip,
  LinkedinLogo,
  List,
  Play,
  Sparkle,
  X,
} from '@phosphor-icons/react'
import { CAPABILITIES, FAQS, WORKFLOW_STEPS, WORKS } from './data/works'
import { TaglineReveal } from './components/TaglineReveal'
import { VideoCard } from './components/VideoCard'
import { VideoModal } from './components/VideoModal'

const FILTERS = ['All', 'Short Form Editing', 'AI & Code Motion']
const EMAIL = 'thomaspereira008@gmail.com'
const LINKEDIN_URL = 'https://www.linkedin.com/in/thomas-pereira-video/'

const NAV_LINKS = [
  { label: 'Works', href: '#works' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeSection, setActiveSection] = useState('works')
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedWork, setSelectedWork] = useState(null)
  const [openFaq, setOpenFaq] = useState(0)
  const [copied, setCopied] = useState(false)
  const [legalDoc, setLegalDoc] = useState(null)

  const [formState, setFormState] = useState({ name: '', email: '', scope: '' })
  const [formErrors, setFormErrors] = useState({})
  const [formFeedback, setFormFeedback] = useState('')

  const filteredWorks = useMemo(() => {
    if (activeFilter === 'All') return WORKS
    return WORKS.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  useEffect(() => {
    const ids = ['works', 'capabilities', 'workflow', 'faq', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        if (visible?.target?.id) {
          setActiveSection(visible.target.id)
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setLegalDoc(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const handleBriefSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!formState.name.trim()) errs.name = 'Enter your name or company.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      errs.email = 'Enter a valid work email address.'
    }
    if (formState.scope.trim().length < 10) {
      errs.scope = 'Add at least 10 characters describing your project or role.'
    }

    setFormErrors(errs)
    if (Object.keys(errs).length > 0) {
      setFormFeedback('')
      return
    }

    const subject = encodeURIComponent(`Remote Video / AI Project from ${formState.name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nReply Email: ${formState.email.trim()}\n\nProject / Role Details:\n${formState.scope.trim()}`
    )
    setFormFeedback('Opening your email draft addressed to thomaspereira008@gmail.com.')
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#FFFFFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#000000]"
      >
        Skip to content
      </a>

      {/* Floating Compact Top Navbar */}
      <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4">
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-2 rounded-full bg-[#181818]/85 border border-[#272727] px-3 py-2 backdrop-blur-md"
        >
          <a
            href="#top"
            className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
          >
            <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" />
            <span>Thomas Pereira</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const id = item.href.slice(1)
              const isCurrent = activeSection === id
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] ${
                    isCurrent ? 'bg-[#272727] text-[#FFFFFF]' : 'text-[#9B9B9B] hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex btn-tactile items-center gap-1.5 rounded-full bg-[#FFFFFF] px-4 py-1.5 text-sm font-semibold text-[#000000] hover:bg-[#D4D4D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
          >
            <span>Hire Me</span>
            <ArrowUpRight size={14} weight="bold" />
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden btn-tactile flex h-9 w-9 items-center justify-center rounded-full bg-[#272727] text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
          >
            <motion.span
              animate={{ rotate: menuOpen ? 90 : 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              {menuOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
            </motion.span>
          </button>
        </nav>
      </header>

      {/* Full-Height Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-center bg-[#000000]/95 px-8 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col gap-6">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, transform: 'translateY(24px)' }}
                  animate={{ opacity: 1, transform: 'translateY(0px)' }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.06, 0.36),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-3xl font-semibold text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content">
        {/* Hero Section */}
        <section id="top" className="mx-auto max-w-6xl px-6 pt-32 pb-20 md:pt-40 md:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#181818] border border-[#272727] px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" />
                <span className="font-mono-tech text-xs text-[#D4D4D4]">
                  AVAILABLE FOR REMOTE US ROLES · UTC 3
                </span>
              </div>

              <h1 className="max-w-[680px] text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-balance hero-headline-gradient">
                Short Form Video &amp;
                <br />
                AI Production Workflows
              </h1>

              <p className="max-w-[680px] text-base sm:text-lg text-[#9B9B9B] text-pretty leading-7">
                I edit retention driven Reels, TikToks, and YouTube Shorts and build Remotion and generative AI pipelines for remote US brands and agencies.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#works"
                  className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] px-4 py-2.5 text-base font-semibold text-[#000000] hover:bg-[#D4D4D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  <Play size={18} weight="fill" />
                  <span>Watch Selected Works</span>
                </a>
              </div>

              <p className="font-mono-tech text-xs text-[#9B9B9B] pt-2">
                Speculum Studio since Jun 2024 · English B2 · CapCut, Remotion, FFmpeg &amp; Generative AI
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[320px] rounded-2xl bg-[#181818] border border-[#272727] p-2">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-[#000000]">
                  <video
                    src="/videos/hero-loop.mp4"
                    poster="/videos/speculum-remotion-reel.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-lg bg-[#000000]/85 border border-[#272727] p-3">
                    <div>
                      <p className="font-mono-tech text-xs text-[#9B9B9B]">PREVIEW LOOP</p>
                      <p className="text-sm font-semibold text-[#FFFFFF]">4 Projects in 16s</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedWork(WORKS[0])}
                      aria-label="Open Speculum Reel with sound"
                      className="btn-tactile flex h-9 w-9 items-center justify-center rounded-md bg-[#FFFFFF] text-[#000000] hover:bg-[#D4D4D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                    >
                      <Play size={16} weight="fill" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Works Section */}
        <section id="works" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-10">
            <div className="space-y-3 max-w-[680px]">
              <p className="font-mono-tech text-xs text-[#9B9B9B]">SELECTED WORKS</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance text-[#FFFFFF]">
                Edited for retention and built with AI workflows
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter portfolio works"
              className="inline-flex flex-wrap gap-1 rounded-xl bg-[#181818] border border-[#272727] p-1"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter
                return (
                  <button
                    key={filter}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] ${
                      isActive ? 'text-[#000000]' : 'text-[#9B9B9B] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeWorkFilter"
                        transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                        className="absolute inset-0 rounded-lg bg-[#FFFFFF]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWorks.map((work, idx) => (
              <VideoCard
                key={work.id}
                work={work}
                index={idx}
                onExpand={(w) => setSelectedWork(w)}
              />
            ))}
          </div>
        </section>

        {/* Mandatory Tagline Reveal Section */}
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="rounded-3xl bg-[#181818] border border-[#272727] p-8 sm:p-12 md:p-16">
            <p className="font-mono-tech text-xs text-[#9B9B9B] pb-4">WHY THIS COMBINATION MATTERS</p>
            <TaglineReveal text="Most editors cut footage. I combine retention pacing, code motion, and generative AI so your team ships faster every week." />
          </div>
        </section>

        {/* Capabilities & Stack Section */}
        <section id="capabilities" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="space-y-3 max-w-[680px] pb-10">
            <p className="font-mono-tech text-xs text-[#9B9B9B]">CAPABILITIES &amp; STACK</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance text-[#FFFFFF]">
              One workflow across traditional cuts, code, and AI
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = idx === 0 ? FilmStrip : idx === 1 ? Code : Sparkle
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, transform: 'translateY(32px)' }}
                  whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col justify-between gap-6 rounded-2xl bg-[#181818] border border-[#272727] p-6"
                >
                  <div className="space-y-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#272727] text-[#FFFFFF]">
                      <Icon size={20} weight="bold" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#FFFFFF]">{cap.title}</h3>
                    <p className="text-sm text-[#9B9B9B] text-pretty leading-6">{cap.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cap.tools.map((tool) => (
                      <span
                        key={tool}
                        className="font-mono-tech rounded-md bg-[#1F1F1F] border border-[#272727] px-2.5 py-1 text-xs text-[#D4D4D4]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* How Remote Collaboration Works */}
        <section id="workflow" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="space-y-3 max-w-[680px] pb-10">
            <p className="font-mono-tech text-xs text-[#9B9B9B]">HOW WE WORK</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance text-[#FFFFFF]">
              Built for fast async US remote teams
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, transform: 'translateY(32px)' }}
                whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="space-y-3 rounded-2xl bg-[#181818] border border-[#272727] p-6"
              >
                <span className="font-mono-tech text-xs text-[#9B9B9B]">{item.step}</span>
                <h3 className="text-lg font-semibold text-[#FFFFFF]">{item.title}</h3>
                <p className="text-sm text-[#9B9B9B] text-pretty leading-6">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="mx-auto max-w-4xl px-6 py-16 md:py-24">
          <div className="space-y-3 pb-10">
            <p className="font-mono-tech text-xs text-[#9B9B9B]">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance text-[#FFFFFF]">
              Common hiring and workflow questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[#181818] border border-[#272727] p-5"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] rounded-md"
                  >
                    <span className="text-base font-semibold text-[#FFFFFF]">{item.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="shrink-0 text-[#9B9B9B]"
                    >
                      <CaretDown size={18} weight="bold" />
                    </motion.span>
                  </button>

                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, transform: 'translateY(-4px)' }}
                      animate={{ opacity: 1, transform: 'translateY(0px)' }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="pt-3 text-sm text-[#9B9B9B] text-pretty leading-6"
                    >
                      {item.a}
                    </motion.p>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* Contact & Final CTA */}
        <section id="contact" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 gap-8 rounded-3xl bg-[#181818] border border-[#272727] p-8 md:grid-cols-12 md:p-12">
            <div className="md:col-span-6 space-y-6">
              <p className="font-mono-tech text-xs text-[#9B9B9B]">CONTACT</p>
              <h2 className="max-w-[680px] text-3xl sm:text-4xl font-bold tracking-tight text-balance text-[#FFFFFF]">
                Ready for a paid test edit or interview
              </h2>
              <p className="text-base text-[#9B9B9B] text-pretty leading-6">
                Open to remote Full Time, Part Time, and Contract roles with US brands, creator studios, and agencies.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] px-4 py-2.5 text-base font-semibold text-[#000000] hover:bg-[#D4D4D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  {copied ? <Check size={18} weight="bold" /> : <Copy size={18} weight="bold" />}
                  <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
                </button>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-[#272727] border border-[#313131] px-4 py-2.5 text-base font-semibold text-[#FFFFFF] hover:bg-[#313131] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  <LinkedinLogo size={18} weight="bold" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <div className="flex items-center gap-2 text-sm text-[#9B9B9B]">
                <EnvelopeSimple size={16} />
                <a
                  href={`mailto:${EMAIL}`}
                  className="underline decoration-[#313131] underline-offset-4 hover:text-[#FFFFFF]"
                >
                  {EMAIL}
                </a>
              </div>
            </div>

            <form onSubmit={handleBriefSubmit} noValidate className="md:col-span-6 space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#D4D4D4] pb-1.5">
                  Name or Company
                </label>
                <input
                  id="name"
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Alex Rivera, Studio North"
                  className="w-full rounded-lg bg-[#1F1F1F] border border-[#272727] px-3 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#9B9B9B] focus:border-[#FFFFFF] focus:outline-none"
                />
                {formErrors.name && (
                  <p className="pt-1 text-xs text-[#D4D4D4]">{formErrors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#D4D4D4] pb-1.5">
                  Work Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="alex@studionorth.com"
                  className="w-full rounded-lg bg-[#1F1F1F] border border-[#272727] px-3 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#9B9B9B] focus:border-[#FFFFFF] focus:outline-none"
                />
                {formErrors.email && (
                  <p className="pt-1 text-xs text-[#D4D4D4]">{formErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="scope" className="block text-sm font-medium text-[#D4D4D4] pb-1.5">
                  Role or Project Scope
                </label>
                <textarea
                  id="scope"
                  rows={3}
                  value={formState.scope}
                  onChange={(e) => setFormState({ ...formState, scope: e.target.value })}
                  placeholder="Weekly short form Reels volume, AI B roll needs, or test edit link"
                  className="w-full rounded-lg bg-[#1F1F1F] border border-[#272727] px-3 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#9B9B9B] focus:border-[#FFFFFF] focus:outline-none"
                />
                {formErrors.scope && (
                  <p className="pt-1 text-xs text-[#D4D4D4]">{formErrors.scope}</p>
                )}
              </div>

              <button
                type="submit"
                className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-[#272727] border border-[#313131] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#313131] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
              >
                <span>Open Pre Filled Email Draft</span>
                <ArrowUpRight size={16} weight="bold" />
              </button>

              {formFeedback && <p className="text-xs text-[#D4D4D4]">{formFeedback}</p>}
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-[#9B9B9B] sm:flex-row sm:items-center sm:justify-between border-t border-[#181818]">
        <p>Thomas Pereira · Video Editor &amp; AI Content Creator · Santos, Brazil (UTC 3)</p>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setLegalDoc('privacy')}
            className="hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] rounded"
          >
            Privacy Notice
          </button>
          <button
            type="button"
            onClick={() => setLegalDoc('terms')}
            className="hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] rounded"
          >
            Usage Terms
          </button>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] rounded"
          >
            LinkedIn
          </a>
        </div>
      </footer>

      <VideoModal work={selectedWork} onClose={() => setSelectedWork(null)} />

      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalDoc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-md space-y-4 rounded-2xl bg-[#181818] border border-[#272727] p-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#FFFFFF]">
                {legalDoc === 'privacy' ? 'Privacy Notice' : 'Usage Terms'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close modal"
                className="btn-tactile flex h-8 w-8 items-center justify-center rounded-lg bg-[#272727] text-[#FFFFFF]"
              >
                <X size={16} weight="bold" />
              </button>
            </div>
            <p className="text-sm text-[#9B9B9B] leading-6">
              {legalDoc === 'privacy'
                ? 'This static portfolio does not use advertising trackers or third party cookies. Messages sent via email are used strictly for project and hiring inquiries.'
                : 'All video edits, Remotion compositions, and AI visual productions shown here are portfolio samples produced by Thomas Pereira. Do not redistribute client footage without written permission.'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
