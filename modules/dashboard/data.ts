import { cache } from 'react'
import { auth } from '@/auth'
import { db } from '@/prisma/db'

export const getDashboardData = cache(async () => {
  const session = await auth()
  const user = session?.user

  if (!user?.id) {
    return null
  }

  const projectRecords = await db.playground.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      title: true,
      template: true,
      createdAt: true,
      description: true,
      starMarked: {
        where: { userId: user.id, isMarked: true },
        select: { isMarked: true },
      },
    },
  })
  const projects = projectRecords.map(({ starMarked, ...project }) => ({
    ...project,
    isFavorite: starMarked.length > 0,
  }))

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
    },
    projects,
  }
})
