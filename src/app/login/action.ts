'use server';

import { signIn } from '@root/auth';
import { AuthError } from 'next-auth';
import { redirect } from 'next/navigation';

export type LoginState = {
  success?: boolean;
  error?: string;
};

export async function loginAction(
  _prevState: LoginState | null,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '').trim();

  if (!email || !password) {
    return { error: 'Введите email и пароль' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { error: 'Неверный формат email' };
  }

  try {
    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      return { error: 'Неверный email или пароль' };
    }
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: 'Неверный email или пароль' };
    }

    console.error('Непредвиденная ошибка при входе:', error);
    return { error: 'Произошла ошибка. Попробуйте позже' };
  }

  redirect('/dashboard');
}
