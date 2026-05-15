import { useState } from 'react';
import { aiService } from '../services/api';
import AIQuestionsModal from '../components/AIQuestionsModal';
import { Bot, Sparkles, X, ChevronRight, MessageSquare } from 'lucide-react';

const AIShortlisting = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [formData, setFormData] = useState({
    jobRole: '',
    minExperience: 1,
    jobDescription: ''
  });
  const [reqSkills, setReqSkills] = useState([]);
  const [reqInput, setReqInput] = useState('');
  
  // For Questions Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const handleAddSkill = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (reqInput.trim() && !reqSkills.includes(reqInput.trim())) {
        setReqSkills([...reqSkills, reqInput.trim()]);
        setReqInput('');
      }
    }
  };

  const handleShortlist = async (e) => {
    e.preventDefault();
    if (reqSkills.length === 0) return alert('Please add at least one required skill');
    
    setLoading(true);
    try {
      const res = await aiService.shortlist({
        requiredSkills: reqSkills,
        minExperience: Number(formData.minExperience),
        jobDescription: formData.jobDescription
      });
      setResults(res.data);
    } catch (error) {
      console.error('AI Shortlisting failed', error);
      alert('AI Shortlisting failed. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  const openQuestionsModal = (candidate) => {
    setSelectedCandidate(candidate);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-2 flex items-center gap-3">
          <Sparkles className="text-indigo-400" /> AI Shortlisting
        </h1>
        <p className="text-slate-400">Let GPT-5 analyze your entire talent pool and find the absolute best matches based on semantic understanding of skills and experience.</p>
      </div>

      <div className="glass-card p-6 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <form onSubmit={handleShortlist} className="space-y-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Job Role / Title</label>
              <input
                type="text"
                required
                value={formData.jobRole}
                onChange={e => setFormData({...formData, jobRole: e.target.value})}
                className="input-field"
                placeholder="e.g. Senior Frontend Engineer"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Minimum Experience (Years)</label>
              <input
                type="number"
                min="0"
                required
                value={formData.minExperience}
                onChange={e => setFormData({...formData, minExperience: e.target.value})}
                className="input-field"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Key Required Skills</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={reqInput}
                onChange={e => setReqInput(e.target.value)}
                onKeyDown={handleAddSkill}
                className="input-field flex-1"
                placeholder="e.g. React, Node.js"
              />
              <button type="button" onClick={handleAddSkill} className="btn-secondary px-4">+</button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {reqSkills.map(skill => (
                <span key={skill} className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  {skill} <button type="button" onClick={() => setReqSkills(reqSkills.filter(s => s !== skill))}><X size={14} /></button>
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Job Description (Optional Context for AI)</label>
            <textarea
              rows={3}
              value={formData.jobDescription}
              onChange={e => setFormData({...formData, jobDescription: e.target.value})}
              className="input-field resize-none"
              placeholder="Paste job description here to let AI understand the nuances of the role..."
            />
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 px-6 rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            {loading ? (
              <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> AI is analyzing all candidates...</>
            ) : (
              <><Bot size={20} /> Run AI Analysis</>
            )}
          </button>
        </form>
      </div>

      {results && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-slate-100">Top AI Recommendations</h2>
            <span className="bg-indigo-500/20 text-indigo-300 text-xs px-2 py-1 rounded border border-indigo-500/30">
              {results.length} Found
            </span>
          </div>
          
          <div className="space-y-4">
            {results.map((res, idx) => (
              <div key={res.id} className="glass-card p-6 border-l-4 border-l-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] transition-shadow">
                <div className="flex flex-col md:flex-row gap-6">
                  
                  {/* Score Circle */}
                  <div className="flex flex-col items-center justify-center min-w-[100px]">
                    <div className="relative w-20 h-20 flex items-center justify-center rounded-full bg-slate-800 shadow-inner">
                      <svg className="w-full h-full transform -rotate-90 absolute">
                        <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-slate-700" />
                        <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="6" fill="transparent" 
                          strokeDasharray={2 * Math.PI * 36} 
                          strokeDashoffset={2 * Math.PI * 36 * (1 - res.aiScore / 100)} 
                          className="text-indigo-500 drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all duration-1000 ease-out" 
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-xl font-bold text-slate-100">{res.aiScore}</span>
                      </div>
                    </div>
                    <span className="text-xs text-slate-400 mt-2 font-medium tracking-wide">AI SCORE</span>
                    {idx === 0 && (
                      <span className="bg-amber-500/20 text-amber-400 text-[10px] px-2 py-0.5 rounded-full mt-1 font-bold border border-amber-500/30">
                        TOP MATCH
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-slate-100">{res.name}</h3>
                        <p className="text-sm text-slate-400">
                          {res.candidateDetails?.experience} Years Experience • {res.candidateDetails?.email}
                        </p>
                      </div>
                      <button 
                        onClick={() => openQuestionsModal(res.candidateDetails)}
                        className="btn-secondary text-sm hidden md:flex"
                      >
                        <MessageSquare size={16} /> Generate Questions
                      </button>
                    </div>

                    <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                      <h4 className="text-xs font-semibold text-indigo-400 mb-1 flex items-center gap-1">
                        <Sparkles size={12} /> AI EXPLANATION
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {res.aiExplanation}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-purple-400 mb-2">INTERVIEW FOCUS</h4>
                      <p className="text-sm text-slate-300 italic">
                        "{res.interviewFocus}"
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => openQuestionsModal(res.candidateDetails)}
                      className="btn-secondary w-full text-sm md:hidden mt-4"
                    >
                      <MessageSquare size={16} /> Generate Questions
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <AIQuestionsModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        skills={selectedCandidate?.skills}
        role={formData.jobRole}
      />
    </div>
  );
};

export default AIShortlisting;
