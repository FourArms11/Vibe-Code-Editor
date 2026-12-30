'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { db } from '@/prisma/db'
import { projectTemplates } from '@/modules/dashboard/components/project-templates'

export type ProjectActionResult =
  | { success: true }
  | { success: false; error: string }

const invalidProject = 'Project not found or you do not have permission to change it.'

async function requireUserId() {
  const session = await auth()
  const userId = session?.user?.id

  if (!userId) {
    redirect('/auth/sign-in?callbackUrl=%2Fdashboard')
  }

  return userId
}

function isValidProjectId(id: unknown): id is string {
  return typeof id === 'string' && /^[a-f\d]{24}$/i.test(id)
}

export async function getAllPlaygroundForUser() {
  const userId = await requireUserId()
  return db.playground.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: {
      user: true,
      starMarked: {
        where: { userId, isMarked: true },
        select: { isMarked: true },
      },
    },
  })
}

export async function createPlayground(data: {
  title: string
  template: string
  description?: string
}) {
  const userId = await requireUserId()
  const title = typeof data?.title === 'string' ? data.title.trim() : ''
  const template = typeof data?.template === 'string'
    ? projectTemplates.find((item) => item.value === data.template)
    : undefined
  const description = typeof data?.description === 'string' ? data.description.trim() : ''

  if (!title || title.length > 50) {
    throw new Error('Project names must be between 1 and 50 characters.')
  }
  if (!template) {
    throw new Error('Choose a supported project template.')
  }
  if (description.length > 500) {
    throw new Error('Project descriptions must be 500 characters or fewer.')
  }

  const playground = await db.playground.create({
    data: {
      title,
      template: template.value,
      description: description || template.detail,
      userId,
    },
  })
  revalidatePath('/dashboard')
  return playground
}

export async function deletePlaygroundById(id: string): Promise<ProjectActionResult> {
  const userId = await requireUserId()
  if (!isValidProjectId(id)) {
    return { success: false, error: invalidProject }
  }

  try {
    const project = await db.playground.findFirst({
      where: { id, userId },
      select: { id: true },
    })
    if (!project) {
      return { success: false, error: invalidProject }
    }

    await db.playground.delete({ where: { id: project.id } })
    revalidatePath('/dashboard')
    return { success: true }
  } catch (error) {
    console.error('Failed to delete project:', error)
    return { success: false, error: 'Could not delete this project. Please try again.' }
  }
}

export async function editPlaygroundById(
  id: string,
  data: { title: string; description?: string },
): Promise<ProjectActionResult> {
  const userId = await requireUserId()
  if (!isValidProjectId(id)) {
    return { success: false, error: invalidProject }
  }
  if (!data || typeof data.title !== 'string' || (data.description !== undefined && typeof data.description !== 'string')) {
    return { success: false, error: 'Project details are invalid.' }
  }

  const title = data.title.trim()
  const description = data.description?.trim() ?? ''
  if (!title || title.length > 50) {
    return { success: false, error: 'Project names must be between 1 and 50 characters.' }
  }
  if (description.length > 500) {
    return { success: false, error: 'Project descriptions must be 500 characters or fewer.' }
  }

  try {
    const result = await db.playground.updateMany({
      where: { id, userId },
      data: { title, description: description || null },
    })
    if (result.count !== 1) {
      return { success: false, error: invalidProject }
    }

    revalidatePath('/dashboard')
    return { success: true }
  } catch (error) {
    console.error('Failed to update project:', error)
    return { success: false, error: 'Could not update this project. Please try again.' }
  }
}

export async function duplicatePlaygroundById(id: string): Promise<ProjectActionResult> {
  const userId = await requireUserId()
  if (!isValidProjectId(id)) {
    return { success: false, error: invalidProject }
  }

  try {
    const project = await db.playground.findFirst({
      where: { id, userId },
      select: { title: true, description: true, template: true },
    })
    if (!project) {
      return { success: false, error: invalidProject }
    }

    const suffix = ' (Copy)'
    const title = `${project.title.slice(0, 50 - suffix.length).trimEnd()}${suffix}`
    await db.playground.create({
      data: {
        title,
        description: project.description,
        template: project.template,
        userId,
      },
    })

    revalidatePath('/dashboard')
    return { success: true }
  } catch (error) {
    console.error('Failed to duplicate project:', error)
    return { success: false, error: 'Could not duplicate this project. Please try again.' }
  }
}

export async function setPlaygroundStarMarked(
  id: string,
  isMarked: boolean,
): Promise<ProjectActionResult> {
  const userId = await requireUserId()
  if (!isValidProjectId(id)) {
    return { success: false, error: invalidProject }
  }
  if (typeof isMarked !== 'boolean') {
    return { success: false, error: 'Favorite state is invalid.' }
  }

  try {
    const project = await db.playground.findFirst({
      where: { id, userId },
      select: { id: true },
    })
    if (!project) {
      return { success: false, error: invalidProject }
    }

    const key = { userId, playgroundId: project.id }
    if (isMarked) {
      await db.starMarked.upsert({
        where: { userId_playgroundId: key },
        create: { ...key, isMarked: true },
        update: { isMarked: true },
      })
    } else {
      await db.starMarked.deleteMany({ where: key })
    }

    revalidatePath('/dashboard')
    return { success: true }
  } catch (error) {
    console.error('Failed to update project favorite:', error)
    return { success: false, error: 'Could not update this project favorite status. Please try again.' }
  }
}
