import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { PROJECTS, getProject } from '../projects'

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug)
  if (!project) return {}
  return {
    title: `${project.client} — Draupnir Media`,
    description: project.headline,
  }
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug)
  if (!project) notFound()

  const index = PROJECTS.indexOf(project)
  const next = PROJECTS[(index + 1) % PROJECTS.length]

  return (
    <main className="bg-dm-black">
      <Navigation />

      <article className="max-w-screen-xl mx-auto px-6 lg:px-12 pt-32 md:pt-44 pb-24 md:pb-32">
        {/* Brief */}
        <header className="max-w-3xl">
          <Link
            href="/#work"
            className="inline-flex items-center gap-3 font-body text-[10px] tracking-[0.4em] text-dm-muted hover:text-dm-white transition-colors duration-300 uppercase mb-8"
          >
            <span aria-hidden="true">←</span> Selected Work
          </Link>

          <h1
            className="font-display tracking-wider text-dm-secondary uppercase leading-none mb-10"
            style={{ fontSize: 'clamp(52px, 9vw, 120px)' }}
          >
            {project.client}
          </h1>

          <ul className="mb-10">
            {project.meta.map((line) => (
              <li
                key={line}
                className="font-body font-medium text-sm md:text-base tracking-[0.16em] text-dm-white uppercase leading-loose"
              >
                {line}
              </li>
            ))}
          </ul>

          {project.brief.map((para) => (
            <p
              key={para}
              className="font-body font-light text-dm-secondary text-base md:text-lg leading-relaxed mb-5 last:mb-0"
            >
              {para}
            </p>
          ))}
        </header>

        <hr className="border-dm-border my-14 md:my-20" />

        {/* Project images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {project.images.map((src, i) => (
            <div key={src} className="relative aspect-[2/3] overflow-hidden bg-dm-surface">
              <Image
                src={src}
                alt={`${project.client} — photo ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority={i < 3}
              />
            </div>
          ))}
        </div>

        {/* Next project */}
        {next.slug !== project.slug && (
          <div className="mt-20 md:mt-28 pt-10 border-t border-dm-border">
            <span className="block font-body text-[10px] tracking-[0.4em] text-dm-muted uppercase mb-4">
              Next Project
            </span>
            <Link
              href={`/work/${next.slug}`}
              className="group inline-flex items-center gap-5 font-display tracking-wider text-dm-white uppercase leading-none hover:text-dm-primary transition-colors duration-300"
              style={{ fontSize: 'clamp(40px, 6vw, 80px)' }}
            >
              {next.client}
              <span
                aria-hidden="true"
                className="text-dm-secondary transition-transform duration-300 group-hover:translate-x-2"
              >
                →
              </span>
            </Link>
          </div>
        )}
      </article>

      <Footer />
    </main>
  )
}
