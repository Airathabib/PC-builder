'use client';

import { getTabValue } from '@/lib/utils';
import { Session } from 'next-auth';
import { usePathname } from 'next/navigation';
import { Button } from './ui/button';
import Link from 'next/link';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { LayoutList, Plus, Users, LogOut } from 'lucide-react';
import { signOut } from 'next-auth/react';

type Props = {
  session: Session | null;
};

const NAV_ITEMS = [
  {
    value: 'dashboard',
    href: '/dashboard',
    icon: Plus,
    label: 'Создать',
  },
  {
    value: 'builds',
    href: '/builds',
    icon: LayoutList,
    label: 'Мои сборки',
  },
  {
    value: 'explore',
    href: '/builds/explore',
    icon: Users,
    label: 'Публичные',
  },
] as const;

export function HeaderNav({ session }: Props) {
  const pathName = usePathname();
  const tabValue = getTabValue(pathName);

  if (!session?.user) {
    return (
      <div className='flex w-full justify-end'>
        <Button variant='secondary' size='sm' asChild>
          <Link href='/login'>Войти</Link>
        </Button>
      </div>
    );
  }

  return (
    // Используем flex для баланса: пустое место слева, табы по центру, кнопка справа
    <div className='flex w-full items-center justify-between gap-2'>
      <div className='hidden lg:block w-20' aria-hidden='true' />

      <Tabs value={tabValue} className='w-full max-w-md'>
        <TabsList className='grid w-full grid-cols-3 h-9'>
          {NAV_ITEMS.map((item) => (
            <TabsTrigger
              key={item.value}
              value={item.value}
              asChild
              className='px-2 data-[state=active]:bg-background'
            >
              <Link
                href={item.href}
                className='flex items-center justify-center gap-2'
              >
                <item.icon className='h-4 w-4 shrink-0' />

                <span className='hidden sm:inline truncate'>{item.label}</span>
              </Link>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className='flex w-20 justify-end'>
        <Button
          variant='ghost'
          // На мобильном размер 'icon' (квадрат), на десктопе 'sm' (с текстом)
          size='icon'
          className='h-9 w-9 sm:h-9 sm:w-auto sm:px-3 text-muted-foreground hover:text-foreground'
          onClick={() => signOut({ redirectTo: '/' })}
        >
          <span className='hidden sm:inline'>Выйти</span>

          <LogOut className='h-4 w-4 sm:hidden' />

          <span className='sr-only'>Выйти из аккаунта</span>
        </Button>
      </div>
    </div>
  );
}
