'use client'

import { useState } from 'react'
import {
  projectTemplates,
  type ProjectTemplate,
  type ProjectTemplateCategory,
} from '@/modules/dashboard/components/project-templates'

const categories: ProjectTemplateCategory[] = ['All', 'Frontend', 'Backend', 'Fullstack']

type TemplateSelectProps = {
  onSelect: (template: ProjectTemplate) => void
  onClose?: () => void
}

export default function TemplateSelect({ onSelect, onClose }: TemplateSelectProps) {
  const [category, setCategory] = useState<ProjectTemplateCategory>('All')
  const [search, setSearch] = useState('')

  const visibleTemplates = projectTemplates.filter((template) => {
    const matchesCategory = category === 'All' || template.category === category
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || [
      template.name,
      template.detail,
      template.category,
      ...template.tags,
    ].some((value) => value.toLowerCase().includes(query))

    return matchesCategory && matchesSearch
  })

  return (
    <section className="p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="project-dialog-title" className="flex items-center gap-2 text-base font-semibold text-orange-300">
            <span aria-hidden="true">+</span> Select a Template
          </h2>
          <p className="mt-1 text-xs text-zinc-400">Choose a template to create your new playground</p>
        </div>
        {onClose && (
          <button
            type="button"
            aria-label="Close template picker"
            onClick={onClose}
            className="grid size-7 shrink-0 place-items-center rounded-md text-zinc-500 transition hover:bg-white/[0.06] hover:text-white"
          >
            <span aria-hidden="true">×</span>
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search templates</span>
          <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search templates..."
            className="h-10 w-full rounded-lg border border-white/10 bg-[#151619] pl-9 pr-3 text-xs text-white outline-none placeholder:text-zinc-500 focus:border-orange-300/40"
          />
        </label>
        <div className="flex flex-wrap gap-1 rounded-lg border border-white/[0.06] bg-[#151619] p-1" aria-label="Filter templates">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`rounded-md px-2.5 py-2 text-[10px] transition ${
                category === item
                  ? 'bg-white/[0.1] font-medium text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {visibleTemplates.length > 0 ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {visibleTemplates.map((template) => (
            <button
              key={template.value}
              type="button"
              onClick={() => onSelect(template.value)}
              className="group min-h-32 rounded-xl border border-white/[0.08] bg-[#111214] p-4 text-left transition hover:border-orange-300/35 hover:bg-[#151517] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/50"
            >
              <span className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] font-mono text-xs font-semibold text-orange-200">
                  {template.mark}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-zinc-100">{template.name}</span>
                    <span className="rounded-full border border-white/[0.08] px-2 py-0.5 text-[9px] text-zinc-400">
                      {template.category}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-zinc-400">{template.detail}</span>
                </span>
              </span>
              <span className="mt-3 flex flex-wrap gap-1.5 pl-12">
                {template.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/[0.07] bg-white/[0.025] px-2 py-0.5 text-[9px] text-zinc-500">
                    {tag}
                  </span>
                ))}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="mt-5 rounded-lg border border-dashed border-white/10 px-4 py-8 text-center text-sm text-zinc-400">
          No templates match that search. Try another name or category.
        </p>
      )}
    </section>
  )
}
