import { ReactNode } from 'react';
export default function Buildlayout({ children }: { children: ReactNode }) {
  return <div className='container  mx-auto max-w-5xl'>{children}</div>;
}
