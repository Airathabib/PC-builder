'use server';

import { prisma } from '@/lib/db';
import { categoryIdToDbType, type Component } from '@/lib/types';
import { auth } from '@root/auth';
import { revalidatePath } from 'next/cache';

export type SaveBuildFormState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
};

export async function saveBuildAction(
  _prevState: SaveBuildFormState,
  formData: FormData,
): Promise<SaveBuildFormState> {
  const name = String(formData.get('name') ?? '').trim();

  const componentIdsStr = formData.get('componentIds');
  const componentIds = componentIdsStr
    ? String(componentIdsStr)
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean)
    : [];

  const res = await saveBuild(name, componentIds);

  if (!res.success) {
    return { status: 'error', message: res.error };
  }

  return { status: 'success', message: 'Сборка успешно сохранена' };
}

export async function saveBuild(
  name: string,
  componentIds: string[],
): Promise<
  { success: true; buildId: string } | { success: false; error: string }
> {
  const session = await auth();

  if (!session?.user?.id) {
    return { success: false, error: 'Необходимо войти в систему' };
  }

  const trimmedName = name.trim();
  if (!trimmedName) {
    return { success: false, error: 'Введите название сборки' };
  }

  if (componentIds.length === 0) {
    return { success: false, error: 'Добавьте хотя бы один компонент' };
  }

  const components = await prisma.component.findMany({
    where: { id: { in: componentIds } },
  });

  if (components.length !== componentIds.length) {
    return { success: false, error: 'Некоторые компоненты не найдены' };
  }

  const totalPrice = components.reduce((sum, c) => sum + c.price, 0);

  try {
    const newBuild = await prisma.$transaction(async (tx) => {
      const createdBuild = await tx.build.create({
        data: {
          name: trimmedName,
          totalPrice,
          userId: session.user.id,
        },
      });

      await tx.buildComponent.createMany({
        data: componentIds.map((componentId) => ({
          buildId: createdBuild.id,
          componentId,
        })),
      });

      return createdBuild;
    });

    revalidatePath('/dashboard');
    revalidatePath('/builds');

    return { success: true, buildId: newBuild.id };
  } catch (error) {
    console.error('Ошибка при сохранении сборки:', error);
    return {
      success: false,
      error: 'Не удалось сохранить сборку. Попробуйте позже.',
    };
  }
}

export async function getComponentsByCategory(
  categoryId: string,
): Promise<Component[]> {
  const dbType = categoryIdToDbType[categoryId];

  if (!dbType) {
    return [];
  }

  const components = await prisma.component.findMany({
    where: { type: dbType },
    orderBy: { price: 'asc' },
  });

  return components.map((c) => ({
    id: c.id,
    name: c.name,
    price: c.price,
    socket: c.socket,
    type: c.type,
  }));
}
