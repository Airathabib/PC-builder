'use server';

import { prisma } from '@/lib/db';
import { PopularBuild } from './types';

export async function getMyBuilds(userId: string) {
  return prisma.build.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { id: true, name: true, email: true } },
      components: {
        include: {
          component: {
            select: { id: true, name: true, type: true, price: true },
          },
        },
      },
    },
  });
}

export async function getPublicBuild(userId?: string) {
  return prisma.build.findMany({
    where: { isPublic: true },
    orderBy: { createdAt: 'desc' },
    take: 20,
    include: {
      user: { select: { id: true, name: true, email: true } },
      components: {
        include: {
          component: {
            select: { id: true, name: true, type: true },
          },
        },
      },
      _count: { select: { likes: true } },

      likes: userId
        ? { where: { userId }, select: { id: true, userId: true } }
        : undefined,
    },
  });
}

export async function getBuildToEdit(id: string) {
  return await prisma.build.findFirst({
    where: { id },
    include: {
      components: {
        include: {
          component: true,
        },
      },
    },
  });
}

export async function getPopularBuilds(
  limit: number = 3,
): Promise<PopularBuild[]> {
  const safeLimit = Math.max(1, Math.min(limit, 50));

  try {
    const builds = await prisma.build.findMany({
      where: {
        isPublic: true,
        likes: { some: {} },
      },
      orderBy: {
        likes: { _count: 'desc' },
      },
      take: safeLimit,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },

        components: {
          include: {
            component: {
              select: {
                id: true,
                name: true,
                type: true,
                price: true,
              },
            },
          },
        },

        _count: {
          select: { likes: true },
        },
      },
    });

    return builds.map((build) => ({
      ...build,
      likesCount: build._count.likes,
    }));
  } catch (error) {
    console.error('Ошибка при получении популярных сборок:', error);
    return [];
  }
}
