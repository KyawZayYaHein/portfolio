import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from '../data/portfolioData';

interface FlagshipWorkProps {
  onSelectProject: (project: FlagshipProject) => void;
}

export function FlagshipWork({ onSelectProject }: FlagshipWorkProps) {
  return (
    <section id="work" className="scroll-mt-20 border-b border-[var(--hairline)]">
      <div className="arch-shell">
        {/* Section Header — Calm & Direct */}
        <div className="grid grid-cols-1 gap-4 border-b border-[var(--hairline)] px-5 py-12 sm:px-10 lg:grid-cols-12 lg:items-end lg:px-14 lg:py-16">
          <div className="lg:col-span-7">
            <div className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
              01 // Selected Work
            </div>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] text-[var(--ink-primary)]">
              Five flagship projects,{' '}
              <em className="font-medium italic text-[var(--accent)]">
                built &amp; verified.
              </em>
            </h2>
          </div>
          <p className="m-0 text-[15.5px] leading-[1.65] text-[var(--ink-secondary)] lg:col-span-5">
            Scan the overview below, or open any case study to inspect full architecture
            specs, security rules, and engineering outcomes.
          </p>
        </div>

        {/* Clean, Breathable Editorial Rows */}
        <div className="divide-y divide-[var(--hairline)]">
          {FLAGSHIP_PROJECTS.map((project) => (
            <motion.article
              key={project.id}
              id={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left 5 cols — Focused Summary Only (Zero Clutter) */}
              <div className="flex flex-col justify-between px-5 py-9 sm:px-10 sm:py-12 lg:col-span-5 lg:border-r lg:border-[var(--hairline)] lg:px-12 lg:py-14">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    <span className="font-semibold text-[var(--accent)]">{project.index}</span>
                    {' · '}
                    {project.eyebrow}
                  </div>

                  <h3 className="mt-3 font-display text-[clamp(1.8rem,2.8vw,2.4rem)] font-semibold leading-[1.1] text-[var(--ink-primary)]">
                    {project.name}
                  </h3>

                  {/* Single Scannable Verified Proof Line */}
                  <p className="mt-2.5 m-0 font-mono-tech text-[11.5px] font-medium text-[var(--accent)]">
                    {project.verificationBadge}
                  </p>

                  {/* Concise Summary */}
                  <p className="mt-4 m-0 text-[15.5px] leading-[1.7] text-[var(--ink-secondary)]">
                    {project.summary}
                  </p>

                  {/* Max 4 Core Stack Items (Full stack lives in Drawer) */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="px-1.5 py-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        +{project.stack.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Clear 2-Action Footer */}
                <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="group inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--ink-primary)] bg-[var(--btn-primary-bg)] px-5 py-2.5 font-mono-tech text-[11.5px] font-medium tracking-[0.1em] text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                  >
                    <span>CASE STUDY &amp; SPECS</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  <a
                    href={project.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-1.5 border-b border-[var(--hairline-strong)] pb-0.5 font-mono-tech text-[11.5px] tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>{project.mediaType === 'figma-strip' ? 'FIGMA' : 'GITHUB'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>

              {/* Right 7 cols — Uninterrupted Visual Plate */}
              <div className="flex items-center bg-[var(--bg-surface)]/45 px-5 py-8 sm:px-10 sm:py-10 lg:col-span-7 lg:px-12 lg:py-12">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group crosshair-frame block w-full text-left focus:outline-none cursor-pointer"
                  aria-label={`Open ${project.name} case study and architecture specs`}
                >
                  <span className="crosshair-mark crosshair-tl" aria-hidden="true" />
                  <span className="crosshair-mark crosshair-tr" aria-hidden="true" />
                  <span className="crosshair-mark crosshair-bl" aria-hidden="true" />
                  <span className="crosshair-mark crosshair-br" aria-hidden="true" />

                  {project.mediaType === 'mobile-strip' || project.mediaType === 'figma-strip' ? (
                    <div
                      className="theater-grid-bg border border-[var(--hairline-strong)] p-5 sm:p-7"
                      style={{ backgroundColor: 'var(--theater-bg)' }}
                    >
                      <div className="grid grid-cols-3 gap-3 sm:gap-5">
                        {project.images.map((img, idx) => (
                          <div
                            key={img.src}
                            className={`overflow-hidden border border-[var(--theater-hairline-strong)] bg-[#060412] transition-transform duration-300 group-hover:-translate-y-1 ${
                              idx === 1 ? 'sm:-translate-y-1.5' : ''
                            }`}
                          >
                            <img
                              src={img.src}
                              alt={img.alt}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="overflow-hidden border border-[var(--hairline-strong)] bg-[#0B0920]">
                      <img
                        src={project.images[0].src}
                        alt={project.images[0].alt}
                        loading="lazy"
                        className="aspect-[16/9.5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.018]"
                      />
                    </div>
                  )}
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
