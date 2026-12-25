import type { ReactNode } from 'react'
import { Suspense } from 'react'
import Link from 'next/link'
import { auth, signOut } from '@/auth'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from '@/modules/dashboard/components/dashboard-sidebar'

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
  const session = await auth()
  const user = session?.user

  if (!user?.id) {
    redirect('/auth/sign-in?callbackUrl=%2Fdashboard')
  }

  const displayName = user.name?.trim() || user.email?.split('@')[0] || 'Creator'
  const initials = getInitials(displayName)

  return (
    <SidebarProvider defaultOpen className="bg-[#090b12] text-white">
      <Sidebar
        collapsible="icon"
        className="border-r border-white/[0.07] bg-[#0d1019] text-slate-300"
      >
        <SidebarHeader className="p-4">
          <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden" aria-label="CurseForge dashboard">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-orange-300/20 bg-gradient-to-br from-orange-300/20 to-orange-500/[0.04] text-xs font-bold tracking-tight text-orange-100">
              CF
            </span>
            <span className="truncate text-sm font-semibold tracking-tight text-slate-100 group-data-[collapsible=icon]:hidden">
              Curse<span className="text-orange-300">Forge</span>
            </span>
          </Link>
        </SidebarHeader>

        <SidebarSeparator className="mx-4 w-auto bg-white/[0.07]" />

        <SidebarContent className="px-3 py-4">
          <SidebarGroup className="p-0">
            <SidebarGroupLabel className="px-3 text-[10px] tracking-[0.18em] text-slate-500">
              WORKSPACE
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={<Link href="/dashboard" />}
                    isActive
                    tooltip="Overview"
                    className="h-10 rounded-lg px-3 text-slate-300 data-[active=true]:bg-orange-300/10 data-[active=true]:text-orange-100 hover:bg-white/[0.05] hover:text-white"
                  >
                    <span aria-hidden="true" className="grid size-4 place-items-center text-sm">▦</span>
                    <span>Overview</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={<Link href="/workspace" />}
                    tooltip="Workspace"
                    className="h-10 rounded-lg px-3 text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  >
                    <span aria-hidden="true" className="grid size-4 place-items-center font-mono text-[10px]">&lt;/&gt;</span>
                    <span>Workspace</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={<Link href="/dashboard#projects" />}
                    tooltip="Your projects"
                    className="h-10 rounded-lg px-3 text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  >
                    <span aria-hidden="true" className="grid size-4 place-items-center text-sm">▤</span>
                    <span>Your projects</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup className="mt-7 p-0">
            <SidebarGroupLabel className="px-3 text-[10px] tracking-[0.18em] text-slate-500">
              DISCOVER
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={<Link href="/" />}
                    tooltip="Home"
                    className="h-10 rounded-lg px-3 text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  >
                    <span aria-hidden="true" className="grid size-4 place-items-center text-sm">⌂</span>
                    <span>Home</span>
                    <span aria-hidden="true" className="ml-auto text-xs text-slate-600 group-data-[collapsible=icon]:hidden">↗</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t border-white/[0.07] p-3">
          <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-2">
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-orange-300/20 bg-orange-300/10 text-xs font-semibold text-orange-100">
              {initials}
            </span>
            <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-xs font-medium text-slate-100">{displayName}</p>
              {user.email && <p className="truncate text-[10px] text-slate-500">{user.email}</p>}
            </div>
            <form action={signOutFromDashboard} className="group-data-[collapsible=icon]:hidden">
              <button
                type="submit"
                aria-label="Sign out"
                title="Sign out"
                className="grid size-8 place-items-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-orange-200"
              >
                <span aria-hidden="true" className="text-sm">↪</span>
              </button>
            </form>
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="min-h-svh bg-[#090b12] text-white">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-white/[0.07] bg-[#090b12]/85 px-4 backdrop-blur-xl sm:px-7">
          <SidebarTrigger className="text-slate-400 hover:bg-white/[0.06] hover:text-white" />
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <span className="text-slate-500">CurseForge</span>
            <span className="text-slate-700">/</span>
            <span className="truncate font-medium text-slate-200">Dashboard</span>
          </div>
          <span className="ml-auto hidden items-center gap-2 text-[10px] font-medium tracking-wide text-slate-500 sm:inline-flex">
            <span className="size-1.5 rounded-full bg-emerald-300" />
            ALL SYSTEMS READY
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
        <div className="grid min-h-svh place-items-center bg-[#090b12] font-sans text-sm text-slate-400">
          Loading your dashboard...
        </div>
      }
    >
      <AuthenticatedDashboardLayout>{children}</AuthenticatedDashboardLayout>
    </Suspense>
  )
}