'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import LoginForm from '@/components/login-form';
import DashboardLayout from '@/components/dashboard-layout';
import ParcelSearch from '@/components/ParcelSearch';

export default function SearchPage() {
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-primary/5 to-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm onSuccess={(userData) => setUser(userData)} />;
  }

  return (
    <DashboardLayout
      user={user}
      onLogout={() => {
        localStorage.removeItem('user');
        setUser(null);
      }}
    >
      <div className="min-h-screen bg-gray-50">
        <ParcelSearch />
      </div>
    </DashboardLayout>
  );
}