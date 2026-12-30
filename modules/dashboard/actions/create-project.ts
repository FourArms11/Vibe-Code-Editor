'use server'

import { auth } from '@/auth'
import { db } from '@/prisma/db'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { projectTemplates } from '@/modules/dashboard/components/project-templates'

export type ProjectCreationState = {
  error: string | null
}

export async function createProjectAction(
  _previousState: ProjectCreationState,
  formData: FormData,
): Promise<ProjectCreationState> {
  const session = await auth()
  const userId = session?.user?.id

  if (!userId) {
    redirect('/auth/sign-in?callbackUrl=%2Fdashboard%2Fnew')
  }

  const titleValue = formData.get('projectName')
  const templateValue = formData.get('template')

  if (typeof titleValue !== 'string') {
    return { error: 'Enter a project name to continue.' }
  }

  const title = titleValue.trim()
  if (!title || title.length > 50) {
    return { error: 'Project names must be between 1 and 50 characters.' }
  }

  const template = typeof templateValue === 'string'
    ? projectTemplates.find((supportedTemplate) => supportedTemplate.value === templateValue)
    : undefined

  if (!template) {
    return { error: 'Choose a language or framework to continue.' }
  }

  await db.playground.create({
    data: {
      title,
      template: template.value,
      description: template.detail,
      userId,
    },
  })

  revalidatePath('/dashboard')
  redirect('/dashboard')
}
