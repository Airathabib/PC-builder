'use client';

import { useCallback, useState } from 'react';
import { type Component } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { TableParts } from './table';
import { componentCategories } from '@/lib/constants';
import { SaveBuildDialog } from './save-build-dialog';
import { Save } from 'lucide-react';
import { TypographyH3 } from '@/components/ui/typography-h3';

type Props = {
  userName?: string | null;
  userEmail?: string | null;
};

export const CurrentBuild = ({ userName, userEmail }: Props) => {
  const [selectCategory, setSelectedByCategory] = useState<
    Record<string, Component | null>
  >({});
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);

  const onSelectComponent = useCallback(
    (categoryId: string, component: Component | null) => {
      setSelectedByCategory((prev) => ({ ...prev, [categoryId]: component }));
    },
    [],
  );

  const displayName = userName?.trim() || userEmail || 'Пользователь';

  return (
    <>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-6 sm:mb-8'>
        <div className='min-w-0 flex-1 text-center sm:text-left'>
          <TypographyH3 className='text-2xl sm:text-3xl md:text-4xl'>
            Собери свою сборку
          </TypographyH3>
          <p className='text-sm text-muted-foreground mt-1.5'>
            Привет,{' '}
            <span className='font-medium text-foreground'>{displayName}</span>!
            👋
          </p>
        </div>

        <Button
          onClick={() => setSaveDialogOpen(true)}
          className='w-full sm:w-auto h-11 sm:h-10 gap-2 shadow-sm'
        >
          <Save className='h-4 w-4 sm:hidden' />
          <span>Сохранить сборку</span>
        </Button>
      </div>

      <div className='relative'>

        <div className='absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-background to-transparent pointer-events-none z-10 sm:hidden' />

        <div className='overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 sm:pb-0'>
          <TableParts
            components={componentCategories}
            onSelectedComponent={onSelectComponent}
            selectedByCategory={selectCategory}
          />
        </div>
      </div>

      <SaveBuildDialog
        open={saveDialogOpen}
        onOpenChange={setSaveDialogOpen}
        selectedByCategory={selectCategory}
      />
    </>
  );
};
