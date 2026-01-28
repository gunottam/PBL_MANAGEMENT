'use client';

import { useAuth } from '@/contexts/auth-context';
import { Navbar } from '@/components/common/navbar';
import { DashboardSidebar } from '@/components/common/dashboard-sidebar';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      router.push('/login');
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || user?.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex">
        <DashboardSidebar role="admin" />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
