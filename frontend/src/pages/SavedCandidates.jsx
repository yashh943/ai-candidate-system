import { useEffect, useState } from 'react';
import { candidateService } from '../services/api';
import CandidateCard from '../components/CandidateCard';
import { BookmarkMinus } from 'lucide-react';

const SavedCandidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSaved = async () => {
    try {
      const res = await candidateService.getSaved();
      setCandidates(res.data);
    } catch (error) {
      console.error('Error fetching saved candidates:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSaved();
  }, []);

  const handleSaveToggle = async (id) => {
    try {
      await candidateService.save(id);
      // Remove from list since it's no longer saved
      setCandidates(candidates.filter(c => c._id !== id));
    } catch (error) {
      console.error('Error saving candidate:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">
          Saved Candidates
        </h1>
        <p className="text-slate-400">Your curated list of shortlisted talent.</p>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
        </div>
      ) : candidates.length === 0 ? (
        <div className="glass-card py-20 text-center flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4 text-slate-500">
            <BookmarkMinus size={32} />
          </div>
          <h3 className="text-xl font-medium text-slate-200 mb-2">No saved candidates</h3>
          <p className="text-slate-400">Bookmark candidates from the talent pool to see them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidates.map(candidate => (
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

export default SavedCandidates;
