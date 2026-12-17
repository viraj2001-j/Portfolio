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
  year?: string;
  status?: string;
  category: string;
  video: string;
  image?: string;
  demoUrl?: string;
  sourceUrl?: string;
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
    slug: 'laundry-management',
    title: 'Laundry Management System',
    kind: 'Multi-company laundry operations platform',
    short: 'A centralized platform for managing laundry customers, orders, teams, stock, payments and deliveries across companies and branches.',
    long: 'A comprehensive, multi-company laundry management platform designed to streamline daily laundry operations, from order processing to final delivery. The system provides centralized management of customers, orders, employees, inventory, payments, and delivery operations through role-based dashboards. It enables businesses to manage multiple branches and operational activities efficiently while improving workflow coordination and service management.',
    features: ['Multi-company and branch management', 'Role-based dashboards', 'Customer and order management', 'Employee and inventory operations', 'Payments and delivery coordination'],
    tech: ['Next.js', 'Prisma', 'TypeScript', 'Cloudflare', 'Supabase'],
    category: 'Full-stack',
    video: '',
    image: '/Images/londary.png',
  },
  {
    slug: 'retail-inventory',
    title: 'Retail & Inventory Management System',
    kind: 'Retail and inventory operations platform',
    short: 'A mobile shop management system for sales, stock, suppliers, purchases and business operations.',
    long: 'A complete retail management solution developed for mobile phone shops to simplify sales, inventory, and business operations. The system provides tools for managing smartphones, accessories, suppliers, stock movements, purchases, and sales transactions. It also supports IMEI and serial number tracking, warranty management, and Goods Received Note (GRN) processing, helping businesses maintain accurate inventory records and streamline retail operations.',
    features: ['Smartphone and accessory inventory', 'Supplier, purchase and sales management', 'Stock movement tracking', 'IMEI and serial number tracking', 'Warranty and Goods Received Note (GRN) processing'],
    tech: [],
    category: 'Full-stack',
    video: '',
    image: '/Images/phone.png',
  },
  {
    slug: 'online-rental-marketplace',
    title: 'Online Rental Marketplace',
    kind: 'Multi-category rental marketplace',
    short: 'A unified place to publish and discover rentals for properties, vehicles and equipment.',
    long: 'A modern online rental marketplace designed to connect property owners, vehicle providers, equipment suppliers, and customers through a unified platform. Users can explore rental opportunities across multiple categories, publish listings, manage rental availability, and discover suitable items through search and filtering functionalities. The platform aims to simplify the rental process by providing an accessible digital marketplace for both renters and property or asset owners.',
    features: ['Property, vehicle and equipment categories', 'Publish and manage rental listings', 'Manage rental availability', 'Search and filter rental opportunities', 'Connect renters with owners and suppliers'],
    tech: [],
    category: 'Marketplace',
    video: '',
    image: '/Images/rent.png',
  },
  {
    slug: 'randhika-driving-school',
    title: 'Driving School Management System',
    kind: 'Driving school administration platform for Randhika Learners',
    short: 'A centralized dashboard for organizing learner applications, exam progress, student records and payments.',
    long: 'Developed a Next.js management system for Randhika Learners to bring key driving school administration into one place. The dashboard helps staff review student applications, maintain learner records, monitor written and driving exam progress, manage payments and handle exam rescheduling.',
    features: ['Student application and record management', 'Written and driving exam tracking', 'Payment status and balance overview', 'Exam rescheduling management', 'Dashboard summaries for learner progress'],
    tech: ['Next.js'],
    category: 'Full-stack',
    video: '',
    image: '/Images/driving.png',
  },
  {
    slug: 'hardware-daily-management',
    title: 'Daily Product & Money Management System',
    kind: 'Hardware shop desktop management system',
    short: 'A C# desktop tool for tracking daily product stock, sales, expenses and shop finances, with Excel support.',
    long: 'Built a desktop management system for a hardware shop to keep daily product and money records organized. The system brings product inventory, sales, expenses and daily financial summaries together, with Excel import and export support for working with shop records.',
    features: ['Daily product and inventory records', 'Sales and expense tracking', 'Daily income and profit summaries', 'Excel import and export'],
    tech: ['C#', 'Microsoft Excel'],
    category: 'Desktop',
    video: '',
    image: '/Images/hardware-daily-management.png',
  },
];

// Seconds each project gets in the scroll-scrubbed reel (public/media/video/reel.*, 23s, 0.5s fades).
export const REEL_SECONDS = 23;
export const REEL_STARTS = [0, 4.5, 9, 13.5, 18, 23, 27.5, 32, 36.5, 41];
export const PROJECT_SCROLL_SECONDS = 45.5;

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
      { name: 'Cloudflare R2', level: 'Comfortable', note: 'Object storage for files and project assets.' },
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
    detail: 'Software engineering, data structures, algorithms and web development. This is where I built the projects featured above.',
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

export const toolNames = skillGroups.slice(0, 3).flatMap(g => g.skills.map(skill => skill.name));
