'use client';

import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, Globe, Lock } from 'lucide-react';
import { setBuildPublicAction } from '../action';
import { toast } from 'sonner';

type ActionResult =
  | { success: true }
  | { success: false; error: string }
  | null;

type Props = {
  buildId: string;
  isPublic: boolean;
};

export function TogglePublicButton({ buildId, isPublic }: Props) {
  const [state, formAction, isPending] = useActionState(
    async (
      prevState: ActionResult,
      formData: FormData,
    ): Promise<ActionResult> => {
      const result = await setBuildPublicAction(formData);

      if (result && !result.success) {
        toast.error(result.error);
      } else if (result?.success) {
        toast.success(isPublic ? 'Сборка скрыта' : 'Сборка опубликована');
      }

      return result;
    },
    null,
  );

  return (
    <form action={formAction} className='contents'>
      <input type='hidden' name='buildId' value={buildId} />
      <input
        type='hidden'
        name='isPublic'
        value={isPublic ? 'false' : 'true'}
      />
      <Button
        type='submit'
        variant={isPublic ? 'default' : 'outline'}
        size='sm'
        className={`
          h-9 w-9 sm:h-8 sm:w-auto sm:px-3
          transition-all duration-200
          ${isPending ? 'scale-95 opacity-70' : 'hover:scale-105'}
          ${isPublic ? 'ring-2 ring-green-500/20' : ''}
        `}
        disabled={isPending}
        aria-label={isPublic ? 'Скрыть сборку' : 'Опубликовать сборку'}
        title={isPublic ? 'Скрыть сборку' : 'Опубликовать сборку'}
      >
        {isPending ? (
          <Loader2 className='h-4 w-4 animate-spin' />
        ) : isPublic ? (
          <Globe className='h-4 w-4' />
        ) : (
          <Lock className='h-4 w-4' />
        )}

        <span className='hidden sm:inline text-sm font-medium'>
          {isPublic ? 'Опубликовано' : 'Скрыть'}
        </span>
      </Button>
    </form>
  );
}
