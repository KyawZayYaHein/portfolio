import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CASE_STUDIES,
  CASE_STUDY_ORDER,
  type CaseStudyDetail,
} from '../data/caseStudies';
import { CaseStudyDiagram } from './CaseStudyDiagrams';
import { BrandMark } from './BrandMark';
import { PROFILE } from '../data/portfolioData';
import type { ThemeMode } from './Navbar';

interface CaseStudyPageProps {
  study: CaseStudyDetail;
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
  onBackToWork: () => void;
  onNavigateStudy: (id: string) => void;
}

const CHAPTERS = [
  { id: 'cs-problem', num: '01', label: 'Problem & Context' },
  { id: 'cs-constraints', num: '02', label: 'Constraints' },
  { id: 'cs-architecture', num: '03', label: 'Architecture & Decisions' },
  { id: 'cs-gallery', num: '04', label: 'Visual Gallery' },
  { id: 'cs-outcomes', num: '05', label: 'Outcomes & Reflection' },
];

export function CaseStudyPage({
  study,
  theme,
  onThemeChange,
  onBackToWork,
  onNavigateStudy,
}: CaseStudyPageProps) {
  const [activeChapter, setActiveChapter] = useState('cs-problem');

  // Scroll to top cleanly when opening or switching case studies
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveChapter('cs-problem');
  }, [study.id]);

  // Chapter scroll spy
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 220;
      let current = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && y >= el.offsetTop) current = ch.id;
      }
      setActiveChapter(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [study.id]);

  // Compute Next Case Study
  const currentIdx = CASE_STUDY_ORDER.indexOf(
    study.id as (typeof CASE_STUDY_ORDER)[number]
  );
  const nextId = CASE_STUDY_ORDER[(currentIdx + 1) % CASE_STUDY_ORDER.length];
  const nextStudy = CASE_STUDIES[nextId];

  const jumpChapter = (chapterId: string) => {
    const el = document.getElementById(chapterId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <div className="grain-overlay" aria-hidden="true" />

      {/* Sticky Case Study Navigation Header */}
      <header
        className="sticky top-0 z-40 border-b border-[var(--hairline)] backdrop-blur-md transition-colors"
        style={{ backgroundColor: 'var(--bg-nav)' }}
      >
        <div className="arch-shell flex items-center justify-between gap-3 px-4 py-3 sm:px-8 lg:px-12">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToWork}
              className="group inline-flex min-h-[38px] items-center gap-2 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono-tech text-[11px] font-medium tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>BACK TO WORK</span>
            </button>

            <div className="hidden items-center gap-2 font-mono-tech text-[11px] tracking-[0.1em] text-[var(--ink-muted)] sm:flex">
              <span className="text-[var(--accent)] font-semibold">{study.index}</span>
              <span>/</span>
              <span className="text-[var(--ink-primary)] uppercase">{study.title}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className="hidden sm:inline-flex h-9 items-stretch border border-[var(--hairline-strong)] p-[2px]"
              role="group"
              aria-label="Theme mode"
            >
              <button
                type="button"
                onClick={() => onThemeChange('parchment')}
                aria-pressed={theme === 'parchment'}
                className={`px-2.5 font-mono-tech text-[10.5px] tracking-[0.08em] transition-all cursor-pointer ${
                  theme === 'parchment'
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-semibold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                PARCHMENT
              </button>
              <button
                type="button"
                onClick={() => onThemeChange('cosmic')}
                aria-pressed={theme === 'cosmic'}
                className={`px-2.5 font-mono-tech text-[10.5px] tracking-[0.08em] transition-all cursor-pointer ${
                  theme === 'cosmic'
                    ? 'bg-[#7447c8] text-white font-semibold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                COSMIC
              </button>
            </div>

            <a
              href={study.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 border border-[var(--ink-primary)] bg-[var(--btn-primary-bg)] px-3.5 font-mono-tech text-[11px] font-medium tracking-[0.08em] text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)]"
            >
              <span>{study.id === 'memoora' ? 'FIGMA' : 'GITHUB'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Full-Page Monograph Hero */}
        <section className="border-b border-[var(--hairline)]">
          <div className="arch-shell px-5 pb-12 pt-12 sm:px-10 sm:pt-16 lg:px-14 lg:pb-16 lg:pt-20">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
                CASE STUDY {study.index} · {study.eyebrow} · {study.year}
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.6rem,5.5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-[var(--ink-primary)]">
                {study.title}
              </h1>

              <p className="mt-5 max-w-[42ch] font-display text-[clamp(1.25rem,2.2vw,1.7rem)] italic leading-[1.35] text-[var(--ink-secondary)]">
                {study.tagline}
              </p>
            </motion.div>

            {/* 4-Column Architectural Dossier Metadata Strip */}
            <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--hairline)] border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              <div className="p-4 sm:border-b sm:border-r sm:border-[var(--hairline)] lg:border-b-0">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  ROLE
                </div>
                <div className="mt-1.5 text-[14px] font-semibold text-[var(--ink-primary)]">
                  {study.meta.role}
                </div>
              </div>
              <div className="p-4 sm:border-b sm:border-[var(--hairline)] lg:border-b-0">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  ARCHITECTURE
                </div>
                <div className="mt-1.5 text-[14px] font-semibold text-[var(--ink-primary)]">
                  {study.meta.architecture}
                </div>
              </div>
              <div className="p-4 sm:border-r sm:border-[var(--hairline)] lg:border-r">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  VERIFICATION / OUTCOME
                </div>
                <div className="mt-1.5 text-[14px] font-semibold text-[var(--accent)]">
                  {study.meta.verification}
                </div>
              </div>
              <div className="p-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  CORE STACK
                </div>
                <div className="mt-1.5 text-[14px] font-semibold text-[var(--ink-primary)]">
                  {study.meta.stackPrimary}
                </div>
              </div>
            </div>

            {/* Full-Width Uncropped Hero Cover Plate */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="crosshair-frame mx-auto mt-10 max-w-[1060px]"
            >
              <span className="crosshair-mark crosshair-tl" aria-hidden="true" />
              <span className="crosshair-mark crosshair-tr" aria-hidden="true" />
              <span className="crosshair-mark crosshair-bl" aria-hidden="true" />
              <span className="crosshair-mark crosshair-br" aria-hidden="true" />

              {study.heroImage.isStrip && study.heroImage.stripImages ? (
                <div
                  className="theater-grid-bg border border-[var(--hairline-strong)] p-6 sm:p-10 lg:p-14"
                  style={{ backgroundColor: 'var(--theater-bg)' }}
                >
                  <div className="mx-auto grid max-w-[920px] grid-cols-3 gap-4 sm:gap-8">
                    {study.heroImage.stripImages.map((img, i) => (
                      <div
                        key={img.src}
                        className={`overflow-hidden border border-[var(--theater-hairline-strong)] bg-[#060412] ${
                          i === 1 ? 'sm:-translate-y-3' : ''
                        }`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="block h-auto w-full"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden border border-[var(--hairline-strong)] bg-[#0B0920]">
                  <img
                    src={study.heroImage.src}
                    alt={study.heroImage.alt}
                    className="block h-auto w-full"
                  />
                </div>
              )}
            </motion.div>

            {/* Opening Editorial Thesis Pull-Quote */}
            <div className="mt-10 border-l-2 border-[var(--accent)] pl-5 sm:pl-7">
              <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                EXECUTIVE SUMMARY
              </div>
              <p className="mt-2 m-0 max-w-[74ch] text-[17px] leading-[1.72] text-[var(--ink-primary)] sm:text-[18px]">
                {study.thesis}
              </p>
            </div>
          </div>
        </section>

        {/* Main 2-Column Editorial Story Canvas (Sticky Chapter Rail + Narrative) */}
        <section className="border-b border-[var(--hairline)]">
          <div className="arch-shell grid grid-cols-1 lg:grid-cols-[260px_1fr]">
            {/* Sticky Left Chapter Outline */}
            <aside className="hidden border-r border-[var(--hairline)] p-8 lg:block">
              <div className="sticky top-24">
                <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  CASE STUDY CHAPTERS
                </div>
                <nav aria-label="Case study chapters" className="mt-4 flex flex-col border-t border-[var(--hairline)]">
                  {CHAPTERS.map((ch) => {
                    const isActive = activeChapter === ch.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => jumpChapter(ch.id)}
                        className={`flex items-center gap-3 border-b border-[var(--hairline)] py-3 text-left text-[13.5px] transition-colors cursor-pointer ${
                          isActive
                            ? 'font-semibold text-[var(--accent)]'
                            : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <span className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                          {ch.num}
                        </span>
                        <span>{ch.label}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-8">
                  <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    TECHNOLOGY STACK
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {study.fullStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Generous Editorial Story Column */}
            <div className="divide-y divide-[var(--hairline)]">
              {/* CHAPTER 01: PROBLEM & CONTEXT */}
              <article id="cs-problem" className="scroll-mt-24 px-5 py-12 sm:px-10 lg:px-14 lg:py-16">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  01 // THE PROBLEM &amp; CONTEXT
                </div>
                <h2 className="mt-3 max-w-[26ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.12] text-[var(--ink-primary)]">
                  {study.problem.heading}
                </h2>
                <div className="mt-5 max-w-[68ch] space-y-4 text-[16px] leading-[1.75] text-[var(--ink-secondary)]">
                  {study.problem.paragraphs.map((p, idx) => (
                    <p key={idx} className="m-0">
                      {p}
                    </p>
                  ))}
                </div>

                {/* Pain Points Breakdown */}
                <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {study.problem.painPoints.map((point, idx) => (
                    <div
                      key={point.title}
                      className="border border-[var(--hairline)] bg-[var(--bg-elevated)] p-5"
                    >
                      <div className="font-mono-tech text-[10.5px] text-[var(--accent)]">
                        PAIN POINT 0{idx + 1}
                      </div>
                      <h3 className="mt-2 font-display text-[18px] font-semibold text-[var(--ink-primary)]">
                        {point.title}
                      </h3>
                      <p className="mt-2 m-0 text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
                        {point.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              {/* CHAPTER 02: CONSTRAINTS & GOALS */}
              <article id="cs-constraints" className="scroll-mt-24 px-5 py-12 sm:px-10 lg:px-14 lg:py-16">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  02 // CONSTRAINTS &amp; ENGINEERING GOALS
                </div>
                <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-[1.12] text-[var(--ink-primary)]">
                  {study.constraints.heading}
                </h2>

                <div className="mt-7 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                  {study.constraints.items.map((item) => (
                    <div
                      key={item.code}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[120px_220px_1fr] sm:gap-5 sm:items-baseline"
                    >
                      <div className="font-mono-tech text-[11px] font-semibold tracking-[0.1em] text-[var(--accent)]">
                        {item.code}
                      </div>
                      <div className="font-display text-[18px] font-semibold text-[var(--ink-primary)]">
                        {item.label}
                      </div>
                      <p className="m-0 text-[15px] leading-[1.65] text-[var(--ink-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              {/* CHAPTER 03: ARCHITECTURE & KEY DECISIONS */}
              <article id="cs-architecture" className="scroll-mt-24 px-5 py-12 sm:px-10 lg:px-14 lg:py-16">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  03 // ARCHITECTURE &amp; KEY DECISIONS
                </div>
                <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-semibold leading-[1.12] text-[var(--ink-primary)]">
                  {study.architecture.heading}
                </h2>
                <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.72] text-[var(--ink-secondary)]">
                  {study.architecture.intro}
                </p>

                {/* Bespoke Architectural SVG System Diagram */}
                <div className="mt-8">
                  <CaseStudyDiagram diagramId={study.architecture.diagramId} />
                </div>

                {/* Key Engineering / Design Trade-off Decisions */}
                <div className="mt-10 space-y-5">
                  {study.architecture.decisions.map((d) => (
                    <div
                      key={d.num}
                      className="border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] p-6 sm:p-7"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono-tech text-[11.5px] font-semibold text-[var(--accent)]">
                          DECISION {d.num}
                        </span>
                        <h3 className="m-0 font-display text-[20px] font-semibold text-[var(--ink-primary)]">
                          {d.title}
                        </h3>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[var(--hairline)] pt-4 md:grid-cols-2 md:gap-6">
                        <div>
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                            TRADE-OFF CONSIDERED
                          </div>
                          <p className="mt-1.5 m-0 text-[14.5px] leading-[1.65] text-[var(--ink-secondary)]">
                            {d.tradeoff}
                          </p>
                        </div>
                        <div className="border-t border-[var(--hairline)] pt-3 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                            IMPLEMENTED SOLUTION
                          </div>
                          <p className="mt-1.5 m-0 text-[14.5px] leading-[1.65] text-[var(--ink-primary)]">
                            {d.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              {/* CHAPTER 04: VISUAL GALLERY */}
              <article id="cs-gallery" className="scroll-mt-24 px-5 py-12 sm:px-10 lg:px-14 lg:py-16">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  04 // VISUAL SHOWCASE &amp; ARTIFACTS
                </div>
                <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-[1.12] text-[var(--ink-primary)]">
                  {study.gallery.heading}
                </h2>
                <p className="mt-3 max-w-[66ch] text-[15.5px] leading-[1.7] text-[var(--ink-secondary)]">
                  {study.gallery.intro}
                </p>

                {study.gallery.layout === 'mobile-grid' ? (
                  <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {study.gallery.plates.map((plate) => (
                      <figure
                        key={plate.src}
                        className="m-0 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)]"
                      >
                        <div
                          className="theater-grid-bg flex justify-center p-6"
                          style={{ backgroundColor: 'var(--theater-bg)' }}
                        >
                          <img
                            src={plate.src}
                            alt={plate.alt}
                            loading="lazy"
                            className="block h-auto w-full max-w-[240px] border border-[var(--theater-hairline-strong)]"
                          />
                        </div>
                        <figcaption className="border-t border-[var(--hairline)] p-4">
                          <div className="font-mono-tech text-[10.5px] font-semibold tracking-[0.1em] text-[var(--accent)]">
                            {plate.label}
                          </div>
                          <p className="mt-1 m-0 text-[13.5px] leading-[1.55] text-[var(--ink-secondary)]">
                            {plate.caption}
                          </p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : study.gallery.layout === 'figma-showcase' ? (
                  <div className="mt-8 space-y-6">
                    {/* Featured Token Sheet Plate */}
                    {study.gallery.plates[0] && (
                      <figure className="m-0 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)]">
                        <div className="bg-[#f8f6fc] p-6 sm:p-8">
                          <img
                            src={study.gallery.plates[0].src}
                            alt={study.gallery.plates[0].alt}
                            loading="lazy"
                            className="mx-auto block h-auto w-full max-w-[660px]"
                          />
                        </div>
                        <figcaption className="border-t border-[var(--hairline)] p-4 sm:px-6">
                          <div className="font-mono-tech text-[10.5px] font-semibold tracking-[0.1em] text-[var(--accent)]">
                            {study.gallery.plates[0].label}
                          </div>
                          <p className="mt-1 m-0 text-[14px] text-[var(--ink-secondary)]">
                            {study.gallery.plates[0].caption}
                          </p>
                        </figcaption>
                      </figure>
                    )}

                    {/* 4-Screen Mobile Flow Grid */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {study.gallery.plates.slice(1).map((plate) => (
                        <figure
                          key={plate.src}
                          className="m-0 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)]"
                        >
                          <div
                            className="theater-grid-bg flex justify-center p-6"
                            style={{ backgroundColor: 'var(--theater-bg)' }}
                          >
                            <img
                              src={plate.src}
                              alt={plate.alt}
                              loading="lazy"
                              className="block h-auto w-full max-w-[230px] border border-[var(--theater-hairline-strong)]"
                            />
                          </div>
                          <figcaption className="border-t border-[var(--hairline)] p-4">
                            <div className="font-mono-tech text-[10.5px] font-semibold tracking-[0.1em] text-[var(--accent)]">
                              {plate.label}
                            </div>
                            <p className="mt-1 m-0 text-[13.5px] leading-[1.55] text-[var(--ink-secondary)]">
                              {plate.caption}
                            </p>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-8 space-y-6">
                    {study.gallery.plates.map((plate) => (
                      <figure
                        key={plate.src}
                        className="m-0 max-w-[960px] border border-[var(--hairline-strong)] bg-[var(--bg-elevated)]"
                      >
                        <img
                          src={plate.src}
                          alt={plate.alt}
                          loading="lazy"
                          className="block h-auto w-full"
                        />
                        <figcaption className="border-t border-[var(--hairline)] p-4 sm:px-6">
                          <div className="font-mono-tech text-[10.5px] font-semibold tracking-[0.1em] text-[var(--accent)]">
                            {plate.label}
                          </div>
                          <p className="mt-1 m-0 text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
                            {plate.caption}
                          </p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </article>

              {/* CHAPTER 05: VERIFIED OUTCOMES & REFLECTION */}
              <article id="cs-outcomes" className="scroll-mt-24 px-5 py-12 sm:px-10 lg:px-14 lg:py-16">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  05 // VERIFIED OUTCOMES &amp; REFLECTION
                </div>
                <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-[1.12] text-[var(--ink-primary)]">
                  {study.outcomes.heading}
                </h2>

                {/* 3-Column Metrics Strip */}
                <div className="mt-7 grid grid-cols-1 divide-y divide-[var(--hairline)] border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {study.outcomes.metrics.map((m) => (
                    <div key={m.label} className="p-5">
                      <div className="font-display text-[28px] font-semibold leading-none text-[var(--accent)]">
                        {m.value}
                      </div>
                      <div className="mt-2 text-[13.5px] leading-[1.45] text-[var(--ink-secondary)]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Verified Points */}
                <ul className="mt-7 max-w-[68ch] space-y-3 pl-5 text-[15.5px] leading-[1.7] text-[var(--ink-primary)]">
                  {study.outcomes.verifiedPoints.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>

                {/* Honest Reflection Callout */}
                <div className="mt-8 border-l-2 border-[var(--hairline-strong)] bg-[var(--bg-surface)]/75 p-6">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    {study.outcomes.reflectionHeading}
                  </div>
                  <div className="mt-3 max-w-[66ch] space-y-3 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
                    {study.outcomes.reflections.map((ref, idx) => (
                      <p key={idx} className="m-0">
                        {ref}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Direct Repository CTA */}
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href={study.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2.5 border border-[var(--ink-primary)] bg-[var(--btn-primary-bg)] px-6 py-3 font-mono-tech text-[12px] font-medium tracking-[0.1em] text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                  >
                    <span>{study.repoLabel.toUpperCase()}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={onBackToWork}
                    className="inline-flex min-h-[48px] items-center gap-2 border border-[var(--hairline-strong)] px-5 py-3 font-mono-tech text-[11.5px] tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>ALL SELECTED WORK</span>
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Full-Bleed Cosmic Midnight Next Case Study Banner */}
        <section
          className="theater-grid-bg border-b border-[var(--theater-hairline)]"
          style={{ backgroundColor: 'var(--theater-bg)', color: 'var(--theater-ink)' }}
        >
          <div className="arch-shell border-[var(--theater-hairline)] px-5 py-14 sm:px-10 lg:px-14 lg:py-20">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--theater-lavender)]">
                  NEXT CASE STUDY // {nextStudy.index}
                </div>
                <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.06] text-white">
                  {nextStudy.title}
                </h2>
                <p className="mt-2 m-0 max-w-[54ch] text-[15.5px] text-[var(--theater-secondary)]">
                  {nextStudy.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigateStudy(nextStudy.id)}
                className="group inline-flex min-h-[50px] shrink-0 items-center gap-3 border border-[#DCC5FF] bg-[#7447C8] px-6 py-3 font-mono-tech text-[12px] font-medium tracking-[0.12em] text-white transition-colors hover:bg-[#8658db] cursor-pointer"
              >
                <span>READ CASE STUDY</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Brand Footer */}
      <footer style={{ backgroundColor: '#060412', color: 'var(--theater-muted)' }}>
        <div className="arch-shell border-[var(--theater-hairline)] flex flex-col items-start justify-between gap-4 px-5 py-7 sm:flex-row sm:items-center sm:px-10 lg:px-14">
          <div className="flex items-center gap-3.5">
            <BrandMark variant="compact" tone="cosmic" className="h-[24px] w-[40px]" />
            <div>
              <div className="font-display text-[15px] italic text-[var(--theater-lavender)]">
                {PROFILE.motto}
              </div>
              <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--theater-muted)]">
                {PROFILE.tagline}
              </div>
            </div>
          </div>
          <div className="font-mono-tech text-[10.5px] tracking-[0.08em] text-[var(--theater-muted)]">
            © 2026 KYAW ZAY YA HEIN · DESIGNED &amp; ENGINEERED IN MANDALAY
          </div>
        </div>
      </footer>
    </div>
  );
}
