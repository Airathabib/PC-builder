import { TypographyH1 } from '@/components/ui/typography-h1';
import { getBuildToEdit } from '@/lib/builds';
import { auth } from '@root/auth';
import { redirect } from 'next/navigation';
import { EditBuildForm } from './component/edit-build-form';
import { AlertCircle, Package } from 'lucide-react';

type Props = {
  params: Promise<{ buildId: string }>;
};

export default async function EditBuildPage({ params }: Props) {
  const session = await auth();
  const { buildId } = await params;
  const build = await getBuildToEdit(buildId);

  if (!session?.user.id) {
    redirect('/login');
  }

  if (!build) {
    redirect('/builds');
  }

  const buildComponents = build.components.map((bc) => ({
    id: bc.component.id,
    name: bc.component.name,
    price: bc.component.price,
    type: bc.component.type,
    socket: bc.component.socket,
  }));

  const isOwnBuild = build.userId === session.user.id;

  return (
    <div className='py-6 sm:py-10 px-4 sm:px-6 max-w-5xl mx-auto'>
      <TypographyH1 className='text-2xl sm:text-3xl md:text-4xl mb-4 sm:mb-6 break-words'>
        {isOwnBuild
          ? 'Редактирование сборки'
          : 'Клонирование и доработка сборки'}
      </TypographyH1>

      {!isOwnBuild && (
        <div className='mb-4 sm:mb-6 rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-900/50 dark:bg-amber-950/30 p-4 flex gap-3'>
          <AlertCircle className='h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5' />
          <p className='text-sm text-amber-900 dark:text-amber-100 leading-relaxed'>
            Вы редактируете чужую сборку. При нажатии <i>Сохранить</i> будет
            создана <strong>ваша собственная копия</strong>, а оригинал
            останется нетронутым.
          </p>
        </div>
      )}

      <div className='mb-6 sm:mb-8 inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2'>
        <Package className='h-4 w-4 text-muted-foreground' />
        <span className='text-sm font-medium'>
          В сборке{' '}
          <span className='font-bold text-foreground tabular-nums'>
            {buildComponents.length}
          </span>{' '}
          {buildComponents.length === 1
            ? 'компонент'
            : buildComponents.length >= 2 && buildComponents.length <= 4
              ? 'компонента'
              : 'компонентов'}
        </span>
      </div>

      <div className='w-full'>
        <EditBuildForm
          buildComponents={buildComponents}
          buildName={build.name}
        />
      </div>
    </div>
  );
}
