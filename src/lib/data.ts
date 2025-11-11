import type { LucideIcon } from 'lucide-react';
import { Code, Briefcase, User, Mail, Database, Cloud, PenTool, Server, Bot, BarChart } from 'lucide-react';

export type Project = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    id: 'proj-1',
    title: 'QuantumLeap CRM',
    description: 'A cutting-edge CRM platform designed for startups, focusing on intuitive user experience and powerful analytics to drive growth. Built with a modern tech stack for scalability and performance.',
    imageId: 'project-1',
    tags: ['Web App', 'SaaS', 'React', 'Node.js'],
  },
  {
    id: 'proj-2',
    title: 'ConnectSphere Mobile',
    description: 'A social networking mobile app that fosters local community engagement. Features real-time chat, event organization, and a local business directory. Optimized for both iOS and Android platforms.',
    imageId: 'project-2',
    tags: ['Mobile App', 'Community', 'React Native'],
  },
  {
    id: 'proj-3',
    title: 'Insightify Dashboard',
    description: 'A comprehensive data visualization tool that transforms complex datasets into actionable insights. Features customizable dashboards, real-time data streaming, and predictive analytics models.',
    imageId: 'project-3',
    tags: ['Data Science', 'Analytics', 'D3.js'],
  },
];

export type Skill = {
  name: string;
  icon: LucideIcon;
};

export const skills: Skill[] = [
  { name: 'Frontend Dev', icon: Code },
  { name: 'Backend Dev', icon: Server },
  { name: 'Database Management', icon: Database },
  { name: 'Cloud & DevOps', icon: Cloud },
  { name: 'UI/UX Design', icon: PenTool },
  { name: 'AI Integration', icon: Bot },
];

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const navLinks: NavLink[] = [
  { href: '#home', label: 'Home', icon: Briefcase },
  { href: '#projects', label: 'Projects', icon: Code },
  { href: '#about', label: 'About', icon: User },
  { href: '#contact', label: 'Contact', icon: Mail },
];
