import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import { nav, site } from '@/config/site';

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, events } = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on navigation and on Escape; lock scroll while it is open.
  useEffect(() => {
    const close = () => setOpen(false);
    events.on('routeChangeStart', close);
    return () => events.off('routeChangeStart', close);
  }, [events]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (path: string) =>
    pathname === path || (path === '/portfolio' && pathname.startsWith('/projects'));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-white/[0.06] bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name}, home`}>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 font-display text-sm font-semibold text-zinc-50 transition group-hover:border-accent group-hover:text-accent">
            CC
          </span>
          <span className="hidden font-display text-base font-medium text-zinc-100 sm:block">{site.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              aria-current={isActive(item.path) ? 'page' : undefined}
              className={`rounded-full px-4 py-2 text-sm transition ${
                isActive(item.path) ? 'bg-white/[0.07] text-zinc-50' : 'text-zinc-400 hover:text-zinc-50'
              }`}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex h-9 items-center gap-1 rounded-full bg-zinc-50 px-4 text-sm font-medium text-zinc-900 transition hover:bg-accent"
          >
            Résumé <FiArrowUpRight aria-hidden />
          </a>
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-100 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="container-page flex h-[calc(100dvh-4rem)] flex-col justify-between pb-10 pt-6 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {[{ name: 'Home', path: '/' }, ...nav].map((item, i) => (
              <li key={item.path} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
                <Link
                  href={item.path}
                  aria-current={pathname === item.path ? 'page' : undefined}
                  className={`block py-2 font-display text-4xl ${
                    pathname === item.path ? 'text-zinc-50' : 'text-zinc-500'
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Download résumé
            </a>
            <a href={`mailto:${site.email}`} className="btn-ghost">
              {site.email}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
