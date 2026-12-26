import './Landing.css';
import landImg from '../assets/landing-preview.jpg';
import brain from '../assets/brain-illustration-12-svgrepo-com.svg';
import { MdArrowForwardIos } from 'react-icons/md';
import { HiOutlineSparkles } from 'react-icons/hi2';
import { FiYoutube, FiTag, FiBookmark } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ToogleButton from './ToogleButton';

const LandingPage = () => {
  useGSAP(() => {
    gsap.timeline().from('.anim', {
      opacity: 0,
      y: 32,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power2.out',
    });
    gsap.fromTo(
      '.preview-card',
      { opacity: 0, scale: 0.94, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'power2.out' }
    );
  });

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-400/20 dark:bg-indigo-600/20 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-violet-400/20 dark:bg-violet-600/15 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-sky-300/20 dark:bg-sky-500/10 blur-3xl" />
      </div>

      {/* Top Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-100 dark:border-indigo-500/20">
            <img src={brain} className="w-7 h-7 dark:invert" alt="Second Brain" />
          </div>
          <span className="text-lg font-bold tracking-tight">YOUR IDEA</span>
        </div>
        <div className="flex items-center gap-3">
          <ToogleButton />
          <Link
            to="/signin"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white px-3 py-1.5 rounded-lg transition-colors"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className="text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow-sm shadow-indigo-600/25 transition-all"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
          <div className="anim inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/70 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <HiOutlineSparkles size={14} />
            <span>Your Personal Second Brain</span>
          </div>

          <h1 className="anim text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Capture ideas, links &amp; videos{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 dark:from-indigo-400 dark:via-violet-400 dark:to-sky-400 bg-clip-text text-transparent">
              in one place.
            </span>
          </h1>

          <p className="anim text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            Stop losing great YouTube talks, tweets, articles, and study notes across dozens of browser tabs. Organize everything with tags and revisit it anytime.
          </p>

          {/* Feature Pills */}
          <div className="anim flex flex-wrap justify-center lg:justify-start gap-2.5 text-xs font-medium text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
              <FiYoutube className="text-red-500" size={14} /> In-App Video Player
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
              <FiBookmark className="text-indigo-500" size={14} /> Smart Bookmarks
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
              <FiTag className="text-emerald-500" size={14} /> Instant Tag Filtering
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="anim flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 hover:-translate-y-0.5 transition-all"
            >
              <span>Start Building Free</span>
              <MdArrowForwardIos size={14} />
            </Link>
            <Link
              to="/signin"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-white/10 transition-all"
            >
              <span>Sign In</span>
              <MdArrowForwardIos size={14} />
            </Link>
          </div>
        </div>

        {/* Right App Preview */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="preview-card relative w-full max-w-2xl rounded-2xl bg-white/80 dark:bg-[#131926]/90 p-2 sm:p-3 border border-slate-200/80 dark:border-white/10 shadow-2xl shadow-indigo-500/10">
            <div className="flex items-center gap-1.5 px-2 pb-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="ml-2 text-[11px] font-medium text-slate-400">
                second-brain / home
              </span>
            </div>
            <img
              src={landImg}
              className="w-full rounded-xl border border-slate-200/70 dark:border-white/10 object-cover"
              alt="Second Brain dashboard preview"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
