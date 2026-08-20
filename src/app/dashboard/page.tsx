import { auth } from '@root/auth';
import { redirect } from 'next/navigation';
import { CurrentBuild } from './components/current-build';
import { PopularBuildCard } from './components/popular-build-card';

export default async function DashboardPage() {
  let session;

  try {
    session = await auth();
  } catch (error) {
    console.error('Ошибка получения сессии:', error);
    redirect('/login?error=session_error');
  }

  if (!session?.user) {
    redirect('/login');
  }

  const userName = session.user.name;
  const userEmail = session.user.email ?? 'Email не указан';

  return (
    <div className='flex flex-col max-w-7xl mx-auto gap-6 lg:flex-row lg:items-start px-4 lg:px-0'>
      <div className='min-w-0 flex-1'>
        <CurrentBuild userName={userName} userEmail={userEmail} />
      </div>

      <aside
        className='w-full shrink-0 lg:sticky lg:top-6 lg:w-72'
        aria-label='Популярные сборки'
      >
        <PopularBuildCard />
      </aside>
    </div>
  );
}
