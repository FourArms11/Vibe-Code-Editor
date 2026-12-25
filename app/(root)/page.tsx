import Link from 'next/link'

const features = [
  {
    number: '01',
    title: 'Build with natural language',
    description:
      'Describe the experience you want. Turn a rough idea into a working starting point without breaking your flow.',
    tag: 'AI assisted',
  },
  {
    number: '02',
    title: 'Stay in your creative flow',
    description:
      'Keep your workspace, code, and next steps together so you can focus on making the product feel right.',
    tag: 'One workspace',
  },
  {
    number: '03',
    title: 'Iterate with confidence',
    description:
      'Make small changes, see what they do, and shape your project one clear step at a time.',
    tag: 'Fast feedback',
  },
]

const codeLines = [
  <><span className="text-violet-300">import</span> {'{'} createApp {'}'} <span className="text-violet-300">from</span> <span className="text-emerald-300">&apos;@curseforge/core&apos;</span></>,
  <>&nbsp;</>,
  <><span className="text-violet-300">const</span> app = <span className="text-amber-200">createApp</span>({'{'}</>,
  <>&nbsp;&nbsp;name: <span className="text-emerald-300">&apos;your-next-idea&apos;</span>,</>,
  <>&nbsp;&nbsp;theme: <span className="text-emerald-300">&apos;midnight&apos;</span>,</>,
  <>{'}'})</>,
  <>&nbsp;</>,
  <><span className="text-violet-300">export default</span> app</>,
]

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-[#090b12] font-sans text-white">
      <section className="relative isolate">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-[34rem] w-[55rem] -translate-x-1/2 rounded-full bg-orange-500/10 blur-[110px]" />
          <div className="absolute top-80 -right-40 h-80 w-80 rounded-full bg-violet-500/10 blur-[100px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        </div>

        <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:px-12 lg:py-24">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-300/20 bg-orange-400/[0.07] px-3.5 py-2 text-xs font-medium tracking-wide text-orange-200">
              <span className="size-1.5 rounded-full bg-orange-300 shadow-[0_0_12px_rgba(253,186,116,0.9)]" />
              YOUR IDEAS, IN BUILD MODE
            </div>

            <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Make your next idea
              <span className="mt-2 block bg-gradient-to-r from-orange-200 via-orange-400 to-amber-200 bg-clip-text text-transparent">
                impossible to ignore.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              A calmer way to turn a spark into software. Describe what you want to build, shape it with AI, and keep moving.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-orange-400 px-5 text-sm font-semibold text-[#17100b] shadow-[0_8px_32px_rgba(251,146,60,0.2)] transition hover:-translate-y-0.5 hover:bg-orange-300"
              >
                Start building
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="#workspace"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-5 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.07]"
              >
                Explore the workspace
              </Link>
            </div>

            <div className="mt-9 flex items-center gap-3 text-xs text-slate-500">
              <div className="flex -space-x-2">
                <span className="grid size-7 place-items-center rounded-full border-2 border-[#090b12] bg-orange-300/20 text-[10px] text-orange-100">AI</span>
                <span className="grid size-7 place-items-center rounded-full border-2 border-[#090b12] bg-violet-300/20 text-[10px] text-violet-100">&lt;/&gt;</span>
                <span className="grid size-7 place-items-center rounded-full border-2 border-[#090b12] bg-emerald-300/20 text-[10px] text-emerald-100">+</span>
              </div>
              <span>From first thought to first commit.</span>
            </div>
          </div>

          <div id="workspace" className="relative mx-auto w-full max-w-2xl lg:ml-auto">
            <div aria-hidden="true" className="absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-orange-400/10 via-violet-500/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1019]/95 shadow-[0_32px_100px_rgba(0,0,0,0.55)]">
              <div className="flex h-12 items-center justify-between border-b border-white/[0.07] px-4">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ff6b68]/80" />
                  <span className="size-2.5 rounded-full bg-[#f5bd4f]/80" />
                  <span className="size-2.5 rounded-full bg-[#61c554]/80" />
                </div>
                <div className="rounded-md border border-white/[0.07] bg-white/[0.03] px-3 py-1 text-[10px] text-slate-500">
                  curseforge / workspace
                </div>
                <span className="text-[10px] text-slate-500">● Ready</span>
              </div>

              <div className="grid min-h-[330px] grid-cols-[122px_1fr] sm:grid-cols-[150px_1fr]">
                <aside className="border-r border-white/[0.07] bg-black/10 p-3">
                  <p className="mb-4 px-2 text-[9px] font-semibold tracking-[0.16em] text-slate-600">EXPLORER</p>
                  <p className="rounded-md bg-white/[0.06] px-2 py-1.5 text-[10px] text-slate-300">⌄ &nbsp; my-project</p>
                  <p className="mt-1 rounded-md border border-orange-300/10 bg-orange-300/[0.08] px-2 py-1.5 text-[10px] text-orange-200">◇ &nbsp; app.tsx</p>
                  <p className="px-2 py-1.5 text-[10px] text-slate-500">◇ &nbsp; styles.css</p>
                  <p className="px-2 py-1.5 text-[10px] text-slate-500">◇ &nbsp; package.json</p>
                  <div className="mt-8 rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5">
                    <p className="text-[9px] font-medium text-slate-400">PROJECT STATUS</p>
                    <p className="mt-2 flex items-center gap-1.5 text-[9px] text-emerald-300"><span className="size-1 rounded-full bg-emerald-300" /> All changes saved</p>
                  </div>
                </aside>

                <div className="min-w-0">
                  <div className="flex h-9 items-center gap-2 border-b border-white/[0.06] px-4 text-[10px]">
                    <span className="border-b border-orange-300 py-2 text-orange-200">app.tsx</span>
                    <span className="text-slate-600">styles.css</span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <div className="font-mono text-[10px] leading-[1.9] sm:text-[11px]">
                      {codeLines.map((line, index) => (
                        <div key={index} className="flex min-w-0">
                          <span className="mr-5 w-4 shrink-0 select-none text-right text-slate-700">{index + 1}</span>
                          <span className="truncate text-slate-300">{line}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 rounded-xl border border-violet-300/15 bg-gradient-to-br from-violet-400/[0.09] to-orange-300/[0.04] p-3.5">
                      <div className="flex items-center gap-2 text-[10px] font-medium text-violet-200">
                        <span className="grid size-5 place-items-center rounded-md bg-violet-300/15 text-[11px]">✦</span>
                        BUILD ASSISTANT
                        <span className="ml-auto rounded-full border border-violet-200/10 px-2 py-0.5 text-[8px] text-violet-200/60">READY</span>
                      </div>
                      <p className="mt-2.5 text-[10px] leading-5 text-slate-300">
                        “Give this project a warm, focused feel and make the first screen clear.”
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-[9px] text-slate-500">
                        <span>Context-aware suggestions</span>
                        <span className="text-violet-200">↗</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2 text-[9px] text-slate-600">
                <span>main &nbsp; · &nbsp; TypeScript</span>
                <span>UTF-8 &nbsp; · &nbsp; Ln 8, Col 1</span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 hidden rounded-xl border border-white/10 bg-[#151823]/95 px-4 py-3 shadow-xl sm:block">
              <p className="text-[9px] font-medium tracking-wide text-slate-500">YOUR NEXT STEP</p>
              <p className="mt-1 text-xs text-slate-200">Make the idea real <span className="ml-1 text-orange-300">↗</span></p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-white/[0.06] bg-[#0c0f17]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-orange-300">A BETTER WAY TO BUILD</p>
              <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Less setup. More making.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-400">
              The tools should help your ideas move forward, not get between you and the work.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.number} className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-200 hover:-translate-y-1 hover:border-orange-300/20 hover:bg-white/[0.04]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-orange-300/80">{feature.number}</span>
                  <span className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[9px] text-slate-500">{feature.tag}</span>
                </div>
                <h3 className="mt-8 text-lg font-medium text-slate-100">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{feature.description}</p>
                <div className="mt-7 h-px w-full bg-gradient-to-r from-orange-300/30 to-transparent" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="get-started" className="relative overflow-hidden border-t border-white/[0.06]">
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-orange-400/[0.045] to-transparent" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-5 py-16 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-orange-300">THE NEXT THING STARTS HERE</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Bring an idea. Leave with momentum.</h2>
            <p className="mt-2 text-sm text-slate-400">Your workspace is one sign-in away.</p>
          </div>
          <Link href="/dashboard" className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#11131a] transition hover:bg-orange-100">
            Get started
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
