import { useEffect, useState } from 'react';
import { candidateService } from '../services/api';
import CandidateCard from '../components/CandidateCard';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

const CandidateList = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterExp, setFilterExp] = useState('');

  const fetchCandidates = async () => {
    try {
      const res = await candidateService.getAll();
      setCandidates(res.data);
    } catch (error) {
      console.error('Error fetching candidates:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleSaveToggle = async (id) => {
    try {
      await candidateService.save(id);
      // Update local state instantly for better UX
      setCandidates(candidates.map(c => 
        c._id === id ? { ...c, saved: !c.saved } : c
      ));
    } catch (error) {
      console.error('Error saving candidate:', error);
    }
  };

  const filteredCandidates = candidates.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesExp = filterExp === '' ? true : c.experience >= Number(filterExp);
    return matchesSearch && matchesExp;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">
            Talent Pool
          </h1>
          <p className="text-slate-400">Manage and browse all registered candidates.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search names or skills..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="relative">
            <select 
              value={filterExp}
              onChange={(e) => setFilterExp(e.target.value)}
              className="input-field appearance-none pr-10 bg-slate-800"
            >
              <option value="">All Experience</option>
              <option value="1">1+ Years</option>
              <option value="3">3+ Years</option>
              <option value="5">5+ Years</option>
            </select>
            <SlidersHorizontal className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
        </div>
      ) : filteredCandidates.length === 0 ? (
        <div className="glass-card py-20 text-center flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4">
            <Filter size={32} className="text-slate-500" />
          </div>
          <h3 className="text-xl font-medium text-slate-200 mb-2">No candidates found</h3>
          <p className="text-slate-400">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCandidates.map(candidate => (
            <CandidateCard 
              key={candidate._id} 
              candidate={candidate} 
              onSaveToggle={handleSaveToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CandidateList;
