import { StaticImageData } from 'next/image';
import tpay from '@/assets/images/tpay.png';
import thr from '@/assets/images/thr.png';
import soccerwiz from '@/assets/images/soccerwiz.png';
import bleeprs from '@/assets/images/bleeprs.png';
import signature_banking from '@/assets/images/signature_banking.png';
import codessy from '@/assets/images/codessy.png';
import bleeprs_admin from '@/assets/images/bleeprs_admin.png';
import taxtechLogo from '@/assets/images/taxtech.png';
import signatureLogo from '@/assets/images/signature.png';
import eslLogo from '@/assets/images/esl.jpeg';
import esoftLogo from '@/assets/images/esoft.jpeg';

/* -------------------------------------------------------------------------- */
/*                                  Projects                                  */
/* -------------------------------------------------------------------------- */

export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  link?: string;
  image?: StaticImageData;
  stack: string[];
  featured?: boolean;
  role?: string;
  company?: string;
  year?: string;
  highlights?: string[];
};

export const projects: Project[] = [
  {
    slug: 'tpay',
    name: 'TPay',
    category: 'Fintech · Web & Mobile',
    tagline: 'One dashboard for invoicing, expenses, payroll, taxes and vendor payments.',
    description:
      'TPay is a financial operations platform for corporates, individuals and government. Businesses use it to run NRS-licensed invoicing, expenses, payroll, tax and vendor payments from one unified dashboard on the web, or on the go with the iOS and Android app, with strict compliance requirements built in.',
    link: 'https://tpay.com.ng/',
    image: tpay,
    stack: ['Next.js', 'React', 'React Native', 'TypeScript'],
    featured: true,
    role: 'Lead Frontend Developer',
    company: 'Taxaide Technologies',
    year: '2024 – Present',
    highlights: [
      'Architected the frontend as modular React and Next.js applications built for high-volume enterprise clients and strict compliance requirements.',
      'Designed and maintain the shared, reusable component library behind Taxaide products, cutting code duplication across engineering teams by 35%.',
      'Built the TPay mobile app in React Native, bringing the core financial workflows to iOS and Android.',
      'Drove performance optimisation and CI workflows that improved loading speed and Core Web Vitals.',
      'Partnered with product managers, designers and backend engineers to turn business requirements into production-ready features.',
    ],
  },
  {
    slug: 'thr',
    name: 'THR (T-Suite HR)',
    category: 'HR-tech · Web & Mobile',
    tagline: 'HR, payroll and payments in one place, with Nigerian tax compliance built in.',
    description:
      'THR lets businesses hire, manage and pay their people. It calculates PAYE on the new Nigeria Tax Act bands, remits pension and pays salaries the moment they are approved. Modules span personnel, recruitment, attendance, leave, payroll and expenses, on the web and in a React Native mobile app.',
    link: 'https://hr.tsuite.ng/',
    image: thr,
    stack: ['Next.js', 'React', 'React Native', 'TypeScript'],
    featured: true,
    role: 'Lead Frontend Developer',
    company: 'Taxaide Technologies',
    year: '2024 – Present',
    highlights: [
      'Led frontend development of a multi-module HR suite covering personnel, recruitment, attendance, leave, payroll and expense management.',
      'Built on the shared component library, keeping a large, data-heavy dashboard consistent and fast to extend.',
      'Built the THR mobile app in React Native so employees and managers can handle HR tasks from their phones.',
      'Set engineering standards, ran code reviews and mentored developers to keep code quality and TypeScript coverage high.',
    ],
  },
  {
    slug: 'signature-bank',
    name: 'Signature Bank',
    category: 'Banking · Platform migration',
    tagline: 'Led the frontend migration of a commercial bank’s platform from Framer to Next.js.',
    description:
      'Signature Bank, launched in 2022, combines traditional banking values with modern digital products for individuals and businesses. I led the frontend that introduces its personal, private, business and institutional banking offerings.',
    link: 'https://www.signaturebankng.com/',
    image: signature_banking,
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    featured: true,
    role: 'Lead Frontend Developer',
    company: 'Signature Bank',
    year: '2023 – 2024',
    highlights: [
      'Spearheaded the complete frontend migration from Framer to Next.js, significantly improving SEO, scalability and page responsiveness.',
      'Built a unified, accessible UI component system in TypeScript that sped up feature development for cross-functional teams.',
      'Worked with executive stakeholders and product leads to deliver business-critical banking features ahead of launch schedules.',
      'Implemented strict frontend security practices to protect user sessions and financial transactions during API integrations.',
    ],
  },
  {
    slug: 'bleeprs-admin',
    name: 'Bleeprs',
    category: 'SaaS · Messaging platform',
    tagline: 'Business messaging platform for scalable, multi-channel customer engagement.',
    description:
      'Bleeprs helps growing businesses run customer care, conversational commerce and transactional messaging across channels. I built the customer dashboard where teams manage their messaging workflows in real time.',
    link: 'https://app.bleeprs.com/',
    image: bleeprs_admin,
    stack: ['Next.js', 'TypeScript', 'WebSockets', 'REST APIs'],
    featured: true,
    highlights: [
      'Built the authenticated customer dashboard in Next.js and TypeScript.',
      'Integrated WebSockets and REST APIs to power real-time, multi-channel communication workflows.',
    ],
  },
  {
    slug: 'crystal-garden-estate',
    name: 'Crystal Garden Estate',
    category: 'PropTech · Full stack',
    tagline: 'Property investment and land-ownership tracking with transparent documentation.',
    description:
      'A platform for property investment and land ownership tracking. It supports transparent land documentation, payment workflows and investor management.',
    stack: ['React', 'Redux', 'Node.js', 'PostgreSQL'],
  },
  {
    slug: 'bleeprs',
    name: 'Bleeprs Website',
    category: 'SaaS · Marketing site',
    tagline: 'Marketing site for the Bleeprs messaging platform.',
    description:
      'The public site that explains the Bleeprs product and drives sign-ups to the customer dashboard.',
    link: 'https://bleeprs.com/',
    image: bleeprs,
    stack: ['Vite', 'JavaScript', 'CSS3'],
  },
  {
    slug: 'codessy',
    name: 'Codessy',
    category: 'Technology · Web',
    tagline: 'Website for a group driving digital transformation across Africa.',
    description:
      'Codessy is a technology group focused on digital transformation and building a technologically empowered future for Africa. I built its company website.',
    link: 'https://codessy.io/',
    image: codessy,
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    slug: 'soccerwiz',
    name: 'Soccerwiz',
    category: 'Consumer · Web app',
    tagline: 'Football trivia that rewards fans for what they know.',
    description:
      'A trivia app that lets football enthusiasts earn rewards for their passion and knowledge of the sport.',
    link: 'https://soccerwiz-frontend.vercel.app/',
    image: soccerwiz,
    stack: ['React', 'JavaScript', 'Chakra UI'],
  },
];

