export const person = {
  name: 'Viraj Weerathunga',
  first: 'Viraj',
  email: 'mviraj975@gmail.com',
  phone: '+94 782630902',
  phoneHref: 'tel:+94782630902',
  whatsapp: 'https://wa.me/94782630902',
  location: 'Aththanapitiya, Kohilegadara',
  github: 'https://github.com/viraj2001-j',
  resume: '/Images/resume.pdf',
  site: 'https://mviraj.vercel.app',
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#core-skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#get-in-touch' },
];

export const about = [
  "I'm a motivated full-stack development student who loves building clean, modern, and user-friendly web experiences.",
  "My journey in tech is still growing, and I'm continuously learning through projects, challenges, and real-world practice.",
  'I enjoy exploring new concepts, understanding how things work, and improving a little more every day.',
].join(' ');

export type Project = {
  slug: string;
  title: string;
  kind: string;
  short: string;
  long: string;
  features: string[];
  tech: string[];
  year: string;
  status: string;
  category: string;
  video?: string;
  images?: string[];
  url?: string;
};

export const projects: Project[] = [
  {
    slug: 'lexceylone',
    title: 'LexCeylone',
    kind: 'AI-powered legal assistant',
    short: 'A web-based legal guidance system that makes Sri Lankan legal information easy to find and understand.',
    long: 'Developed a user-friendly legal assistant platform that makes Sri Lankan legal information accessible and easy to understand. Features categorized legal topics, intelligent search, and AI-powered guidance for the general public. Focused on intuitive design and usability.',
    features: ['Categorized legal topics', 'AI-driven intelligent search', 'User-friendly interface', 'Accessible legal guidance for the general public'],
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL with Firebase', 'AI integration'],
    year: '2025',
    status: 'Completed',
    category: 'Web',
    video: 'lexceylone',
  },
  {
    slug: 'fitzone',
    title: 'FitZone Fitness Center',
    kind: 'Gym service management',
    short: 'A gym management site covering memberships, class schedules and trainer profiles.',
    long: 'Built a complete gym service management system with secure authentication for admin and staff. Allows users to register online, check schedules, access trainer profiles, submit inquiries, and search services efficiently. Focused on seamless management and user experience.',
    features: ['Membership and schedule management', 'Trainer profile access', 'Online registration and inquiries', 'Search functionality', 'Admin and staff authentication'],
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    year: '2025',
    status: 'Completed',
    category: 'Web',
    video: 'fitzone',
  },
  {
    slug: 'promptgallery',
    title: 'PromptGallery',
    kind: 'AI prompt and image generator',
    short: 'A full-stack app where people generate AI images, browse prompts and copy the ones they like.',
    long: 'Developed a full-stack platform allowing users to generate AI images and explore a gallery of prompts. Users can copy prompts for personal use or generate new prompts with AI assistance. Integrated AI support for both image and prompt generation, providing a seamless creative experience. Built with Next.js, MySQL, and Prisma, with a focus on performance, usability, and modern UI design.',
    features: ['AI-powered image generation', 'AI-assisted prompt generation', 'Prompt gallery with copy button', 'Full-stack integration using MySQL and Prisma'],
    tech: ['Next.js', 'MySQL', 'Prisma', 'OpenAI API', 'Tailwind CSS'],
    year: '2025',
    status: 'Completed',
    category: 'Full-stack',
    video: 'promptgallery',
  },
  {
    slug: 'luxevista',
    title: 'LuxeVista Resort',
    kind: 'Hotel booking Android app',
    short: 'A native Android app for browsing rooms, booking services and managing reservations.',
    long: 'Developed a native Android app for LuxeVista Resort, allowing guests to browse rooms, book services, manage reservations, and explore nearby attractions. Features secure authentication and personalized profiles to enhance guest experience and convenience.',
    features: ['Room browsing and booking', 'Service and reservation management', 'Nearby attraction information', 'Personalized user profiles', 'Secure authentication'],
    tech: ['Java', 'Android Studio', 'SQLite'],
    year: '2025',
    status: 'Completed',
    category: 'Mobile',
    video: 'luxevista',
  },
  {
    slug: 'gadgethub',
    title: 'The Gadget Hub',
    kind: 'Quotation and ordering system',
    short: 'A service-oriented system that automates quotation requests and orders across multiple distributors.',
    long: 'Created a multi-distributor ordering and quotation system using the .NET framework. Customer orders automatically trigger quotation requests to three different distributors, streamlining ordering workflows and improving efficiency. Built with a focus on reliability and automation.',
    features: ['Automated quotation requests', 'Multi-distributor order handling', 'Secure and reliable workflow', 'Efficient order processing'],
    tech: ['.NET', 'C#', 'SQL Server', 'Service-oriented architecture'],
    year: '2025',
    status: 'Completed',
    category: 'Web',
    video: 'gadgethub',
  },
  {
    slug: 'prathibha-lanka-voyages',
    title: 'Prathibha Lanka Voyages',
    kind: 'Travel & tourism platform',
    short: "A modern travel and tourism platform showcasing Sri Lanka's destinations, experiences, and customized tour packages.",
    long: "A modern travel and tourism platform designed to showcase Sri Lanka's destinations, travel experiences, and customized tour packages. The platform allows visitors to explore travel categories, discover curated tour packages, read customer reviews, and connect with the travel service provider to plan personalized journeys.",
    features: [
      'Tour package and destination showcasing',
      'Travel category management',
      'Customer reviews and testimonials',
      'Trip planning and inquiry options',
      'Responsive user interface',
    ],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Responsive UI'],
    year: '2026',
    status: 'Completed',
    category: 'Web',
    images: ['/media/projects/prathibha-lanka.webp'],
    url: 'https://prathiba-lanka.vercel.app/',
  },
  {
    slug: 'driving-school-management',
    title: 'Driving School Management System',
    kind: 'Operations & admin platform',
    short: 'A centralized management solution for student records, instructors, lesson schedules, exams, and vehicles.',
    long: 'A comprehensive management solution developed to simplify and organize the daily operations of a driving school. The system helps administrators manage student information, instructor records, driving lesson schedules, examination arrangements, and vehicle details through a centralized platform.',
    features: [
      'Student registration and profile management',
      'Driving instructor management',
      'Lesson scheduling and examination tracking',
      'Vehicle records and assignment management',
      'Student progress monitoring',
      'Administrative dashboard and reporting',
    ],
    tech: ['Next.js', 'React', 'Dashboard Analytics', 'Role-based Access'],
    year: '2026',
    status: 'Completed',
    category: 'Full-stack',
    images: ['/media/projects/driving-school.webp'],
    url: 'https://randhika-driving-school.vercel.app/',
  },
  {
    slug: 'laundry-clothing-care',
    title: 'Laundry & Clothing Care System',
    kind: 'Digital laundry service & hub',
    short: 'A digital laundry platform with a customer-facing interface and super-admin hub for orders and daily operations.',
    long: 'A digital laundry service platform designed to simplify the process of managing clothing cleaning services and customer orders. It provides a convenient interface for customers to access laundry services and supports the business in organizing service requests and managing its daily operations.',
    features: [
      'Laundry service presentation and selection',
      'Customer-facing mobile interface',
      'Order and service request handling',
      'Digital service management',
      'Mobile-friendly user experience',
    ],
    tech: ['Next.js', 'React', 'Operations Dashboard', 'Responsive UI'],
    year: '2026',
    status: 'Completed',
    category: 'Full-stack',
    images: ['/media/projects/wash-well-admin.webp', '/media/projects/wash-well-web.webp'],
    url: 'https://wash-well-v2.vercel.app/c/mob',
  },
  {
    slug: 'mobile-phone-shop',
    title: 'Mobile Phone Shop & E-Commerce',
    kind: 'Retail POS, ERP & storefront',
    short: 'A mobile retail platform combining an executive POS/ERP command center with an online shopping experience.',
    long: 'A modern mobile phone retail platform developed to showcase and promote smartphones, accessories, and technology products. The system provides customers with an online shopping experience where they can explore products, compare available options, discover promotional offers, and access additional services such as mobile repairs and trade-ins.',
    features: [
      'Smartphone and accessory catalog',
      'Product categories and brand filtering',
      'Product promotions and flash deals',
      'Product information and pricing display',
      'Customer shopping experience',
    ],
    tech: ['Next.js', 'React', 'POS & ERP', 'Inventory Management'],
    year: '2026',
    status: 'Completed',
    category: 'Full-stack',
    images: ['/media/projects/mobile-hub.webp'],
    url: 'https://mob-phone-shop-management-system.vercel.app/',
  },
  {
    slug: 'online-rental-marketplace',
    title: 'Online Rental & Service Marketplace',
    kind: 'Multi-vendor rental platform',
    short: 'A centralized marketplace connecting people looking to rent products and equipment with owners across Sri Lanka.',
    long: 'A full-featured online marketplace designed to connect people looking to rent products and equipment with owners and professional service providers across Sri Lanka. The platform allows users to discover rental listings, explore different categories, advertise their own products or services, and connect with potential customers through a centralized digital marketplace.',
    features: [
      'Rental and service listing management',
      'Multiple categories including vehicles, property, electronics, and machinery',
      'Advanced listing discovery and search',
      'User accounts and listing management',
      'Featured advertisements and VIP store functionality',
      'Service provider discovery',
      'Responsive and mobile-friendly interface',
    ],
    tech: ['Next.js', 'React', 'Marketplace', 'Search & Discovery'],
    year: '2026',
    status: 'Completed',
    category: 'Full-stack',
    images: ['/media/projects/rent-lk-admin.webp', '/media/projects/rent-lk-web.webp'],
    url: 'https://rent-lk.vercel.app/',
  },
];

