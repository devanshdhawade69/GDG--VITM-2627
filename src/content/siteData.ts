export interface TeamMember {
  name: string;
  role: string;
  dithered: string;
  color: string;
  category?: 'Leadership' | 'Technical' | 'Design & Media' | 'Operations & Outreach';
  linkedin?: string;
  github?: string;
}

export interface EventData {
  id: string;
  title: string;
  date: string;
  type: string;
  desc: string;
  status: 'COMPLETED' | 'ACTIVE' | 'UPCOMING';
  image?: string;
  link?: string;
  location?: string;
}

export interface GalleryItem {
  id: number;
  src: string;
  title: string;
  tag: string;
  orientation: 'vertical' | 'horizontal';
  caption?: string;
}

export interface FAQItem {
  q: string;
  a: string;
  category?: string;
}

export const siteConfig = {
  name: 'Google Developer Group',
  shortName: 'GDG VITM',
  chapter: 'Vidyalankar Institute of Technology, Mumbai',
  tagline: 'Build. Ship. Inspire.',
  mission: 'Fostering an ecosystem of engineering excellence and product innovation at VIT Mumbai by transforming audacious ideas into technological impact.',
  announcement: {
    badge: 'NEW TENURE 2026-27',
    text: 'Building the next frontier with Lines & Waves architecture.',
    href: '/events',
  },
  socials: [
    { name: 'Instagram', handle: '@gdg_vit', href: 'https://www.instagram.com/gdg_vit' },
    { name: 'LinkedIn', handle: 'Google Developer Groups VIT Mumbai', href: 'https://www.linkedin.com/company/google-developer-groups-vit-mumbai/' },
    { name: 'X / Twitter', handle: '@gdgvit', href: 'https://x.com/gdgvit' },
    { name: 'GitHub', handle: 'GDGVITM', href: 'https://github.com/GDGVITM' },
  ],
  navLinks: [
    { name: 'About', href: '/' },
    { name: 'Events', href: '/events' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Spectrum', href: '/spectrum' },
  ],
  spectrumExternalUrl: 'https://spectrum26.gdgvitm.tech/',
  partners: [
    { name: 'Google', tier: 'Global Tech Lead' },
    { name: 'Google Developer Groups', tier: 'Global Network' },
    { name: 'VIT Mumbai', tier: 'Host Institution' },
    { name: 'GDSC', tier: 'Student Community' },
    { name: 'DevFest', tier: 'Flagship Summit' },
  ],
  stats: [
    { value: '1,500+', label: 'Community Developers' },
    { value: '25+', label: 'Workshops & Hackathons' },
    { value: '100%', label: 'Hands-on Open Source' },
    { value: '4.9/5', label: 'Attendee Rating' },
  ],
  pillars: [
    {
      code: '01',
      title: 'Build',
      tagline: 'From Spec to Production',
      desc: 'Hands-on technical deep-dives into modern web, agentic AI, cloud architectures, and open source ecosystems.',
      gradient: 'from-blue-500/20 via-cyan-500/10 to-transparent',
      accent: '#4285F4',
    },
    {
      code: '02',
      title: 'Connect',
      tagline: 'High-Density Developer Network',
      desc: 'Pair-program, collaborate on real-world projects, and connect directly with Google Developer Experts and alumni leaders.',
      gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
      accent: '#34A853',
    },
    {
      code: '03',
      title: 'Grow',
      tagline: 'Accelerate Your Engineering Career',
      desc: 'Bridge academic theory with industry requirements through Google Summer of Code guidance, hackathons, and fellowship tracks.',
      gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
      accent: '#FBBC04',
    },
  ],
};

export const teamMembers: TeamMember[] = [
  { name: 'Devdatta Talele', role: 'Organizer Head', dithered: '/team/dithered/devdatta.png', color: '/team/color/Organizer.png', category: 'Leadership' },
  { name: 'Zubiya Quadri', role: 'Associate Lead', dithered: '/team/dithered/zubiya.png', color: '/team/color/Co.png', category: 'Leadership' },
  { name: 'Aman Singh', role: 'Open Source Lead', dithered: '/team/dithered/aman.png', color: '/team/color/OSS.png', category: 'Technical' },
  { name: 'Tanishq Chavan', role: 'Technical Lead', dithered: '/team/dithered/tanishq.png', color: '/team/color/TECH.png', category: 'Technical' },
  { name: 'Apurv Deshmukh', role: 'Technical Lead', dithered: '/team/dithered/apurv.png', color: '/team/color/Tech (2).png', category: 'Technical' },
  { name: 'Ronak Boddu', role: 'Design Lead', dithered: '/team/dithered/ronak.png', color: '/team/color/Design.png', category: 'Design & Media' },
  { name: 'Tanmay Gore', role: 'UI/UX Lead', dithered: '/team/dithered/tanmay.png', color: '/team/color/UI.png', category: 'Design & Media' },
  { name: 'Sarthak Bongane', role: 'Media Lead', dithered: '/team/dithered/sarthak.png', color: '/team/color/MEDIA.png', category: 'Design & Media' },
  { name: 'Ketan Patil', role: 'Media Lead', dithered: '/team/dithered/ketan.png', color: '/team/color/Media (2).png', category: 'Design & Media' },
  { name: 'Srilakshmi K', role: 'Documentation Lead', dithered: '/team/dithered/srilakshmi.png', color: '/team/color/DOCX.png', category: 'Operations & Outreach' },
  { name: 'Pearl Rathod', role: 'Management Lead', dithered: '/team/dithered/pearl.png', color: '/team/color/EVENT.png', category: 'Operations & Outreach' },
  { name: 'Ishwari Pandit', role: 'Management Lead', dithered: '/team/dithered/ishwari.png', color: '/team/color/Event (2).png', category: 'Operations & Outreach' },
  { name: 'Om Nikam', role: 'Finance Lead', dithered: '/team/dithered/om.png', color: '/team/color/FNS.png', category: 'Operations & Outreach' },
  { name: 'Swayam Ballal', role: 'Outreach Lead', dithered: '/team/dithered/swayam.png', color: '/team/color/OUTREACH.png', category: 'Operations & Outreach' },
  { name: 'Jitesh Gaikwad', role: 'Outreach Lead', dithered: '/team/color/Outreach (2).png', color: '/team/color/Outreach (2).png', category: 'Operations & Outreach' },
];

export const eventsData: EventData[] = [
  {
    id: '01',
    title: 'WINTER OF CODE 5.0',
    date: 'DEC 15',
    type: 'OPEN SOURCE',
    desc: 'Intensive open source contribution sprint with mentored tracks, pull request sprints, and real production merges.',
    status: 'COMPLETED',
    image: '/events/WOC_1.jpeg',
    location: 'Hybrid • Discord & Campus',
  },
  {
    id: '02',
    title: 'TECHSPRINT',
    date: 'JAN 28',
    type: 'HACKATHON',
    desc: 'The definitive 24-hour on-campus hackathon challenging teams to build high-impact technical prototypes.',
    status: 'COMPLETED',
    image: '/events/Tech_Sprint_2.jpeg',
    location: 'VIT Mumbai Central Labs',
  },
  {
    id: '03',
    title: 'GSOC STRATEGY',
    date: 'FEB 06',
    type: 'GUIDANCE',
    desc: 'Insider roadmap and proposal architecture session for Google Summer of Code aspirants with previous contributors.',
    status: 'COMPLETED',
    image: '/events/GSOC_3.jpeg',
    location: 'Auditorium A • VIT Mumbai',
  },
  {
    id: '04',
    title: 'AGENTIC AI REVOLUTION',
    date: 'FEB 12-13',
    type: 'WORKSHOP',
    desc: 'Building autonomous developer tools, MCP agents, and multimodal reasoning pipelines with Gemini models.',
    status: 'COMPLETED',
    image: '/events/AI_5.jpeg',
    location: 'Computer Engineering Block',
  },
  {
    id: '05',
    title: 'BREAK THE LOOP',
    date: 'MARCH 06',
    type: 'CODING CHALLENGE',
    desc: 'Celebrated women-in-tech competitive programming and systems challenge empowering female engineering leaders.',
    status: 'COMPLETED',
    image: '/events/Women_6.jpeg',
    location: 'Online • HackerRank + VIT Lab',
  },
  {
    id: '06',
    title: 'SPECTRUM 2026',
    date: 'APR 01-04',
    type: 'FLAGSHIP TECHFEST',
    desc: 'Four days of intense technical tournaments, keynote sessions, robotic showcases, and developer exhibits.',
    status: 'UPCOMING',
    image: '/events/spectrum.jpeg',
    link: 'https://spectrum26.gdgvitm.tech/',
    location: 'Campus Wide • VIT Mumbai',
  },
];

export const galleryItems: GalleryItem[] = [
  { id: 1, src: '/gallery/IMG_8592.JPG', title: 'Lead Guidance', tag: 'Break The Loop', orientation: 'vertical', caption: 'Senior leads reviewing project submissions during the live round.' },
  { id: 2, src: '/gallery/IMG_8630.JPG', title: "Winner's Felicitation", tag: 'Break The Loop', orientation: 'horizontal', caption: 'Awarding the championship teams with cash prizes and developer credits.' },
  { id: 3, src: '/gallery/IMG_8626.JPG', title: 'Deep Ideation', tag: 'Break The Loop', orientation: 'vertical', caption: 'Participants collaborating over architecture diagrams and system logic.' },
  { id: 4, src: '/gallery/DSC_0133.jpg', title: 'Honoring Founders', tag: 'AI Workshop', orientation: 'horizontal', caption: 'Felicitation of keynote guest speakers and industry researchers.' },
  { id: 5, src: '/gallery/Screen.png', title: 'Interactive QA', tag: 'AI Workshop', orientation: 'vertical', caption: 'Live demonstration of generative agent pipelines on stage.' },
  { id: 6, src: '/gallery/IMG_6718.jpg', title: 'Agents in the Making', tag: 'AI Workshop', orientation: 'horizontal', caption: 'Hands-on coding session debugging custom function calling models.' },
  { id: 7, src: '/gallery/IMG_9350.JPG', title: 'Audience Queries', tag: 'GSOC Guidance', orientation: 'vertical', caption: 'Engaging Q&A discussing open source proposals and reviewer expectations.' },
  { id: 8, src: '/gallery/IMG_9380.JPG', title: 'The Launchpad', tag: 'GSOC Guidance', orientation: 'horizontal', caption: 'Kickoff presentation setting milestones for prospective contributors.' },
  { id: 9, src: '/gallery/IMG_9337.JPG', title: 'Collaborative Discussion', tag: 'GSOC Guidance', orientation: 'horizontal', caption: 'Post-talk mentoring circles with students across all academic years.' },
];

export const faqsData: FAQItem[] = [
  {
    q: 'What is Google Developer Groups (GDG) VIT Mumbai and who can participate?',
    a: 'GDG VIT Mumbai is an official student-led university chapter supported by Google Developers at Vidyalankar Institute of Technology, Mumbai. Any student enthusiastic about software engineering, design, AI, cloud computing, or tech innovation is welcome to join, regardless of branch, degree, or current year of study.',
    category: 'Community',
  },
  {
    q: 'How can I become an official member of the GDG VITM Core or Extended Team?',
    a: "We open recruitment drives at the beginning of academic cycles and post announcements across our official channels. You can also click 'Join Us' on this site to register your interest; candidates undergo a project review and interactive discussion focusing on curiosity, craftsmanship, and problem-solving.",
    category: 'Membership',
  },
  {
    q: 'What formats of events and workshops does GDG VITM organize?',
    a: 'We host 24-hour hackathons, DevFests, hands-on developer code labs on Google technologies (Android, Flutter, Firebase, Google Cloud, Gemini API), algorithmic coding tournaments, open source contribution drives (Winter of Code), and tech talk sessions with industry mentors.',
    category: 'Events',
  },
  {
    q: 'Do I need prior advanced programming experience to attend GDG events?',
    a: 'No! Our events are structured with multi-tier pathways: beginner tracks with step-by-step guidance, intermediate build-alongs, and advanced hackathons. Passion to learn is the only prerequisite.',
    category: 'Events',
  },
  {
    q: 'How can corporate partners or developer communities collaborate with GDG VITM?',
    a: 'We actively partner with companies for technical sponsorships, hackathon problem statements, developer tooling evangelism, and hiring pipelines. Reach out via email or connect with our Leadership team on LinkedIn.',
    category: 'Partnership',
  },
];
