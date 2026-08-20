'use client';

import { useOptimistic, useTransition, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ThumbsUp } from 'lucide-react';
import { toggleLikeAction } from '../action';
import { toast } from 'sonner';
import { subscribeToSSE } from '@/lib/sse-client';

type OptimisticAction =
  | { type: 'toggle' }
  | { type: 'server_update'; likesCount: number };

type Props = {
  buildId: string;
  initialIsLiked: boolean;
  initialLikesCount: number;
};

export function LikeButton({
  buildId,
  initialIsLiked,
  initialLikesCount,
}: Props) {
  const [isPending, startTransition] = useTransition();

  const [optimisticState, setOptimisticState] = useOptimistic(
    { isLiked: initialIsLiked, likesCount: initialLikesCount },
    (currentState, action: OptimisticAction) => {
      if (action.type === 'toggle') {
        const nextIsLiked = !currentState.isLiked;
        return {
          isLiked: nextIsLiked,
          likesCount: nextIsLiked
            ? currentState.likesCount + 1
            : currentState.likesCount - 1,
        };
      }
      if (action.type === 'server_update') {
        return { ...currentState, likesCount: action.likesCount };
      }
      return currentState;
    },
  );

  const handleClick = () => {
    startTransition(async () => {
      setOptimisticState({ type: 'toggle' });
      try {
        const formData = new FormData();
        formData.append('buildId', buildId);
        const result = await toggleLikeAction(formData);
        if (!result.success && result.error) {
          toast.error(result.error);
        }
      } catch {
        toast.error('Не удалось выполнить действие');
      }
    });
  };

  useEffect(() => {
    const unsubscribe = subscribeToSSE((data) => {
      if (data.type === 'like_updated' && data.buildId === buildId) {
        startTransition(() => {
          setOptimisticState({
            type: 'server_update',
            likesCount: data.likesCount,
          });
        });
      }
    });

    return () => {
      unsubscribe();
    };
  }, [buildId, startTransition]);

  return (
    <div className='inline-flex items-center gap-2'>
      <Button
        type='button'
        onClick={handleClick}
        variant={optimisticState.isLiked ? 'outline' : 'secondary'}
        size='sm'
        className={`
          h-9 w-9 sm:h-8 sm:w-auto sm:px-3
          transition-all duration-200
          ${isPending ? 'scale-95 opacity-70' : 'hover:scale-105'}
          ${optimisticState.isLiked ? 'ring-2 ring-blue-500/20' : ''}
        `}
        disabled={isPending}
        aria-label={optimisticState.isLiked ? 'Убрать лайк' : 'Поставить лайк'}
        title={optimisticState.isLiked ? 'Убрать лайк' : 'Поставить лайк'}
      >
        <ThumbsUp
          className={`
            h-4 w-4 transition-all duration-300
            ${optimisticState.isLiked ? 'fill-current text-blue-500 scale-110' : 'scale-100'}
          `}
        />

        <span className='hidden sm:inline text-sm font-medium'>
          {optimisticState.isLiked ? 'Нравится' : 'Нравится'}
        </span>
      </Button>

      <span
        className={`
          text-sm font-semibold tabular-nums min-w-[1.5rem] text-center
          transition-all duration-300
          ${optimisticState.isLiked ? 'text-blue-500' : 'text-muted-foreground'}
        `}
      >
        {optimisticState.likesCount}
      </span>
    </div>
  );
}
