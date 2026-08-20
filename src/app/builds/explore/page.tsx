import { redirect } from 'next/navigation';
import { TypographyH1 } from '@/components/ui/typography-h1';
import { getPublicBuild } from '@/lib/builds';
import { auth } from '@root/auth';
import { BuildCard } from '../components/builds-card';
import { LikeButton } from '../components/like-button';
import { Globe, SearchX } from 'lucide-react';

export default async function ExplorePage() {
  const session = await auth();

  if (!session?.user.id) {
    redirect('/login');
  }

  const builds = await getPublicBuild(session.user.id);

  return (
    <div className='py-6 sm:py-10 px-4 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8'>
      <div className='space-y-3 sm:space-y-4'>
        <TypographyH1 className='text-2xl sm:text-3xl md:text-4xl'>
          Публичные сборки
        </TypographyH1>

        <p className='text-sm sm:text-base text-muted-foreground text-center max-w-2xl mx-auto'>
          Изучайте сборки других пользователей, ставьте лайки и вдохновляйтесь
          идеями для своего идеального ПК.
        </p>

        <div className='flex justify-center'>
          <div className='inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2'>
            <Globe className='h-4 w-4 text-muted-foreground' />
            <span className='text-sm font-medium'>
              Найдено{' '}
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

      {builds.length > 0 ? (
        <div className='grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
          {builds.map((b) => {
            const isLiked = Array.isArray(b.likes) && b.likes.length > 0;

            return (
              <BuildCard key={b.id} build={b}>
                <div className='flex items-center gap-2'>
                  <LikeButton
                    buildId={b.id}
                    initialIsLiked={isLiked}
                    initialLikesCount={b._count.likes}
                  />
                </div>
              </BuildCard>
            );
          })}
        </div>
      ) : (
        <div className='flex flex-col items-center justify-center py-16 sm:py-24 px-4'>
          <div className='flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-muted mb-4 sm:mb-6'>
            <SearchX className='h-8 w-8 sm:h-10 sm:w-10 text-muted-foreground' />
          </div>
          <h3 className='text-lg sm:text-xl font-semibold mb-2 text-center'>
            Публичных сборок пока нет
          </h3>
          <p className='text-sm sm:text-base text-muted-foreground text-center max-w-md'>
            Станьте первым! Опубликуйте свою сборку, чтобы другие пользователи
            могли оценить её и вдохновиться вашей идеей.
          </p>
        </div>
      )}
    </div>
  );
}
