'use client'

import { useState } from 'react'
import ProjectCreationForm from '@/modules/dashboard/components/project-creation-form'
import TemplateSelect from '@/modules/dashboard/components/template-select'
import {
  projectTemplates,
  type ProjectTemplate,
} from '@/modules/dashboard/components/project-templates'

type ProjectCreationFlowProps = {
  compact?: boolean
  onCancel?: () => void
}

export default function ProjectCreationFlow({
  compact = false,
  onCancel,
}: ProjectCreationFlowProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<ProjectTemplate | null>(null)
  const template = projectTemplates.find((item) => item.value === selectedTemplate)

  if (!template || !selectedTemplate) {
    return (
      <TemplateSelect
        onSelect={setSelectedTemplate}
        onClose={onCancel}
      />
    )
  }

  return (
    <section className={compact ? 'p-5 sm:p-6' : 'p-0'}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-orange-300">PROJECT SETUP</p>
          <h2 id="project-dialog-title" className="mt-2 text-lg font-semibold">Configure Your Project</h2>
          <p className="mt-1 text-xs text-zinc-400">{template.name} project configuration</p>
        </div>
        {onCancel && (
          <button
            type="button"
            aria-label="Close project configuration"
            onClick={onCancel}
            className="grid size-7 shrink-0 place-items-center rounded-md text-zinc-500 transition hover:bg-white/[0.06] hover:text-white"
          >
            <span aria-hidden="true">×</span>
          </button>
        )}
      </div>

      <div className="mt-5 rounded-xl border border-orange-300/25 bg-orange-300/[0.035] p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg border border-orange-300/20 bg-orange-300/[0.08] font-mono text-xs font-semibold text-orange-200">
            {template.mark}
          </span>
          <span>
            <span className="block text-sm font-semibold text-zinc-100">{template.name}</span>
            <span className="mt-0.5 block text-xs text-zinc-400">{template.detail}</span>
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {template.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-white/[0.08] px-2 py-1 text-[9px] text-zinc-400">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <ProjectCreationForm
          compact={compact}
          selectedTemplate={selectedTemplate}
          cancelLabel="Back"
          onCancel={() => setSelectedTemplate(null)}
        />
      </div>
    </section>
  )
}
