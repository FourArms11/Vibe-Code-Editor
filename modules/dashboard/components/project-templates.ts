export const projectTemplates = [
  {
    value: 'REACT',
    name: 'React',
    detail: 'Build interactive user interfaces',
    mark: 'R',
    category: 'Frontend',
    tags: ['UI', 'Frontend', 'JavaScript'],
  },
  {
    value: 'NEXTJS',
    name: 'Next.js',
    detail: 'Full-stack React applications',
    mark: 'N',
    category: 'Fullstack',
    tags: ['React', 'SSR', 'Fullstack'],
  },
  {
    value: 'EXPRESS',
    name: 'Express',
    detail: 'Node.js APIs and web servers',
    mark: 'Ex',
    category: 'Backend',
    tags: ['Node.js', 'API', 'Backend'],
  },
  {
    value: 'VUE',
    name: 'Vue',
    detail: 'Approachable progressive UI',
    mark: 'V',
    category: 'Frontend',
    tags: ['UI', 'Frontend', 'JavaScript'],
  },
  {
    value: 'HONO',
    name: 'Hono',
    detail: 'Small, fast web applications',
    mark: 'H',
    category: 'Backend',
    tags: ['Edge', 'API', 'Backend'],
  },
  {
    value: 'ANGULAR',
    name: 'Angular',
    detail: 'Structured web applications',
    mark: 'A',
    category: 'Frontend',
    tags: ['UI', 'Frontend', 'TypeScript'],
  },
] as const

export type ProjectTemplate = (typeof projectTemplates)[number]['value']
export type ProjectTemplateCategory = 'All' | 'Frontend' | 'Backend' | 'Fullstack'
