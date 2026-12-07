export interface SkillGroup {
  id: string;
  label: string;
  skills: { name: string }[];
}

const group = (id: string, label: string, names: string[]): SkillGroup => ({
  id,
  label,
  skills: names.map((name) => ({ name })),
});

export const skillGroups: SkillGroup[] = [
  group("stack", "Main stack", ["React", "Node.js", "Express", "MongoDB", "JavaScript", "HTML", "CSS"]),
  group("languages", "Languages", ["JavaScript", "Java", "Python", "C"]),
  group("platforms", "Platforms and tools", ["Shopify", "WordPress", "PHP", "Git", "GitHub"]),
  group("backend", "Backend work", ["REST APIs", "API integration", "Authentication", "Database design"]),
  group("styling", "Styling", ["Tailwind CSS", "Bootstrap", "Responsive design"]),
  group("learning", "Learning now", ["TypeScript", "Next.js", "Advanced backend systems"]),
];
