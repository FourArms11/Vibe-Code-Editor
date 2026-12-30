'use client'

import { useRef, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  deletePlaygroundById,
  duplicatePlaygroundById,
  editPlaygroundById,
  setPlaygroundStarMarked,
  type ProjectActionResult,
} from '@/modules/dashboard/actions'

type ProjectTableItem = {
  id: string
  title: string
  template: string
  createdAt: Date
  description: string | null
  isFavorite: boolean
}

type ProjectTableProps = {
  projects: ProjectTableItem[]
  displayName: string
  initials: string
}

type Feedback = {
  kind: 'success' | 'error'
  message: string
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
  const router = useRouter()
  const editDialogRef = useRef<HTMLDialogElement>(null)
  const deleteDialogRef = useRef<HTMLDialogElement>(null)
  const [selectedProject, setSelectedProject] = useState<ProjectTableItem | null>(null)
  const [editData, setEditData] = useState({ title: '', description: '' })
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [dialogError, setDialogError] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)

  function openEditDialog(project: ProjectTableItem) {
    setSelectedProject(project)
    setEditData({ title: project.title, description: project.description ?? '' })
    setDialogError(null)
    editDialogRef.current?.showModal()
  }

  function openDeleteDialog(project: ProjectTableItem) {
    setSelectedProject(project)
    setDialogError(null)
    deleteDialogRef.current?.showModal()
  }

  async function runAction(
    action: () => Promise<ProjectActionResult>,
    successMessage: string,
    closeDialog?: HTMLDialogElement | null,
  ) {
    setIsPending(true)
    setFeedback(null)
    setDialogError(null)

    try {
      const result = await action()
      if (!result.success) {
        setDialogError(result.error)
        setFeedback({ kind: 'error', message: result.error })
        return false
      }

      closeDialog?.close()
      setFeedback({ kind: 'success', message: successMessage })
      router.refresh()
      return true
    } catch (error) {
      console.error('Project action failed:', error)
      const message = 'Could not complete this project action. Please try again.'
      setDialogError(message)
      setFeedback({ kind: 'error', message })
      return false
    } finally {
      setIsPending(false)
    }
  }

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedProject) return

    await runAction(
      () => editPlaygroundById(selectedProject.id, editData),
      'Project updated.',
      editDialogRef.current,
    )
  }

  async function handleDelete() {
    if (!selectedProject) return

    const deleted = await runAction(
      () => deletePlaygroundById(selectedProject.id),
      'Project deleted.',
      deleteDialogRef.current,
    )
    if (deleted) {
      setSelectedProject(null)
    }
  }

  return (
    <>
      {feedback && (
        <p
          role={feedback.kind === 'error' ? 'alert' : 'status'}
          className={`border-b border-white/[0.06] px-5 py-3 text-xs sm:px-6 ${
            feedback.kind === 'error' ? 'text-rose-300' : 'text-emerald-300'
          }`}
        >
          {feedback.message}
        </p>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.07] text-[11px] font-medium text-slate-400">
              <th scope="col" className="px-5 py-3 font-medium sm:px-6">Project</th>
              <th scope="col" className="px-4 py-3 font-medium">Template</th>
              <th scope="col" className="px-4 py-3 font-medium">Created</th>
              <th scope="col" className="px-4 py-3 font-medium">User</th>
              <th scope="col" className="w-12 px-4 py-3 font-medium"><span className="sr-only">Actions</span></th>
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
                <td className="px-4 py-3.5">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label={`Actions for ${project.title}`}
                      className="grid size-8 place-items-center rounded-lg text-lg text-slate-400 transition hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/50"
                    >
                      <span aria-hidden="true">⋯</span>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="w-48 rounded-xl border border-white/10 bg-[#18191d] p-1.5 text-zinc-300 shadow-xl"
                    >
                      <DropdownMenuItem
                        disabled={isPending}
                        onClick={() => {
                          setFeedback(null)
                          void runAction(
                            () => setPlaygroundStarMarked(project.id, !project.isFavorite),
                            project.isFavorite ? 'Removed from starred projects.' : 'Added to starred projects.',
                          )
                        }}
                        className="rounded-lg px-2.5 py-2 text-xs text-zinc-300"
                      >
                        <span aria-hidden="true" className="w-4 text-amber-300">{project.isFavorite ? '★' : '☆'}</span>
                        {project.isFavorite ? 'Remove from starred' : 'Add to starred'}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        disabled={isPending}
                        onClick={() => {
                          openEditDialog(project)
                        }}
                        className="rounded-lg px-2.5 py-2 text-xs text-zinc-300"
                      >
                        <span aria-hidden="true" className="w-4">✎</span>
                        Edit project
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        disabled={isPending}
                        onClick={() => {
                          void runAction(
                            () => duplicatePlaygroundById(project.id),
                            'Project duplicated.',
                          )
                        }}
                        className="rounded-lg px-2.5 py-2 text-xs text-zinc-300"
                      >
                        <span aria-hidden="true" className="w-4">⧉</span>
                        Duplicate project
                      </DropdownMenuItem>
                      <DropdownMenuSeparator className="my-1 bg-white/[0.07]" />
                      <DropdownMenuItem
                        disabled={isPending}
                        onClick={() => {
                          openDeleteDialog(project)
                        }}
                        className="rounded-lg px-2.5 py-2 text-xs text-rose-300 data-[variant=destructive]:text-rose-300"
                      >
                        <span aria-hidden="true" className="w-4">×</span>
                        Delete project
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dialog
        ref={editDialogRef}
        aria-labelledby="edit-project-title"
        onClick={(event) => {
          if (event.target === event.currentTarget && !isPending) {
            event.currentTarget.close()
          }
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-white/10 bg-[#15161a] p-0 text-white shadow-2xl backdrop:bg-black/75"
      >
        <form onSubmit={handleUpdate} className="p-5 sm:p-6">
          <h2 id="edit-project-title" className="text-lg font-semibold">Edit project</h2>
          <p className="mt-1 text-xs text-zinc-400">Update the project details shown on your dashboard.</p>
          <label htmlFor="edit-project-name" className="mt-5 block text-xs font-medium text-zinc-200">
            Project name
          </label>
          <input
            id="edit-project-name"
            value={editData.title}
            onChange={(event) => setEditData((current) => ({ ...current, title: event.target.value }))}
            maxLength={50}
            required
            className="mt-2 h-10 w-full rounded-lg border border-white/10 bg-[#0f1012] px-3 text-sm text-white outline-none focus:border-orange-300/40"
          />
          <label htmlFor="edit-project-description" className="mt-4 block text-xs font-medium text-zinc-200">
            Description
          </label>
          <textarea
            id="edit-project-description"
            value={editData.description}
            onChange={(event) => setEditData((current) => ({ ...current, description: event.target.value }))}
            maxLength={500}
            rows={3}
            className="mt-2 w-full resize-y rounded-lg border border-white/10 bg-[#0f1012] px-3 py-2 text-sm text-white outline-none focus:border-orange-300/40"
          />
          {dialogError && <p role="alert" className="mt-3 text-xs text-rose-300">{dialogError}</p>}
          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              disabled={isPending}
              onClick={() => editDialogRef.current?.close()}
              className="h-9 rounded-lg border border-white/10 px-3 text-xs font-medium text-zinc-300 hover:bg-white/[0.05] disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="h-9 rounded-lg bg-orange-300 px-3 text-xs font-semibold text-[#17100b] hover:bg-orange-200 disabled:opacity-50"
            >
              {isPending ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </form>
      </dialog>

      <dialog
        ref={deleteDialogRef}
        aria-labelledby="delete-project-title"
        onClick={(event) => {
          if (event.target === event.currentTarget && !isPending) {
            event.currentTarget.close()
          }
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-white/10 bg-[#15161a] p-0 text-white shadow-2xl backdrop:bg-black/75"
      >
        <div className="p-5 sm:p-6">
          <h2 id="delete-project-title" className="text-lg font-semibold">Delete project?</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Delete <span className="font-medium text-zinc-200">{selectedProject?.title}</span>? This cannot be undone.
          </p>
          {dialogError && <p role="alert" className="mt-3 text-xs text-rose-300">{dialogError}</p>}
          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              disabled={isPending}
              onClick={() => deleteDialogRef.current?.close()}
              className="h-9 rounded-lg border border-white/10 px-3 text-xs font-medium text-zinc-300 hover:bg-white/[0.05] disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => void handleDelete()}
              className="h-9 rounded-lg bg-rose-500 px-3 text-xs font-semibold text-white hover:bg-rose-400 disabled:opacity-50"
            >
              {isPending ? 'Deleting...' : 'Delete project'}
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
