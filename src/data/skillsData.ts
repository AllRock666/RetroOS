export interface SkillGroup {
  group: string;
  items: string[];
}

export const skillsData: SkillGroup[] = [
  {
    group: 'Languages',
    items: ['Python', 'TypeScript / JavaScript', 'Dart', 'Java', 'C++', 'Rust', 'SQL (SQLite)'],
  },
  {
    group: 'AI / ML',
    items: ['PyTorch', 'scikit-learn', 'Sentence-Transformers', 'FAISS', 'ChromaDB', 'OpenCV', 'MLflow'],
  },
  {
    group: 'Backend',
    items: ['FastAPI', 'Flask', 'SQLite'],
  },
  {
    group: 'DevOps',
    items: ['Docker', 'Jenkins', 'Prometheus', 'Grafana', 'Git', 'Linux'],
  },
  {
    group: 'Web & Mobile',
    items: ['React', 'React Native', 'Flutter', 'Three.js'],
  },
  {
    group: 'Areas',
    items: ['AI & ML', 'Cybersecurity', 'Web & Mobile Development'],
  },
  {
    group: 'Familiarity (Experimented / Learning)',
    items: ['Verilog RTL'],
  },
];
