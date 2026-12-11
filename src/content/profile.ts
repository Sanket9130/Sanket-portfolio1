export interface SectionMeta {
  id: string;
  index: string;
  label: string;
  navLabel?: string;
}

export const SECTIONS: SectionMeta[] = [
  { id: "intro", index: "01", label: "INTRO" },
  { id: "identity", index: "02", label: "IDENTITY" },
  { id: "about", index: "03", label: "ABOUT", navLabel: "About" },
  { id: "projects", index: "04", label: "WORK", navLabel: "Work" },
  { id: "android", index: "05", label: "ANDROID", navLabel: "Android" },
  { id: "arsenal", index: "06", label: "ARSENAL", navLabel: "Arsenal" },
  { id: "github", index: "07", label: "GITHUB" },
  { id: "journey", index: "08", label: "JOURNEY", navLabel: "Journey" },
  { id: "contact", index: "09", label: "CONTACT", navLabel: "Contact" },
];

export const PROFILE = {
  firstName: "Sanket",
  lastName: "Shelke",
  fullName: "Sanket Shelke",
  displayName: "Sanket Shelke",
  monogram: "S",
  roles: [
    "Full Stack Developer",
    "Android Application Developer",
    "Web Developer",
    "Creative Technologist",
  ] as const,
  interests: [
    "Web Development",
    "Android Development",
    "Cloud Computing",
    "DevOps",
    "Practical Software Solutions",
  ] as const,
  education: {
    postgraduate: "Master of Computer Applications (MCA)",
    postgraduateUniversity: "MIT ADT University",
    undergraduate: "Bachelor of Computer Applications (BCA)",
    university: "MIT ADT University",
    yearsPending: true,
  },
  github: {
    username: "Sanket9130",
    url: "https://github.com/Sanket9130",
  },
  portraits: {
    hero: {
      src: "/images/portrait-hero.jpg",
      alt: "Sanket Shelke — low-key studio portrait",
      width: 1122,
      height: 1496,
    },
    about: {
      src: "/images/portrait-about.jpg",
      alt: "Sanket Shelke — monochrome editorial portrait",
      width: 738,
      height: 982,
    },
  },
  /** Only verified contact details. Unsupplied fields stay null so nothing is invented. */
  contact: {
    email: "sanketshelke9130@gmail.com" as string | null,
    phone: null as string | null,
    location: "Pune, Maharashtra, India",
    linkedin: "https://www.linkedin.com/in/sanket-shelke1513/",
    instagram: null as string | null,
    x: null as string | null,
    resumeUrl: null as string | null,
  },
  aboutQuote: null as string | null,
  heroIntro:
    "Full stack systems, Android applications, and practical web software—with growing focus across Cloud Computing and DevOps.",
} as const;
