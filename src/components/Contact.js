'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '@/data/resumeData';
import { Mail, Phone, MapPin, GitFork, Link, Send, CheckCircle2 } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: 'easeOut' },
});

export default function Contact() {
  const { email, phone, location, github, linkedin } = resumeData.personal;
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-28 max-w-5xl mx-auto px-6 md:pl-32">
      {/* heading */}
      <motion.div {...fadeUp(0)} className="mb-16 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-widest inline-block relative pb-4" style={{ color: 'var(--primary)' }}>
          Get In Touch
          <span className="absolute bottom-0 left-1/4 right-1/4 h-[3px] rounded" style={{ background: 'var(--primary)' }} />
        </h2>
        <p className="mt-6 text-sm max-w-md mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Open to collaborations, job opportunities, or just a conversation about tech.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* left — contact info */}
        <motion.div {...fadeUp(0.1)} className="space-y-5">
          {[
            { icon: <Mail size={16} />,   label: 'Email',    value: email,    href: `mailto:${email}` },
            { icon: <Phone size={16} />,  label: 'Phone',    value: phone,    href: `tel:${phone}` },
            { icon: <MapPin size={16} />, label: 'Location', value: location },
            { icon: <GitFork size={16} />,label: 'GitHub',   value: 'github.com/Amangetachew', href: github },
            { icon: <Link size={16} />,   label: 'LinkedIn', value: 'linkedin.com/in/amanuel-getachew-06a075457', href: linkedin },
          ].map(({ icon, label, value, href }) => (
            <div key={label} className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                style={{
                  background: 'color-mix(in srgb, var(--primary) 10%, transparent)',
                  borderColor: 'color-mix(in srgb, var(--primary) 20%, transparent)',
                  color: 'var(--primary)',
                }}>
                {icon}
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{label}</p>
                {href ? (
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="text-sm transition-colors"
                    style={{ color: 'var(--text-body)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-body)'}
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-sm" style={{ color: 'var(--text-body)' }}>{value}</p>
                )}
              </div>
            </div>
          ))}
        </motion.div>

        {/* right — form */}
        <motion.form onSubmit={handleSubmit} {...fadeUp(0.18)} className="space-y-4">
          {[
            { name: 'name',  type: 'text',  placeholder: 'Your name' },
            { name: 'email', type: 'email', placeholder: 'your@email.com' },
          ].map(({ name, type, placeholder }) => (
            <input
              key={name}
              name={name}
              type={type}
              required
              placeholder={placeholder}
              value={form[name]}
              onChange={e => setForm(p => ({ ...p, [name]: e.target.value }))}
              className="w-full text-sm rounded-xl px-4 py-3 outline-none transition-colors border"
              style={{
                background: 'var(--card-bg)',
                borderColor: 'var(--card-border)',
                color: 'var(--text-main)',
              }}
            />
          ))}
          <textarea
            name="message"
            required
            rows={4}
            placeholder="What's on your mind?"
            value={form.message}
            onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
            className="w-full text-sm rounded-xl px-4 py-3 outline-none transition-colors resize-none border"
            style={{
              background: 'var(--card-bg)',
              borderColor: 'var(--card-border)',
              color: 'var(--text-main)',
            }}
          />

          {sent && (
            <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--primary)' }}>
              <CheckCircle2 size={15} /> Message sent! I&apos;ll get back to you soon!
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 font-bold text-sm py-3 rounded-xl hover:opacity-90 disabled:opacity-50 transition-opacity shadow-lg"
            style={{ background: 'var(--primary)', color: '#000' }}
          >
            {loading
              ? <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              : <><Send size={14} /> Send Message</>
            }
          </button>
        </motion.form>
      </div>
    </section>
  );
}
