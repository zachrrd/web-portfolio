export interface ProjectImage {
  label: string;
  src: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  featured?: boolean;
  description: string;
  highlights: string[];
  tech: string[];
  liveLinks: ProjectLink[];
  githubLinks: ProjectLink[];
  images: ProjectImage[];
}

export const projects: Project[] = [
  {
    id: "kasirnota",
    title: "KasirNota – AI-Powered UMKM Bookkeeping & Receipt Scanner",
    category: "AI SaaS & FinTech",
    featured: true,
    description:
      "Mobile-first full-stack bookkeeping and daily gross-profit tracking platform for SMEs (UMKM) and online shops that transforms photos of purchase receipts and shipping labels into structured, real-time financial reports.",
    highlights: [
      "Integrated Vercel AI SDK with Google Gemini 2.5 Flash (automatic fallback to Gemini 2.5 Flash Lite) and Zod structured outputs for receipt/shipping label extraction.",
      "Built client-side HTML Canvas image compression to optimize mobile upload latency.",
      "Implemented Better Auth + Drizzle ORM with strict per-user data isolation and IDOR prevention.",
      "Engineered exact numeric financial schemas in Neon PostgreSQL, real-time daily profit analytics (Asia/Jakarta), CSV export, ImageKit cloud storage, and Playwright E2E tests.",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Neon PostgreSQL",
      "Drizzle ORM",
      "Better Auth",
      "Vercel AI SDK",
      "Google Gemini API",
      "ImageKit",
      "Zod",
      "Playwright",
    ],
    images: [
      {
        label: "Mobile Showcase",
        src: "/projects/kasirnota/kasirnota-cv-mockup.png",
      },
    ],
    liveLinks: [
      {
        label: "Live Demo",
        url: "https://kasirnota.vercel.app",
      },
    ],
    githubLinks: [
      {
        label: "GitHub",
        url: "https://github.com/zachrrd/kasirnota",
      },
    ],
  },
  {
    id: "cleanrideneo",
    title: "Carwash Management System (CleanRideNeo)",
    category: "Web & Mobile Ecosystem",
    description:
      "End-to-end carwash operational ecosystem comprising a Customer Web App, Admin Web Dashboard, and Cross-Platform Admin Mobile App.",
    highlights: [
      "Real-time order status tracking and live operational updates powered by Socket.IO.",
      "Integrated Midtrans payment gateway, JWT authentication, and Role-Based Access Control (RBAC).",
      "Full-stack REST API architecture built with Node.js, Express.js, Prisma ORM, and PostgreSQL, alongside an Expo/React Native mobile app for field admins.",
    ],
    tech: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "React Native",
      "Expo",
      "NativeWind",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "Socket.IO",
      "Midtrans",
    ],
    images: [
      {
        label: "Admin Web",
        src: "/projects/project-1-admin.jpg",
      },
      {
        label: "Customer Web",
        src: "/projects/project-1-customer.jpg",
      },
      {
        label: "Native Admin",
        src: "/projects/project-1-native.jpg",
      },
    ],
    liveLinks: [
      {
        label: "Customer Demo",
        url: "https://cleanrideneo-customer.vercel.app/",
      },
      {
        label: "Admin Demo",
        url: "https://cleanrideneo-admin.vercel.app/",
      },
    ],
    githubLinks: [
      {
        label: "Web App",
        url: "https://github.com/zachrrd/carwash-app",
      },
      {
        label: "Mobile App",
        url: "https://github.com/zachrrd/carwash-mobile",
      },
      {
        label: "Backend API",
        url: "https://github.com/zachrrd/carwash-backend",
      },
    ],
  },
  {
    id: "watchlist",
    title: "WatchlistApp – Personal Media & Episode Tracking Platform",
    category: "Media & Security",
    description:
      "Full-stack personal tracking platform for movies, TV series, and anime with season/episode progress tracking, multi-criteria filtering, and rail/grid library views.",
    highlights: [
      "Integrated Neon Auth (Better Auth) with EdDSA JWT verification via JWKS (jose) and PostgreSQL Row-Level Security (RLS).",
      "Built CRUD and episode tracking flows using Neon PostgreSQL, Neon Data API, and ownership-verified SECURITY DEFINER RPCs.",
      "Implemented authenticated ImageKit poster/backdrop uploads with server-generated signatures and transactional media cleanup.",
    ],
    tech: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Base UI",
      "shadcn/ui",
      "Neon PostgreSQL",
      "Neon Auth",
      "Neon Data API",
      "Vercel Serverless Functions",
      "ImageKit",
      "jose",
    ],
    images: [
      {
        label: "Platform Showcase",
        src: "/projects/watchlist/Watchlist App Neon Portfolio Hero.png",
      },
    ],
    liveLinks: [
      {
        label: "Live Demo",
        url: "https://watchlist-app-nine-sigma.vercel.app/",
      },
    ],
    githubLinks: [
      {
        label: "GitHub",
        url: "https://github.com/zachrrd/watchlist-app",
      },
    ],
  },
  {
    id: "seoulsync",
    title: "SeoulSync – K-Pop Blog & Content Management Platform",
    category: "Editorial CMS",
    description:
      "Full-stack K-Pop editorial blogging platform featuring dynamic article browsing, debounced search, category filtering, and a custom Admin CMS.",
    highlights: [
      "Built a secure admin dashboard for rich-text publishing with Jodit Editor and cloud media uploads via Supabase Storage.",
      "Implemented SEO-friendly dynamic slugs (Slugify), debounced search, and Supabase SSR authentication.",
    ],
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Supabase Storage",
      "Supabase SSR",
      "Jodit Editor",
      "Slugify",
    ],
    images: [
      {
        label: "Homepage",
        src: "/projects/seoulsync/homepage.png",
      },
      {
        label: "Categories",
        src: "/projects/seoulsync/category-filter.png",
      },
      {
        label: "Search",
        src: "/projects/seoulsync/search-results.png",
      },
      {
        label: "Article",
        src: "/projects/seoulsync/article-detail.png",
      },
    ],
    liveLinks: [
      {
        label: "Live Demo",
        url: "https://seoulsync-iota.vercel.app/",
      },
    ],
    githubLinks: [
      {
        label: "GitHub",
        url: "https://github.com/zachrrd/seoulsync",
      },
    ],
  },
];
