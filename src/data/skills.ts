import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiVite,
  SiExpo,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiLaravel,
  SiJsonwebtokens,
  SiSocketdotio,
  SiPostgresql,
  SiMysql,
  SiPrisma,
  SiGit,
  SiGithub,
  SiPostman,
  SiNextdotjs,
  SiShadcnui,
  SiVercel,
  SiZod,
  SiDrizzle,
  SiSupabase,
  SiGooglegemini,
  SiDbeaver,
} from "react-icons/si";
import { TbSql, TbApi, TbShieldLock } from "react-icons/tb";
import {
  KeyRound,
  Lock,
  Database,
  CreditCard,
  Image as ImageIcon,
  FlaskConical,
  LayoutGrid,
  ShieldCheck,
} from "lucide-react";
import type { ComponentType } from "react";

export type SkillIcon = ComponentType<{ className?: string }>;

export type SkillItem = {
  name: string;
  icon: SkillIcon;
};

export type SkillCategory = {
  id: string;
  name: string;
  items: SkillItem[];
};

export const skills: SkillCategory[] = [
  {
    id: "languages",
    name: "Languages",
    items: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "PHP", icon: SiPhp },
      { name: "SQL", icon: TbSql },
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    items: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React.js", icon: SiReact },
      { name: "React Native", icon: SiReact },
      { name: "Expo", icon: SiExpo },
      { name: "Vite", icon: SiVite },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "NativeWind", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "Laravel", icon: SiLaravel },
      { name: "REST APIs", icon: TbApi },
      { name: "Vercel Serverless Functions", icon: SiVercel },
      { name: "Socket.IO", icon: SiSocketdotio },
    ],
  },
  {
    id: "auth-security",
    name: "Auth & Security",
    items: [
      { name: "JWT", icon: SiJsonwebtokens },
      { name: "RBAC", icon: TbShieldLock },
      { name: "Better Auth", icon: ShieldCheck },
      { name: "Neon Auth", icon: KeyRound },
      { name: "PostgreSQL Row-Level Security (RLS)", icon: Database },
      { name: "Zod", icon: SiZod },
      { name: "bcrypt", icon: Lock },
    ],
  },
  {
    id: "database-orm",
    name: "Database & ORM",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "Neon", icon: Database },
      { name: "Supabase", icon: SiSupabase },
      { name: "Prisma ORM", icon: SiPrisma },
      { name: "Drizzle ORM", icon: SiDrizzle },
    ],
  },
  {
    id: "integrations-tools",
    name: "Integrations & Tools",
    items: [
      { name: "Google Gemini API", icon: SiGooglegemini },
      { name: "Vercel AI SDK", icon: SiVercel },
      { name: "Midtrans", icon: CreditCard },
      { name: "ImageKit", icon: ImageIcon },
      { name: "Playwright", icon: FlaskConical },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "DBeaver", icon: SiDbeaver },
      { name: "Sencha Ext JS", icon: LayoutGrid },
    ],
  },
];
