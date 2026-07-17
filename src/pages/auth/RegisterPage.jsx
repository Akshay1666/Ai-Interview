import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { registerUser } from '../../services/authService.js';

export function RegisterPage() {
  const navigate = useNavigate();
  const { refetchUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: async () => {
      await refetchUser();
      toast.success('Account created.');
      navigate('/dashboard', { replace: true });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.08] p-8 shadow-2xl backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-100">Register</p>
      <h1 className="mt-3 text-3xl font-bold">Create your candidate account.</h1>
      <form
        className="mt-8 space-y-5"
        onSubmit={handleSubmit((values) => registerMutation.mutate(values))}
      >
        <label className="block">
          <span className="text-sm font-medium text-slate-200">Full name</span>
          <input
            className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-surface-800 px-4 text-white outline-none transition placeholder:text-slate-500 focus:border-brand-500"
            placeholder="Akshay Kumar"
            {...register('name', { required: 'Name is required.', minLength: 2 })}
          />
          {errors.name && <span className="mt-2 block text-sm text-red-300">Name is required.</span>}
        </label>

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
            placeholder="Minimum 8 characters"
            type="password"
            {...register('password', {
              required: 'Password is required.',
              minLength: { value: 8, message: 'Password must be at least 8 characters.' },
            })}
          />
          {errors.password && (
            <span className="mt-2 block text-sm text-red-300">{errors.password.message}</span>
          )}
        </label>

        <Button className="w-full" type="submit" disabled={registerMutation.isPending}>
          {registerMutation.isPending ? 'Creating account...' : 'Create account'}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-300">
        Already have an account?{' '}
        <Link className="font-semibold text-brand-100 hover:text-white" to="/login">
          Sign in
        </Link>
      </p>
    </section>
  );
}
