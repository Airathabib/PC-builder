'use server';

import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { Prisma } from '@/generated/prisma/client';

const MIN_PASS_LENGTH = 8;
const MAX_PASS_LENGTH = 100;
const EMAIL_REG = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 50;

export type SignupState = {
  success?: boolean;
  error?: string;
};

export async function signupAction(
  _prevState: SignupState | null,
  formData: FormData,
): Promise<SignupState> {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '')
    .trim()
    .toLowerCase();
  const password = String(formData.get('password') ?? '');

  if (!name) return { error: 'Введите имя' };
  if (name.length > MAX_NAME_LENGTH)
    return { error: `Имя не должно превышать ${MAX_NAME_LENGTH} символов` };

  if (!email) return { error: 'Введите почту' };
  if (!EMAIL_REG.test(email)) return { error: 'Некорректный формат почты' };

  if (!password || password.length < MIN_PASS_LENGTH)
    return { error: `Длина пароля должна быть от ${MIN_PASS_LENGTH} символов` };
  if (password.length > MAX_PASS_LENGTH)
    return { error: `Пароль не должен превышать ${MAX_PASS_LENGTH} символов` };

  try {
    const hashedPassword = await bcrypt.hash(password, 12);

    await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
      },
    });
  } catch (error) {

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      return { error: 'Email уже занят' };
    }

    console.error('Ошибка при регистрации:', error);
    return { error: 'Произошла ошибка. Попробуйте позже' };
  }

  redirect('/login?registered=true');
}
