import { useRef, useState, type FormEvent } from 'react';
import './Signup.css';
import ToogleButton from './ToogleButton';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance.ts';
import { AxiosError } from 'axios';
import brain from '../assets/brain-illustration-12-svgrepo-com.svg';

const Signin = () => {
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  async function submitHandler(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    const username = usernameRef.current?.value.trim() || '';
    const password = passwordRef.current?.value || '';

    try {
      const response = await axiosInstance.post('/api/v1/signin', {
        username,
        password,
      });

      if (response.data?.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('username', response.data.username);
        navigate('/home');
      } else {
        setErrorMsg('Login failed: token not received.');
      }
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      setErrorMsg(err.response?.data?.message || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen w-full flex justify-center items-center px-4 bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-400/20 dark:bg-indigo-600/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-violet-400/20 dark:bg-violet-600/15 blur-3xl" />
      </div>

      <div className="fixed top-5 right-6 z-20">
        <ToogleButton />
      </div>

      <form
        className="relative z-10 w-full max-w-md bg-white/90 dark:bg-[#131926]/90 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 p-7 sm:p-9 rounded-2xl shadow-xl flex flex-col gap-5"
        onSubmit={submitHandler}
      >
        <div className="flex flex-col items-center text-center gap-2">
          <Link to="/" className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-100 dark:border-indigo-500/20">
            <img src={brain} className="w-8 h-8 dark:invert" alt="Second Brain" />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Welcome back</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Sign in to access your saved ideas and resources
          </p>
        </div>

        {errorMsg && (
          <div className="px-3.5 py-2.5 rounded-lg bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400 text-sm">
            {errorMsg}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="username" className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Username
          </label>
          <input
            required
            type="text"
            ref={usernameRef}
            id="username"
            name="username"
            placeholder="Enter your username"
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0F19]/60 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Password
          </label>
          <input
            required
            type="password"
            ref={passwordRef}
            id="password"
            name="password"
            placeholder="Enter your password"
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0F19]/60 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 mt-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold text-sm shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <p className="text-center text-sm text-slate-500 dark:text-slate-400">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
            Create one
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signin;
