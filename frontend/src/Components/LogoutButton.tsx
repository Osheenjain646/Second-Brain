import { useNavigate } from 'react-router-dom';
import { IoIosLogOut } from 'react-icons/io';

const LogoutButton = () => {
  const navigate = useNavigate();

  function LogoutDone(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/');
  }

  return (
    <button
      onClick={LogoutDone}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 dark:text-slate-300 dark:hover:text-red-400 dark:hover:bg-red-500/10 transition-colors cursor-pointer"
    >
      <IoIosLogOut size={18} />
      <span>Logout</span>
    </button>
  );
};

export default LogoutButton;
