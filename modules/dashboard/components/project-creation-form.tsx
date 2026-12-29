'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import {
  createProjectAction,
  type ProjectCreationState,
} from '@/modules/dashboard/actions/create-project'

const templates = [
  { value: 'REACT', name: 'React', detail: 'Build interactive user interfaces', mark: '⚛' },
  { value: 'NEXTJS', name: 'Next.js', detail: 'Full-stack React applications', mark: 'N' },
  { value: 'EXPRESS', name: 'Express', detail: 'Node.js APIs and web servers', mark: 'Ex' },
  { value: 'VUE', name: 'Vue', detail: 'Approachable progressive UI', mark: 'V' },
  { value: 'HONO', name: 'Hono', detail: 'Small, fast web applications', mark: 'H' },
  { value: 'ANGULAR', name: 'Angular', detail: 'Structured web applications', mark: 'A' },
] as const

const initialState: ProjectCreationState = { error: null }

export default function ProjectCreationForm({
  compact = false,
  onCancel,
}: {
  compact?: boolean
  onCancel?: () => void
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

      <fieldset className={compact ? 'mt-5' : 'mt-8'}>
        <legend className="text-sm font-medium text-zinc-200">Choose a language or framework</legend>
        <div className={`mt-3 grid gap-2 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
          {templates.map((template, index) => (
            <label
              key={template.value}
              className={`group flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.08] bg-[#111216] transition hover:border-white/20 has-[:checked]:border-orange-300/40 has-[:checked]:bg-orange-300/[0.06] ${compact ? 'min-h-20 p-3' : 'min-h-24 p-4'}`}
            >
              <input
                className="peer sr-only"
                type="radio"
                name="template"
                value={template.value}
                defaultChecked={index === 0}
                required
              />
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] font-mono text-sm font-semibold text-zinc-300 transition group-has-[:checked]:border-orange-300/25 group-has-[:checked]:bg-orange-300/10 group-has-[:checked]:text-orange-200">
                {template.mark}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-zinc-100">{template.name}</span>
                <span className="mt-1 block text-xs leading-5 text-zinc-500">{template.detail}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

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
            Cancel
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
