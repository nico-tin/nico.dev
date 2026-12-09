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
};

export const projects: Project[] = [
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
      'Group project (Group 8). I own the repository and run its development, working with Claude Code. Checkout is simulated; no real payments.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Supabase (PostgreSQL, Auth, Storage, Row Level Security)', 'Vercel'],
    live: 'https://nobelaya.vercel.app',
    repoNote: 'Repository is private',
  },
  {
    slug: 'saintlinkz',
    format: 'Solo build, 2026',
    name: 'SAINTLINKZ',
    tagline: 'A charm-bracelet shop where customers design the bracelet themselves.',
    problem:
      'A custom bracelet order has to name every charm, its position and its price before the shop can make it.',
    solution:
      'A bracelet builder over the full charm catalogue with live totals and stock counts. It generates a bracelet code the customer sends with the order form, and restores a design from a code. Also a size chart, care guide, order steps, FAQ and shop policies.',
    role: 'I wrote the site: 31 commits, February to March 2026.',
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    live: 'https://nico-tin.github.io/SAINTLINKZ/',
    repo: 'https://github.com/nico-tin/SAINTLINKZ',
  },
  {
    slug: 'iskohanap',
    format: 'Own repository, 2026',
    name: 'IskoHanap',
    tagline: 'A campus lost-and-found with a claims desk behind it.',
    problem:
      'A campus needs one place where found items and lost reports can be matched, and where an owner can claim what is theirs.',
    solution:
      'Students and staff sign in, browse found items by category and location, report what they lost, and claim an item. A staff panel handles found items, lost reports, claims, categories, locations and users. The live site shows the name IskoBalik.',
    role: 'I own the repository and built it with Claude Code, in December 2026.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase (PostgreSQL, Auth, Storage, Row Level Security)', 'Vercel'],
    live: 'https://isko-hanap.vercel.app',
    repoNote: 'Repository is private. Use the demo account in the frame to look around.',
    demo: { email: 'johndoe@gmail.com', password: '12345678' },
  },
  {
    slug: 'depinoyx',
    format: 'Hackathon team, 2025',
    name: 'DePinoyX',
    tagline: 'The Filipino color game, rebuilt on-chain for a gaming hackathon.',
    problem:
      'The classic Filipino color game, moved onto a blockchain so bets, payouts and transactions are on-chain.',
    solution:
      'Players bet DPX tokens on colors. A token contract and a color-game contract handle the bets, and a web front end connects to a wallet. This was a team entry to the Core Global Gaming Hackathon.',
    role:
      'Team project in Ayen Mejorada’s repository, not mine. My commits there are the DPX ERC-20 token contract with its deploy script, and the first ColorGame smart contract (February to March 2025).',
    stack: ['Solidity', 'Hardhat', 'OpenZeppelin ERC-20', 'JavaScript'],
    repo: 'https://github.com/AyenMejorada/DePinoyX',
    repoNote: 'No live deployment. The image is the static prototype page kept in the repository.',
  },
];

export const skills = [
  { group: 'Languages', items: [
    ['HTML, CSS, JavaScript', 'Nobelaya, SAINTLINKZ'],
    ['TypeScript', 'IskoHanap'],
    ['SQL', 'Nobelaya, IskoHanap'],
    ['Solidity', 'DePinoyX'],
  ]},
  { group: 'Frontend', items: [
    ['Next.js and React', 'IskoHanap'],
    ['Tailwind CSS', 'IskoHanap'],
  ]},
  { group: 'Backend and data', items: [
    ['Supabase: PostgreSQL, Auth, Storage, Row Level Security', 'Nobelaya, IskoHanap'],
    ['Node.js serverless function', 'Nobelaya'],
  ]},
  { group: 'Smart contracts', items: [
    ['Hardhat and OpenZeppelin ERC-20', 'DePinoyX'],
  ]},
  { group: 'Tools and platforms', items: [
    ['Git and GitHub', 'all four'],
    ['Vercel and GitHub Pages', 'Nobelaya, IskoHanap, SAINTLINKZ'],
    ['Claude Code', 'Nobelaya, IskoHanap'],
  ]},
] as const;

export const journey = [
  { label: 'Studying', title: 'BS Information Technology', place: 'Polytechnic University of the Philippines, Manila' },
  { label: 'Work immersion', title: 'IT Helpdesk Support Trainee', place: 'Imus Institute' },
  { label: 'Hackathon, 2025', title: 'Core Global Gaming Hackathon', place: 'Team DePinoyX: ERC-20 token and ColorGame contracts' },
  { label: 'Hackathon, 2025', title: 'Pantropi-code 2025', place: 'PUP The Programmers’ Guild' },
];
