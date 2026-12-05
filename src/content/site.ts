// All page content lives here (D-04, D-26). Sections read it; components hold no copy except fixed labels.
// Ported from docs/design/UX-002/src/page.html. Logo keys name files in src/assets/icons (checked by a test).
import flakelens from "@/assets/images/flakelens.webp";
import istqbBadge from "@/assets/images/istqb-ctfl.png";

export interface TechItem {
  name: string;
  /** File name (no extension) in src/assets/icons/tech. */
  icon: string;
}

export interface Experience {
  years: string;
  role: string;
  organization: string;
  tech: TechItem[];
  /** The role held now; drawn as the filled node on the timeline. */
  current?: boolean;
}

export interface Certification {
  title: string;
  provider: string;
  /** File name (no extension) in src/assets/icons/providers. Missing: initials are shown. */
  logo?: string;
  /** null renders the disabled Verify state. Must be https. */
  verifyUrl: string | null;
}

export interface Project {
  name: string;
  status: "Ongoing" | "Coming soon";
  description: string;
  /** Set only when the project name links out (FlakeLens). */
  url?: string;
  tech?: TechItem[];
  /** Screenshot beside the text. Missing: the text fills the cell. */
  image?: { src: string; alt: string; width: number; height: number };
}

export interface Hero {
  headline: string;
  tagline: string;
  intro: string;
  closing: string;
  /** Neutral until the owner supplies a full name. */
  portraitAlt: string;
}

export interface Contact {
  before: string;
  linkLabel: string;
  linkUrl: string;
  after: string;
}

/** Back of the business card (business mode). The front reuses `hero`. */
export interface BusinessCard {
  role: string;
  contactLine: string;
  /** Shown on the LinkedIn link; the URL is `contact.linkUrl`. */
  linkLabel: string;
  /** Missing: the contact line takes the full width. */
  badge?: { src: string; alt: string; width: number; height: number };
}

export interface SiteContent {
  hero: Hero;
  experience: Experience[];
  certifications: Certification[];
  projects: Project[];
  /** Shown together in one Coming soon cell. */
  comingSoon: Project[];
  about: string;
  contact: Contact;
  business: BusinessCard;
  footer: string;
  /** Profile URL; the graph links here when its data is unavailable (D-25). */
  github: string;
}

