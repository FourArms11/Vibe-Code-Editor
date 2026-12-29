'use client'

import { useRef } from 'react'
import ProjectCreationForm from '@/modules/dashboard/components/project-creation-form'

export default function AddNewProject() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="group relative flex min-h-36 w-full items-center justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#17181c] p-5 text-left transition hover:border-orange-300/25 hover:bg-[#1b1b20] sm:min-h-40 sm:p-7"
      >
        <span aria-hidden="true" className="pointer-events-none absolute -right-4 -top-8 size-36 rounded-full bg-orange-300/[0.08] blur-3xl" />
        <span className="relative flex min-w-0 items-center gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-lg text-slate-300 transition group-hover:border-orange-300/25 group-hover:text-orange-200">
            +
          </span>
          <span>
            <span className="block text-sm font-semibold text-slate-200">Create Project</span>
            <span className="mt-1 block text-xs text-slate-400">Choose a language or environment</span>
          </span>
        </span>
        <span aria-hidden="true" className="relative ml-3 hidden font-mono text-2xl text-orange-200/60 sm:block">&lt;/&gt;</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close()
          }
        }}
        className="m-auto max-h-[90svh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#15161a] p-0 text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-orange-300">NEW PROJECT</p>
              <h2 id="project-dialog-title" className="mt-2 text-xl font-semibold tracking-tight">
                Choose your starting point
              </h2>
              <p className="mt-2 text-sm leading-5 text-zinc-400">
                Name your project and pick a language or framework.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close project dialog"
              onClick={() => dialogRef.current?.close()}
              className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 text-zinc-400 transition hover:bg-white/[0.05] hover:text-white"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="mt-6">
            <ProjectCreationForm
              compact
              onCancel={() => dialogRef.current?.close()}
            />
          </div>
        </div>
      </dialog>
    </>
  )
}