/* -------------------------------------------------------------------------- */
/*                                 Experience                                 */
/* -------------------------------------------------------------------------- */

export type Job = {
  company: string;
  role: string;
  start: string;
  end: string;
  location: string;
  summary: string;
  highlights: string[];
  projects?: string[]; // project slugs
  logo?: StaticImageData;
  logoFit?: 'cover' | 'contain';
};

export const experience: Job[] = [
  {
    company: 'Taxaide Technologies',
    logo: taxtechLogo,
    logoFit: 'contain',
    role: 'Lead Frontend Developer',
    start: 'Jan 2024',
    end: 'Present',
    location: 'Lagos, Nigeria',
    summary:
      'Lead frontend engineering for payroll, tax and HR SaaS platforms serving high-volume enterprise clients with strict compliance requirements.',
    highlights: [
      'Architect modular React and Next.js web apps, and React Native mobile apps, for payroll, tax and HR products, including TPay and THR.',
      'Designed and maintain standardised, reusable component libraries that reduced code duplication across engineering teams by 35%.',
      'Establish engineering standards, run code reviews and mentor developers to ensure high code quality and strict TypeScript coverage.',
      'Partner with product managers, UI/UX designers and backend engineers to turn business requirements into production-ready features.',
      'Drive CI and performance optimisation workflows, improving loading speed and Core Web Vitals.',
    ],
    projects: ['tpay', 'thr'],
  },
  {
    company: 'Signature Bank',
    logo: signatureLogo,
    logoFit: 'contain',
    role: 'Lead Frontend Developer',
    start: 'Jun 2023',
    end: 'Feb 2024',
    location: 'Lagos, Nigeria',
    summary: 'Led the frontend of a commercial bank’s digital platform through a full framework migration.',
    highlights: [
      'Spearheaded the complete frontend migration of the core banking platform from Framer to Next.js, significantly improving SEO, scalability and responsiveness.',
      'Built a unified, accessible UI component system in TypeScript, streamlining feature development for cross-functional teams.',
      'Delivered business-critical banking features ahead of launch schedules alongside executive stakeholders and product leads.',
      'Implemented strict frontend security practices to safeguard user sessions and financial transactions during API integrations.',
    ],
    projects: ['signature-bank'],
  },
  {
    company: 'Esettlement Limited',
    logo: eslLogo,
    logoFit: 'cover',
    role: 'Software Developer',
    start: 'Mar 2022',
    end: 'May 2023',
    location: 'Lagos, Nigeria',
    summary: 'Built frontends for merchant payment processing platforms and digital wallet systems.',
    highlights: [
      'Developed responsive React applications for merchant payment processing and digital wallets.',
      'Integrated complex RESTful financial APIs, handling real-time transaction states, error boundaries and data visualisation dashboards.',
      'Contributed to sprint planning, effort estimation and feature delivery in an Agile/Scrum team.',
    ],
  },
  {
    company: 'Esoft Responses',
    logo: esoftLogo,
    logoFit: 'cover',
    role: 'Software Developer',
    start: 'Apr 2021',
    end: 'Mar 2022',
    location: 'Lagos, Nigeria',
    summary: 'Built and maintained a full-featured church management platform.',
    highlights: [
      'Delivered multi-tier event scheduling, online donations and media content distribution.',
      'Optimised cross-browser compatibility and responsiveness across mobile and desktop devices.',
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                                   Skills                                   */
/* -------------------------------------------------------------------------- */

export const skills: { group: string; items: string[] }[] = [
  { group: 'Frontend architecture', items: ['React', 'Next.js (App & Pages)', 'TypeScript', 'React Native'] },
  { group: 'State & data', items: ['Redux Toolkit', 'TanStack Query', 'REST APIs', 'WebSockets'] },
  { group: 'Testing & tooling', items: ['Jest', 'React Testing Library', 'Git', 'GitHub', 'Bitbucket', 'CI/CD'] },
  { group: 'Backend & databases', items: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'SQL'] },
  { group: 'Standards & web metrics', items: ['Design systems', 'Core Web Vitals', 'Accessibility (WCAG 2.1)'] },
  { group: 'Engineering leadership', items: ['Agile / Scrum', 'Code reviews', 'Architecture', 'Technical mentorship'] },
];

/* -------------------------------------------------------------------------- */
/*                          Education & certification                         */
/* -------------------------------------------------------------------------- */

export const education = [
  {
    title: 'Graduate Diploma, Mechatronic Engineering',
    org: 'Federal Polytechnic Nekede',
    year: '2016',
    note: 'Foundations in embedded systems, hardware–software integration and control systems.',
  },
];

export const certifications = [
  { title: 'JavaScript Algorithms and Data Structures', org: 'freeCodeCamp' },
  { title: 'Modern React & TypeScript Architecture', org: 'Advanced industry best practices' },
];

/* -------------------------------------------------------------------------- */
/*                                  Writing                                   */
/* -------------------------------------------------------------------------- */

export type Article = {
  title: string;
  date: string; // ISO yyyy-mm-dd
  readTime: string;
  platform: string;
  url: string;
};

export const articles: Article[] = [
  {
    title: 'Generating and using an SSH key to fix GitHub “Permission denied (publickey)” on Windows',
    date: '2023-02-12',
    readTime: '5 min read',
    platform: 'Medium',
    url: 'https://medium.com/@chrisfidel.international/generating-and-use-of-ssh-key-for-github-permission-denied-public-key-for-window-users-c19690d04ff0',
  },
];
