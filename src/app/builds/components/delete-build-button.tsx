'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { AlertTriangle, Loader2, Trash2 } from 'lucide-react';

type Props = {
  buildId: string;
  deleteAction: (formData: FormData) => void;
};

export function DeleteBuildButton({ buildId, deleteAction }: Props) {
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  const handleDelete = () => {
    const fd = new FormData();
    fd.set('buildId', buildId);
    startTransition(() => {
      deleteAction(fd);
      setOpen(false);
    });
  };

  return (
    <>
      <Button
        type='button'
        variant='destructive'
        size='sm'
        className='h-9 sm:h-8 gap-1.5'
        disabled={isPending}
        onClick={() => setOpen(true)}
      >
        <Trash2 className='h-4 w-4 sm:hidden' />
        Удалить
      </Button>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className='sm:max-w-[425px] p-6'>
          <AlertDialogHeader className='text-center sm:text-left'>
            <div className='mx-auto sm:mx-0 mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10'>
              <AlertTriangle className='h-6 w-6 text-destructive' />
            </div>

            <AlertDialogTitle className='text-lg sm:text-xl'>
              Удалить сборку?
            </AlertDialogTitle>
            <AlertDialogDescription className='text-sm'>
              Это действие нельзя отменить. Сборка будет удалена безвозвратно.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className='flex-col gap-2 sm:flex-row sm:gap-3'>
            <AlertDialogCancel
              disabled={isPending}
              className='w-full sm:w-auto order-2 sm:order-1'
            >
              Отмена
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isPending}
              className='w-full sm:w-auto order-1 sm:order-2 bg-destructive hover:bg-destructive/90 text-destructive-foreground'
            >
              {isPending ? (
                <>
                  <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                  Удаление...
                </>
              ) : (
                'Удалить'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
