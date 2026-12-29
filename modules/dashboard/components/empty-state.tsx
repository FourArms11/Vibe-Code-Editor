import Image from 'next/image'
import Link from 'next/link'

export default function EmptyState() {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center px-6 py-10 text-center">
      <Image
        src="/empty-state.svg"
        alt=""
        width={176}
        height={176}
        loading="eager"
        className="mb-3 size-36 object-contain sm:size-40"
        aria-hidden="true"
      />
      <h3 className="text-base font-semibold text-zinc-100">No projects found</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-400">
        Your projects will show up here once you start building in your workspace.
      </p>
      <Link
        href="/workspace"
        className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-orange-300 px-4 text-xs font-semibold text-[#17100b] transition hover:bg-orange-200"
      >
        Open workspace <span aria-hidden="true">→</span>
      </Link>
    </div>
  )
}
