import React from 'react';
import Link from 'next/link';
import { FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi';
import { nav, site } from '@/config/site';

export const socialLinks = [
  { label: 'GitHub', href: site.socials.github, Icon: FiGithub },
  { label: 'LinkedIn', href: site.socials.linkedin, Icon: FiLinkedin },
  { label: 'X / Twitter', href: site.socials.twitter, Icon: FiTwitter },
  { label: 'Email', href: `mailto:${site.email}`, Icon: FiMail },
];

export const SocialIcons = ({ className = '' }: { className?: string }) => (
  <ul className={`flex items-center gap-2 ${className}`}>
    {socialLinks.map(({ label, href, Icon }) => (
      <li key={label}>
        <a
          href={href}
          target={href.startsWith('mailto') ? undefined : '_blank'}
          rel="noopener noreferrer"
          aria-label={label}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-400 transition hover:border-white/25 hover:text-zinc-50"
        >
          <Icon size={16} aria-hidden />
        </a>
      </li>
    ))}
  </ul>
);

const Footer = () => (
  <footer className="border-t border-white/[0.06]">
    <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-display text-zinc-100">{site.name}</p>
        <p className="mt-1 text-sm">
          {site.role} · {site.location}
        </p>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {nav.map((item) => (
          <Link key={item.path} href={item.path} className="hover:text-zinc-50">
            {item.name}
          </Link>
        ))}
        <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-50">
          Résumé
        </a>
      </nav>
      <SocialIcons />
    </div>
    <div className="container-page pb-10 text-xs text-zinc-600">
      © {new Date().getFullYear()} {site.fullName}. Built with Next.js & Tailwind CSS.
    </div>
  </footer>
);

export default Footer;
