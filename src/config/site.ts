import { USER } from "@/features/profile/data/user";
import type { NavItem } from "@/types/nav";

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.NEXT_PUBLIC_APP_URL || "https://parth-kgdev.vercel.app",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
};

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
};

/** The two pages. Each is sent to a different audience, so each stands alone. */
export const PAGES: NavItem[] = [
  { title: "Research", href: "/research" },
  { title: "Engineering", href: "/engineering" },
];

export const RESEARCH_NAV: NavItem[] = [
  { title: "Studies", href: "#studies" },
  { title: "Results", href: "#results" },
  { title: "Experience", href: "#experience" },
  { title: "Projects", href: "#projects" },
  { title: "Blog", href: "#blog" },
];

export const ENGINEERING_NAV: NavItem[] = [
  { title: "Products", href: "#products" },
  { title: "Architecture", href: "#architecture" },
  { title: "Screens", href: "#screens" },
  { title: "Stack", href: "#stack" },
];

export const SOURCE_CODE_GITHUB_URL = "https://github.com/ncdai/chanhdai.com";

export const UTM_PARAMS = {
  utm_source: "parthkg",
  utm_medium: "portfolio_website",
  utm_campaign: "referral",
};
