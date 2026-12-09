// Single source of truth for everything personal on the site.
// Edit this file to update content; components stay untouched.

export const profile = {
  name: 'Sulochana Pokhrel',
  title: 'Software Developer',
  headline: 'Software developer building thoughtful web and mobile applications.',
  intro:
    "I'm a Computer Engineering student in Nepal. I like turning ideas into useful software: the interface first, then the systems that make it work.",
  github: 'https://github.com/sulochana-tech',
  githubUser: 'sulochana-tech',
  linkedin: 'https://www.linkedin.com/in/sulochana-pokhrel-72701b347',
  // Set in .env (see .env.example). Never hard-code a guessed address here.
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
  // Optional form backend, e.g. https://formspree.io/f/xxxxxxxx
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
};

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const about = {
  paragraphs: [
    "I'm studying Computer Engineering at Lumbini Engineering College, affiliated with Pokhara University. What started as curiosity about how an interface turns into a working product has become the thing I most want to do for a living.",
    'I work mostly on the frontend with React, and I am growing into full-stack work with Node.js, Express and MongoDB. I also build mobile apps with Flutter, and I care about UI and UX because a feature nobody can find is a feature that does not exist.',
    'Outside coursework I take part in the local tech community: organising and competing in hackathons, helping run Code for Change Rupandehi, and volunteering at WordCamp Nepal.',
  ],
  facts: [
    { label: 'Based in', value: 'Nepal' },
    { label: 'Studying', value: 'B.E. Computer Engineering, Lumbini Engineering College' },
    { label: 'Interested in', value: 'Frontend, full-stack, mobile apps, UI/UX' },
  ],
};

// `icon` keys map to simple-icons in components/TechIcon.jsx
export const skillGroups = [
  {
    group: 'Frontend',
    items: [
      { name: 'HTML', icon: 'html5' },
      { name: 'CSS', icon: 'css' },
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Vite', icon: 'vite' },
    ],
  },
  {
    group: 'Backend and data',
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express', icon: 'express' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Supabase', icon: 'supabase' },
    ],
  },
  {
    group: 'Mobile',
    items: [{ name: 'Flutter', icon: 'flutter' }],
  },
  {
    group: 'Languages',
    items: [
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Dart', icon: 'dart' },
      { name: 'C++', icon: 'cpp' },
      { name: 'C', icon: 'c' },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'WordPress', icon: 'wordpress' },
    ],
  },
];

/*
  Projects. Only verified facts from the GitHub repositories are used.

  live:    the deployed URL. Leave null until the app is actually deployed;
           the site then shows "Not deployed yet" instead of a fake link.
  image:   path to a screenshot in /public/projects (e.g. '/projects/tradeflow.png').
           Leave null to show the typographic preview instead.
  extra:   additional genuine links (slides, demo video...).
*/
export const projects = [
  {
    slug: 'tradeflow',
    name: 'TradeFlow',
    summary:
      'A global trade platform that connects buyers and sellers: marketplace, order tracking, real-time chat, escrow wallet, shipping tracker and an AI trade assistant.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'TanStack Query'],
    repo: 'https://github.com/sulochana-tech/TradeFlow-app',
    live: null,
    image: null,
    extra: [],
  },
  {
    slug: 'sanket',
    name: 'Sanket',
    summary:
      'A progressive web app for reporting civic problems. Citizens file issues with photos and location; administrators track budgets, timelines and analytics. Built by Team CodeOrbitX at CodeFest 2025, where I worked on the frontend.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Leaflet', 'Recharts', 'i18next'],
    repo: 'https://github.com/sulochana-tech/TeamCodeOrbitX',
    live: null,
    image: null,
    extra: [
      { label: 'Slides', href: 'https://www.canva.com/design/DAG5QKm85xA/5BiWu2bSbC-JSU7VHmF7-A/edit' },
      { label: 'Demo video', href: 'https://drive.google.com/file/d/1dSckmA7L9jk7Mi8yuiNkYuucIlfMpUNy/view' },
    ],
  },
  {
    slug: 'restaurant-system',
    name: 'Restaurant Management System',
    summary:
      'A terminal application for running a restaurant: menus, table bookings, orders, inventory, billing and sales reports, with separate roles for admins, cashiers and waiters.',
    stack: ['Dart', 'JSON storage', 'CSV reports'],
    repo: 'https://github.com/sulochana-tech/Restaurent-Management-System',
    live: null,
    liveNote: 'Command-line app, no hosted version',
    image: null,
    extra: [],
  },
  {
    slug: 'calculator',
    name: 'Calculator',
    summary: 'A browser calculator built with plain HTML, CSS and JavaScript.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/sulochana-tech/CODESOFT_CALCULATOR',
    live: 'https://sulochana-tech.github.io/CODESOFT_CALCULATOR/',
    image: null,
    extra: [],
  },
];

export const experience = [
  {
    period: '2026 to present',
    role: 'Software Developer',
    org: 'Modulifyr Enterprise',
    kind: 'Remote, part-time contract',
    detail: 'Building web applications on a TypeScript stack with a remote team.',
  },
  {
    period: '2027',
    role: 'Volunteer',
    org: 'WordCamp Nepal',
    kind: 'Community',
    detail: 'Selected to volunteer at WordCamp Nepal 2027, having attended the 2026 edition.',
  },
  {
    period: '2025 to 2026',
    role: 'Vice Treasurer',
    org: 'Code for Change Rupandehi',
    kind: 'Community',
    detail:
      'Part of the student-led team behind the chapter. Wrote the post-event report for CodeFest 2026 Provincial Phase 2.',
  },
  {
    period: '2025',
    role: 'Organiser and participant',
    org: 'CodeFest Rupandehi',
    kind: 'Hackathon',
    detail: 'Helped organise the event and competed with Team CodeOrbitX, building Sanket.',
  },
  {
    period: 'Internship',
    role: 'Intern',
    org: 'SMAIT Technology',
    kind: 'Internship',
    detail: 'Hands-on software development experience as an intern.',
  },
];
