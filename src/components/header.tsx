import { auth } from '@root/auth';
import Link from 'next/link';
import { TypographyH3 } from './ui/typography-h3';
import { HeaderNav } from './header-nav';

export async function Header() {
  const session = await auth();

  return (
    // sticky + backdrop-blur делают шапку современной и всегда доступной при скролле
    <header className='sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
      <div className='container mx-auto flex items-center justify-between gap-4 px-4 py-3'>
        <div className='shrink-0'>
          <TypographyH3>
            <Link
              href='/'
              className='font-bold tracking-tight hover:opacity-80 transition-opacity'
            >
              ПК сборщик
            </Link>
          </TypographyH3>
        </div>

        <nav className='min-w-0 flex-1'>
          <HeaderNav session={session} />
        </nav>
      </div>
    </header>
  );
}
