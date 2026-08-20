'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { TableParts } from '@/app/dashboard/components/table';
import { Button } from '@/components/ui/button';
import { TypographyH3 } from '@/components/ui/typography-h3';
import { componentCategories } from '@/lib/constants';
import { Component, ComponentType, dbTypeToCategoryId } from '@/lib/types';
import { SaveBuildDialog } from '@/app/dashboard/components/save-build-dialog';
import { AlertCircle } from 'lucide-react';

type BuildComponentInput = {
  id: string;
  name: string;
  price: number;
  type: ComponentType;
  socket: string | null;
};

type Props = {
  buildName: string;
  buildComponents: BuildComponentInput[];
};

function buildInitialSelected(
  buildComponents: BuildComponentInput[],
): Record<string, Component | null> {
  const selected: Record<string, Component | null> = {};

  for (const c of buildComponents) {
    const categoryId = dbTypeToCategoryId[c.type];
    if (categoryId) {
      selected[categoryId] = {
        id: c.id,
        name: c.name,
        price: c.price,
        type: c.type,
        socket: c.socket,
      };
    }
  }
  return selected;
}

export function EditBuildForm({ buildName, buildComponents }: Props) {
  const [selectedByCategory, setSelectedByCategory] = useState<
    Record<string, Component | null>
  >(() => buildInitialSelected(buildComponents));

  const [saveDialogOpen, setSaveDialogOpen] = useState(false);

  const isDirty = useMemo(() => {
    const initial = buildInitialSelected(buildComponents);
    return Object.keys(selectedByCategory).some((key) => {
      const initialComp = initial[key];
      const currentComp = selectedByCategory[key];

      if (!initialComp && !currentComp) return false;
      if (!initialComp || !currentComp) return true;

      return initialComp.id !== currentComp.id;
    });
  }, [buildComponents, selectedByCategory]);

  const hasSelectedComponents = useMemo(() => {
    return Object.values(selectedByCategory).some((c) => c !== null);
  }, [selectedByCategory]);

  const onSelectComponent = useCallback(
    (categoryId: string, component: Component | null) => {
      setSelectedByCategory((prev) => ({
        ...prev,
        [categoryId]: component,
      }));
    },
    [],
  );

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  return (
    <>
      {/* ✅ 1. Адаптивный заголовок: на мобильных в столбик, на десктопе в строку */}
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8'>
        <div className='text-center sm:text-left min-w-0 flex-1'>
          {/* ✅ break-words предотвращает выход длинного названия за границы экрана */}
          <TypographyH3>Редактирование: {buildName}</TypographyH3>

          {/* ✅ 2. Улучшенное визуальное предупреждение о несохраненных данных */}
          {isDirty && (
            <p className='text-sm text-amber-600 dark:text-amber-400 mt-1.5 font-medium flex items-center justify-center sm:justify-start gap-1.5'>
              <AlertCircle className='h-4 w-4 shrink-0' />
              Есть несохраненные изменения
            </p>
          )}
        </div>

        {/* ✅ 3. Кнопка на всю ширину на мобильных для удобного нажатия пальцем */}
        <Button
          onClick={() => setSaveDialogOpen(true)}
          disabled={!hasSelectedComponents}
          className='w-full sm:w-auto h-11 sm:h-10'
        >
          Сохранить изменения
        </Button>
      </div>

      {/* ✅ 4. Контейнер таблицы на всю ширину */}
      <div className='w-full'>
        <TableParts
          components={componentCategories}
          selectedByCategory={selectedByCategory}
          onSelectedComponent={onSelectComponent}
        />
      </div>

      <SaveBuildDialog
        open={saveDialogOpen}
        onOpenChange={setSaveDialogOpen}
        selectedByCategory={selectedByCategory}
        defaultName={buildName}
        redirectPath='/builds'
      />
    </>
  );
}
