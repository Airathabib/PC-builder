'use client';

import { cn } from '@/lib/utils';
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
import { loginAction, LoginState } from '@/app/login/action';
import { ErrorMessage } from './ui/error-message';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const [state, formAction, isPending] = useActionState<
    LoginState | null,
    FormData
  >(loginAction, null);

  const hasError = !!state?.error;

  return (
    <div
      className={cn(
        'flex flex-col gap-6 w-full max-w-md mx-auto px-4 sm:px-0',
        className,
      )}
      {...props}
    >
      <Card className='w-full'>
        <CardHeader className='space-y-2 pb-2'>
          <CardTitle className='text-xl sm:text-2xl text-center sm:text-left'>
            Войти в аккаунт
          </CardTitle>
        </CardHeader>

        <CardContent className='pt-2'>
          <form action={formAction} className='space-y-5'>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor='email'>Email</FieldLabel>
                <Input
                  id='email'
                  name='email'
                  type='email'
                  autoComplete='off'
                  placeholder='m@example.com'
                  required
                  aria-invalid={hasError}
                  aria-describedby={hasError ? 'form-error' : undefined}
                  className='h-11'
                />
              </Field>

              <Field>
                <div className='flex items-center justify-between'>
                  <FieldLabel htmlFor='password'>Пароль</FieldLabel>
                  <Link
                    href='/forgot-password'
                    className='text-xs text-primary hover:underline'
                  >
                    Забыли пароль?
                  </Link>
                </div>
                <Input
                  id='password'
                  type='password'
                  name='password'
                  autoComplete='off'
                  required
                  aria-invalid={hasError}
                  aria-describedby={hasError ? 'form-error' : undefined}
                  className='h-11'
                />
              </Field>

              {hasError && (
                <div
                  id='form-error'
                  className='animate-in fade-in slide-in-from-top-1'
                >
                  <ErrorMessage message={state.error} />
                </div>
              )}

              <Field className='pt-2'>
                <Button
                  type='submit'
                  className='w-full h-11 text-base font-medium'
                  disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <Loader2 className='mr-2 h-5 w-5 animate-spin' />
                      Входим...
                    </>
                  ) : (
                    'Войти'
                  )}
                </Button>

                <div className='text-center mt-6'>
                  <p className='text-sm text-muted-foreground'>
                    У вас нет аккаунта?{' '}
                    <Link
                      href='/signup'
                      className='text-primary underline-offset-4 hover:underline font-medium transition-colors'
                    >
                      Зарегистрироваться
                    </Link>
                  </p>
                </div>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
