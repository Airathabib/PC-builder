type Props = {
  message?: string;
};

export function ErrorMessage({ message }: Props) {
  if (!message) return null;

  return (
    <p className='text-sm text-destructive' role='alert'>
      {message}
    </p>
  );
}
