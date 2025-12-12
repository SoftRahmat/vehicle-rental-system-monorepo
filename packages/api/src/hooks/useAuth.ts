import { useMutation, useQueryClient } from '@tanstack/react-query';
import { post, setToken } from '../client';
import type { User } from '@vehiclerental/types';

type SigninPayload = { email: string; password: string };
type SigninResp = { token: string; refreshToken?: string; user: User };

export const useSignin = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload: SigninPayload) => post<SigninResp>('auth/signin', payload),
    onSuccess: (res: any) => {
      // backend shape: { success, message, data: { token, refreshToken?, user } }
      const token = res?.data?.token ?? null;
      const refreshToken = res?.data?.refreshToken ?? null;

      if (token) {
        // persist token both in-memory and localStorage for immediate and subsequent requests
        setToken(token);
        if (typeof window !== 'undefined') localStorage.setItem('token', token);
      }
      if (refreshToken && typeof window !== 'undefined') {
        localStorage.setItem('refreshToken', refreshToken);
      }

      // optionally inject current user into query cache
      if (res?.data?.user) {
        qc.setQueryData(['me'], res.data.user);
      }
    },
  });
};

export const useSignup = () => {
  return useMutation({
    mutationFn: (payload: Partial<User & { password?: string }>) => post<User>('auth/signup', payload),
  });
};
