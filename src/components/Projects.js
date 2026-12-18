'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '@/data/resumeData';
import { ExternalLink, GitFork, Copy, Check } from 'lucide-react';
import Image from 'next/image';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
});

/* Fallback when a project has no dedicated public repo */
const GITHUB_PROFILE = 'https://github.com/Amangetachew';

/* One demo credential — click to copy email + password */
function CredentialRow({ role, email, password }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${email} / ${password}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked — text stays selectable */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      title="Click to copy credentials"
      className="w-full flex items-center gap-2 text-left rounded-md px-2 py-1.5 transition-colors"
      style={{ background: 'color-mix(in srgb, var(--primary) 6%, transparent)' }}
      onMouseEnter={e => e.currentTarget.style.background = 'color-mix(in srgb, var(--primary) 12%, transparent)'}
      onMouseLeave={e => e.currentTarget.style.background = 'color-mix(in srgb, var(--primary) 6%, transparent)'}
    >
      <span
        className="text-[10px] font-semibold uppercase tracking-wide shrink-0 w-[74px]"
        style={{ color: 'var(--text-muted)' }}
      >
        {role}
      </span>
      <span className="text-[11px] font-mono truncate flex-1" style={{ color: 'var(--text-body)' }}>
        {email} / {password}
      </span>
      <span className="shrink-0" style={{ color: 'var(--text-muted)' }}>
        {copied
          ? <Check size={12} style={{ color: 'var(--primary)' }} />
          : <Copy size={12} />}
      </span>
    </button>
  );
}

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

              {/* icon + live badge row */}
              <div className="flex items-start justify-between mb-4">
                <a
                  href={proj.repo || GITHUB_PROFILE}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={proj.repo ? 'View source on GitHub' : 'More projects on GitHub'}
                  title={proj.repo ? 'View source on GitHub' : 'More projects on GitHub'}
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    background: 'color-mix(in srgb, var(--primary) 10%, transparent)',
                    border: '1px solid color-mix(in srgb, var(--primary) 25%, transparent)',
                  }}
                >
                  <GitFork size={16} style={{ color: 'var(--primary)' }} />
                </a>
                {proj.demo?.links?.length > 0 && (
                  <span
                    className="text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-1 rounded-full"
                    style={{
                      color: 'var(--primary)',
                      background: 'color-mix(in srgb, var(--primary) 12%, transparent)',
                      border: '1px solid color-mix(in srgb, var(--primary) 25%, transparent)',
                    }}
                  >
                    ● Live
                  </span>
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

              {/* ── Live demo + credentials ── */}
              {proj.demo && (
                <div className="mb-5 space-y-3">

                  {/* demo links */}
                  {proj.demo.links?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {proj.demo.links.map((link, li) => (
                        <a
                          key={li}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide px-3 py-2 rounded-lg transition-transform duration-200 hover:-translate-y-0.5"
                          style={{
                            color: 'var(--primary)',
                            background: 'color-mix(in srgb, var(--primary) 12%, transparent)',
                            border: '1px solid color-mix(in srgb, var(--primary) 30%, transparent)',
                          }}
                        >
                          {link.label}
                          <ExternalLink size={11} />
                        </a>
                      ))}
                    </div>
                  )}

                  {/* demo credentials */}
                  {proj.demo.accounts?.length > 0 && (
                    <div>
                      <p
                        className="text-[10px] font-bold uppercase tracking-widest mb-1.5"
                        style={{ color: 'var(--primary)' }}
                      >
                        Demo Login · Click to copy
                      </p>
                      <div className="space-y-1">
                        {proj.demo.accounts.map((account, ai) => (
                          <CredentialRow key={ai} {...account} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* note */}
                  {proj.demo.note && (
                    <p
                      className="text-[10px] leading-relaxed italic"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {proj.demo.note}
                    </p>
                  )}
                </div>
              )}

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
