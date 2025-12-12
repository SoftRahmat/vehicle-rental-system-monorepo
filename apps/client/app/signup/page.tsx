'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { post } from '@vehiclerental/api';
import type { User } from '@vehiclerental/types';
import Button from '@vehiclerental/ui/src/components/Button';
import Input from '@vehiclerental/ui/src/components/Input';
import Layout from '@vehiclerental/ui/src/components/Layout';

type SignupPayload = {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role?: 'customer' | 'admin';
};

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState<SignupPayload>({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'customer',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const signupMutation = useMutation({
    mutationFn: (payload: SignupPayload) => post<{ id: number }>('auth/signup', payload),
    onSuccess: () => {
      // navigate to signin page
      router.push('/signin');
    },
  });

  const handleChange = (k: keyof SignupPayload, v: string) => {
    setForm((s) => ({ ...s, [k]: v }));
    setFormError(null);
  };

  const validate = (): boolean => {
    if (!form.name.trim()) {
      setFormError('Please enter your full name.');
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setFormError('Please enter a valid email address.');
      return false;
    }
    if (form.password.length < 6) {
      setFormError('Password must be at least 6 characters.');
      return false;
    }
    // phone is optional but if present check simple pattern
    if (form.phone && !/^[0-9+() -]{7,20}$/.test(form.phone)) {
      setFormError('Please enter a valid phone number (digits, +, - allowed).');
      return false;
    }
    return true;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setFormError(null);
    try {
      await signupMutation.mutateAsync(form);
      // success handled in onSuccess (redirect)
    } catch (err: any) {
      // API reference returns { success: false, message, errors }
      const message =
        err?.message ||
        (err?.response?.message ?? 'Signup failed. Please try again or contact support.');
      setFormError(String(message));
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto mt-12 p-8 bg-base-100 rounded-lg shadow-md">
        <h1 className="text-3xl font-extrabold mb-2">Create your account</h1>
        <p className="text-sm text-muted mb-6">Quickly create your account to start renting vehicles.</p>

        <form onSubmit={onSubmit} className="space-y-4" aria-describedby="form-error">
          {formError && (
            <div id="form-error" role="alert" className="alert alert-error">
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current flex-shrink-0 h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M4.93 4.93l14.14 14.14" />
                </svg>
                <span>{formError}</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col">
              <span className="label-text">Full name</span>
              <Input
                name="name"
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e: any) => handleChange('name', e.target.value)}
                required
                aria-label="Full name"
              />
            </label>

            <label className="flex flex-col">
              <span className="label-text">Phone (optional)</span>
              <Input
                name="phone"
                placeholder="+1 555 555 5555"
                value={form.phone}
                onChange={(e: any) => handleChange('phone', e.target.value)}
                aria-label="Phone number"
              />
            </label>
          </div>

          <label className="flex flex-col">
            <span className="label-text">Email</span>
            <Input
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e: any) => handleChange('email', e.target.value)}
              required
              aria-label="Email address"
            />
            <span className="text-xs text-muted mt-1">We'll send booking confirmations to this email.</span>
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <label className="flex flex-col">
              <span className="label-text">Password</span>
              <div className="relative">
                <Input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Choose a strong password"
                  value={form.password}
                  onChange={(e: any) => handleChange('password', e.target.value)}
                  required
                  aria-label="Password"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 btn btn-xs btn-ghost"
                  onClick={() => setShowPassword((s) => !s)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <span className="text-xs text-muted mt-1">At least 6 characters recommended.</span>
            </label>

            <label className="flex flex-col">
              <span className="label-text">Role</span>
              <select
                className="select select-bordered w-full"
                value={form.role}
                onChange={(e) => handleChange('role', e.target.value)}
                aria-label="Role"
              >
                <option value="customer">Customer</option>
                <option value="admin">Admin</option>
              </select>
              <span className="text-xs text-muted mt-1">Choose role — normally you'll be a customer.</span>
            </label>
          </div>

          <div className="flex items-center gap-4">
            <Button type="submit" disabled={signupMutation.isLoading}>
              {signupMutation.isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Creating account...
                </span>
              ) : (
                'Create account'
              )}
            </Button>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => router.push('/login')}
              aria-label="Go to login"
            >
              Already have an account?
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
