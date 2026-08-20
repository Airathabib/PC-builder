import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type Props = {
  name: string;
  price: number;
  onClick?: () => void;
};

export function ComponentCard({ name, price, onClick }: Props) {
  const formattedPrice = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(price);

  return (
    <Card className='flex flex-col h-full transition-all duration-200 hover:shadow-md hover:border-primary/50'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-base font-medium leading-snug line-clamp-2 min-h-[3rem]'>
          {name}
        </CardTitle>
      </CardHeader>

      <CardContent className='flex-1 pb-2'>
        <p className='text-lg font-bold text-primary tabular-nums'>
          {formattedPrice}
        </p>
      </CardContent>

      <CardFooter className='pt-0'>
        <Button
          variant='default'
          size='sm'
          className='w-full gap-2'
          onClick={onClick}
        >
          <Plus className='h-4 w-4' />
          Добавить
        </Button>
      </CardFooter>
    </Card>
  );
}
