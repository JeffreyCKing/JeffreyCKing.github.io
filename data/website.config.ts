export interface SocialMediaLink {
  name: string;
  url: string;
  icon?: string;
}

export interface PersonalInfo {
  name: string;
  profilePicture?: string;
  role: string;
  university: string;
  universityWebsite: string;
  emails?: { user: string; domain: string }[];
  socialMedia: SocialMediaLink[];
}

export interface WebsiteInfo {
  title: string;
  description: string;
}

export interface NavigationItem {
  name: string;
  route: string;
}

export interface HomepageSection {
  AboutSection?: boolean;
  NewsSection?: boolean;
  SelectedPublicationsSection?: boolean;
  ProjectSection?: boolean;
}

export type FontStyle = "sans" | "serif" | "mono";

export const personalInfo: PersonalInfo = {
  name: "Jeffrey C. King",
  profilePicture: "/profile.jpg", //optional
  role: "Distinguished Professor of Philosophy",
  university: "Rutgers University - New Brunswick",
  universityWebsite: "https://philosophy.rutgers.edu/",
  emails: [
    { user: "jking", domain: "philosophy.rutgers.edu" },
    { user: "jcking310", domain: "gmail.com" },
  ],
  // For a custom icon, put an SVG in public/icons/ and add: icon: "/icons/name.svg"
  socialMedia: [
    { name: "PhilPeople", icon: "/icons/philpapers.svg", url: "https://philpeople.org/profiles/jeffrey-c-king" },
    {
      name: "Rutgers",
      icon: "/icons/rutgers.svg",
      url: "https://philosophy.rutgers.edu/people/regular-faculty/regular-faculty-profile/182-regular-faculty-full-time/607-jking",
    },
  ],
};

export const websiteInfo: WebsiteInfo = {
  title: personalInfo.name,
  description: "Distinguished Professor of Philosophy at Rutgers University",
};

export const navigations: NavigationItem[] = [
  { name: "Publications", route: "/publications" },
  { name: "News", route: "/news" },
  { name: "CV", route: "/cv/cv.pdf" },
];

export const homepageSection: HomepageSection = {
  AboutSection: true,
  NewsSection: true,
  SelectedPublicationsSection: true,
  // ProjectSection: true,
};

export const fontStyle: FontStyle = "sans"; // "sans" | "serif" | "mono"
