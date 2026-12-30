import type { Metadata } from 'next'
import Link from 'next/link'
import ProjectCreationFlow from '@/modules/dashboard/components/project-creation-flow'

export const metadata: Metadata = {
  title: 'New project | CurseForge',
  description: 'Choose a language or framework for your new project.',
}

export default function NewProjectPage() {
  return (
    <main className="min-h-[calc(100svh-3.5rem)] bg-[#0b0b0d] px-5 py-8 font-sans text-white sm:px-7 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-500 transition hover:text-orange-200"
        >
          <span aria-hidden="true">←</span> Back to dashboard
        </Link>
        <div className="mt-7 rounded-2xl border border-white/[0.08] bg-[#15161a] p-5 sm:p-8">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-orange-300">NEW PROJECT</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Choose your starting point
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
            Name your project and choose the language or framework you want to build with.
          </p>
          <div className="mt-8">
            <ProjectCreationFlow />
          </div>
        </div>
      </div>
    </main>
  )
}
