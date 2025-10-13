"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: Array<'admin' | 'client'>;
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, role, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      return; // Wait until loading is false
    }

    if (!user) {
      router.replace('/login');
      return;
    }

    if (role && !allowedRoles.includes(role)) {
      // If user is logged in but has wrong role, send them home, which will redirect appropriately
      router.replace('/');
    }
  }, [user, role, loading, router, allowedRoles]);

  if (loading || !user || !role) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (allowedRoles.includes(role)) {
    return <>{children}</>;
  }

  // Fallback while redirecting
  return (
    <div className="flex h-screen items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}
