import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getPopularBuilds } from '@/lib/builds';
import { Eye, ThumbsUp } from 'lucide-react';
import Link from 'next/link';

export async function PopularBuildCard() {
  const builds = await getPopularBuilds(3);

  if (builds.length === 0) {
    return (
      <Card className='w-full lg:w-72'>
        <CardHeader className='pb-3'>
          <CardTitle className='text-base'>Популярные сборки</CardTitle>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-muted-foreground'>Пока нет сборок</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className='w-full lg:w-72'>
      <CardHeader className='pb-3'>
        <CardTitle className='text-base'>Популярные сборки</CardTitle>
      </CardHeader>

      <CardContent className='space-y-3'>
        <ul className='space-y-3'>
          {builds.map((b) => (
            <li key={b.id}>
              <div className='rounded-lg border bg-muted/30 p-3 sm:p-4 transition-colors hover:bg-muted/50'>
                <div className='flex items-start justify-between gap-2 mb-2.5'>
                  <h4
                    className='font-medium text-sm leading-snug min-w-0 truncate flex-1'
                    title={b.name}
                  >
                    {b.name}
                  </h4>

                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8 sm:h-7 sm:w-7 shrink-0'
                    asChild
                    aria-label={`Посмотреть сборку ${b.name}`}
                  >
                    <Link href={`/builds/${b.id}/edit`}>
                      <Eye className='h-4 w-4' />
                    </Link>
                  </Button>
                </div>

                <div className='flex items-center justify-between text-sm text-muted-foreground'>
                  <span className='tabular-nums font-medium text-foreground'>
                    {new Intl.NumberFormat('ru-RU').format(b.totalPrice)} ₽
                  </span>

                  <span className='flex items-center gap-1.5'>
                    <ThumbsUp className='h-3.5 w-3.5' />
                    <span className='tabular-nums'>{b.likesCount}</span>
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
