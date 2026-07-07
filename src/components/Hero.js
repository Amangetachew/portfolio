'use client';
import { motion } from 'framer-motion';
import { resumeData } from '@/data/resumeData';
import { ArrowRight, Download } from 'lucide-react';
import Image from 'next/image';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: 'easeOut' },
});

export default function Hero() {
  const { name, title, bio, photo } = resumeData.personal;

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-20 pb-12 px-6 md:pl-32 max-w-7xl mx-auto"
    >
      {/* ── Main body ── */}
      <div className="grid lg:grid-cols-12 gap-10 items-center my-auto w-full">

        {/* Left — circular avatar frame */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative">
            {/* outer glow */}
            <div className="absolute inset-0 radial-glow -z-10 scale-150" />

            {/* spinning dashed ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-[#99ff00]/20 animate-[spin_80s_linear_infinite]" />

            {/* main ring */}
            <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full border-2 border-[#99ff00]/30 avatar-glow overflow-hidden">
              {photo ? (
                /* Profile photo fills the circle */
                <Image
                  src={photo}
                  alt={`${name} profile photo`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 256px, 288px"
                  priority
                />
              ) : (
                /* Fallback: initials */
                <div className="w-full h-full rounded-full bg-[#0a0c10] border border-[#141923] flex items-center justify-center">
                  <div className="text-center px-4">
                    <span className="text-[#99ff00] font-mono text-xs block mb-1">&lt;dev&gt;</span>
                    <span className="text-white text-4xl font-black tracking-widest block">
                      {name.split(' ').map(w => w[0]).join('')}
                    </span>
                    <span className="text-[#94a3b8] text-xs block mt-1">Full Stack</span>
                    <span className="text-[#99ff00] font-mono text-xs block mt-1">&lt;/dev&gt;</span>
                  </div>
                </div>
              )}
            </div>

            {/* available for work pill */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black border border-[#99ff00]/30 px-4 py-1 rounded-full flex items-center gap-2 shadow-xl shadow-black">
              <span className="w-1.5 h-1.5 rounded-full bg-[#99ff00] animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest text-[#94a3b8] font-medium">Available for work</span>
            </div>
          </div>
        </div>

        {/* Right — text content */}
        <div className="lg:col-span-7 space-y-6">

          {/* greeting pill */}
          <motion.div {...fadeUp(0.05)}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1a2e00]/60 border border-[#99ff00]/20 text-[#99ff00] text-xs font-mono">
              👋 Hey, I&apos;m <span className="text-white font-semibold">{name}</span>
            </span>
          </motion.div>

          {/* headline */}
          <motion.h1 {...fadeUp(0.12)} className="text-4xl md:text-6xl font-extrabold text-white leading-none tracking-tight">
            {title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="text-[#99ff00]">{title.split(' ').slice(-1)}</span>
          </motion.h1>

          {/* bio */}
          <motion.p {...fadeUp(0.2)} className="text-[#94a3b8] text-base md:text-lg leading-relaxed max-w-xl font-light">
            {bio}
          </motion.p>

          {/* CTA buttons */}
          <motion.div {...fadeUp(0.28)} className="flex flex-wrap gap-4 pt-1">
            <a
              href="/resume.pdf"
              download="Amanuel-Getachew-Resume.pdf"
              className="inline-flex items-center gap-2 bg-[#99ff00] text-black font-bold px-6 py-3 rounded-full text-sm hover:opacity-90 transition-opacity shadow-lg shadow-[#99ff00]/15"
            >
              <Download size={15} /> Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-[#1a2e00]/40 text-[#99ff00] border border-[#99ff00]/20 font-medium px-6 py-3 rounded-full text-sm hover:bg-[#1a2e00]/70 transition-colors"
            >
              View Projects <ArrowRight size={15} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="flex justify-center">
        <span className="text-[#64748b] text-xs font-mono animate-bounce">↓ scroll</span>
      </div>
    </section>
  );
}
