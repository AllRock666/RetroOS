export interface SkillGroup {
  group: string;
  items: string[];
}

export const skillsData: SkillGroup[] = [
  {
    group: 'Languages',
    items: ['Python', 'C++', 'Java', 'Rust', 'SQL'],
  },
  {
    group: 'Areas',
    items: ['Cybersecurity', 'Web Development', 'Operating Systems', 'Reverse Engineering'],
  },
  {
    group: 'Tools',
    items: ['Git', 'Linux'],
  },
];
