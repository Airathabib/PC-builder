import { cn } from '@/lib/utils';

type H3Props = React.ComponentProps<'h3'>;

export function TypographyH3({ className, children, ...props }: H3Props) {
  return (
    <h3
      className={cn(
        'scroll-m-20 text-center text-xl sm:text-2xl font-semibold tracking-tight text-balance',
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  );
}
