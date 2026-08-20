import { cn } from '@/lib/utils';

type H1Props = React.ComponentProps<'h1'>;

export function TypographyH1({ className, children, ...props }: H1Props) {
  return (
    <h1
      className={cn(
        'scroll-m-20 text-center text-3xl sm:text-4xl font-extrabold tracking-tight text-balance',
        className,
      )}
      {...props}
    >
      {children}
    </h1>
  );
}
