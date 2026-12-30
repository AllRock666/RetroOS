export interface SkillGroup {
  group: string;
  items: string[];
}

export const skillsData: SkillGroup[] = [
  {
    group: 'Languages',
    items: ['Python', 'TypeScript / JavaScript', 'Dart', 'Java', 'SQL (SQLite)'],
  },
  {
    group: 'Frameworks & Tools',
    items: ['PyTorch', 'scikit-learn', 'FastAPI', 'Flask', 'React', 'Flutter', 'Docker', 'Git'],
  },
  {
    group: 'Areas',
    items: ['AI & ML', 'Cybersecurity', 'Web & Mobile Development'],
  },
  {
    group: 'Familiarity (Experimented / Learning)',
    items: ['Rust', 'C++', 'Verilog RTL', 'Linux'],
  },
];
