import { useState, type ChangeEvent, type FormEvent } from 'react';
import ToogleButton from './ToogleButton';
import './Signup.css';
import { AxiosError } from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance.ts';
import brain from '../assets/brain-illustration-12-svgrepo-com.svg';

interface IForm {
  email: string;
  username: string;
  password: string;
}

const Signup = () => {
  const [loginForm, setLoginForm] = useState<IForm>({
    email: '',
    username: '',
    password: '',
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setLoginForm({
      ...loginForm,
      [e.target.name]: e.target.value,
    });
  };

  async function submitHandler(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const response = await axiosInstance.post('/api/v1/signup', {
        email: loginForm.email.trim(),
        username: loginForm.username.trim(),
        password: loginForm.password,
      });

      if (response.data) {
        navigate('/signin');
      } else {
        setErrorMsg('Unable to create account.');
      }
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      setErrorMsg(error.response?.data?.message || 'Unable to sign up. Please check your details.');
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
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Create your Brain</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Start organizing your videos, links, and ideas
          </p>
        </div>

        {errorMsg && (
          <div className="px-3.5 py-2.5 rounded-lg bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400 text-sm">
            {errorMsg}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Email
          </label>
          <input
            required
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            value={loginForm.email}
            onChange={handleChange}
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0F19]/60 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="username" className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Username
          </label>
          <input
            required
            type="text"
            id="username"
            name="username"
            placeholder="Choose a username"
            value={loginForm.username}
            onChange={handleChange}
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
            id="password"
            name="password"
            placeholder="Create a password"
            value={loginForm.password}
            onChange={handleChange}
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0F19]/60 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 mt-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold text-sm shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
        >
          {loading ? 'Creating account...' : 'Create Account'}
        </button>

        <p className="text-center text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{' '}
          <Link to="/signin" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
