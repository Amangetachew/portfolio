'use client';
import { motion } from 'framer-motion';
import { resumeData } from '@/data/resumeData';
import { Server, Monitor, Database, ShieldCheck, Cable, BrainCircuit } from 'lucide-react';

const icons = {
  'Backend Development':       Server,
  'Frontend Development':      Monitor,
  'Database Design':           Database,
  'Authentication & Security': ShieldCheck,
  'REST API Integration':      Cable,
  'AI-Assisted Systems':       BrainCircuit,
};

const accents = [
  { bar: 'bg-[#99ff00]',    tag: 'bg-[#99ff00]/10 text-[#99ff00] border-[#99ff00]/20' },
  { bar: 'bg-violet-500',   tag: 'bg-violet-500/10 text-violet-300 border-violet-500/20' },
  { bar: 'bg-sky-500',      tag: 'bg-sky-500/10 text-sky-300 border-sky-500/20' },
  { bar: 'bg-amber-400',    tag: 'bg-amber-400/10 text-amber-300 border-amber-400/20' },
  { bar: 'bg-rose-500',     tag: 'bg-rose-500/10 text-rose-300 border-rose-500/20' },
  { bar: 'bg-emerald-400',  tag: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
});

export default function Expertise() {
  const { subtitle, cards } = resumeData.expertise;

  return (
    <section id="expertise" className="py-28 max-w-6xl mx-auto px-6 md:pl-32">

      {/* ── Heading ── */}
      <motion.div {...fadeUp(0)} className="mb-6 text-center">
        <h2
          className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest inline-block relative pb-4"
          style={{ color: 'var(--primary)' }}
        >
          My Expertise
          <span
            className="absolute bottom-0 left-1/4 right-1/4 h-[3px] rounded"
            style={{ background: 'var(--primary)' }}
          />
        </h2>
      </motion.div>

      {/* subtitle */}
      <motion.p
        {...fadeUp(0.08)}
        className="text-center text-sm max-w-xl mx-auto mb-14 leading-relaxed"
        style={{ color: 'var(--text-muted)' }}
      >
        {subtitle}
      </motion.p>

      {/* ── Cards grid ── */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card, i) => {
          const Icon = icons[card.title] ?? Server;
          const accent = accents[i % accents.length];

          return (
            <motion.div
              key={card.title}
              {...fadeUp(0.1 + i * 0.07)}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative flex flex-col gap-4 rounded-2xl p-6 border transition-all duration-300 overflow-hidden"
              style={{
                background: 'var(--card-bg)',
                borderColor: 'var(--card-border)',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'color-mix(in srgb, var(--primary) 25%, transparent)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--card-border)'}
            >
              {/* top accent bar */}
              <div className={`absolute top-0 left-0 right-0 h-[3px] ${accent.bar} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              {/* icon */}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center border ${accent.tag} shrink-0`}
              >
                <Icon size={22} />
              </div>

              {/* title */}
              <h3
                className="text-base font-bold leading-snug"
                style={{ color: 'var(--text-main)' }}
              >
                {card.title}
              </h3>

              {/* description */}
              <p
                className="text-sm leading-relaxed flex-1"
                style={{ color: 'var(--text-muted)' }}
              >
                {card.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
