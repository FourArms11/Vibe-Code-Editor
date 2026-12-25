import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { auth } from '@/auth'
import { db } from '@/prisma/db'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'

export const metadata: Metadata = {
  title: 'Dashboard | CurseForge',
  description: 'Your CurseForge dashboard.',
}

async function DashboardContent() {
  await connection()
  const session = await auth()
  const userId = session?.user?.id

  if (!userId) {
    redirect('/auth/sign-in?callbackUrl=%2Fdashboard')
  }

  const projects = await db.playground.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
    select: {
      id: true,
      title: true,
      template: true,
      updatedAt: true,
      description: true,
    },
  })
  const displayName = session.user?.name?.trim() || session.user?.email?.split('@')[0] || 'Creator'
  const firstName = displayName.split(/\s+/)[0]

  return (
    <main className="relative min-h-[calc(100svh-4rem)] overflow-hidden px-5 py-9 font-sans text-white sm:px-8 sm:py-12 lg:px-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-56 right-[-8rem] h-[32rem] w-[42rem] rounded-full bg-orange-400/[0.07] blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>
      <div className="relative mx-auto max-w-7xl">
        <section className="flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#151823] via-[#10131d] to-[#101018] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.2)] sm:p-9 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-orange-300/15 bg-orange-300/[0.06] px-3 py-1.5 text-[10px] font-semibold tracking-[0.17em] text-orange-200">
              <span className="size-1.5 rounded-full bg-orange-300" />
              YOUR BUILD SPACE
            </p>
            <h1 className="mt-5 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl lg:text-5xl">
              Good to have you back, <span className="text-orange-200">{firstName}.</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Your ideas and projects, together in one place. What are we building today?
            </p>
          </div>
          <Link
            href="/workspace"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-orange-300 px-4 text-sm font-semibold text-[#17100b] shadow-[0_8px_32px_rgba(251,146,60,0.15)] transition hover:-translate-y-0.5 hover:bg-orange-200 lg:self-auto"
          >
            <span aria-hidden="true" className="text-base leading-none">+</span>
            Open workspace
          </Link>
        </section>

        <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Workspace summary">
          <article className="rounded-2xl border border-white/[0.08] bg-[#10131d]/80 p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-400">Your projects</p>
              <span aria-hidden="true" className="font-mono text-sm text-orange-200">▤</span>
            </div>
            <p className="mt-4 text-3xl font-semibold tracking-tight text-white">{projects.length}</p>
            <p className="mt-1 text-xs text-slate-500">Saved to your account</p>
          </article>
          <article className="rounded-2xl border border-white/[0.08] bg-[#10131d]/80 p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-400">Workspace</p>
              <span aria-hidden="true" className="font-mono text-sm text-violet-200">&lt;/&gt;</span>
            </div>
            <p className="mt-4 text-lg font-semibold text-white">Ready for your next idea</p>
            <p className="mt-1 text-xs text-slate-500">Your build space is ready</p>
          </article>
          <article className="rounded-2xl border border-white/[0.08] bg-[#10131d]/80 p-5 sm:col-span-2 xl:col-span-1">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-400">Quick start</p>
              <span aria-hidden="true" className="text-sm text-emerald-200">→</span>
            </div>
            <Link href="/workspace" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-orange-200">
              Explore the workspace <span aria-hidden="true">→</span>
            </Link>
            <p className="mt-1 text-xs text-slate-500">Pick up where your ideas begin</p>
          </article>
        </section>

        <section id="projects" className="mt-10 scroll-mt-24">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-orange-300">YOUR WORK</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-100 sm:text-2xl">Recent projects</h2>
            </div>
            <span className="rounded-full border border-white/[0.08] px-3 py-1 text-[10px] font-medium text-slate-400">
              {projects.length} {projects.length === 1 ? 'PROJECT' : 'PROJECTS'}
            </span>
          </div>

          {projects.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="group rounded-2xl border border-white/[0.08] bg-[#10131d]/80 p-5 transition hover:-translate-y-0.5 hover:border-orange-300/20 hover:bg-[#121622]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-10 place-items-center rounded-xl border border-orange-300/15 bg-orange-300/[0.07] text-orange-200">
                      <span aria-hidden="true" className="font-mono text-xs">&lt;/&gt;</span>
                    </span>
                    <span className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[9px] font-medium tracking-wide text-slate-400">
                      {project.template}
                    </span>
                  </div>
                  <h3 className="mt-5 truncate text-base font-semibold text-slate-100">{project.title}</h3>
                  <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-500">
                    {project.description || 'Your project is ready for its next iteration.'}
                  </p>
                  <p className="mt-4 border-t border-white/[0.06] pt-3 text-[10px] text-slate-500">
                    Updated {project.updatedAt.toLocaleDateString()}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.02] px-6 py-10 text-center">
              <span className="grid size-12 place-items-center rounded-2xl border border-orange-300/15 bg-orange-300/[0.07] text-orange-200">
                <span aria-hidden="true" className="font-mono text-sm">&lt;/&gt;</span>
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-200">Your first project starts with an idea</h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                Open your workspace to explore the editor. Projects you create will show up here.
              </p>
              <Link href="/workspace" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-200 transition hover:text-orange-100">
                Go to workspace <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="grid min-h-[calc(100svh-4rem)] place-items-center bg-[#090b12] font-sans text-sm text-slate-400">
          Loading your projects...
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  )
}
