type ProjectTableItem = {
  id: string
  title: string
  template: string
  createdAt: Date
  description: string | null
}

type ProjectTableProps = {
  projects: ProjectTableItem[]
  displayName: string
  initials: string
}

function templateClass(template: string) {
  switch (template) {
    case 'REACT':
      return 'border-sky-400/20 bg-sky-400/[0.07] text-sky-200'
    case 'NEXTJS':
      return 'border-violet-400/20 bg-violet-400/[0.07] text-violet-200'
    case 'EXPRESS':
      return 'border-rose-400/20 bg-rose-400/[0.07] text-rose-200'
    case 'VUE':
      return 'border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-200'
    case 'HONO':
      return 'border-orange-400/20 bg-orange-400/[0.07] text-orange-200'
    case 'ANGULAR':
      return 'border-red-400/20 bg-red-400/[0.07] text-red-200'
    default:
      return 'border-white/10 bg-white/[0.04] text-slate-300'
  }
}

export default function ProjectTable({ projects, displayName, initials }: ProjectTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] border-collapse text-left">
        <thead>
          <tr className="border-b border-white/[0.07] text-[11px] font-medium text-slate-400">
            <th scope="col" className="px-5 py-3 font-medium sm:px-6">Project</th>
            <th scope="col" className="px-4 py-3 font-medium">Template</th>
            <th scope="col" className="px-4 py-3 font-medium">Created</th>
            <th scope="col" className="px-4 py-3 font-medium">User</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr
              key={project.id}
              id={`project-${project.id}`}
              className="border-b border-white/[0.05] last:border-0 transition hover:bg-white/[0.025]"
            >
              <td className="max-w-[360px] px-5 py-3.5 sm:px-6">
                <p className="truncate text-xs font-semibold text-slate-200">{project.title}</p>
                <p className="mt-1 truncate text-[10px] text-slate-500">
                  {project.description || 'Your project workspace'}
                </p>
              </td>
              <td className="px-4 py-3.5">
                <span className={`rounded-md border px-2 py-1 text-[9px] font-semibold tracking-wide ${templateClass(project.template)}`}>
                  {project.template}
                </span>
              </td>
              <td className="whitespace-nowrap px-4 py-3.5 text-[11px] text-slate-400">
                {project.createdAt.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </td>
              <td className="px-4 py-3.5">
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="grid size-6 shrink-0 place-items-center rounded-full border border-orange-300/20 bg-orange-300/10 text-[8px] font-semibold text-orange-100"
                  >
                    {initials}
                  </span>
                  <span className="max-w-40 truncate text-[11px] text-slate-300">{displayName}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