// Seconds each project gets in the scroll-scrubbed reel (public/media/video/reel.*, 23s, 0.5s fades).
export const REEL_SECONDS = 23;
export const REEL_STARTS = [0, 4.5, 9, 13.5, 18];

export type Level = 'Confident' | 'Comfortable' | 'Learning';
export type Skill = { name: string; level: Level; note: string };

export const skillGroups: { title: string; blurb: string; skills: Skill[] }[] = [
  {
    title: 'Front end',
    blurb: 'What people see and touch.',
    skills: [
      { name: 'HTML5', level: 'Confident', note: 'Structured, semantic pages with accessibility in mind.' },
      { name: 'Tailwind CSS', level: 'Comfortable', note: 'Fast interface work with utility classes.' },
      { name: 'React', level: 'Comfortable', note: 'Components, hooks and state for dynamic apps.' },
      { name: 'Next.js', level: 'Comfortable', note: 'Server rendering and full-stack React apps.' },
      { name: 'JavaScript', level: 'Learning', note: 'Modern ES6+ for interactive pages.' },
      { name: 'TypeScript', level: 'Learning', note: 'Typed JavaScript for safer code.' },
    ],
  },
  {
    title: 'Back end and data',
    blurb: 'What runs behind the screen.',
    skills: [
      { name: 'MySQL', level: 'Confident', note: 'Designing and querying relational databases.' },
      { name: 'Java', level: 'Comfortable', note: 'Object-oriented apps, including Android.' },
      { name: 'Node.js', level: 'Learning', note: 'Server-side apps and REST APIs.' },
      { name: 'C#', level: 'Learning', note: 'Applications on the .NET platform.' },
      { name: 'Express.js', level: 'Learning', note: 'Web servers and middleware.' },
      { name: 'PostgreSQL', level: 'Learning', note: 'Relational design and more complex queries.' },
    ],
  },
  {
    title: 'Tools',
    blurb: 'What I work in every day.',
    skills: [
      { name: 'Visual Studio Code', level: 'Confident', note: 'Writing and debugging across languages.' },
      { name: 'Git and GitHub', level: 'Confident', note: 'Version control and collaboration.' },
      { name: 'Android Studio', level: 'Comfortable', note: 'Building native Android apps.' },
      { name: 'Visual Studio', level: 'Comfortable', note: 'Building and debugging .NET projects.' },
      { name: 'Postman', level: 'Comfortable', note: 'Testing and documenting APIs.' },
    ],
  },
  {
    title: 'Working style',
    blurb: 'How I approach a project.',
    skills: [
      { name: 'Problem solving', level: 'Confident', note: 'Breaking a hard problem into small, testable steps.' },
      { name: 'Communication', level: 'Confident', note: 'Clear documentation and teamwork.' },
      { name: 'Project management', level: 'Confident', note: 'Planning sprints and keeping to deadlines.' },
    ],
  },
];

export const education = [
  {
    year: '2023',
    title: 'Higher Diploma in Computing and Software Engineering',
    place: 'ICBT Campus, Kurunegala',
    detail: 'Software engineering, data structures, algorithms and web development. This is where the five projects above were built.',
    results: [] as string[],
  },
  {
    year: '2021',
    title: 'G.C.E. Advanced Level, Mathematics',
    place: 'Dutugemunu Central College, Kurunegala',
    detail: 'Combined Mathematics, Physics and Chemistry.',
    results: ['Combined Mathematics S', 'Physics S', 'Chemistry W'],
  },
  {
    year: '2017',
    title: 'G.C.E. Ordinary Level',
    place: 'Dutugemunu Central College, Kurunegala',
    detail: 'Passed in nine subjects.',
    results: ['1 A', '5 B', '3 C'],
  },
];

export const toolCount = skillGroups.slice(0, 3).reduce((n, g) => n + g.skills.length, 0);
