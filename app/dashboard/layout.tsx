import type { ReactNode } from 'react'
import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { signOut } from '@/auth'
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/modules/dashboard/components/dashboard-sidebar'
import { DashboardSidebarNav } from '@/modules/dashboard/components/dashboard-sidebar-nav'
import { getDashboardData } from '@/modules/dashboard/data'

async function signOutFromDashboard() {
  'use server'
  await signOut({ redirectTo: '/' })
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

async function AuthenticatedDashboardLayout({ children }: { children: ReactNode }) {
  await connection()
  const dashboard = await getDashboardData()

  if (!dashboard) {
    redirect('/auth/sign-in?callbackUrl=%2Fdashboard')
  }

  const displayName = dashboard.user.name?.trim() || dashboard.user.email?.split('@')[0] || 'Creator'

  return (
    <SidebarProvider defaultOpen className="bg-[#0b0b0d] text-white">
      <DashboardSidebarNav
        projects={dashboard.projects}
        displayName={displayName}
        email={dashboard.user.email}
        initials={getInitials(displayName)}
        signOutAction={signOutFromDashboard}
      />
      <SidebarInset className="min-h-svh bg-[#0b0b0d] text-white">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-white/[0.07] bg-[#0b0b0d]/90 px-4 backdrop-blur-xl sm:px-7">
          <SidebarTrigger
            aria-label="Toggle dashboard sidebar"
            className="text-slate-400 hover:bg-white/[0.06] hover:text-white"
          />
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <span className="text-slate-500">CurseForge</span>
            <span className="text-slate-700">/</span>
            <span className="truncate font-medium text-slate-200">Dashboard</span>
          </div>
          <span className="ml-auto flex items-center gap-2 text-[10px] text-slate-500">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Saved projects
          </span>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-svh place-items-center bg-[#0b0b0d] font-sans text-sm text-slate-400">
          Loading your dashboard...
        </div>
      }
    >
      <AuthenticatedDashboardLayout>{children}</AuthenticatedDashboardLayout>
    </Suspense>
  )
}
