export default function AddRepo() {
  return (
    <a
      href="https://github.com/new"
      target="_blank"
      rel="noreferrer"
      className="group relative flex min-h-36 items-center justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#17181c] p-5 transition hover:border-violet-300/25 hover:bg-[#1b1b20] sm:min-h-40 sm:p-7"
    >
      <span aria-hidden="true" className="pointer-events-none absolute -right-4 -top-8 size-36 rounded-full bg-violet-400/[0.08] blur-3xl" />
      <span className="relative flex min-w-0 items-center gap-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-lg text-slate-300 transition group-hover:border-violet-300/25 group-hover:text-violet-200">
          +
        </span>
        <span>
          <span className="block text-sm font-semibold text-slate-200">Add New Repository</span>
          <span className="mt-1 block text-xs text-slate-400">Create a repository on GitHub</span>
        </span>
      </span>
      <span aria-hidden="true" className="relative ml-3 hidden font-mono text-2xl text-slate-500 sm:block">&lt;/&gt;</span>
    </a>
  )
}
