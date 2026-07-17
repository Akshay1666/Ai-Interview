import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '../services/authService.js';
import { AuthContext } from './authContextValue.js';

export function AuthProvider({ children }) {
  const {
    data: user,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: getCurrentUser,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  const value = useMemo(
    () => ({
      user: isError ? null : user,
      isAuthenticated: Boolean(user) && !isError,
      isAuthLoading: isLoading,
      refetchUser: refetch,
    }),
    [isError, isLoading, refetch, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
