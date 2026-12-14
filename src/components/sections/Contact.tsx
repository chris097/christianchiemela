import React, { useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import Reveal from '@/components/Reveal';
import { SocialIcons } from '@/components/Footer/Footer';
import { site } from '@/config/site';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section aria-labelledby="contact-title" className="container-page py-24 md:py-32">
      <Reveal className="card relative overflow-hidden px-6 py-14 text-center md:px-16 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[100px]"
        />
        <p className="eyebrow relative">Contact</p>
        <h2 id="contact-title" className="relative mx-auto mt-4 max-w-3xl text-4xl font-medium tracking-tight md:text-6xl">
          Let&apos;s build something people rely on.
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg leading-relaxed">
          I&apos;m {site.availability.toLowerCase()}. If you&apos;re hiring for frontend or mobile, I&apos;d love to hear about it.
        </p>
        <div className="relative mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={`mailto:${site.email}`} className="btn-primary h-12 px-6">
            Email me <FiArrowUpRight aria-hidden />
          </a>
          <button type="button" onClick={copy} className="btn-ghost h-12 px-6" aria-live="polite">
            {copied ? <FiCheck aria-hidden className="text-accent" /> : <FiCopy aria-hidden />}
            {copied ? 'Copied to clipboard' : site.email}
          </button>
        </div>
        <SocialIcons className="relative mt-10 justify-center" />
      </Reveal>
    </section>
  );
};

export default Contact;
