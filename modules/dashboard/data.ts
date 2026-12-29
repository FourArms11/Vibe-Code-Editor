import { cache } from 'react'
import { auth } from '@/auth'
import { db } from '@/prisma/db'

export const getDashboardData = cache(async () => {
  const session = await auth()
  const user = session?.user

  if (!user?.id) {
    return null
  }

  const projects = await db.playground.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      title: true,
      template: true,
      createdAt: true,
      description: true,
    },
  })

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
