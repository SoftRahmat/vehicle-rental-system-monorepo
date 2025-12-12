'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { post } from '@vehiclerental/api';
import type { User } from '@vehiclerental/types';
import Layout from '@vehiclerental/ui/src/components/Layout';
import Input from '@vehiclerental/ui/src/components/Input';
import Button from '@vehiclerental/ui/src/components/Button';

type SigninPayload = {
  email: string;
  password: string;
};

type SigninResponse = {
  token: string;
  user: User;
};

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState<SigninPayload>({
    email: '',
    password: '',
  });

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const signinMutation = useMutation({
    mutationFn: (payload: SigninPayload) =>
      post<SigninResponse>('auth/signin', payload),
    onSuccess: (data) => {
      // Store JWT token
      localStorage.setItem('token', data.data.token);

      // Redirect to homepage or dashboard
      router.push('/');
    },
    onError: (err: any) => {
      const msg =
        err?.response?.message ||
        err?.message ||
        'Invalid credentials, please try again.';
      setErrorMessage(String(msg));
    },
  });

  const handleChange = (key: keyof SigninPayload, val: string) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    setErrorMessage(null);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setErrorMessage('Please enter both email and password.');
      return;
    }
    signinMutation.mutate(form);
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto mt-20 p-8 bg-base-100 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-2 text-center">Welcome Back</h1>
        <p className="text-center text-sm mb-6">
          Sign in to continue your journey
        </p>

        {errorMessage && (
          <div className="alert alert-error mb-4" role="alert">
            <span>{errorMessage}</span>
          </div>
        )}

        <form className="space-y-5" onSubmit={onSubmit}>
          <div>
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <Input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e: any) => handleChange('email', e.target.value)}
              required
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={(e: any) => handleChange('password', e.target.value)}
                required
              />
              <button
                type="button"
                className="btn btn-xs btn-ghost absolute right-2 top-1/2 -translate-y-1/2"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="flex justify-center items-center gap-4 w-full mt-4">
            <Button
              type="submit"
              disabled={signinMutation.isLoading}
            >
              {signinMutation.isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Signing in…
                  </span>
                ) : (
                  'Sign in'
                )}
            </Button>
          </div>
        </form>

        <div className="text-center mt-4">
          <button
            className="btn btn-link"
            type="button"
            onClick={() => router.push('/signup')}
          >
            Don’t have an account? Create one
          </button>
        </div>
      </div>
    </Layout>
  );
}
