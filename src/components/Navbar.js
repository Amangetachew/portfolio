'use client';
import { useState, useEffect } from 'react';
import { Home, User, Briefcase, Code, Star, FolderGit2, Mail, Moon, Sun, GitFork, Link } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { resumeData } from '@/data/resumeData';

const navItems = [
  { id: 'home',       icon: Home,       label: 'Home' },
  { id: 'about',      icon: User,       label: 'About' },
  { id: 'experience', icon: Briefcase,  label: 'Experience' },
  { id: 'skills',     icon: Code,       label: 'Skills' },
  { id: 'projects',   icon: FolderGit2, label: 'Projects' },
  { id: 'expertise',  icon: Star,       label: 'Expertise' },
  { id: 'contact',    icon: Mail,       label: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  const { github, linkedin } = resumeData.personal;

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 3;
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
          setActive(id);
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* ── Top-right bar: social icons + theme toggle ── */}
      <div className="fixed top-4 right-5 z-50 hidden md:flex items-center gap-3">
        {/* Social icons */}
        <a
          href={linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200"
          style={{
            background: 'var(--surface)',
            borderColor: 'var(--card-border)',
            color: 'var(--text-muted)',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          <Link size={15} />
        </a>
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200"
          style={{
            background: 'var(--surface)',
            borderColor: 'var(--card-border)',
            color: 'var(--text-muted)',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          <GitFork size={15} />
        </a>

        {/* divider */}
        <div className="w-px h-5" style={{ background: 'var(--card-border)' }} />

        {/* Theme toggle */}
        <button
          onClick={toggle}
          aria-label="Toggle theme"
          className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 hover:scale-110"
          style={{
            background: isDark ? 'var(--primary-dark)' : 'var(--primary-dark)',
            borderColor: 'var(--primary)',
            color: 'var(--primary)',
          }}
        >
          {isDark ? <Moon size={15} /> : <Sun size={15} />}
        </button>
      </div>

      {/* ── Desktop: left vertical pill nav ── */}
      <aside
        className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-1 border px-2.5 py-5 rounded-2xl backdrop-blur-xl"
        style={{ background: 'var(--nav-bg)', borderColor: 'var(--card-border)' }}
      >
        {navItems.map(({ id, icon: Icon, label }) => {
          const isActive = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-label={label}
              className="relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 group"
              style={isActive ? {
                color: 'var(--primary)',
                background: 'color-mix(in srgb, var(--primary) 10%, transparent)',
                border: '1px solid color-mix(in srgb, var(--primary) 20%, transparent)',
              } : {
                color: 'var(--text-muted)',
              }}
            >
              <Icon size={18} />
              {/* active left bar */}
              {isActive && (
                <span
                  className="absolute left-0 top-1/4 bottom-1/4 w-[3px] rounded-r"
                  style={{ background: 'var(--primary)' }}
                />
              )}
              {/* tooltip */}
              <span
                className="pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md text-xs px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-xl"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--card-border)',
                  color: 'var(--primary)',
                }}
              >
                {label}
              </span>
            </a>
          );
        })}
      </aside>

      {/* ── Mobile: top bar ── */}
      <nav
        className="fixed top-0 inset-x-0 h-14 backdrop-blur-md flex md:hidden items-center justify-between z-50 px-4 border-b"
        style={{ background: 'var(--nav-bg)', borderColor: 'var(--card-border)' }}
      >
        <div className="flex items-center gap-1">
          {navItems.map(({ id, icon: Icon, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-label={label}
              className="p-2 rounded-lg transition-colors"
              style={{ color: active === id ? 'var(--primary)' : 'var(--text-muted)' }}
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
        {/* mobile theme toggle */}
        <button
          onClick={toggle}
          aria-label="Toggle theme"
          className="w-8 h-8 rounded-full flex items-center justify-center border"
          style={{
            background: 'var(--primary-dark)',
            borderColor: 'var(--primary)',
            color: 'var(--primary)',
          }}
        >
          {isDark ? <Moon size={14} /> : <Sun size={14} />}
        </button>
      </nav>
    </>
  );
}
