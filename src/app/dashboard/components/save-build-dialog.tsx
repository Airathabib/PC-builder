'use client';

import { Component } from '@/lib/types';
import { saveBuildAction, SaveBuildFormState } from '../action';
import { useRouter } from 'next/navigation';
import { useActionState, useEffect, useMemo, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useFormStatus } from 'react-dom';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedByCategory: Record<string, Component | null>;
  defaultName?: string;
  redirectPath?: string;
};

const initialState: SaveBuildFormState = {
  status: 'idle',
};

export function SaveBuildDialog({
  open,
  onOpenChange,
  selectedByCategory,
  defaultName,
  redirectPath,
}: Props) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction] = useActionState(saveBuildAction, initialState);

  const componentIds = useMemo(
    () =>
      Object.values(selectedByCategory)
        .filter((component): component is Component => component !== null)
        .map((component) => component.id),
    [selectedByCategory],
  );

  useEffect(() => {
    if (state.status === 'success') {
      toast.success('Сборка успешно сохранена');
      formRef.current?.reset();
      onOpenChange(false);

      if (redirectPath) {
        router.push(redirectPath);
      } else {
        router.refresh();
      }
    } else if (state.status === 'error' && state.message) {
      toast.error(state.message);
    }
  }, [state.status, state.message, onOpenChange, redirectPath, router]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      formRef.current?.reset();
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className='sm:max-w-[425px] w-[calc(100%-2rem)] mx-auto p-6'>
        <DialogHeader className='space-y-2'>
          <DialogTitle className='text-xl'>Сохранить сборку</DialogTitle>
          <DialogDescription>
            Введите название для вашей сборки, чтобы найти её позже.
          </DialogDescription>
        </DialogHeader>

        <form
          key={open ? 'open' : 'closed'}
          ref={formRef}
          action={formAction}
          className='space-y-4 py-4'
        >
          <div className='space-y-2'>
            <Input
              name='name'
              placeholder='Например: Игровой ПК для CS2'
              defaultValue={defaultName}
              required
              maxLength={100}
              className='w-full'
            />
            <p className='text-xs text-muted-foreground text-right'>
              Макс. 100 символов
            </p>
          </div>

          <input
            type='hidden'
            name='componentIds'
            value={componentIds.join(',')}
          />

          {componentIds.length === 0 && (
            <div className='rounded-md bg-destructive/10 p-3 text-sm text-destructive flex items-start gap-2'>
              <span>⚠️ Добавьте хотя бы один компонент перед сохранением</span>
            </div>
          )}

          {/* ✅ ЕДИНСТВЕННЫЙ ПРАВИЛЬНЫЙ БЛОК КНОПОК */}
          <DialogFooter className='flex-col gap-2 sm:flex-row sm:justify-end sm:gap-2 mt-4'>
            <Button
              type='button'
              variant='outline'
              onClick={() => onOpenChange(false)}
              className='w-full sm:w-auto'
            >
              Отмена
            </Button>

            <SubmitButton
              disabled={componentIds.length === 0}
              className='w-full sm:w-auto'
            />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function SubmitButton({
  disabled,
  className,
}: {
  disabled: boolean;
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button type='submit' disabled={pending || disabled} className={className}>
      {pending ? (
        <>
          <Loader2 className='mr-2 h-4 w-4 animate-spin' />
          Сохранение...
        </>
      ) : (
        'Сохранить'
      )}
    </Button>
  );
}
