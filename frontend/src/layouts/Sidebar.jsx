import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserPlus, 
  Briefcase, 
  Bot, 
  Bookmark 
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Add Candidate', path: '/add', icon: <UserPlus size={20} /> },
    { name: 'Candidates', path: '/list', icon: <Users size={20} /> },
    { name: 'Job Matching', path: '/match', icon: <Briefcase size={20} /> },
    { name: 'AI Shortlisting', path: '/ai-shortlist', icon: <Bot size={20} /> },
    { name: 'Saved', path: '/saved', icon: <Bookmark size={20} /> },
  ];

  return (
    <aside className="w-64 glass-card m-4 hidden md:flex flex-col overflow-hidden">
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
          <Bot className="text-indigo-400" />
          <span>TalentAI</span>
        </div>
        <p className="text-slate-400 text-xs mt-1">Smart Candidate System</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-500/20 to-purple-600/20 text-indigo-300 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.15)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`
            }
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-700/50">
        <div className="flex items-center gap-3 px-4 py-3 bg-slate-900/50 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-sm font-bold text-white shadow-lg">
            R
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-slate-200">Recruiter</span>
            <span className="text-xs text-slate-400">Pro Account</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
