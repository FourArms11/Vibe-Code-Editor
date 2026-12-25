import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Your workspace | CurseForge',
  description: 'Your signed-in CurseForge workspace.',
}

export default function WorkspacePage() {
  return (
    <div className="relative isolate min-h-[70vh] overflow-hidden bg-[#090b12] font-sans text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-64 left-1/2 h-[36rem] w-[52rem] -translate-x-1/2 rounded-full bg-orange-400/[0.08] blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      </div>

      <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-emerald-200">
              <span className="size-1.5 rounded-full bg-emerald-300" />
              YOUR WORKSPACE
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              Ready when you are.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Your account is connected. This is where your projects and recent work will live.
            </p>
          </div>
          <Link
            href="/#workspace"
            className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-orange-300 px-4 text-sm font-semibold text-[#17100b] transition hover:bg-orange-200 sm:self-auto"
          >
            Explore the editor preview <span aria-hidden="true">→</span>
          </Link>
        </div>

        <section className="mt-12 rounded-2xl border border-white/10 bg-[#10131d]/80 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-100">Your projects</h2>
              <p className="mt-1 text-sm text-slate-500">Projects you create will appear here.</p>
            </div>
            <span className="rounded-full border border-white/[0.08] px-3 py-1 text-[10px] font-medium tracking-wide text-slate-500">
              0 PROJECTS
            </span>
          </div>

          <div className="mt-7 flex min-h-56 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-5 py-10 text-center">
            <span className="grid size-12 place-items-center rounded-2xl border border-orange-300/15 bg-orange-300/[0.07] text-xl text-orange-200" aria-hidden="true">
              +
            </span>
            <h3 className="mt-4 text-base font-medium text-slate-200">Your first project starts with an idea</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
              The editor preview is ready to explore. Project creation and saved work will be added to this workspace next.
            </p>
            <Link href="/#workspace" className="mt-5 text-sm font-medium text-orange-200 transition hover:text-orange-100">
              View the editor preview <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </section>
    </div>
  )
}
