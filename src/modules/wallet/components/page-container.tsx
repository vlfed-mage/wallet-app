import type { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
}

export const PageContainer = ({ children }: PageContainerProps) => (
  <div className="min-h-screen bg-gray-100 px-4 py-6">
    <div className="mx-auto max-w-[430px]">{children}</div>
  </div>
);
