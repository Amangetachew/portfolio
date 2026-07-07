'use client';
import { motion } from 'framer-motion';
import { resumeData } from '@/data/resumeData';
import { CheckCircle2 } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: 'easeOut' },
});

export default function Experience() {
  return (
    <section id="experience" className="py-28 max-w-4xl mx-auto px-6 md:pl-32">
      {/* heading */}
      <motion.div {...fadeUp(0)} className="mb-16 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest inline-block relative pb-4" style={{ color: 'var(--primary)' }}>
          Work Experience
          <span className="absolute bottom-0 left-1/4 right-1/4 h-[3px] rounded" style={{ background: 'var(--primary)' }} />
        </h2>
      </motion.div>

      {/* timeline */}
      <div className="relative pl-8 space-y-12" style={{ borderLeft: '1px solid var(--card-border)' }}>
        {resumeData.experience.map((exp, i) => (
          <motion.div key={i} {...fadeUp(0.1 + i * 0.12)} className="relative group">
            {/* timeline dot */}
            <div
              className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full border-4 shadow-[0_0_10px_2px_rgba(153,255,0,0.25)]"
              style={{ background: 'var(--primary)', borderColor: 'var(--bg)' }}
            />

            {/* card */}
            <div
              className="rounded-2xl p-6 border transition-colors duration-300"
              style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h3 className="text-lg font-bold" style={{ color: 'var(--text-main)' }}>{exp.role}</h3>
                <span className="text-xs font-mono shrink-0" style={{ color: 'var(--primary)' }}>{exp.period}</span>
              </div>
              <p className="text-sm mb-4" style={{ color: 'var(--text-body)' }}>{exp.company}</p>
              <ul className="space-y-2">
                {exp.description.map((point, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--primary)' }} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
