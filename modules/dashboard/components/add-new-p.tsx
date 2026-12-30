'use client'

import { useRef, useState } from 'react'
import ProjectCreationFlow from '@/modules/dashboard/components/project-creation-flow'

export default function AddNewProject() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [flowKey, setFlowKey] = useState(0)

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
            <span className="block text-sm font-semibold text-slate-200">Add New</span>
            <span className="mt-1 block text-xs text-slate-400">Create a new playground</span>
          </span>
        </span>
        <span aria-hidden="true" className="relative ml-3 hidden font-mono text-2xl text-orange-200/60 sm:block">&lt;/&gt;</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClose={() => setFlowKey((key) => key + 1)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close()
          }
        }}
        className="m-auto max-h-[90svh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-xl border border-white/[0.1] bg-[#0e0e10] p-0 text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <ProjectCreationFlow
          key={flowKey}
          compact
          onCancel={() => dialogRef.current?.close()}
        />
      </dialog>
    </>
  )
}
