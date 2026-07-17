import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { loginUser } from '../../services/authService.js';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { refetchUser } = useAuth();
  const from = location.state?.from?.pathname ?? '/dashboard';
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: async () => {
      await refetchUser();
      toast.success('Welcome back.');
      navigate(from, { replace: true });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.08] p-8 shadow-2xl backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-100">Sign in</p>
      <h1 className="mt-3 text-3xl font-bold">Continue your practice.</h1>
      <form className="mt-8 space-y-5" onSubmit={handleSubmit((values) => loginMutation.mutate(values))}>
        <label className="block">
          <span className="text-sm font-medium text-slate-200">Email</span>
          <input
            className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-surface-800 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-brand-500"
            placeholder="you@example.com"
            type="email"
            {...register('email', { required: 'Email is required.' })}
          />
          {errors.email && <span className="mt-2 block text-sm text-red-300">{errors.email.message}</span>}
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-200">Password</span>
          <input
            className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-surface-800 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-brand-500"
            placeholder="Your password"
            type="password"
            {...register('password', { required: 'Password is required.' })}
          />
          {errors.password && (
            <span className="mt-2 block text-sm text-red-300">{errors.password.message}</span>
          )}
        </label>

        <Button className="w-full" type="submit" disabled={loginMutation.isPending}>
          {loginMutation.isPending ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-300">
        New here?{' '}
        <Link className="font-semibold text-brand-100 hover:text-white" to="/register">
          Create an account
        </Link>
      </p>
    </section>
  );
}
