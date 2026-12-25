import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#090b12] font-sans text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <Link href="/" className="font-semibold tracking-tight text-slate-300">
          Curse<span className="text-orange-300">Forge</span>
        </Link>
        <p>Make room for your next big idea.</p>
        <span>© CurseForge</span>
      </div>
    </footer>
  )
}
