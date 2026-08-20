'use client';

import { useState, useEffect, useTransition } from 'react';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Component } from '@/lib/types';
import { ComponentCard } from './component-card';
import { getComponentsByCategory } from '../action';
import { Loader2, AlertCircle, SearchX } from 'lucide-react';

type Props = {
  categoryId: string;
  categoryName: string;
  onSelect: (component: Component) => void;
};

export function AddComponentDialogContent({
  categoryId,
  categoryName,
  onSelect,
}: Props) {
  const [components, setComponents] = useState<Component[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      setError(null);

      try {
        const data = await getComponentsByCategory(categoryId);
        setComponents(data);
      } catch (e) {
        console.error('Ошибка загрузки компонентов:', e);
        setError('Не удалось загрузить компоненты');
      }
    });
  }, [categoryId]);

  const isLoading = isPending && components.length === 0;

  return (
    // ✅ 1. Адаптивная ширина: на мобильных почти на весь экран, на десктопе фиксированная
    // ✅ 2. max-h-[95vh] sm:max-h-[85vh] — больше места на мобильных
    <DialogContent
      className='
      w-[calc(100vw-2rem)] sm:w-[900px] sm:max-w-[900px]
      max-h-[95vh] sm:max-h-[85vh]
      flex flex-col p-0
      overflow-hidden
    '
    >
      {/* ✅ 3. Адаптивный заголовок с защитой от длинных названий */}
      <DialogHeader className='px-4 sm:px-6 pt-4 sm:pt-6 pb-3 sm:pb-4 border-b shrink-0'>
        <DialogTitle className='text-lg sm:text-xl break-words pr-8'>
          Добавить компонент: {categoryName}
        </DialogTitle>
        {/* ✅ 4. Счетчик компонентов (виден только когда есть данные) */}
        {!isLoading && !error && components.length > 0 && (
          <p className='text-xs sm:text-sm text-muted-foreground mt-1'>
            Найдено:{' '}
            <span className='font-semibold text-foreground tabular-nums'>
              {components.length}
            </span>{' '}
            {components.length === 1
              ? 'вариант'
              : components.length >= 2 && components.length <= 4
                ? 'варианта'
                : 'вариантов'}
          </p>
        )}
      </DialogHeader>

      {/* ✅ 5. Адаптивные отступы внутри контента */}
      <div className='overflow-y-auto flex-1 px-4 sm:px-6 py-4 sm:py-5 overscroll-contain'>
        {isLoading ? (
          // ✅ 6. Улучшенный loader с иконкой-спиннером
          <div className='flex flex-col items-center justify-center py-16 gap-3'>
            <Loader2 className='h-8 w-8 animate-spin text-primary' />
            <p className='text-muted-foreground text-sm'>
              Загрузка компонентов...
            </p>
          </div>
        ) : error ? (
          // ✅ 7. Улучшенное отображение ошибки
          <div className='flex flex-col items-center justify-center py-16 gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10'>
              <AlertCircle className='h-6 w-6 text-destructive' />
            </div>
            <p className='text-destructive text-sm font-medium text-center'>
              {error}
            </p>
          </div>
        ) : components.length > 0 ? (
          // ✅ 8. Адаптивная сетка: 1 колонка на мобильных, 2 на планшетах, 3 на десктопе
          <div className='grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
            {components.map((c) => (
              <ComponentCard
                key={c.id}
                name={c.name}
                price={c.price}
                onClick={() => onSelect(c)}
              />
            ))}
          </div>
        ) : (
          // ✅ 9. Улучшенный empty state
          <div className='flex flex-col items-center justify-center py-16 gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-muted'>
              <SearchX className='h-6 w-6 text-muted-foreground' />
            </div>
            <p className='text-muted-foreground text-sm text-center max-w-xs'>
              Нет доступных компонентов в этой категории
            </p>
          </div>
        )}
      </div>
    </DialogContent>
  );
}
