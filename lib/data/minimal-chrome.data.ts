export const SECTIONS = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
] as const;

export const TOP_LEFT = {
    name: "Dealova Nabila",
    role: "Software Engineer",
    links: [
        { icon: "github", label: "GitHub", href: "https://github.com/dvsalmah" },
        { icon: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/dealova-ns" },
        { icon: "resume", label: "resume", href: "https://www.canva.com/design/DAG-SG-XbFE/fAA1VVO0OFh3db47JcdWXA/edit?utm_content=DAG-SG-XbFE&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton" },]
} as const;

export const TOP_RIGHT = {
  location: "Available Worldwide",
  timeZone: "Asia/Jakarta",
} as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export const BOTTOM_RIGHT = {
    bio: "Crafting responsive web applications, robust interfaces, and reliable digital tools with modern web stacks."
} as const;

export const BOTTOM_LEFT = {
    currentYear: new Date().getFullYear()
}