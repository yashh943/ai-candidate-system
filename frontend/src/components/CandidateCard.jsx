import { Bookmark, User, Briefcase, ChevronRight } from 'lucide-react';

const CandidateCard = ({ candidate, onSaveToggle, hideSave = false, extraContent }) => {
  return (
    <div className="glass-card p-5 group hover:border-indigo-500/50 transition-all duration-300 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-xl">
            {candidate.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-lg text-slate-100 group-hover:text-indigo-300 transition-colors">
              {candidate.name}
            </h3>
            <p className="text-sm text-slate-400 flex items-center gap-1">
              <Briefcase size={14} /> {candidate.experience} Years Experience
            </p>
          </div>
        </div>
        {!hideSave && (
          <button 
            onClick={() => onSaveToggle(candidate._id)}
            className={`p-2 rounded-lg transition-all ${
              candidate.saved 
                ? 'bg-purple-500/20 text-purple-400' 
                : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Bookmark size={20} fill={candidate.saved ? "currentColor" : "none"} />
          </button>
        )}
      </div>

      <div className="flex-1">
        <p className="text-sm text-slate-300 line-clamp-2 mb-4">
          {candidate.bio}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {candidate.skills.slice(0, 4).map(skill => (
            <span key={skill} className="bg-slate-800 border border-slate-700 text-slate-300 px-2 py-1 rounded text-xs">
              {skill}
            </span>
          ))}
          {candidate.skills.length > 4 && (
            <span className="bg-slate-800/50 text-slate-400 px-2 py-1 rounded text-xs">
              +{candidate.skills.length - 4}
            </span>
          )}
        </div>
        
        {extraContent}
      </div>

      <div className="pt-4 border-t border-slate-700/50 mt-auto flex items-center justify-between text-sm">
        <span className="text-slate-400 truncate w-48">{candidate.email}</span>
        <button className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1 text-xs font-medium">
          View Profile <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default CandidateCard;
