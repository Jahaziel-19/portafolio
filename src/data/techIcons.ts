export interface TechIcon {
  label: string;
  src: string;
  className?: string;
}

export const TECH_ICONS: Record<string, TechIcon> = {
  Python: {
    label: 'Python',
    src: '/icons/tech/python.svg',
  },
  Django: {
    label: 'Django',
    src: '/icons/tech/django.svg',
    className: 'tech-icon-django',
  },
  Flask: {
    label: 'Flask',
    src: '/icons/tech/flask.svg',
    className: 'tech-icon-invert-dark',
  },
  PostgreSQL: {
    label: 'PostgreSQL',
    src: '/icons/tech/postgresql.svg',
  },
  React: {
    label: 'React',
    src: '/icons/tech/react.svg',
    className: 'tech-icon-react',
  },
  Git: {
    label: 'Git',
    src: '/icons/tech/git.svg',
  },
  Docker: {
    label: 'Docker',
    src: '/icons/tech/docker.svg',
  },
  Linux: {
    label: 'Linux',
    src: '/icons/tech/linux.svg',
  },
};

export const HOME_TECH_KEYS = ['Python', 'Django', 'Flask', 'PostgreSQL', 'React', 'Git', 'Docker', 'Linux'] as const;
