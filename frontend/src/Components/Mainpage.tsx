import './mainpage.css';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../pages/Navbar';
import axiosInstance from '../api/axiosInstance.ts';
import Card from '../pages/Card.tsx';
import { FiSearch, FiPlus, FiInbox } from 'react-icons/fi';

type userIdProps = {
  _id: string | undefined;
  username: string;
};

export interface IData {
  _id: string;
  title: string;
  link?: string;
  fileUrl?: string;
  fileName?: string;
  fileMimeType?: string;
  type: string;
  tags?: string[];
  description?: string;
  userId?: userIdProps;
}

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour > 21 || hour < 4) return 'Good Night';
  if (hour > 18) return 'Good Evening';
  if (hour >= 12) return 'Good Afternoon';
  return 'Good Morning';
};

const Mainpage = () => {
  const [data, setData] = useState<IData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeType, setActiveType] = useState<string>('all');
  const username = localStorage.getItem('username') || 'User';

  async function GetData() {
    try {
      const response = await axiosInstance.get('/api/v1/view_content', {
        headers: {
          authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.data?.data) {
        setData([...response.data.data]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    GetData();
  }, []);

  const availableTypes = useMemo(() => {
    const types = Array.from(new Set(data.map((item) => item.type.toLowerCase())));
    return ['all', ...types];
  }, [data]);

  const filteredData = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return data.filter((item) => {
      const matchesType =
        activeType === 'all' || item.type.toLowerCase() === activeType;
      if (!matchesType) return false;
      if (!query) return true;

      const inTitle = item.title?.toLowerCase().includes(query);
      const inDesc = item.description?.toLowerCase().includes(query);
      const inTags = item.tags?.some((t) => t.toLowerCase().includes(query));
      return Boolean(inTitle || inDesc || inTags);
    });
  }, [data, searchQuery, activeType]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-7">
        {/* Top Header + CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              {getGreeting()}, {username}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Your Knowledge Vault
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              You have{' '}
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {data.length}
              </span>{' '}
              saved {data.length === 1 ? 'item' : 'items'} in your second brain.
            </p>
          </div>

          <Link
            to="/create"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm shadow-indigo-600/20 transition-all self-start md:self-auto"
          >
            <FiPlus size={18} />
            <span>Add to Brain</span>
          </Link>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white dark:bg-[#131926] p-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-sm">
          <div className="relative flex-1 max-w-md">
            <FiSearch
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              size={16}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, description, or #tag..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-slate-50 dark:bg-[#0B0F19]/60 border border-slate-200/80 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hidden pb-1 lg:pb-0">
            {availableTypes.map((t) => {
              const active = activeType === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setActiveType(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid / States */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-72 rounded-2xl bg-white dark:bg-[#131926] border border-slate-200/80 dark:border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : filteredData.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-16 px-4 rounded-2xl bg-white dark:bg-[#131926] border border-dashed border-slate-300 dark:border-white/15">
            <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mb-3">
              <FiInbox size={28} />
            </div>
            <h2 className="text-lg font-semibold">
              {data.length === 0 ? 'Your brain is empty' : 'No matching items'}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mt-1 mb-5">
              {data.length === 0
                ? 'Save your first YouTube video, tweet, article, or note to start building your knowledge base.'
                : 'Try clearing your search or switching the category filter.'}
            </p>
            {data.length === 0 && (
              <Link
                to="/create"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-all"
              >
                <FiPlus size={16} />
                <span>Create First Idea</span>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-start">
            {filteredData.map((c) => (
              <Card
                key={c._id}
                getCard={GetData}
                description={c.description}
                tags={c.tags}
                title={c.title}
                link={c.link}
                fileUrl={c.fileUrl}
                fileName={c.fileName}
                fileMimeType={c.fileMimeType}
                type={c.type}
                _id={c._id}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Mainpage;
