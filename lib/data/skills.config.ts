import {
  SiReact,
  SiNextdotjs,
  SiShadcnui,
  SiTailwindcss,
  SiLaravel,
  SiNodedotjs,
  SiPython,
  SiTypescript,
  SiGit,
  SiVercel,
  SiJavascript,
  SiLinux,
  SiFramer,
  SiDocker,
  SiSupabase,
  SiGsap,
  SiSanity,
  SiInertia,
  SiPhp,
  SiFirebase,
  SiHtml5,
  SiDaisyui,
  SiFedora,
  SiGnubash
} from "react-icons/si";
import { FaJava, FaCss3Alt } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { GrMysql } from "react-icons/gr";
import type { ElementType } from "react";

// Types 

export interface SkillItem {
  name: string;
  icon: ElementType;
  categoryIndex?: number;
}

export interface SkillCategory {
  color: string;
  skills: SkillItem[];
}


export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    color: "var(--text)",
    skills: [
      { name: "React",        icon: SiReact      },
      { name: "Next.js",      icon: SiNextdotjs  },
      { name: "Shadcn UI",    icon: SiShadcnui   },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Framer",       icon: SiFramer     },
      { name: "GSAP",         icon: SiGsap       },
      { name: "Daisy UI",     icon: SiDaisyui    }
    ],
  },
  {
    color: "var(--text)",
    skills: [
      { name: "Laravel",  icon: SiLaravel   },
      { name: "Inertia.js", icon: SiInertia},
      { name: "Node.js",  icon: SiNodedotjs },
      { name: "Sanity",   icon: SiSanity},
      { name: "Firebase", icon: SiFirebase}
    ],
  },
  {
    color: "var(--text)",
    skills: [
      { name: "Java",       icon: FaJava       },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python",     icon: SiPython     },
      { name: "JavaScript", icon: SiJavascript },
      { name: "PHP",        icon: SiPhp        },
      { name: "HTML5",      icon: SiHtml5      },
      { name: "CSS3",       icon: FaCss3Alt    }
    ],
  },
  {
    color: "var(--text)",
    skills: [
      { name: "Git",        icon: SiGit       },
      { name: "VSCode",     icon: VscVscode   },
      { name: "Linux",      icon: SiLinux     },
      { name: "Vercel",     icon: SiVercel    },
      { name: "Docker",     icon: SiDocker    },
      { name: "Fedora",     icon: SiFedora    },
      { name: "Bash",   icon: SiGnubash   }
    ],
  },
  {
    color: "var(--text)",
    skills: [
      { name: "Mysql",     icon: GrMysql    },
      { name: "Supabase",   icon: SiSupabase  }
    ]
  }
];

export const ALL_SKILLS: (SkillItem & { categoryIndex: number })[] =
  SKILL_CATEGORIES.flatMap((cat, ci) =>
    cat.skills.map((skill) => ({ ...skill, categoryIndex: ci }))
  );

export const CATEGORY_COUNT = SKILL_CATEGORIES.length;
