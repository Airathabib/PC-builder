import { redirect } from 'next/navigation';
import { TypographyH1 } from '@/components/ui/typography-h1';
import { getMyBuilds } from '@/lib/builds';
import { auth } from '@root/auth';
import { BuildCard } from './components/builds-card';
import { DeleteBuildButton } from './components/delete-build-button';
import { deleteBuildAction } from './action';
import { TogglePublicButton } from './components/toggle-public-button';
import { Package, Plus } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default async function MyBuild() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  const builds = await getMyBuilds(session.user.id);

  return (
    <div className='py-6 sm:py-10 px-4 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8'>
      <div className='space-y-3 sm:space-y-4'>
        <TypographyH1 className='text-2xl sm:text-3xl md:text-4xl'>
          Мои сборки
        </TypographyH1>

        <p className='text-sm sm:text-base text-muted-foreground text-center max-w-2xl mx-auto'>
          Здесь хранятся все ваши сохраненные сборки. Редактируйте, удаляйте или
          делитесь ими с сообществом.
        </p>

        <div className='flex justify-center'>
          <div className='inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2'>
            <Package className='h-4 w-4 text-muted-foreground' />
            <span className='text-sm font-medium'>
              Всего{' '}
              <span className='font-bold text-foreground tabular-nums'>
                {builds.length}
              </span>{' '}
              {builds.length === 1
                ? 'сборка'
                : builds.length >= 2 && builds.length <= 4
                  ? 'сборки'
                  : 'сборок'}
            </span>
          </div>
        </div>
      </div>

      <div className='grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        {builds.length > 0 ? (
          builds.map((b) => (
            <BuildCard key={b.id} build={b}>
              <DeleteBuildButton
                buildId={b.id}
                deleteAction={deleteBuildAction}
              />
              <TogglePublicButton buildId={b.id} isPublic={b.isPublic} />
            </BuildCard>
          ))
        ) : (
          <div className='col-span-full flex flex-col items-center justify-center py-16 sm:py-24 px-4'>
            <div className='flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-muted mb-4 sm:mb-6'>
              <Package className='h-8 w-8 sm:h-10 sm:w-10 text-muted-foreground' />
            </div>
            <h3 className='text-lg sm:text-xl font-semibold mb-2 text-center'>
              У вас пока нет сборок
            </h3>
            <p className='text-sm sm:text-base text-muted-foreground text-center max-w-md mb-6'>
              Создайте свою первую сборку ПК прямо сейчас! Выберите
              комплектующие, сравните цены и сохраните результат.
            </p>
            <Button asChild size='lg' className='gap-2'>
              <Link href='/dashboard'>
                <Plus className='h-4 w-4' />
                Создать первую сборку
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
