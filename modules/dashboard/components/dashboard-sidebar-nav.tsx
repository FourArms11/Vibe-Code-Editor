'use client'

import Link from 'next/link'
import {
  ArrowRightIcon,
  ClockCounterClockwiseIcon,
  CodeIcon,
  FolderNotchOpenIcon,
  HouseIcon,
  SignOutIcon,
  SquaresFourIcon,
  StarIcon,
} from '@phosphor-icons/react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '@/modules/dashboard/components/dashboard-sidebar'

type DashboardProject = {
  id: string
  title: string
  template: string
  isFavorite: boolean
}

type DashboardSidebarNavProps = {
  projects: DashboardProject[]
  displayName: string
  email?: string | null
  initials: string
  signOutAction: () => Promise<void>
}

export function DashboardSidebarNav({
  projects,
  displayName,
  email,
  initials,
  signOutAction,
}: DashboardSidebarNavProps) {
  const recentProjects = projects.slice(0, 5)
  const starredProjects = projects.filter((project) => project.isFavorite)

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-[#29292e] bg-[#111114] text-zinc-300 [--sidebar:#111114] [--sidebar-foreground:#e4e4e7] [--sidebar-accent:#252529] [--sidebar-accent-foreground:#fafafa] [--sidebar-border:#29292e] [--sidebar-primary:#fb923c] [--sidebar-primary-foreground:#18181b] [--sidebar-ring:#fb923c]"
    >
      <SidebarHeader className="p-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 overflow-hidden"
          aria-label="CurseForge dashboard"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-orange-300/20 bg-orange-300/[0.08] text-[11px] font-bold tracking-tight text-orange-200 shadow-[0_0_22px_rgba(251,146,60,0.08)]">
            CF
          </span>
          <span className="truncate text-sm font-semibold tracking-tight text-slate-100 group-data-[collapsible=icon]:hidden">
            Curse<span className="text-orange-300">Forge</span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarSeparator className="mx-3 w-auto bg-[#29292e]" />

      <SidebarContent className="gap-5 px-2 py-3">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              <SidebarMenuItem>
                <SidebarMenuButton
                  render={<Link href="/" />}
                  tooltip="Home"
                  className="h-9 rounded-lg px-3 text-zinc-400 hover:bg-[#252529] hover:text-zinc-50"
                >
                  <HouseIcon className="text-zinc-500" weight="duotone" />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  render={<Link href="/dashboard" />}
                  isActive
                  tooltip="Dashboard"
                  className="h-9 rounded-lg px-3 text-zinc-300 data-[active=true]:bg-orange-400/10 data-[active=true]:text-orange-100 hover:bg-[#252529] hover:text-zinc-50"
                >
                  <SquaresFourIcon className="text-orange-300" weight="duotone" />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="h-7 px-3 text-[10px] tracking-[0.14em] text-zinc-500">
            <StarIcon className="mr-2 size-3.5 text-amber-300/80" weight="duotone" />
            Starred
          </SidebarGroupLabel>
          <SidebarGroupContent>
            {starredProjects.length > 0 ? (
              <SidebarMenu className="gap-0.5">
                {starredProjects.map((project) => (
                  <SidebarMenuItem key={project.id}>
                    <SidebarMenuButton
                      render={<Link href={`/dashboard#project-${project.id}`} />}
                      tooltip={`${project.title} · ${project.template}`}
                      className="h-8 rounded-lg px-3 text-xs text-zinc-400 hover:bg-[#252529] hover:text-zinc-50"
                    >
                      <StarIcon className="text-amber-300" weight="fill" />
                      <span className="truncate">{project.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            ) : (
              <p className="px-3 py-1 text-[11px] text-zinc-600 group-data-[collapsible=icon]:hidden">
                Starred projects will appear here.
              </p>
            )}
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="h-7 px-3 text-[10px] tracking-[0.14em] text-zinc-500">
            <ClockCounterClockwiseIcon className="mr-2 size-3.5 text-zinc-500" />
            Recent
          </SidebarGroupLabel>
          <SidebarGroupContent>
            {recentProjects.length > 0 ? (
              <SidebarMenu className="gap-0.5">
                {recentProjects.map((project) => (
                  <SidebarMenuItem key={project.id}>
                    <SidebarMenuButton
                      render={<Link href={`/dashboard#project-${project.id}`} />}
                      tooltip={`${project.title} · ${project.template}`}
                      className="h-8 rounded-lg px-3 text-xs text-zinc-400 hover:bg-[#252529] hover:text-zinc-50"
                    >
                      <CodeIcon className="text-orange-300/70" weight="duotone" />
                      <span className="truncate">{project.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
                {projects.length > recentProjects.length && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      render={<Link href="/dashboard#projects" />}
                      className="h-8 rounded-lg px-3 text-[11px] text-zinc-500 hover:bg-[#252529] hover:text-orange-200"
                    >
                      <ArrowRightIcon className="text-orange-300" />
                      <span>View all projects</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
              </SidebarMenu>
            ) : (
              <p className="flex items-center gap-2 px-3 py-1 text-[11px] text-zinc-600 group-data-[collapsible=icon]:hidden">
                <FolderNotchOpenIcon className="size-3.5 shrink-0 text-zinc-700" />
                Your recent projects will appear here.
              </p>
            )}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-[#29292e] p-3">
        <div className="flex min-w-0 items-center gap-2.5 rounded-xl px-1 py-1">
          <span className="grid size-8 shrink-0 place-items-center rounded-full border border-orange-300/20 bg-orange-300/[0.08] text-[10px] font-semibold text-orange-100">
            {initials}
          </span>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-xs font-medium text-zinc-200">{displayName}</p>
            {email && <p className="truncate text-[10px] text-zinc-500">{email}</p>}
          </div>
          <form action={signOutAction} className="group-data-[collapsible=icon]:hidden">
            <button
              type="submit"
              aria-label="Sign out"
              title="Sign out"
              className="grid size-7 place-items-center rounded-lg text-zinc-500 transition hover:bg-[#252529] hover:text-orange-200"
            >
              <SignOutIcon className="text-current" size={15} weight="bold" />
            </button>
          </form>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
