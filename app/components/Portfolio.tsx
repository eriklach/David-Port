'use client'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { PROJECTS, type Project } from '../work/projects'

// ─── Full-bleed banner ──────────────────────────────────────────────────────
// Each banner is sticky, so the next one slides up over it as you scroll.
// The photo inside drifts at a slower rate for a parallax feel.
function ProjectBanner({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <div
      ref={ref}
      className="sticky top-0 h-[100svh] min-h-[560px] w-full overflow-hidden bg-dm-black"
      style={{ zIndex: index + 1 }}
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.18] will-change-transform">
        <Image
          src={project.banner.src}
          alt={`${project.client} — ${project.headline}`}
          fill
          className="object-cover"
          style={{ objectPosition: project.banner.position }}
          sizes="100vw"
        />
      </motion.div>

      {/* Legibility: darken the lower-left where the copy sits */}
      <div className="absolute inset-0 bg-gradient-to-t from-dm-black/85 via-dm-black/25 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-dm-black/50 via-transparent to-transparent pointer-events-none" />

      <div className="absolute inset-x-0 bottom-0 pb-16 md:pb-24">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <p
            className="font-display tracking-[0.12em] text-dm-white uppercase leading-none mb-5"
            style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
          >
            {project.client}
          </p>
          <h3
            className="font-body font-semibold text-dm-white leading-tight max-w-3xl mb-10"
            style={{ fontSize: 'clamp(22px, 2.6vw, 40px)' }}
          >
            {project.headline}
          </h3>
          <Link
            href={`/work/${project.slug}`}
            className="group inline-flex w-full max-w-xs items-center justify-between border-b border-dm-white/60 pb-3 font-display text-2xl md:text-3xl tracking-[0.12em] text-dm-white uppercase hover:border-dm-white transition-colors duration-300"
          >
            <span>Case Study</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </div>
  )
}

// ─── Main section ───────────────────────────────────────────────────────────
export default function Portfolio() {
  const headerRef = useRef(null)
  const inView    = useInView(headerRef, { once: true, margin: '-60px' })

  return (
    <section id="work" className="bg-dm-black">

      {/* Section label */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 pt-20 md:pt-28 pb-10">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <span className="block font-body text-[10px] tracking-[0.4em] text-dm-muted uppercase mb-4">
              01 — Selected Work
            </span>
            <motion.h2
              ref={headerRef}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display tracking-wider text-dm-white uppercase leading-none"
              style={{ fontSize: 'clamp(44px, 7.5vw, 100px)' }}
            >
              THE WORK
            </motion.h2>
          </div>
          <p className="hidden md:block font-body font-light text-dm-muted text-sm max-w-xs text-right leading-relaxed">
            Experiences, events, and brand activations.
          </p>
        </div>
      </div>

      {/* ── Stacked full-bleed banners ── */}
      <div className="relative">
        {PROJECTS.map((project, i) => (
          <ProjectBanner key={project.slug} project={project} index={i} />
        ))}
      </div>

      {/* CTA — scrolls up over the last pinned banner */}
      <div className="relative z-10 bg-dm-black">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-20 flex justify-center">
          <a
            href="#contact"
            className="flex items-center gap-4 font-body text-xs tracking-[0.3em] text-dm-secondary hover:text-dm-white transition-colors duration-300 uppercase group"
          >
            <span>Start Your Project</span>
            <span className="block w-10 h-px bg-current transition-all duration-300 group-hover:w-14" />
          </a>
        </div>
      </div>
    </section>
  )
}
