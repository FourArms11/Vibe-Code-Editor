import { auth, signOut } from '@/auth'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ThemeToggle } from '@/modules/components/theme-switcher'
import { connection } from 'next/server'
import Link from 'next/link'
import { Suspense } from 'react'

type HeaderUser = {
  name?: string | null
  email?: string | null
  image?: string | null
}

async function signOutFromHeader() {
  'use server'
  await signOut({ redirectTo: '/' })
}

function HeaderContent({ user }: { user: HeaderUser | null }) {
  const displayName = user?.name?.trim() || user?.email?.split('@')[0] || 'Your account'
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase() || 'U'

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#090b12]/85 font-sans text-white backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="CurseForge home">
          <span className="grid size-9 place-items-center rounded-xl border border-orange-300/20 bg-gradient-to-br from-orange-300/20 to-orange-500/[0.04] text-sm font-bold text-orange-200 shadow-[0_0_24px_rgba(251,146,60,0.08)]">
            C
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-100 sm:text-base">
            Curse<span className="text-orange-300">Forge</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          <Link href="/#features" className="text-xs text-slate-400 transition hover:text-white">Features</Link>
          <Link href="/#workspace" className="text-xs text-slate-400 transition hover:text-white">Workspace</Link>
          <Link href="/#get-started" className="text-xs text-slate-400 transition hover:text-white">Get started</Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-orange-300 px-3.5 text-xs font-semibold text-[#17100b] transition hover:bg-orange-200 sm:h-10 sm:px-4 sm:text-sm"
              >
                Start building <span aria-hidden="true">→</span>
              </Link>

              <details className="group relative">
                <summary
                  aria-label="Open profile menu"
                  className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full outline-none ring-offset-2 ring-offset-[#090b12] transition hover:ring-2 hover:ring-orange-300/50 focus-visible:ring-2 focus-visible:ring-orange-300 [&::-webkit-details-marker]:hidden"
                >
                  <Avatar size="default" className="size-9 border border-white/10">
                    {user.image && <AvatarImage src={user.image} alt={displayName} />}
                    <AvatarFallback className="bg-orange-300/15 text-xs font-semibold text-orange-100">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </summary>

                <div className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-64 rounded-xl border border-white/10 bg-[#11141d] p-2 shadow-[0_18px_60px_rgba(0,0,0,0.55)]">
                  <div className="border-b border-white/[0.08] px-3 py-2.5">
                    <p className="truncate text-sm font-medium text-white">{displayName}</p>
                    {user.email && <p className="mt-0.5 truncate text-xs text-slate-500">{user.email}</p>}
                  </div>
                  <Link
                    href="/dashboard"
                    className="mt-1 flex rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                  >
                    Your workspace
                  </Link>
                  <form action={signOutFromHeader}>
                    <button
                      type="submit"
                      className="flex w-full rounded-lg px-3 py-2.5 text-left text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                    >
                      Sign out
                    </button>
                  </form>
                </div>
              </details>
            </>
          ) : (
            <>
              <Link
                href="/auth/sign-in"
                className="hidden px-2 py-2 text-xs font-medium text-slate-300 transition hover:text-white sm:inline-flex sm:text-sm"
              >
                Sign in
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-orange-300 px-3.5 text-xs font-semibold text-[#17100b] transition hover:bg-orange-200 sm:h-10 sm:px-4 sm:text-sm"
              >
                Start building <span aria-hidden="true">→</span>
              </Link>
            </>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

async function AuthenticatedHeader() {
  await connection()
  const session = await auth()
  return <HeaderContent user={session?.user ?? null} />
}

export default function Header() {
  return (
    <Suspense fallback={<HeaderContent user={null} />}>
      <AuthenticatedHeader />
    </Suspense>
  )
}
