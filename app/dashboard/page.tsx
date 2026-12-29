import type { Metadata } from 'next'
import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { getDashboardData } from '@/modules/dashboard/data'
import EmptyState from '@/modules/dashboard/components/empty-state'
import AddNewProject from '@/modules/dashboard/components/add-new-p'
import AddRepo from '@/modules/dashboard/components/add-repo'
import ProjectTable from '@/modules/dashboard/components/project-table'

export const metadata: Metadata = {
  title: 'Dashboard | CurseForge',
  description: 'Your CurseForge projects and workspaces.',
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase() || 'CF'
}

async function DashboardContent() {
  await connection()
  const dashboard = await getDashboardData()

  if (!dashboard) {
    redirect('/auth/sign-in?callbackUrl=%2Fdashboard')
  }

  const displayName = dashboard.user.name?.trim() || dashboard.user.email?.split('@')[0] || 'Creator'
  const initials = getInitials(displayName)

  return (
    <main className="min-h-[calc(100svh-3.5rem)] bg-[#0b0b0d] px-5 py-8 font-sans text-white sm:px-7 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-orange-300">YOUR BUILD SPACE</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Dashboard</h1>
          <p className="mt-2 text-sm text-slate-400">
            Welcome back, <span className="text-slate-200">{displayName}</span>. Pick up where you left off.
          </p>
        </div>

        <section className="grid gap-4 lg:grid-cols-2" aria-label="Quick actions">
          <AddNewProject />
          <AddRepo />
        </section>

        <section id="projects" className="mt-8 scroll-mt-20 overflow-hidden rounded-xl border border-white/[0.08] bg-[#111216]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-sm font-semibold text-slate-100">Your projects</h2>
              <p className="mt-1 text-xs text-slate-500">Your recent playgrounds in one place.</p>
            </div>
            <span className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[10px] text-slate-400">
              {dashboard.projects.length} {dashboard.projects.length === 1 ? 'PROJECT' : 'PROJECTS'}
            </span>
          </div>

          {dashboard.projects.length > 0 ? (
            <ProjectTable
              projects={dashboard.projects}
              displayName={displayName}
              initials={initials}
            />
          ) : (
            <EmptyState />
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
        <main className="grid min-h-[calc(100svh-3.5rem)] place-items-center bg-[#0b0b0d] font-sans text-sm text-slate-400">
          Loading your projects...
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  )
}
