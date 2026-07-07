'use client';
import { motion } from 'framer-motion';
import { resumeData } from '@/data/resumeData';

const categoryLabel = {
  languages:  'Languages',
  frameworks: 'Frameworks & Libraries',
  databases:  'Databases',
  tools:      'Tools & Practices',
};

const categoryAccent = {
  languages:  'border-l-[#99ff00]',
  frameworks: 'border-l-violet-500',
  databases:  'border-l-sky-500',
  tools:      'border-l-amber-400',
};

const tagColor = {
  languages:  'bg-[#99ff00]/5 text-[#99ff00] border-[#99ff00]/20',
  frameworks: 'bg-violet-500/5 text-violet-300 border-violet-500/20',
  databases:  'bg-sky-500/5 text-sky-300 border-sky-500/20',
  tools:      'bg-amber-400/5 text-amber-300 border-amber-400/20',
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
});

export default function Skills() {
  return (
    <section id="skills" className="py-28 max-w-5xl mx-auto px-6 md:pl-32">
      {/* heading */}
      <motion.div {...fadeUp(0)} className="mb-16 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest inline-block relative pb-4" style={{ color: 'var(--primary)' }}>
          Skills Matrix
          <span className="absolute bottom-0 left-1/4 right-1/4 h-[3px] rounded" style={{ background: 'var(--primary)' }} />
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-5">
        {Object.entries(resumeData.skills).map(([cat, list], i) => (
          <motion.div
            key={cat}
            {...fadeUp(0.08 + i * 0.08)}
            className={`border border-l-2 ${categoryAccent[cat] ?? 'border-l-[#99ff00]'} rounded-xl p-6 transition-all duration-300`}
            style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
          >
            <h3 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--text-body)' }}>
              {categoryLabel[cat] ?? cat}
            </h3>
            <div className="flex flex-wrap gap-2">
              {list.map((skill) => (
                <span
                  key={skill}
                  className={`px-3 py-1 rounded-md text-xs font-medium border ${tagColor[cat] ?? 'bg-[#99ff00]/5 text-[#99ff00] border-[#99ff00]/20'}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
