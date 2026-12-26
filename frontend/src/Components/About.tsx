import React from 'react';
import { Link } from 'react-router-dom';
import './about.css';
import Navbar from '../pages/Navbar';
import { FiFileText, FiImage, FiVideo, FiBookmark, FiArrowRight } from 'react-icons/fi';

const FEATURES = [
  {
    icon: <FiVideo className="text-red-500" size={20} />,
    title: 'Videos & Talks',
    desc: 'Watch saved YouTube videos and clips directly inside your vault without switching tabs.',
  },
  {
    icon: <FiBookmark className="text-indigo-500" size={20} />,
    title: 'Links & Posts',
    desc: 'Bookmark articles, websites, and Twitter/X threads with custom tags for instant recall.',
  },
  {
    icon: <FiFileText className="text-amber-500" size={20} />,
    title: 'Documents & Notes',
    desc: 'Store PDFs, study notes, and project ideas in one searchable workspace.',
  },
  {
    icon: <FiImage className="text-emerald-500" size={20} />,
    title: 'Visual References',
    desc: 'Keep diagrams, screenshots, and inspiration neatly organized alongside your notes.',
  },
];

const About: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-10">
        <section className="flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            About Your Idea
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Your personal digital vault for ideas that matter.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Life and learning move fast—important tutorials, articles, plans, and references easily get buried in browser tabs. Your Idea gives students, developers, and creators one calm, organized space to capture and revisit everything.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl sm:text-2xl font-bold">What You Can Store</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="p-5 rounded-2xl bg-white dark:bg-[#131926] border border-slate-200/80 dark:border-white/10 shadow-sm flex flex-col gap-2"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                  {f.icon}
                </div>
                <h3 className="text-base font-semibold">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg shadow-indigo-600/20">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold">Ready to organize your knowledge?</h2>
            <p className="text-sm text-indigo-100">
              Save today for faster recall tomorrow.
            </p>
          </div>
          <Link
            to="/create"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-indigo-700 font-semibold text-sm hover:bg-indigo-50 transition-colors flex-shrink-0"
          >
            <span>Add New Idea</span>
            <FiArrowRight size={16} />
          </Link>
        </section>
      </main>
    </div>
  );
};

export default About;
