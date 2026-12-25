export const SECTIONS = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Say Hi" },
] as const;

export const TOP_LEFT = {
    name: "Dealova Nabila",
    role: "Software Engineer"
} as const;

export const TOP_RIGHT = {
  location: "Available Worldwide",
  timeZone: "Asia/Jakarta",
} as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export const BOTTOM_RIGHT = {
links: [
    { icon: "about", label: "About", href: "/about" },
    { icon: "resume", label: "Resume", href: "https://www.canva.com/design/DAG-SG-XbFE/fAA1VVO0OFh3db47JcdWXA/edit?utm_content=DAG-SG-XbFE&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton" },
    { icon: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/dealova-ns" },
    { icon: "github", label: "GitHub", href: "https://github.com/dvsalmah" },
    { icon: "instagram", label: "Instagram", href: "https://instagram.com/dnabs_" },
       ]
} as const;
