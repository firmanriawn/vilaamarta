import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/context/ThemeContext';

export const Login = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <Card className="max-w-md w-full p-8">
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl mb-2">Welcome Back</h1>
          <p className="text-[var(--color-text-muted)]">Sign in to manage your bookings</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); navigate('/'); }}>
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:border-[var(--color-primary)] bg-transparent" 
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input 
              type="password" 
              required
              className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:border-[var(--color-primary)] bg-transparent" 
              placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
            />
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2 accent-[var(--color-primary)]" />
              Remember me
            </label>
            <a href="#" className="text-[var(--color-primary)] hover:underline">Forgot password?</a>
          </div>

          <Button type="submit" className="w-full mt-6">Sign In</Button>
        </form>

        <div className="mt-8 text-center text-sm text-[var(--color-text-muted)]">
          Don't have an account? <a href="#" className="text-[var(--color-primary)] font-medium hover:underline">Sign up</a>
        </div>
      </Card>
    </div>
  );
};
