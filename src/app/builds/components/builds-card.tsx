import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { TypographyH3 } from '@/components/ui/typography-h3';
import { Pencil } from 'lucide-react';
import Link from 'next/link';
import { ReactNode } from 'react';

type BuildCardType = {
  user: { email: string };
  id: string;
  name: string;
  totalPrice: number;
  createdAt: Date | null;
  components: Array<{
    id: string;
    component: {
      name: string;
    };
  }>;
};

type Props = {
  build: BuildCardType;
  children?: ReactNode;
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(price);

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);

export function BuildCard({ build, children }: Props) {
  return (
    <Card className='flex flex-col h-full transition-all duration-200 hover:shadow-md hover:border-primary/50'>
      <CardHeader className='pb-2 flex flex-row items-start justify-between gap-3'>
        <div className='min-w-0 flex-1'>
          <CardTitle className='leading-tight'>
            <TypographyH3>{build.name}</TypographyH3>
          </CardTitle>
          <p
            className='text-xs text-muted-foreground mt-1.5 truncate'
            title={build.user?.email}
          >
            Автор: {build.user?.email?.trim() || 'Неизвестный автор'}
          </p>
        </div>

        <div className='shrink-0'>
          <Button
            variant='outline'
            size='icon'
            className='h-9 w-9 sm:h-10 sm:w-10' // Чуть больше на мобильных для удобного тапа
            asChild
          >
            <Link
              href={`/builds/${build.id}/edit`}
              aria-label='Редактировать сборку'
            >
              <Pencil className='h-4 w-4' />
            </Link>
          </Button>
        </div>
      </CardHeader>

      <CardContent className='flex-1 pt-0 space-y-2'>
        {build.components.length > 0 ? (
          <>
            <p className='text-sm font-medium mt-2'>Компоненты</p>

            <ul className='text-sm text-muted-foreground list-disc list-inside space-y-0.5 max-h-28 overflow-y-auto pr-2'>
              {build.components.map((bc) => (
                <li key={bc.id} className='truncate' title={bc.component.name}>
                  {bc.component.name}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className='text-sm text-muted-foreground italic mt-2'>
            Компоненты не добавлены
          </p>
        )}
      </CardContent>

      <CardFooter className='flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 pt-4 border-t mt-auto'>
        <CardDescription className='flex flex-col gap-1'>
          <span className='text-sky-500 text-lg font-bold tabular-nums'>
            {formatPrice(build.totalPrice)}
          </span>
          {build.createdAt && (
            <span className='text-xs text-muted-foreground'>
              {formatDate(build.createdAt)}
            </span>
          )}
        </CardDescription>

        {children && (
          <div className='flex flex-row flex-wrap gap-2 w-full sm:w-auto justify-end'>
            {children}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
