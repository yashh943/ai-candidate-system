import { useEffect, useState } from 'react';
import { candidateService } from '../services/api';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { Users, Star, Target, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    avgExp: 0,
    skillsData: [],
    expData: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await candidateService.getAll();
        const candidates = res.data;
        
        const total = candidates.length;
        const avgExp = total > 0 ? (candidates.reduce((sum, c) => sum + c.experience, 0) / total).toFixed(1) : 0;
        
        // Skill distribution
        const skillCounts = {};
        candidates.forEach(c => {
          c.skills.forEach(skill => {
            skillCounts[skill] = (skillCounts[skill] || 0) + 1;
          });
        });
        
        const skillsData = Object.entries(skillCounts)
          .map(([name, value]) => ({ name, value }))
          .sort((a, b) => b.value - a.value)
          .slice(0, 5); // top 5 skills
          
        // Exp distribution
        const expCounts = { '0-2': 0, '3-5': 0, '5+': 0 };
        candidates.forEach(c => {
          if (c.experience <= 2) expCounts['0-2']++;
          else if (c.experience <= 5) expCounts['3-5']++;
          else expCounts['5+']++;
        });
        
        const expData = [
          { name: '0-2 Yrs', value: expCounts['0-2'] },
          { name: '3-5 Yrs', value: expCounts['3-5'] },
          { name: '5+ Yrs', value: expCounts['5+'] }
        ];

        setStats({ total, avgExp, skillsData, expData });
        setLoading(false);
      } catch (error) {
        console.error('Failed to load dashboard data', error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">
            Overview Dashboard
          </h1>
          <p className="text-slate-400">Insights into your candidate pool.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="p-4 bg-indigo-500/20 text-indigo-400 rounded-xl">
            <Users size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Total Candidates</p>
            <p className="text-2xl font-bold text-slate-100">{stats.total}</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="p-4 bg-purple-500/20 text-purple-400 rounded-xl">
            <Star size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Avg Experience</p>
            <p className="text-2xl font-bold text-slate-100">{stats.avgExp} yrs</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="p-4 bg-teal-500/20 text-teal-400 rounded-xl">
            <Target size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Top Skill</p>
            <p className="text-xl font-bold text-slate-100 truncate w-32">
              {stats.skillsData.length > 0 ? stats.skillsData[0].name : 'N/A'}
            </p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="p-4 bg-rose-500/20 text-rose-400 rounded-xl">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Recently Added</p>
            <p className="text-2xl font-bold text-slate-100">+{Math.min(5, stats.total)}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-6 text-slate-200">Top Skills Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.skillsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.skillsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {stats.skillsData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2 text-sm text-slate-300">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                {entry.name}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-6 text-slate-200">Experience Levels</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.expData}>
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" allowDecimals={false} />
                <RechartsTooltip 
                  cursor={{fill: '#334155', opacity: 0.4}}
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem' }}
                />
                <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
