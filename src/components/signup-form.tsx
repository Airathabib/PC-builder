'use client';

import { signupAction, SignupState } from '@/app/signup/action';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useActionState } from 'react';
import { ErrorMessage } from './ui/error-message';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<typeof Card>) {
  const [state, formAction, isPending] = useActionState<
    SignupState | null,
    FormData
  >(signupAction, null);

  const hasError = !!state?.error;

  return (
    <Card className={cn('w-full max-w-md mx-auto', className)} {...props}>
      <CardHeader className='space-y-2 pb-2'>
        <CardTitle className='text-xl sm:text-2xl text-center sm:text-left'>
          Создать аккаунт
        </CardTitle>
      </CardHeader>

      <CardContent className='pt-2'>
        <form action={formAction} className='space-y-5'>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor='name'>Имя</FieldLabel>
              <Input
                id='name'
                type='text'
                name='name'
                autoComplete='name'
                placeholder='Иван Иванов'
                required
                aria-invalid={hasError}
                className='h-11'
              />
            </Field>

            <Field>
              <FieldLabel htmlFor='email'>Email</FieldLabel>
              <Input
                id='email'
                name='email'
                type='email'
                autoComplete='email'
                placeholder='example@example.com'
                required
                aria-invalid={hasError}
                className='h-11'
              />
            </Field>

            <Field>
              <FieldLabel htmlFor='password'>Пароль</FieldLabel>
              <Input
                id='password'
                name='password'
                type='password'
                autoComplete='new-password'
                required
                minLength={8}
                aria-invalid={hasError}
                aria-describedby={hasError ? 'form-error' : 'password-desc'}
                className='h-11'
              />
              <FieldDescription id='password-desc'>
                Пароль должен быть не менее 8 символов
              </FieldDescription>
            </Field>

            {hasError && (
              <div
                id='form-error'
                className='animate-in fade-in slide-in-from-top-1'
              >
                <ErrorMessage
                  message={state.error ?? 'Произошла неизвестная ошибка'}
                />
              </div>
            )}

            <div className='pt-2 space-y-4'>
              <Button
                type='submit'
                className='w-full h-11 text-base font-medium'
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className='mr-2 h-5 w-5 animate-spin' />
                    Создаем аккаунт...
                  </>
                ) : (
                  'Создать аккаунт'
                )}
              </Button>

              <div className='text-center'>
                <p className='text-sm text-muted-foreground'>
                  У вас уже есть аккаунт?{' '}
                  <Link
                    href='/login'
                    className='text-primary underline-offset-4 hover:underline font-medium transition-colors'
                  >
                    Войти
                  </Link>
                </p>
              </div>
            </div>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
