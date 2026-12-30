'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import {
  createProjectAction,
  type ProjectCreationState,
} from '@/modules/dashboard/actions/create-project'
import type { ProjectTemplate } from '@/modules/dashboard/components/project-templates'

const initialState: ProjectCreationState = { error: null }

export default function ProjectCreationForm({
  compact = false,
  onCancel,
  cancelLabel = 'Cancel',
  selectedTemplate,
}: {
  compact?: boolean
  onCancel?: () => void
  cancelLabel?: string
  selectedTemplate: ProjectTemplate
}) {
  const [state, formAction, pending] = useActionState(createProjectAction, initialState)

  return (
    <form action={formAction}>
      <label htmlFor="projectName" className={`${compact ? 'text-xs' : 'text-sm'} font-medium text-zinc-200`}>
        Project name
      </label>
      <input
        id="projectName"
        name="projectName"
        type="text"
        required
        maxLength={50}
        placeholder="my-awesome-project"
        className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-[#111216] px-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-300/50 focus:ring-2 focus:ring-orange-300/10"
      />

      <input type="hidden" name="template" value={selectedTemplate} />

      {state.error && (
        <p role="alert" className="mt-4 text-sm text-rose-300">
          {state.error}
        </p>
      )}

      <div className={`${compact ? 'mt-5' : 'mt-8'} flex flex-wrap items-center gap-3`}>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-orange-300 px-4 text-sm font-semibold text-[#17100b] transition hover:bg-orange-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? 'Creating project...' : 'Create project'}
          {!pending && <span aria-hidden="true">→</span>}
        </button>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-white/10 px-4 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.05] hover:text-white"
          >
            {cancelLabel}
          </button>
        ) : (
          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-white/10 px-4 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.05] hover:text-white"
          >
            Cancel
          </Link>
        )}
      </div>
      <p className="mt-4 text-xs leading-5 text-zinc-500">
        This adds the project to your dashboard. The editor scaffold will be connected next.
      </p>
    </form>
  )
}
