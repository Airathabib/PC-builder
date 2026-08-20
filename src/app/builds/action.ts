'use server';

import { prisma } from '@/lib/db';
import { broadcastUpdate } from '@/lib/sse';
import { auth } from '@root/auth';
import { revalidatePath } from 'next/cache';

type ActionResult = { success: true } | { success: false; error: string };

type ValidatedRequest =
  | { success: true; userId: string; buildId: string }
  | { success: false; error: string };

function isValidId(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && value.length <= 100;
}

async function validateRequest(formData: FormData): Promise<ValidatedRequest> {
  const session = await auth();
  if (!session?.user.id) {
    return { success: false, error: 'Не авторизован' };
  }

  const buildId = formData.get('buildId');
  if (!isValidId(buildId)) {
    return { success: false, error: 'Неверный ID сборки' };
  }

  return { success: true, userId: session.user.id, buildId };
}

export async function setBuildPublicAction(
  formData: FormData,
): Promise<ActionResult> {
  try {
    const validation = await validateRequest(formData);
    if (!validation.success) return validation;

    const isPublic = formData.get('isPublic') === 'true';

    await prisma.build.update({
      where: {
        id: validation.buildId,
        userId: validation.userId,
      },
      data: { isPublic },
    });

    revalidatePath('/builds');
    revalidatePath('/builds/explore');
    revalidatePath(`/builds/${validation.buildId}`);

    return { success: true };
  } catch (error) {
    console.error('Ошибка обновления публичности сборки:', error);
    return { success: false, error: 'Не удалось обновить сборку' };
  }
}

export async function deleteBuildAction(
  formData: FormData,
): Promise<ActionResult> {
  try {
    const validation = await validateRequest(formData);
    if (!validation.success) return validation;

    await prisma.build.delete({
      where: {
        id: validation.buildId,
        userId: validation.userId,
      },
    });

    revalidatePath('/builds');
    revalidatePath('/dashboard');

    return { success: true };
  } catch (error) {
    console.error('Ошибка удаления сборки:', error);
    return { success: false, error: 'Не удалось удалить сборку' };
  }
}

export async function toggleLikeAction(
  formData: FormData,
): Promise<ActionResult & { liked?: boolean }> {
  try {
    const validation = await validateRequest(formData);
    if (!validation.success) return validation;

    const build = await prisma.build.findUnique({
      where: { id: validation.buildId },
      select: { isPublic: true },
    });

    if (!build?.isPublic) {
      return { success: false, error: 'Можно лайкать только публичные сборки' };
    }

    const existing = await prisma.like.findUnique({
      where: {
        userId_buildId: {
          userId: validation.userId,
          buildId: validation.buildId,
        },
      },
    });

    let liked: boolean;

    if (existing) {
      await prisma.like.delete({ where: { id: existing.id } });
      liked = false;
    } else {
      await prisma.like.create({
        data: { userId: validation.userId, buildId: validation.buildId },
      });
      liked = true;
    }

    const likesCount = await prisma.like.count({
      where: { buildId: validation.buildId },
    });

    // Рассылаем обновление
    broadcastUpdate({
      type: 'like_updated',
      buildId: validation.buildId,
      likesCount,
    });

    revalidatePath('/builds');
    revalidatePath('/builds/explore');
    revalidatePath('/dashboard');
    revalidatePath(`/builds/${validation.buildId}`);

    return { success: true, liked };
  } catch (error) {
    console.error('Ошибка переключения лайка:', error);
    return { success: false, error: 'Не удалось поставить лайк' };
  }
}
