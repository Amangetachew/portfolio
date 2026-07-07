'use client';
import { motion } from 'framer-motion';
import { resumeData } from '@/data/resumeData';
import { ExternalLink, GitFork } from 'lucide-react';
import Image from 'next/image';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
});

export default function Projects() {
  return (
    <section id="projects" className="py-28 max-w-6xl mx-auto px-6 md:pl-32">

      {/* heading */}
      <motion.div {...fadeUp(0)} className="mb-16 text-center">
        <h2
          className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest inline-block relative pb-4"
          style={{ color: 'var(--primary)' }}
        >
          Featured Projects
          <span
            className="absolute bottom-0 left-1/4 right-1/4 h-[3px] rounded"
            style={{ background: 'var(--primary)' }}
          />
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {resumeData.projects.map((proj, i) => (
          <motion.div
            key={i}
            {...fadeUp(0.08 + i * 0.08)}
            whileHover={{ y: -5 }}
            className="group rounded-2xl overflow-hidden flex flex-col border transition-all duration-300 hover:shadow-xl"
            style={{
              background: 'var(--card-bg)',
              borderColor: 'var(--card-border)',
              boxShadow: 'none',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'color-mix(in srgb, var(--primary) 30%, transparent)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--card-border)'}
          >
            {/* ── Project image ── */}
            {proj.image && (
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* subtle dark overlay so text is readable if needed */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            )}

            {/* ── Card body ── */}
            <div className="flex flex-col flex-1 p-6">

              {/* icon + link row */}
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'color-mix(in srgb, var(--primary) 10%, transparent)' }}
                >
                  <GitFork size={16} style={{ color: 'var(--primary)' }} />
                </div>
                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View project"
                    className="transition-colors"
                    style={{ color: 'var(--text-muted)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                  >
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>

              {/* title */}
              <h3
                className="text-base font-bold mb-2 group-hover:transition-colors duration-200"
                style={{ color: 'var(--text-main)' }}
              >
                {proj.title}
              </h3>

              {/* description */}
              <p
                className="text-sm leading-relaxed flex-1 mb-5"
                style={{ color: 'var(--text-muted)' }}
              >
                {proj.description}
              </p>

              {/* tech stack footer */}
              <div
                className="pt-4 border-t"
                style={{ borderColor: 'var(--card-border)' }}
              >
                <p
                  className="text-[10px] font-mono leading-relaxed tracking-tight"
                  style={{ color: 'color-mix(in srgb, var(--primary) 70%, transparent)' }}
                >
                  {proj.tech}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
