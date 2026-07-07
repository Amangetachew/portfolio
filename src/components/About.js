'use client';
import { motion } from 'framer-motion';
import { resumeData } from '@/data/resumeData';
import Image from 'next/image';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: 'easeOut' },
});

export default function About() {
  const { aboutBio, location, photoAbout } = resumeData.personal;

  return (
    <section id="about" className="py-28 max-w-5xl mx-auto px-6 md:pl-32">

      {/* ── Heading ── */}
      <motion.div {...fadeUp(0)} className="mb-16 text-center">
        <h2
          className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest inline-block relative pb-4"
          style={{ color: 'var(--primary)' }}
        >
          About Me
          <span
            className="absolute bottom-0 left-1/4 right-1/4 h-[3px] rounded"
            style={{ background: 'var(--primary)' }}
          />
        </h2>
      </motion.div>

      {/* ── Main grid: bio + photo ── */}
      <div className="grid md:grid-cols-2 gap-8 items-start mb-8">

        {/* Left — bio card */}
        <motion.div
          {...fadeUp(0.1)}
          className="relative rounded-2xl p-8 border transition-colors duration-300"
          style={{
            background: 'var(--card-bg)',
            borderColor: 'var(--card-border)',
          }}
        >
          {/* giant quote mark */}
          <span
            className="absolute top-3 left-5 text-7xl font-serif leading-none select-none pointer-events-none"
            style={{ color: 'color-mix(in srgb, var(--primary) 15%, transparent)' }}
          >
            "
          </span>
          <p
            className="leading-relaxed text-base pl-3 relative z-10 font-light"
            style={{ color: 'var(--text-body)' }}
          >
            {aboutBio.split('\n\n').map((para, i) => (
              <span key={i} className="block mb-4 last:mb-0">{para}</span>
            ))}
          </p>
          <div
            className="mt-6 pt-5 border-t flex items-center gap-2 text-sm"
            style={{ borderColor: 'var(--card-border)' }}
          >
            <span className="text-xs">📍</span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{location}</span>
          </div>
        </motion.div>

        {/* Right — photo */}
        <motion.div
          {...fadeUp(0.18)}
          className="flex flex-col items-center gap-5"
        >
          {/* Photo frame */}
          <div
            className="relative w-full max-w-[300px] aspect-[3/4] rounded-2xl overflow-hidden border-2 shadow-2xl"
            style={{ borderColor: 'var(--card-border)' }}
          >
            {photoAbout ? (
              <Image
                src={photoAbout}
                alt="Profile photo"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 80vw, 300px"
              />
            ) : (
              /* Placeholder when no photo is set */
              <div
                className="w-full h-full flex flex-col items-center justify-center gap-3"
                style={{ background: 'var(--surface)' }}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center border-2"
                  style={{
                    background: 'color-mix(in srgb, var(--primary) 8%, transparent)',
                    borderColor: 'color-mix(in srgb, var(--primary) 25%, transparent)',
                  }}
                >
                  <span className="text-3xl">�</span>
                </div>
                <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  your photo here
                </p>
                <p className="text-[10px] text-center px-4" style={{ color: 'var(--text-muted)' }}>
                  Set <code className="font-mono" style={{ color: 'var(--primary)' }}>photo</code> in{' '}
                  <code className="font-mono" style={{ color: 'var(--primary)' }}>resumeData.js</code>
                </p>
              </div>
            )}

            {/* subtle overlay gradient at bottom */}
            <div
              className="absolute bottom-0 inset-x-0 h-16 pointer-events-none"
              style={{
                background: 'linear-gradient(to top, var(--card-bg), transparent)',
              }}
            />
          </div>
        </motion.div>
      </div>

    </section>
  );
}
