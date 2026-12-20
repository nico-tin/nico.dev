// Everything on the page that is a fact about Nico lives here. Nothing is filled in unless it is verified.
export const profile = {
  name: 'Nicolas Andrei Cervantes',
  short: 'Nico',
  degree: 'BS Information Technology',
  school: 'Polytechnic University of the Philippines, Manila',
  github: 'https://github.com/nico-tin',
  // Not supplied yet. The contact section shows these only when they are set.
  email: 'nicolasandreiccervantes@gmail.com',
  linkedin: '',
  // Not supplied yet. Shown in contact only when set (a link to a PDF in /public, or a URL).
  resume: '',
};

export type Project = {
  slug: string;
  format: string;
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  role: string;
  stack: string[];
  live?: string;
  repo?: string;
  repoNote?: string;
  demo?: { email: string; password: string };
  highlight?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'saintlinkz',
    format: 'Solo build, 2026',
    highlight: true,
    name: 'SAINTLINKZ',
    tagline: 'A charm-bracelet shop where customers design the bracelet themselves, photos included.',
    problem:
      'A custom bracelet order has to name every charm, its position and its price before the shop can make it.',
    solution:
      'A bracelet builder where customers add charms, turn their own photos into photo charms and see the whole bracelet before ordering. It generates a short code the customer sends with the order form, and restores a design from a code. Pre-made designs, a full-bracelet picture to copy or save, size guide, care guide, order steps, FAQ and shop policies. An owner-only page manages the pre-made designs. Photo uploads sit behind a Turnstile bot check.',
    role: 'I own the repository: 87 commits, February to December 2026. The December commits were made with Claude Code.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Pages', 'Pages Functions', 'Workers KV', 'Turnstile'],
    live: 'https://saintlinkz.pages.dev/',
    repo: 'https://github.com/nico-tin/SAINTLINKZ',
  },
  {
    slug: 'nobelaya',
    format: 'Group project, 2026',
    name: 'Nobelaya',
    tagline: 'A peer-to-peer online bookstore for brand-new and preloved books.',
    problem:
      'Readers and independent sellers in the Philippines needed one place to trade new and secondhand books.',
    solution:
      'A catalog filtered by genre, price and condition. One account can buy and, once an admin approves it, sell. Cart, wishlist, simulated checkout, seller orders and inventory, reviews, and Book Hunting requests that sellers answer with offers. Admins manage users, listings and genres.',
    role:
      'A group project (Group 8) built with classmates. I own the repository and run its development with Claude Code. Of its 320 commits, 245 are Claude Code’s and 8 are a teammate’s (About page, cart, seller reviews, mobile polish). My 66 are the initial setup, the handoff docs and merging 63 pull requests. Checkout is simulated; no real payments.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Supabase (PostgreSQL, Auth, Storage, Row Level Security)', 'Vercel'],
    live: 'https://nobelaya.vercel.app',
    repoNote: 'Repository is private',
  },
  {
    slug: 'iskohanap',
    format: 'Own repository, 2026',
    name: 'IskoHanap',
    tagline: 'A campus lost-and-found with a claims desk behind it.',
    problem:
      'A campus needs one place where found items and lost reports can be matched, and where an owner can claim what is theirs.',
    solution:
      'Students and staff sign in, browse found items by category and location, report what they lost, and claim an item. A staff panel handles found items, lost reports, claims, categories, locations and users. The repository and project are called IskoHanap; the deployed site brands itself IskoBalik.',
    role: 'I own the repository and ran the build with Claude Code, December 5 to 9, 2026. All 45 commits are Claude Code’s.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase (PostgreSQL, Auth, Storage, Row Level Security)', 'Vercel'],
    live: 'https://isko-hanap.vercel.app',
    repoNote: 'Repository is private. The demo account below is read-only.',
    demo: { email: 'johndoe@gmail.com', password: '12345678' },
  },
];

export const skills = [
  { group: 'Languages', items: [
    ['HTML, CSS, JavaScript', 'Nobelaya, SAINTLINKZ'],
    ['TypeScript', 'IskoHanap'],
    ['SQL', 'Nobelaya, IskoHanap'],
    ['Solidity', 'Core Global Gaming Hackathon'],
  ]},
  { group: 'Frontend', items: [
    ['Next.js and React', 'IskoHanap'],
    ['Tailwind CSS', 'IskoHanap'],
  ]},
  { group: 'Databases', items: [
    ['PostgreSQL with Row Level Security', 'Nobelaya, IskoHanap'],
    ['Workers KV (photo storage with expiry)', 'SAINTLINKZ'],
  ]},
  { group: 'Backend and data', items: [
    ['Supabase Auth and Storage', 'Nobelaya, IskoHanap'],
    ['Node.js serverless function', 'Nobelaya'],
    ['Cloudflare Pages Functions and Turnstile', 'SAINTLINKZ'],
  ]},
  { group: 'Smart contracts', items: [
    ['Hardhat and OpenZeppelin ERC-20', 'Core Global Gaming Hackathon'],
  ]},
  { group: 'Tools and platforms', items: [
    ['Git and GitHub', 'all three'],
    ['Vercel', 'Nobelaya, IskoHanap'],
    ['Cloudflare Pages', 'SAINTLINKZ'],
    ['Claude Code', 'Nobelaya, IskoHanap, SAINTLINKZ'],
  ]},
  { group: 'Other', items: [
    ['Helpdesk support', 'Work immersion, Imus Institute'],
    ['Teamwork and handoffs on a shared repository', 'Nobelaya, hackathon'],
  ]},
] as const;

export const journey = [
  { label: 'Studying', title: 'BS Information Technology', place: 'Polytechnic University of the Philippines, Manila', note: 'Where the three projects started: each one was a way to apply what the courses teach to a real need.' },
  { label: 'Work immersion', title: 'IT Helpdesk Support Trainee', place: 'Imus Institute' },
  { label: 'Hackathon, 2025', title: 'Core Global Gaming Hackathon', place: 'Team DePinoyX: ERC-20 token and ColorGame contracts', note: 'Wrote Solidity contracts with Hardhat and OpenZeppelin as part of a team.' },
  { label: 'Hackathon, 2025', title: 'Pantropi-code 2025', place: 'PUP The Programmers’ Guild' },
];
