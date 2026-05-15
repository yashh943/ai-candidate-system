import { useState } from 'react';
import { candidateService } from '../services/api';
import CandidateCard from '../components/CandidateCard';
import { Briefcase, Target, Search, X, CheckCircle2, ShieldAlert, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const JobMatching = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [reqSkills, setReqSkills] = useState([]);
  const [prefSkills, setPrefSkills] = useState([]);
  const [reqInput, setReqInput] = useState('');
  const [prefInput, setPrefInput] = useState('');
  const [minExp, setMinExp] = useState(1);

  const handleAddSkill = (e, type) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (type === 'req' && reqInput.trim() && !reqSkills.includes(reqInput.trim())) {
        setReqSkills([...reqSkills, reqInput.trim()]);
        setReqInput('');
      } else if (type === 'pref' && prefInput.trim() && !prefSkills.includes(prefInput.trim())) {
        setPrefSkills([...prefSkills, prefInput.trim()]);
        setPrefInput('');
      }
    }
  };

  const handleMatch = async (e) => {
    e.preventDefault();
    if (reqSkills.length === 0) return alert('Please add at least one required skill');
    
    setLoading(true);
    try {
      const res = await candidateService.match({
        requiredSkills: reqSkills,
        preferredSkills: prefSkills,
        minExperience: Number(minExp)
      });
      setResults(res.data);
    } catch (error) {
      console.error('Matching failed', error);
      alert('Matching failed');
    } finally {
      setLoading(false);
    }
  };

  const getRankColor = (ranking) => {
    switch(ranking) {
      case 'High Match': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Medium Match': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      default: return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
    }
  };

  const getRankIcon = (ranking) => {
    switch(ranking) {
      case 'High Match': return <CheckCircle2 size={16} />;
      case 'Medium Match': return <Award size={16} />;
      default: return <ShieldAlert size={16} />;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">
          Basic Job Matching
        </h1>
        <p className="text-slate-400">Find candidates based on strict skill requirements and experience.</p>
      </div>

      <div className="glass-card p-6">
        <form onSubmit={handleMatch} className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Target size={16} className="text-indigo-400" /> Required Skills
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={reqInput}
                  onChange={e => setReqInput(e.target.value)}
                  onKeyDown={e => handleAddSkill(e, 'req')}
                  className="input-field flex-1"
                  placeholder="e.g. React"
                />
                <button type="button" onClick={e => handleAddSkill(e, 'req')} className="btn-secondary px-3">+</button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {reqSkills.map(skill => (
                  <span key={skill} className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-1 rounded text-xs flex items-center gap-1">
                    {skill} <button type="button" onClick={() => setReqSkills(reqSkills.filter(s => s !== skill))}><X size={12} /></button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-4 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Award size={16} className="text-purple-400" /> Preferred Skills (Bonus)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={prefInput}
                  onChange={e => setPrefInput(e.target.value)}
                  onKeyDown={e => handleAddSkill(e, 'pref')}
                  className="input-field flex-1"
                  placeholder="e.g. Docker"
                />
                <button type="button" onClick={e => handleAddSkill(e, 'pref')} className="btn-secondary px-3">+</button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {prefSkills.map(skill => (
                  <span key={skill} className="bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-1 rounded text-xs flex items-center gap-1">
                    {skill} <button type="button" onClick={() => setPrefSkills(prefSkills.filter(s => s !== skill))}><X size={12} /></button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-4 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Briefcase size={16} className="text-teal-400" /> Min Experience (Years)
              </label>
              <input
                type="number"
                min="0"
                value={minExp}
                onChange={e => setMinExp(e.target.value)}
                className="input-field w-full"
              />
            </div>
            
            <button type="submit" disabled={loading} className="btn-primary w-full mt-auto">
              {loading ? (
                <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Matching...</>
              ) : (
                <><Search size={18} /> Find Matches</>
              )}
            </button>
          </div>
        </form>
      </div>

      {results && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-200">
            Results ({results.length})
          </h2>

          {results.length > 0 && (
            <div className="glass-card p-6 mb-8">
              <h3 className="text-lg font-medium text-slate-300 mb-4">Match Scores Overview</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={results.map(r => ({ name: r.name.split(' ')[0], score: r.matchScore }))}>
                    <XAxis dataKey="name" stroke="#64748b" />
                    <YAxis stroke="#64748b" domain={[0, 100]} />
                    <Tooltip 
                      cursor={{fill: '#334155', opacity: 0.4}}
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem' }}
                    />
                    <Bar dataKey="score" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map(res => (
              <CandidateCard
                key={res._id}
                candidate={{...res, bio: `Matched: ${res.matchedSkills.join(', ')}`}}
                hideSave={true}
                extraContent={
                  <div className="mt-4 pt-4 border-t border-slate-700/50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="relative w-10 h-10 flex items-center justify-center rounded-full bg-slate-800">
                        <svg className="w-full h-full transform -rotate-90 absolute">
                          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="3" fill="transparent" className="text-slate-700" />
                          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="3" fill="transparent" 
                            strokeDasharray={2 * Math.PI * 18} 
                            strokeDashoffset={2 * Math.PI * 18 * (1 - res.matchScore / 100)} 
                            className={`${res.matchScore >= 80 ? 'text-emerald-500' : res.matchScore >= 50 ? 'text-amber-500' : 'text-rose-500'}`} 
                          />
                        </svg>
                        <span className="text-xs font-bold text-slate-200 z-10">{res.matchScore}%</span>
                      </div>
                      <span className="text-xs text-slate-400">Match Score</span>
                    </div>
                    
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 ${getRankColor(res.ranking)}`}>
                      {getRankIcon(res.ranking)}
                      {res.ranking}
                    </span>
                  </div>
                }
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default JobMatching;
