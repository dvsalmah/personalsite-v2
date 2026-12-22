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
  SiSupabase
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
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
    color: "#f8fafc",
    skills: [
      { name: "React",        icon: SiReact      },
      { name: "Next.js",      icon: SiNextdotjs  },
      { name: "Shadcn UI",    icon: SiShadcnui   },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Framer",       icon: SiFramer     },
    ],
  },
  {
    color: "#f8fafc",
    skills: [
      { name: "Laravel",  icon: SiLaravel   },
      { name: "Node.js",  icon: SiNodedotjs },
    ],
  },
  {
    color: "#f8fafc",
    skills: [
      { name: "Java",       icon: FaJava       },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python",     icon: SiPython     },
      { name: "JavaScript", icon: SiJavascript },
    ],
  },
  {
    color: "#f8fafc",
    skills: [
      { name: "Git",        icon: SiGit       },
      { name: "VSCode",     icon: VscVscode   },
      { name: "Linux",      icon: SiLinux     },
      { name: "Vercel",     icon: SiVercel    },
      { name: "Docker",     icon: SiDocker    }
    ],
  },
  {
    color: "#f8fafc",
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