export const site: SiteContent = {
  hero: {
    headline: "Beyond the Build.",
    tagline: "Building software. Automating quality.",
    intro:
      "I bridge software testing and engineering to ensure the quality and reliability of B2B and B2C applications. Through hands-on testing, technical problem-solving, and test automation, I strive to improve testing processes and integrate quality throughout the software development lifecycle.",
    closing: "Feel free to explore my portfolio or reach out.",
    portraitAlt: "Portrait of the portfolio owner",
  },
  experience: [
    {
      years: "2024 to present",
      current: true,
      role: "Software Quality Assurance Engineer",
      organization: "Yondu Inc.",
      tech: [
        { name: "Playwright", icon: "playwright" },
        { name: "TypeScript", icon: "typescript" },
        { name: "Postman", icon: "postman" },
        { name: "Katalon", icon: "katalon" },
        { name: "GitLab", icon: "gitlab" },
        { name: "Jira", icon: "jira" },
        { name: "TestRail", icon: "testrail" },
        { name: "Jira Xray", icon: "jira-xray-icon" },
        { name: "Confluence", icon: "confluence" },
      ],
    },
    {
      years: "2023",
      role: "Software Quality Assurance Engineer Intern",
      organization: "Highly Succeed",
      tech: [
        { name: "Jira", icon: "jira" },
        { name: "TestRail", icon: "testrail" },
        { name: "Postman", icon: "postman" },
        { name: "Google Sheets", icon: "google-sheets" },
      ],
    },
    {
      years: "2023",
      role: "Software Quality Assurance Engineer Intern",
      organization: "Cobra ITech Services Corporation",
      tech: [
        { name: "Laravel", icon: "laravel" },
        { name: "GitHub", icon: "github" },
        { name: "VS Code", icon: "vscode" },
        { name: "Google Sheets", icon: "google-sheets" },
      ],
    },
  ],
  certifications: [
    {
      title: "Certified Tester Foundation Level (CTFL)",
      provider: "ASTQB - ISTQB in the U.S.",
      logo: "certified-tester-logo",
      verifyUrl: "https://atsqa.org/certified-testers/profile/24c932525991458a90c9f8f704770b57",
    },
    {
      title: "Data Streaming Engineer Foundations",
      provider: "Confluent, an IBM Company",
      logo: "confluent",
      verifyUrl:
        "https://certificates.confluent.io/84d04fbc-f9fb-409a-a75f-0189bd3091f8#acc.EiCLcgUm",
    },
    {
      title: "AI Fluency: Framework & Foundations",
      provider: "Anthropic",
      logo: "anthropic",
      verifyUrl: "https://verify.skilljar.com/c/9wxeuf96e4g7",
    },
    {
      title: "Academy Accreditation - AI Agent Fundamentals",
      provider: "Databricks",
      logo: "databricks",
      verifyUrl:
        "https://credentials.databricks.com/476b2144-6091-4839-8b64-1670f279fc1e#acc.abvwIXF1",
    },
    {
      title: "Academy Accreditation - Generative AI Fundamentals",
      provider: "Databricks",
      logo: "databricks",
      verifyUrl:
        "https://credentials.databricks.com/66d68456-2b72-4347-bca6-1ad1574b7a9b#acc.YfG2SZiR",
    },
    {
      title: "Katalon Practitioner Level Certificate",
      provider: "Katalon",
      logo: "katalon",
      verifyUrl: "https://academy.katalon.com/mcertificate/68d4ddc412e4d",
    },
    {
      title: "AWS Cloud Essentials",
      provider: "Amazon Web Services (AWS)",
      logo: "aws",
      verifyUrl: "https://www.credly.com/badges/3064c64b-563b-4a3e-83ef-0fa068f2e2f3/public_url",
    },
    {
      title: "Postman API Fundamentals Student Expert",
      provider: "Postman",
      logo: "postman",
      verifyUrl: "https://badges.parchment.com/public/assertions/uB5O-FfsR6uZO32VlrUWtw",
    },
    {
      title: "IT Specialist - HTML and CSS",
      provider: "Credly by Pearson",
      logo: "credly",
      verifyUrl:
        "https://www.credly.com/badges/2bec301d-2fbb-4516-b1b4-c617fe99e8a6/linked_in_profile",
    },
    {
      title: "Cisco CyberOps Associate",
      provider: "Cisco",
      logo: "cisco",
      verifyUrl:
        "https://www.credly.com/badges/8cbd9b23-0115-4013-bb43-d368b5715199/linked_in_profile",
    },
    {
      title: "Cisco DevNet Associate",
      provider: "Cisco",
      logo: "cisco",
      verifyUrl:
        "https://www.credly.com/badges/32e433d7-2c8b-4415-a5e9-e1395060f074/linked_in_profile",
    },
    {
      title: "IT Specialist - Databases",
      provider: "Credly by Pearson",
      logo: "credly",
      verifyUrl:
        "https://www.credly.com/badges/5f04b754-82d8-4352-a5f4-40c47aba5cc5/linked_in_profile",
    },
  ],
  // DEV-004 renders these; ported here so all real content lives in one place (D-26).
  projects: [
    {
      name: "FlakeLens",
      status: "Ongoing",
      description:
        "A browser-based tool that helps Test Engineers identify, investigate, and prioritize flaky tests using historical Playwright CI execution reports.",
      url: "https://flakelens.pages.dev/",
      tech: [{ name: "Playwright", icon: "playwright" }], // stack to be confirmed by the owner
      image: {
        src: flakelens,
        alt: "FlakeLens home screen: a drop area for test report files with a sample data link.",
        width: 1400,
        height: 659,
      },
    },
    {
      name: "Cura Playwright Automation Framework",
      status: "Ongoing",
      description:
        "A scalable end-to-end automation framework built with Playwright and TypeScript, focused on clean architecture, maintainability, and test scalability.",
      tech: [
        { name: "Playwright", icon: "playwright" },
        { name: "TypeScript", icon: "typescript" },
      ],
    },
  ],
  comingSoon: [
    { name: "QAEOps", status: "Coming soon", description: "More details coming soon." },
    { name: "Prodctv", status: "Coming soon", description: "More details coming soon." },
  ],
  about:
    "I turn ideas into working tools, then prove they work. Each habit sharpens the other, building shows me where things break and testing shows me what is worth building.",
  contact: {
    before: "For any testing automation related roles, feel free to reach out on ",
    linkLabel: "LinkedIn",
    linkUrl: "https://www.linkedin.com/in/clffmv/",
    after: ".",
  },
  business: {
    role: "ISTQB CTFL | SQA Engineer",
    contactLine: "For any testing automation related roles, feel free to reach out.",
    linkLabel: "linkedin.com/in/clffmv",
    badge: {
      src: istqbBadge,
      alt: "ISTQB Certified Tester Foundation Level badge",
      width: 525,
      height: 530,
    },
  },
  footer: "CMV © 2026",
  github: "https://github.com/cliffordvillanoy",
};
