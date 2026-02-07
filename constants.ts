import { Experience, Project, SkillCategory, Education } from './types';

export const SOCIAL_LINKS = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  email: "mailto:mayank.ameti@example.com"
};

export const EDUCATION: Education = {
  degree: "Bachelor of Computer Science Honours",
  institution: "University Technology",
  period: "2023 – 2026"
};

export const EXPERIENCE: Experience[] = [
  {
    id: "1",
    role: "Cybersecurity Intern",
    company: "TechSecure Solutions",
    period: "May 2025 – Jan 2026",
    description: [
      "Conducted vulnerability assessments and penetration testing on web applications.",
      "Assisted in implementing secure coding practices and reviewing codebases for security flaws.",
      "Collaborated with the DevSecOps team to automate security checks in CI/CD pipelines.",
      "Analyzed network traffic logs to identify potential threats and anomalies."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Languages & Core",
    skills: [
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" }, // Using MySQL as generic SQL representation
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" }
    ]
  },
  {
    name: "Frameworks & Libraries",
    skills: [
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" }
    ]
  },
  {
    name: "Tools & Platforms",
    skills: [
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
      { name: "Selenium", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/selenium/selenium-original.svg" }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Secure E-Commerce Platform",
    description: "A full-stack e-commerce application built with security-first principles, featuring JWT authentication, role-based access control, and secure payment processing.",
    tags: ["React", "Node.js", "SQL", "Cybersecurity"],
    imageUrl: "https://picsum.photos/600/400?random=1",
    githubUrl: "#",
    demoUrl: "#"
  },
  {
    id: "p2",
    title: "Network Traffic Analyzer",
    description: "A Python-based tool utilizing packet sniffing libraries to visualize network traffic patterns and flag suspicious activities in real-time.",
    tags: ["Python", "Networking", "Data Viz"],
    imageUrl: "https://picsum.photos/600/400?random=2",
    githubUrl: "#",
    demoUrl: "#"
  },
  {
    id: "p3",
    title: "Automated Testing Suite",
    description: "A comprehensive test automation framework using Selenium and Java to validate web application functionality across multiple browsers.",
    tags: ["Java", "Selenium", "Automation"],
    imageUrl: "https://picsum.photos/600/400?random=3",
    githubUrl: "#",
    demoUrl: "#"
  }
];