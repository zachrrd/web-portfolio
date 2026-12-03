"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Language = "en" | "id";

export interface ProjectTranslation {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  imageLabels: string[];
  liveLabels: string[];
  githubLabels: string[];
}

const translations = {
  en: {
    skipToContent: "Skip to content",
    nav: ["About", "Skills", "Projects", "Experience", "Contact"],
    themeToggle: "Toggle color theme",
    language: "Language",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    heroStatus: "Available for Full Stack roles · Indonesia",
    heroRole: "Full Stack Developer",
    heroGreeting: "Zacharia Rifqi Dheanova",
    heroHeadline: "Full Stack Developer building web, mobile & AI systems.",
    heroIntro:
      "Full Stack Developer with hands-on experience building end-to-end web and mobile applications, ranging from real-time operational systems to AI-powered SaaS platforms.",
    heroFactStack: "Next.js · TypeScript · PostgreSQL",
    heroFactDomains: "AI Pipelines · Real-Time · Mobile",
    viewProjects: "View Projects",
    contactMe: "Contact Me",
    scrollAbout: "Scroll to About section",
    snapshotTitle: "Core Engineering Focus",
    snapshotItems: [
      {
        label: "AI & Structured Extraction",
        detail: "Vercel AI SDK, Google Gemini API & Zod schemas",
      },
      {
        label: "Real-Time & Payments",
        detail: "Socket.IO live state sync & Midtrans gateway",
      },
      {
        label: "Auth & Data Isolation",
        detail: "JWT, RBAC, Better Auth, Neon Auth & PostgreSQL RLS",
      },
      {
        label: "Type-Safe Persistence",
        detail: "Neon, Supabase, Prisma ORM & Drizzle ORM",
      },
    ],
    aboutTitle: "About Me",
    aboutSubtitle: "Background, technical stack, and engineering approach",
    aboutFacts: [
      { label: "Location", value: "Denpasar, Bali · Indonesia" },
      { label: "Education", value: "Software Engineering (RPL), SMK Negeri 1 Denpasar" },
      { label: "Focus", value: "Full-Stack Web, React Native & AI SaaS" },
    ],
    about: [
      "Full Stack Developer with hands-on experience building end-to-end web and mobile applications, ranging from real-time operational systems to AI-powered SaaS platforms. Proficient in Next.js, React, TypeScript, Node.js, PostgreSQL, and modern ORMs (Prisma, Drizzle), with proven experience implementing secure authentication (JWT, RBAC, Better Auth), Midtrans payment integration, Socket.IO real-time communication, and Google Gemini AI pipelines.",
      "Across production projects and internships at PT. Dumbways Indonesia Teknologi, PT. Bamboomedia Cipta Persada, and PT. Timedoor Indonesia, I have shipped cross-platform Expo/React Native apps, PostgreSQL Row-Level Security (RLS) backends, ImageKit media pipelines, Sencha Ext JS data interfaces, and automated Playwright end-to-end test suites.",
    ],
    skillsTitle: "Tech Stack",
    skillsSubtitle: "Technologies, security primitives, and tools I ship with",
    allCategories: "All",
    skillCategories: [
      "Languages",
      "Frontend",
      "Backend",
      "Auth & Security",
      "Database & ORM",
      "Integrations & Tools",
    ],
    projectsTitle: "Selected Projects",
    projectsSubtitle:
      "Production web, mobile, and AI-powered applications engineered from schema to deployment",
    featuredBadge: "Featured",
    keyHighlights: "Key Engineering Highlights",
    inspectMockup: "Inspect Details",
    closeModal: "Close details",
    preview: "Preview",
    screenshots: "screenshots",
    liveDemo: "Live Demo",
    github: "GitHub",
    projectFilters: ["All", "AI & SaaS", "Web & Mobile", "Media & CMS"],
    projectsData: [
      {
        title: "KasirNota – AI-Powered UMKM Bookkeeping & Receipt Scanner",
        category: "AI SaaS & FinTech",
        description:
          "Mobile-first full-stack bookkeeping and daily gross-profit tracking platform for SMEs (UMKM) and online shops that transforms photos of purchase receipts and shipping labels into structured, real-time financial reports.",
        highlights: [
          "Integrated Vercel AI SDK with Google Gemini 2.5 Flash (automatic fallback to Gemini 2.5 Flash Lite) and Zod structured outputs for receipt/shipping label extraction.",
          "Built client-side HTML Canvas image compression to optimize mobile upload latency.",
          "Implemented Better Auth + Drizzle ORM with strict per-user data isolation and IDOR prevention.",
          "Engineered exact numeric financial schemas in Neon PostgreSQL, real-time daily profit analytics (Asia/Jakarta), CSV export, ImageKit cloud storage, and Playwright E2E tests.",
        ],
        imageLabels: ["Mobile Showcase"],
        liveLabels: ["Live Demo"],
        githubLabels: ["GitHub"],
      },
      {
        title: "Carwash Management System (CleanRideNeo)",
        category: "Web & Mobile Ecosystem",
        description:
          "End-to-end carwash operational ecosystem comprising a Customer Web App, Admin Web Dashboard, and Cross-Platform Admin Mobile App.",
        highlights: [
          "Real-time order status tracking and live operational updates powered by Socket.IO.",
          "Integrated Midtrans payment gateway, JWT authentication, and Role-Based Access Control (RBAC).",
          "Full-stack REST API architecture built with Node.js, Express.js, Prisma ORM, and PostgreSQL, alongside an Expo/React Native mobile app for field admins.",
        ],
        imageLabels: ["Admin Web", "Customer Web", "Native Admin"],
        liveLabels: ["Customer Demo", "Admin Demo"],
        githubLabels: ["Web App", "Mobile App", "Backend API"],
      },
      {
        title: "WatchlistApp – Personal Media & Episode Tracking Platform",
        category: "Media & Security",
        description:
          "Full-stack personal tracking platform for movies, TV series, and anime with season/episode progress tracking, multi-criteria filtering, and rail/grid library views.",
        highlights: [
          "Integrated Neon Auth (Better Auth) with EdDSA JWT verification via JWKS (jose) and PostgreSQL Row-Level Security (RLS).",
          "Built CRUD and episode tracking flows using Neon PostgreSQL, Neon Data API, and ownership-verified SECURITY DEFINER RPCs.",
          "Implemented authenticated ImageKit poster/backdrop uploads with server-generated signatures and transactional media cleanup.",
        ],
        imageLabels: ["Platform Showcase"],
        liveLabels: ["Live Demo"],
        githubLabels: ["GitHub"],
      },
      {
        title: "SeoulSync – K-Pop Blog & Content Management Platform",
        category: "Editorial CMS",
        description:
          "Full-stack K-Pop editorial blogging platform featuring dynamic article browsing, debounced search, category filtering, and a custom Admin CMS.",
        highlights: [
          "Built a secure admin dashboard for rich-text publishing with Jodit Editor and cloud media uploads via Supabase Storage.",
          "Implemented SEO-friendly dynamic slugs (Slugify), debounced search, and Supabase SSR authentication.",
        ],
        imageLabels: ["Homepage", "Categories", "Search", "Article"],
        liveLabels: ["Live Demo"],
        githubLabels: ["GitHub"],
      },
    ] as ProjectTranslation[],
    experienceTitle: "Experience & Education",
    experienceSubtitle: "Work experience, technical bootcamps, and formal education",
    experienceTypes: ["Internship", "Bootcamp", "Internship", "Pre-Internship", "Education"],
    roles: [
      "Full Stack Developer Intern",
      "Full Stack Developer Bootcamp Trainee",
      "Software Development Intern",
      "Pre-Internship Trainee",
      "Software Engineering Student (RPL)",
    ],
    periods: [
      "July 2026 – September 2026",
      "June 2026",
      "July 2025 – December 2025",
      "March 2025 – May 2025",
      "July 2023 – May 2026",
    ],
    experienceDescriptions: [
      "Built web and mobile applications using React.js, TypeScript, Tailwind CSS, Node.js, Express.js, Prisma ORM, and PostgreSQL. Developed a Carwash Management System featuring REST APIs, JWT authentication, Role-Based Access Control (RBAC), Midtrans payment integration, and Socket.IO real-time communication.",
      "Completed full-stack software development training covering programming fundamentals, frontend, backend, database management, REST APIs, authentication, and project-based development.",
      "Built an interactive World Cup History web application using Sencha Ext JS with search, filtering, pagination, tables, and data visualization. Performed functional application testing and supported application data entry and management.",
      "Completed a three-month pre-internship program focused on software development, programming exercises, and project-based assignments.",
      "Studied software development from programming fundamentals and logic to Object-Oriented Programming (OOP), UI/UX design with Figma, database management, and web/mobile development using JavaScript, Python, Laravel, Flutter, MySQL, and SQL. Completed a 9-month internship and Competency Skills Examination (UKK).",
    ],
    contactTitle: "Let's Work Together",
    contactSubtitle:
      "Have a product to build, an engineering role, or a collaboration in mind? Reach out directly.",
    getInTouch: "Send Email",
    copyEmail: "Copy Email",
    emailCopied: "Email Copied",
    availability: "Based in Indonesia · Open to Full Stack & Frontend opportunities",
    rights: "All rights reserved.",
  },
  id: {
    skipToContent: "Langsung ke konten",
    nav: ["Tentang", "Keahlian", "Proyek", "Pengalaman", "Kontak"],
    themeToggle: "Ubah tema warna",
    language: "Bahasa",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
    heroStatus: "Terbuka untuk peran Full Stack · Indonesia",
    heroRole: "Full Stack Developer",
    heroGreeting: "Zacharia Rifqi Dheanova",
    heroHeadline: "Full Stack Developer untuk aplikasi web, mobile & AI.",
    heroIntro:
      "Full Stack Developer berpengalaman membangun aplikasi web dan mobile end-to-end, mulai dari sistem operasional real-time hingga platform SaaS bertenaga AI.",
    heroFactStack: "Next.js · TypeScript · PostgreSQL",
    heroFactDomains: "Pipeline AI · Real-Time · Mobile",
    viewProjects: "Lihat Proyek",
    contactMe: "Hubungi Saya",
    scrollAbout: "Gulir ke bagian Tentang",
    snapshotTitle: "Fokus Rekayasa Utama",
    snapshotItems: [
      {
        label: "AI & Ekstraksi Terstruktur",
        detail: "Vercel AI SDK, Google Gemini API & skema Zod",
      },
      {
        label: "Real-Time & Pembayaran",
        detail: "Sinkronisasi langsung Socket.IO & gateway Midtrans",
      },
      {
        label: "Autentikasi & Isolasi Data",
        detail: "JWT, RBAC, Better Auth, Neon Auth & PostgreSQL RLS",
      },
      {
        label: "Basis Data Type-Safe",
        detail: "Neon, Supabase, Prisma ORM & Drizzle ORM",
      },
    ],
    aboutTitle: "Tentang Saya",
    aboutSubtitle: "Latar belakang, fokus teknologi, dan pendekatan rekayasa",
    aboutFacts: [
      { label: "Lokasi", value: "Denpasar, Bali · Indonesia" },
      { label: "Pendidikan", value: "Rekayasa Perangkat Lunak (RPL), SMK Negeri 1 Denpasar" },
      { label: "Fokus", value: "Web Full-Stack, React Native & AI SaaS" },
    ],
    about: [
      "Full Stack Developer dengan pengalaman langsung membangun aplikasi web dan mobile end-to-end, mulai dari sistem operasional real-time hingga platform SaaS bertenaga AI. Menguasai Next.js, React, TypeScript, Node.js, PostgreSQL, dan ORM modern (Prisma, Drizzle), dengan pengalaman terbukti mengimplementasikan autentikasi aman (JWT, RBAC, Better Auth), integrasi pembayaran Midtrans, komunikasi real-time Socket.IO, dan pipeline AI Google Gemini.",
      "Melalui proyek produksi serta pengalaman magang di PT. Dumbways Indonesia Teknologi, PT. Bamboomedia Cipta Persada, dan PT. Timedoor Indonesia, saya telah merilis aplikasi lintas platform Expo/React Native, backend dengan PostgreSQL Row-Level Security (RLS), pipeline media ImageKit, antarmuka data Sencha Ext JS, serta pengujian E2E otomatis dengan Playwright.",
    ],
    skillsTitle: "Tech Stack",
    skillsSubtitle: "Teknologi, lapisan keamanan, dan alat yang saya gunakan",
    allCategories: "Semua",
    skillCategories: [
      "Bahasa Pemrograman",
      "Frontend",
      "Backend",
      "Autentikasi & Keamanan",
      "Basis Data & ORM",
      "Integrasi & Alat",
    ],
    projectsTitle: "Proyek Pilihan",
    projectsSubtitle:
      "Aplikasi web, mobile, dan AI full-stack yang dirancang dari skema hingga produksi",
    featuredBadge: "Unggulan",
    keyHighlights: "Sorotan Rekayasa Utama",
    inspectMockup: "Lihat Detail",
    closeModal: "Tutup detail",
    preview: "Pratinjau",
    screenshots: "tangkapan layar",
    liveDemo: "Demo Live",
    github: "GitHub",
    projectFilters: ["Semua", "AI & SaaS", "Web & Mobile", "Media & CMS"],
    projectsData: [
      {
        title: "KasirNota – Pembukuan UMKM & Pemindai Struk AI",
        category: "AI SaaS & FinTech",
        description:
          "Platform pembukuan mobile-first dan pelacakan laba kotor harian untuk UMKM dan toko online yang mengubah foto nota belanja dan resi pengiriman menjadi laporan keuangan terstruktur secara real-time.",
        highlights: [
          "Mengintegrasikan Vercel AI SDK dengan Google Gemini 2.5 Flash (fallback otomatis ke Gemini 2.5 Flash Lite) dan output terstruktur Zod untuk ekstraksi nota dan resi.",
          "Membangun kompresi gambar HTML Canvas di sisi klien untuk mengoptimalkan latensi unggah di perangkat mobile.",
          "Mengimplementasikan Better Auth + Drizzle ORM dengan isolasi data ketat per pengguna dan pencegahan IDOR.",
          "Merancang skema keuangan numerik presisi di Neon PostgreSQL, analitik laba harian real-time (Asia/Jakarta), ekspor CSV, penyimpanan cloud ImageKit, dan pengujian E2E Playwright.",
        ],
        imageLabels: ["Tampilan Mobile"],
        liveLabels: ["Demo Live"],
        githubLabels: ["GitHub"],
      },
      {
        title: "Carwash Management System (CleanRideNeo)",
        category: "Ekosistem Web & Mobile",
        description:
          "Ekosistem operasional cuci mobil end-to-end yang mencakup Aplikasi Web Pelanggan, Dashboard Web Admin, dan Aplikasi Mobile Admin Lintas Platform.",
        highlights: [
          "Pelacakan status pesanan real-time dan pembaruan operasional langsung menggunakan Socket.IO.",
          "Integrasi payment gateway Midtrans, autentikasi JWT, dan Role-Based Access Control (RBAC).",
          "Arsitektur REST API full-stack dengan Node.js, Express.js, Prisma ORM, dan PostgreSQL, disertai aplikasi mobile Expo/React Native untuk admin lapangan.",
        ],
        imageLabels: ["Web Admin", "Web Pelanggan", "Admin Native"],
        liveLabels: ["Demo Pelanggan", "Demo Admin"],
        githubLabels: ["Web App", "Mobile App", "Backend API"],
      },
      {
        title: "WatchlistApp – Platform Pelacakan Media & Episode Pribadi",
        category: "Media & Keamanan",
        description:
          "Platform pelacakan pribadi full-stack untuk film, serial TV, dan anime dengan pelacakan progres musim/episode, filter multi-kriteria, serta tampilan pustaka rail/grid.",
        highlights: [
          "Mengintegrasikan Neon Auth (Better Auth) dengan verifikasi JWT EdDSA melalui JWKS (jose) dan PostgreSQL Row-Level Security (RLS).",
          "Membangun alur CRUD dan pelacakan episode menggunakan Neon PostgreSQL, Neon Data API, dan RPC SECURITY DEFINER terverifikasi kepemilikan.",
          "Mengimplementasikan unggahan poster/backdrop ImageKit terautentikasi dengan tanda tangan dari server serta pembersihan media transaksional.",
        ],
        imageLabels: ["Tampilan Platform"],
        liveLabels: ["Demo Live"],
        githubLabels: ["GitHub"],
      },
      {
        title: "SeoulSync – Platform Blog K-Pop & Manajemen Konten",
        category: "CMS Editorial",
        description:
          "Platform blog editorial K-Pop full-stack dengan penjelajahan artikel dinamis, pencarian debounced, filter kategori, dan Admin CMS kustom.",
        highlights: [
          "Membangun dashboard admin aman untuk publikasi rich-text menggunakan Jodit Editor dan unggah media cloud via Supabase Storage.",
          "Mengimplementasikan slug dinamis ramah SEO (Slugify), pencarian debounced, dan autentikasi Supabase SSR.",
        ],
        imageLabels: ["Beranda", "Kategori", "Pencarian", "Artikel"],
        liveLabels: ["Demo Live"],
        githubLabels: ["GitHub"],
      },
    ] as ProjectTranslation[],
    experienceTitle: "Pengalaman & Pendidikan",
    experienceSubtitle: "Pengalaman kerja, pelatihan intensif, dan latar pendidikan formal",
    experienceTypes: ["Magang", "Bootcamp", "Magang", "Pra-Magang", "Pendidikan"],
    roles: [
      "Magang Full Stack Developer",
      "Peserta Bootcamp Full Stack Developer",
      "Magang Software Development",
      "Peserta Pra-Magang",
      "Siswa Rekayasa Perangkat Lunak (RPL)",
    ],
    periods: [
      "Juli 2026 – September 2026",
      "Juni 2026",
      "Juli 2025 – Desember 2025",
      "Maret 2025 – Mei 2025",
      "Juli 2023 – Mei 2026",
    ],
    experienceDescriptions: [
      "Membangun aplikasi web dan mobile menggunakan React.js, TypeScript, Tailwind CSS, Node.js, Express.js, Prisma ORM, dan PostgreSQL. Mengembangkan sistem manajemen cuci mobil dengan REST API, autentikasi JWT, Role-Based Access Control (RBAC), integrasi pembayaran Midtrans, dan komunikasi real-time melalui Socket.IO.",
      "Menyelesaikan pelatihan pengembangan perangkat lunak full-stack yang mencakup dasar pemrograman, frontend, backend, pengelolaan basis data, REST API, autentikasi, dan pengembangan berbasis proyek.",
      "Membangun aplikasi web interaktif tentang sejarah Piala Dunia menggunakan Sencha Ext JS dengan fitur pencarian, filter, paginasi, tabel, dan visualisasi data. Melakukan pengujian fungsional aplikasi serta membantu entri dan pengelolaan data aplikasi.",
      "Menyelesaikan program pra-magang selama tiga bulan yang berfokus pada pengembangan perangkat lunak, latihan pemrograman, dan tugas berbasis proyek.",
      "Mempelajari pengembangan perangkat lunak, mulai dari dasar pemrograman dan logika hingga Object-Oriented Programming (OOP), desain UI/UX dengan Figma, pengelolaan basis data, serta pengembangan web/mobile menggunakan JavaScript, Python, Laravel, Flutter, MySQL, dan SQL. Menyelesaikan magang 9 bulan dan Uji Kompetensi Keahlian (UKK).",
    ],
    contactTitle: "Mari Berkolaborasi",
    contactSubtitle:
      "Punya produk yang ingin dibangun, peluang kerja, atau rencana kolaborasi? Hubungi saya langsung.",
    getInTouch: "Kirim Email",
    copyEmail: "Salin Email",
    emailCopied: "Email Disalin",
    availability: "Berbasis di Indonesia · Terbuka untuk peluang Full Stack & Frontend",
    rights: "Hak cipta dilindungi.",
  },
} as const;

type TranslationKey = keyof typeof translations.en;
const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
}>({ language: "en", setLanguage: () => {} });

function subscribeLanguage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("portfolio-language-change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("portfolio-language-change", onChange);
  };
}

function getStoredLanguage(): Language {
  return window.localStorage.getItem("portfolio-language") === "id" ? "id" : "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getStoredLanguage,
    (): Language => "en"
  );
  const setLanguage = (nextLanguage: Language) => {
    window.localStorage.setItem("portfolio-language", nextLanguage);
    window.dispatchEvent(new Event("portfolio-language-change"));
  };
  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("portfolio-language", language);
  }, [language]);
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  const copy = translations[context.language];
  return {
    language: context.language,
    setLanguage: context.setLanguage,
    t: <K extends TranslationKey>(key: K): (typeof copy)[K] => copy[key],
  };
}
