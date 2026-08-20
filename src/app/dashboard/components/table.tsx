'use client';

import { ElementType, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Component } from '@/lib/types';
import {
  Box,
  Cpu,
  Fan,
  HardDrive,
  MemoryStick,
  Monitor,
  Plus,
  Server,
  Zap,
} from 'lucide-react';
import { AddComponentDialogContent } from './add-component-dialog';

const iconMap: Record<string, ElementType> = {
  Cpu: Cpu,
  Monitor: Monitor,
  Server: Server,
  MemoryStick: MemoryStick,
  HardDrive: HardDrive,
  Zap: Zap,
  Box: Box,
  Fan: Fan,
};

type CategoryRow = {
  id: string;
  name: string;
  icon: string;
};

type Props = {
  components: CategoryRow[];
  selectedByCategory: Record<string, Component | null>;
  onSelectedComponent: (
    categoryId: string,
    component: Component | null,
  ) => void;
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(price);

export function TableParts({
  components,
  selectedByCategory,
  onSelectedComponent,
}: Props) {
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);

  const totalPrice = Object.values(selectedByCategory).reduce(
    (sum, c) => sum + (c?.price ?? 0),
    0,
  );

  return (
    <div className='rounded-md border overflow-hidden'>
      <Table>
        <TableHeader className='hidden md:table-header-group'>
          <TableRow>
            <TableHead className='w-[100px]'>Компонент</TableHead>
            <TableHead>Модель</TableHead>
            <TableHead>Цена</TableHead>
            <TableHead className='text-right w-[150px]'>Действия</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {components.map((category) => {
            const Icon = iconMap[category.icon] || Box;
            const selected = selectedByCategory[category.id];

            return (
              <TableRow
                key={category.id}
                className='flex flex-col md:table-row border-b md:border-b-0 p-4 md:p-0 gap-3 md:gap-0 hover:bg-muted/50 transition-colors'
              >
                {/* Ячейка 1: Компонент */}
                <TableCell className='md:table-cell p-0 md:p-4 flex items-center gap-3'>
                  <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted'>
                    <Icon className='h-5 w-5 text-muted-foreground' />
                  </div>
                  <div className='flex flex-col'>
                    <span className='md:hidden text-xs text-muted-foreground mb-0.5'>
                      Компонент
                    </span>
                    <span className='font-medium'>{category.name}</span>
                  </div>
                </TableCell>

                <TableCell className='md:table-cell p-0 md:p-4 flex justify-between items-center md:items-center'>
                  <span className='md:hidden text-sm text-muted-foreground'>
                    Модель
                  </span>
                  {selected ? (
                    <span className='font-medium text-foreground md:font-normal'>
                      {selected.name}
                    </span>
                  ) : (
                    <span className='text-muted-foreground italic'>
                      Не выбрано
                    </span>
                  )}
                </TableCell>

                <TableCell className='md:table-cell p-0 md:p-4 flex justify-between items-center md:items-center'>
                  <span className='md:hidden text-sm text-muted-foreground'>
                    Цена
                  </span>
                  {selected ? (
                    <span className='font-semibold'>
                      {formatPrice(selected.price)}
                    </span>
                  ) : (
                    <span className='text-muted-foreground'>—</span>
                  )}
                </TableCell>

                <TableCell className='md:table-cell p-0 md:p-4 text-right'>
                  <Dialog
                    open={openCategoryId === category.id}
                    onOpenChange={(open) =>
                      setOpenCategoryId(open ? category.id : null)
                    }
                  >
                    <DialogTrigger asChild>
                      <Button
                        variant={selected ? 'default' : 'outline'}
                        size='sm'
                        className='w-full md:w-auto'
                      >
                        <Plus className='h-4 w-4 mr-1.5' />
                        {selected ? 'Изменить' : 'Добавить'}
                      </Button>
                    </DialogTrigger>

                    <AddComponentDialogContent
                      categoryId={category.id}
                      categoryName={category.name}
                      onSelect={(c) => {
                        onSelectedComponent(category.id, c);
                        setOpenCategoryId(null);
                      }}
                    />
                  </Dialog>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>

        <TableFooter className='hidden md:table-footer-group'>
          <TableRow className='bg-muted/50'>
            <TableCell colSpan={2} className='text-right font-medium'>
              Итоговая стоимость сборки:
            </TableCell>
            <TableCell colSpan={2} className='text-right'>
              <span className='text-lg font-semibold text-primary'>
                {formatPrice(totalPrice)}
              </span>
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>

      {totalPrice > 0 && (
        <div className='md:hidden flex justify-between items-center p-4 bg-muted/50 border-t'>
          <span className='font-medium text-sm text-muted-foreground'>
            Итоговая стоимость:
          </span>
          <span className='text-lg font-semibold text-primary'>
            {formatPrice(totalPrice)}
          </span>
        </div>
      )}
    </div>
  );
}
