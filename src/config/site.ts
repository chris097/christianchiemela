// Single source of truth for personal details used across the site.
// Update these values instead of hunting through components.

export const site = {
  name: 'Christian Chiemela',
  fullName: 'Christian Chiemela',
  role: 'Senior Frontend Engineer',
  specialty: 'React & Next.js Specialist',
  headline:
    'I architect high-performance React and Next.js platforms for fintech, banking, HR-tech and enterprise SaaS.',
  description:
    'Christian Chiemela is a Senior / Lead Frontend Engineer with 5+ years of experience architecting high-performance fintech, banking, HR-tech and enterprise SaaS platforms with React, Next.js and TypeScript. Based in Lagos, Nigeria, and open to relocation and visa sponsorship.',
  location: 'Lagos, Nigeria',
  timezone: 'WAT (UTC+1)',
  availability: 'Open to relocation & visa sponsorship',
  email: 'chrisfidel.international@gmail.com',
  resumeUrl: '/christian-chiemela-resume.pdf',
  // Set NEXT_PUBLIC_SITE_URL in your hosting provider to your real domain.
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://christianchiemela.vercel.app').replace(/\/$/, ''),
  ogImage: '/me.jpeg',
  socials: {
    github: 'https://github.com/chris097',
    linkedin: 'https://www.linkedin.com/in/chris097/',
    twitter: 'https://twitter.com/chris_chiemela',
    medium: 'https://medium.com/@chrisfidel.international',
  },
  careerStart: 2021,
} as const;

export const nav = [
  { name: 'Work', path: '/portfolio' },
  { name: 'About', path: '/about' },
  { name: 'Writing', path: '/blog' },
] as const;
