"use client"

import { SpinnerGapIcon, WarningOctagonIcon } from '@phosphor-icons/react'
import Link from 'next/link'
import { type ReactNode, useState } from 'react'

export type SignInProvider = { id: string; name: string; icon: ReactNode }

export function SignInPage({
  brand,
  title,
  lead,
  providers,
  onSignIn,
  terms,
  corner,
}: {
  brand: ReactNode
  title: string
  lead: ReactNode
  providers: SignInProvider[]
  onSignIn: (providerId: string) => Promise<void> | void
  terms?: ReactNode
  corner?: ReactNode
}) {
  const [pending, setPending] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSignIn = async (id: string) => {
    setError(null)
    setPending(id)
    try {
      await onSignIn(id)
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "Couldn't sign you in. Try again.")
    } finally {
      setPending(null)
    }
  }

  return (
    <main className="relative isolate min-h-dvh overflow-hidden bg-[#090b12] font-sans text-white selection:bg-orange-300/30">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-64 left-[60%] h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-orange-400/[0.09] blur-[120px]" />
        <div className="absolute -bottom-80 -left-48 h-[42rem] w-[42rem] rounded-full bg-violet-500/[0.08] blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      </div>

      <header className="relative z-10 mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between border-b border-white/[0.07] px-5 sm:px-8 lg:border-0 lg:px-12">
        <Link href="/" className="flex items-center gap-2.5" aria-label="CurseForge home">
          {brand}
        </Link>
        {corner}
      </header>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 py-10 sm:px-8 lg:min-h-[calc(100dvh-72px)] lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-12 lg:py-8">
        <section className="order-2 max-w-xl lg:order-1">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-300/20 bg-orange-400/[0.07] px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] text-orange-200">
            <span className="size-1.5 rounded-full bg-orange-300 shadow-[0_0_12px_rgba(253,186,116,0.9)]" />
            YOUR IDEAS, IN BUILD MODE
          </div>
          <h1 className="max-w-lg text-4xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Make room for your{' '}
            <span className="mt-2 block bg-gradient-to-r from-orange-200 via-orange-400 to-amber-200 bg-clip-text text-transparent">
              next big idea.
            </span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
            Sign in and pick up where your creativity takes you. Your workspace is just one step away.
          </p>

          <div className="mt-9 max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0d1019]/90 shadow-[0_28px_80px_rgba(0,0,0,0.35)]">
            <div className="flex h-11 items-center justify-between border-b border-white/[0.07] px-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2 rounded-full bg-[#ff6b68]/80" />
                <span className="size-2 rounded-full bg-[#f5bd4f]/80" />
                <span className="size-2 rounded-full bg-[#61c554]/80" />
              </div>
              <span className="text-[10px] text-slate-500">your-next-idea / app.tsx</span>
              <span className="flex items-center gap-1.5 text-[10px] text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-300" />
                Ready
              </span>
            </div>
            <div className="space-y-2.5 px-4 py-5 font-mono text-[11px] sm:px-6">
              <p className="text-slate-600"><span className="mr-4 text-slate-700">01</span><span className="text-violet-300">const</span> idea = <span className="text-emerald-300">&quot;something great&quot;</span></p>
              <p className="text-slate-600"><span className="mr-4 text-slate-700">02</span><span className="text-violet-300">await</span> build(idea)</p>
              <p className="text-slate-600"><span className="mr-4 text-slate-700">03</span><span className="text-violet-300">export default</span> yourNextProject</p>
            </div>
            <div className="mx-4 mb-4 flex items-center gap-2.5 rounded-xl border border-violet-300/15 bg-gradient-to-r from-violet-400/[0.08] to-orange-300/[0.04] px-3.5 py-3 text-xs text-slate-300 sm:mx-6 sm:mb-6">
              <span className="grid size-6 place-items-center rounded-md bg-violet-300/15 text-violet-200" aria-hidden="true">✦</span>
              <span>Ideas in. Possibilities out.</span>
              <span className="ml-auto text-violet-200" aria-hidden="true">↗</span>
            </div>
          </div>
        </section>

        <section className="order-1 mx-auto w-full max-w-md lg:order-2" aria-labelledby="sign-in-title">
          <div className="rounded-3xl border border-white/10 bg-[#10131d]/90 p-6 shadow-[0_32px_100px_rgba(0,0,0,0.48)] backdrop-blur-xl sm:p-8">
            <div className="mb-7">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-orange-200">WELCOME TO YOUR WORKSPACE</p>
              <h2 id="sign-in-title" className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{lead}</p>
            </div>

            <div className="space-y-3">
              {providers.map(({ id, name, icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSignIn(id)}
                  disabled={pending !== null}
                  aria-label={`Continue with ${name}`}
                  className="group flex min-h-14 w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-3.5 text-left transition hover:-translate-y-0.5 hover:border-orange-300/35 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300 disabled:cursor-wait disabled:opacity-60 sm:px-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-[#090b12] text-slate-100">
                    {pending === id ? <SpinnerGapIcon className="size-5 animate-spin" aria-hidden="true" /> : icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-slate-100">Continue with {name}</span>
                    <span className="mt-0.5 block text-[11px] text-slate-500">Use your {name} account</span>
                  </span>
                  <span className="text-lg text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-orange-200" aria-hidden="true">→</span>
                </button>
              ))}
            </div>

            {error && (
              <p role="alert" className="mt-4 flex items-start gap-2 rounded-lg border border-red-400/20 bg-red-400/[0.07] px-3 py-2.5 text-sm text-red-200">
                <WarningOctagonIcon className="mt-0.5 size-4 shrink-0" weight="fill" aria-hidden="true" />
                {error}
              </p>
            )}

            <div className="my-6 flex items-center gap-3 text-[9px] font-medium tracking-[0.16em] text-slate-600">
              <span className="h-px flex-1 bg-white/[0.07]" />
              FAST &amp; SECURE SIGN-IN
              <span className="h-px flex-1 bg-white/[0.07]" />
            </div>

            {terms && <p className="text-center text-xs leading-5 text-slate-500">{terms}</p>}
          </div>

          <p className="mt-5 text-center text-xs text-slate-600">
            You’ll be redirected to your selected provider to sign in.
          </p>
        </section>
      </div>
    </main>
  )
}
